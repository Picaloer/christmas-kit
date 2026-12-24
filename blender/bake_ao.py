"""
模块职责：可复用 Cycles GPU 离线环境光遮蔽 + 凹槽包浆粗糙度（ORM）烘焙模块。
设计说明（面向熟悉 Python/Go 的读者）：
  - glTF 2.0 规范支持第二套 UV（UVMap_AO -> TEXCOORD_1）承载全集合共享的 BakedORM 图集：
      R = 雕塑化 AO（缝隙微暗、受光面保留干净质感）
      G = 凹槽粗糙度乘子（边缘磨亮 0.78、凹槽氧化略哑光 1.00）
      B = 1.0（保留各材质原有 metallicFactor）
  - 烘焙前按“静止顶层根 / 旋转活动子根”分组隔离，防止重叠变体或旋转齿轮把错误的静态影子烤进贴图。
  - 通过 ShaderNodeAmbientOcclusion -> ShaderNodeEmission -> bake(type='EMIT') 执行纯局部光线追踪 AO 烘焙，
    避免全局照明场景光干扰与降噪器产生的 UV 接缝伪影。
"""
import re
import time
import bpy
import numpy as np
from common_materials import make_packed_image

# 透明/发光/冰面材质跳过 AO 烘焙（防止透明罩投射实体黑影或冲毁自发光亮度）
_SKIP_MAT_RE = re.compile(r"(Glass|SailCloth|IcePond|Glow|Bulb|Flame)", re.IGNORECASE)
# 旋转/活动子组件隔离规则（CoreGear 为树芯静止堆叠齿轮，不拆离主组）
_ROTATING_RE = re.compile(
    r"(Gear|SatGear|UnderGear|RingGear|Rotor|Wheel|Prop|Wing|HandM|Horse|RoofPivot|RoofLocal|OrbitRing|TreeSpiral|Canopy|Top_Star|Peg_Wing|CandyOrbit|Top_Lollipop|Pinwheel|Gingy_Arm|Balloon|CloudOrbit|Top_Lantern|CloudVane|Crane_Wing|SkyLantern|Crown|Top_Snowflake|AuroraOrbit|SnowVane)"
)


def configure_cycles_bake_gpu(samples: int = 16):
    """配置 Cycles 烘焙管线（优先 CUDA GPU，无 GPU 自动回退 CPU；禁用降噪避免 UV 接缝糊边）。"""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    try:
        scene.cycles.use_denoising = False
    except Exception:
        pass
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "CUDA"
        prefs.refresh_devices()
        cuda_devices = [d for d in prefs.devices if d.type == "CUDA"]
        if cuda_devices:
            for d in prefs.devices:
                d.use = d.type == "CUDA"
            scene.cycles.device = "GPU"
            return "CUDA"
    except Exception:
        pass
    scene.cycles.device = "CPU"
    return "CPU"


def _is_skip_mat(mat: bpy.types.Material | None) -> bool:
    """判断材质是否属于透明、发光或冰面材质，需要跳过 AO 烘焙与 ORM 改写。"""
    if mat is None:
        return True
    if _SKIP_MAT_RE.search(mat.name or ""):
        return True
    if not mat.use_nodes or mat.node_tree is None:
        return False
    bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        return False
    alpha_sock = bsdf.inputs.get("Alpha")
    if alpha_sock is not None and not alpha_sock.is_linked and alpha_sock.default_value < 0.99:
        return True
    em_sock = bsdf.inputs.get("Emission Strength")
    if em_sock is not None and not em_sock.is_linked and em_sock.default_value > 0.01:
        return True
    return False


def _is_pure_transparent_glass(obj: bpy.types.Object) -> bool:
    """判定对象是否仅含玻璃或风帆布透明材质（烘焙期间保持 hide_render=True，不投射不透明 AO）。"""
    if obj.type != "MESH" or not obj.data.materials:
        return False
    mats = [m for m in obj.data.materials if m is not None]
    if not mats:
        return False
    return all(re.search(r"(Glass|SailCloth)", m.name or "", re.IGNORECASE) for m in mats)


def _get_group_key(obj: bpy.types.Object, col_obj_set: set[bpy.types.Object]) -> bpy.types.Object:
    """确定对象的 AO 隔离烘焙组 key：
    - 默认归入该对象在集合内的最顶层祖先（同组部件互相产生真实接触 AO）。
    - 若自身或祖先命中活动/旋转部件正则（且非 CoreGear），归入最高的活动祖先作为独立自遮蔽组。
    """
    chain = []
    cur = obj
    while cur is not None and cur in col_obj_set:
        chain.append(cur)
        cur = cur.parent
    # 自顶向下查找最高的活动/旋转节点，保证如 RoofPivot 整顶连同 RoofLocal 一起自烘焙
    for anc in reversed(chain):
        name = anc.name or ""
        if _ROTATING_RE.search(name) and "CoreGear" not in name:
            return anc
    return chain[-1]


def _dilate_unfilled(ao_img: np.ndarray, filled: np.ndarray, passes: int = 5) -> np.ndarray:
    """对 UV 岛外空白区域做 5 轮 4 邻域外扩填充，消除 mipmap 接缝黑边且不污染相邻 UV 岛。"""
    out = ao_img.copy()
    mask = filled.copy()
    for _ in range(passes):
        if mask.all():
            break
        acc = np.zeros_like(out)
        cnt = np.zeros_like(out)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            shifted_val = np.roll(out, shift=(dy, dx), axis=(0, 1))
            shifted_msk = np.roll(mask, shift=(dy, dx), axis=(0, 1))
            acc += np.where(shifted_msk, shifted_val, 0.0)
            cnt += shifted_msk.astype(np.float32)
        can_fill = (~mask) & (cnt > 0.0)
        out[can_fill] = acc[can_fill] / cnt[can_fill]
        mask[can_fill] = True
    return out


def _get_or_create_gltf_output_group() -> bpy.types.NodeTree:
    """获取或创建 glTF 2.0 导出器识别的 'glTF Material Output' 节点组（含 Occlusion 输入）。"""
    grp = bpy.data.node_groups.get("glTF Material Output")
    if grp is not None:
        return grp
    grp = bpy.data.node_groups.new("glTF Material Output", "ShaderNodeTree")
    grp.interface.new_socket(name="Occlusion", in_out="INPUT", socket_type="NodeSocketFloat")
    return grp


def _wire_baked_orm_material(orig_mat: bpy.types.Material, col_name: str, orm_img: bpy.types.Image, mat_cache: dict):
    """克隆材质并接入共享 BakedORM（TEXCOORD_1）：R -> Occlusion，G*roughness -> Roughness，保留 metallicFactor。"""
    key = orig_mat.name
    if key in mat_cache:
        return mat_cache[key]

    # 保持原材质名前缀不变，确保 Three.js 端 .includes('Mat_SP_Brass') 等判断 100% 兼容
    cloned = orig_mat.copy()
    cloned.name = f"{orig_mat.name}_Baked_{col_name}"
    nt = cloned.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        mat_cache[key] = cloned
        return cloned

    # 保证 ORM 使用第二套 UV（UVMap_AO -> TEXCOORD_1）
    uv_node = nt.nodes.new("ShaderNodeUVMap")
    uv_node.uv_map = "UVMap_AO"

    orm_tex = nt.nodes.new("ShaderNodeTexImage")
    orm_tex.image = orm_img
    orm_tex.extension = "EXTEND"
    nt.links.new(uv_node.outputs["UV"], orm_tex.inputs["Vector"])

    sep = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(orm_tex.outputs["Color"], sep.inputs["Color"])

    # R -> glTF Material Output.Occlusion
    gltf_grp = _get_or_create_gltf_output_group()
    gnode = nt.nodes.new("ShaderNodeGroup")
    gnode.node_tree = gltf_grp
    nt.links.new(sep.outputs["Red"], gnode.inputs["Occlusion"])

    # G * (orig_rough * 1.12) -> BSDF.Roughness（仅在 Roughness 原先未连贴图时挂接，保留既有粗糙度贴图）
    r_sock = bsdf.inputs.get("Roughness")
    if r_sock is not None and not r_sock.is_linked:
        orig_rough = float(r_sock.default_value)
        mul = nt.nodes.new("ShaderNodeMath")
        mul.operation = "MULTIPLY"
        mul.inputs[1].default_value = min(1.0, orig_rough * 1.12)
        nt.links.new(sep.outputs["Green"], mul.inputs[0])
        nt.links.new(mul.outputs["Value"], r_sock)

    mat_cache[key] = cloned
    return cloned


def bake_collection_orm(col_name: str, resolution: int = 512, ao_distance: float = 0.45, samples: int = 4):
    """对指定集合内的合格网格执行 UV2 打包 + 分组 Cycles AO 烘焙 + 共享 ORM 材质回接。"""
    col = bpy.data.collections.get(col_name)
    if col is None:
        raise ValueError(f"Collection not found: {col_name}")

    t0 = time.perf_counter()
    device = configure_cycles_bake_gpu(samples=samples)
    col_objs = list(col.all_objects)
    col_obj_set = set(col_objs)

    # 筛选合格网格并记录需要烘焙时隐藏的纯透明玻璃/风帆对象
    eligible: list[bpy.types.Object] = []
    uv0_names: dict[str, str] = {}
    for obj in col_objs:
        if obj.type != "MESH" or obj.data is None or len(obj.data.polygons) == 0:
            continue
        if _is_pure_transparent_glass(obj):
            continue
        non_skip_mats = [m for m in obj.data.materials if not _is_skip_mat(m)]
        if not non_skip_mats:
            continue
        eligible.append(obj)

    if not eligible:
        print(f"[AO烘焙] 跳过集合 col={col_name} reason=no_eligible_meshes")
        return None

    # 1. 为所有合格网格创建并激活 UVMap_AO（保留原 UV0 为 active_render，不破坏漫反射贴图）
    for obj in eligible:
        uvs = obj.data.uv_layers
        if len(uvs) == 0:
            uvs.new(name="UVMap")
        uv0_name = uvs[0].name
        uv0_names[obj.name] = uv0_name
        uv2 = uvs.get("UVMap_AO")
        if uv2 is None:
            uv2 = uvs.new(name="UVMap_AO")
        uvs.active = uv2
        uvs[uv0_name].active_render = True

    # 2. 多物体统一打包至一张共享非重叠 UV 图集
    bpy.ops.object.select_all(action="DESELECT")
    for obj in eligible:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = eligible[0]
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.lightmap_pack(
        PREF_CONTEXT="ALL_FACES",
        PREF_PACK_IN_ONE=True,
        PREF_NEW_UVLAYER=False,
        PREF_BOX_DIV=48,
        PREF_MARGIN_DIV=0.22,
    )
    bpy.ops.object.mode_set(mode="OBJECT")

    # 3. 按隔离组划分烘焙批次（防止重叠变体与旋转齿轮烤入错误邻居阴影）
    groups: dict[bpy.types.Object, list[bpy.types.Object]] = {}
    for obj in eligible:
        gk = _get_group_key(obj, col_obj_set)
        groups.setdefault(gk, []).append(obj)

    # 4. 构造临时 Float 缓冲图与纯局部 AmbientOcclusion -> Emission 烘焙材质
    tmp_img_name = f"_tmp_ao_{col_name}"
    old_tmp_img = bpy.data.images.get(tmp_img_name)
    if old_tmp_img is not None:
        bpy.data.images.remove(old_tmp_img)
    tmp_img = bpy.data.images.new(name=tmp_img_name, width=resolution, height=resolution, alpha=True, float_buffer=True)

    tmp_mat_name = f"_TmpBakeAO_{col_name}"
    old_tmp_mat = bpy.data.materials.get(tmp_mat_name)
    if old_tmp_mat is not None:
        bpy.data.materials.remove(old_tmp_mat)
    tmp_mat = bpy.data.materials.new(name=tmp_mat_name)
    tmp_mat.use_nodes = True
    nt = tmp_mat.node_tree
    nt.nodes.clear()
    ao_node = nt.nodes.new("ShaderNodeAmbientOcclusion")
    ao_node.samples = 12
    ao_node.inputs["Distance"].default_value = ao_distance
    em_node = nt.nodes.new("ShaderNodeEmission")
    out_node = nt.nodes.new("ShaderNodeOutputMaterial")
    tex_node = nt.nodes.new("ShaderNodeTexImage")
    tex_node.image = tmp_img
    nt.links.new(ao_node.outputs["AO"], em_node.inputs["Color"])
    nt.links.new(em_node.outputs["Emission"], out_node.inputs["Surface"])
    nt.nodes.active = tex_node

    # 备份原始材质槽与可见性状态
    orig_mats: dict[str, list[bpy.types.Material | None]] = {}
    orig_hide_render = {o.name: o.hide_render for o in bpy.data.objects}
    for obj in eligible:
        orig_mats[obj.name] = list(obj.data.materials)
        obj.data.materials.clear()
        obj.data.materials.append(tmp_mat)

    acc_ao = np.ones((resolution, resolution), dtype=np.float32)
    filled = np.zeros((resolution, resolution), dtype=bool)
    zero_buf = np.zeros(resolution * resolution * 4, dtype=np.float32)
    read_buf = np.empty(resolution * resolution * 4, dtype=np.float32)

    try:
        for grp_objs in groups.values():
            # 每组烘焙前显式清零含 alpha=0，配合 use_clear=False + margin=0，避免 Blender 清成 (0,0,0,1) 覆盖已烘焙岛
            tmp_img.pixels.foreach_set(zero_buf)
            for o in bpy.data.objects:
                o.hide_render = True
            bpy.ops.object.select_all(action="DESELECT")
            for o in grp_objs:
                o.hide_render = False
                o.select_set(True)
            bpy.context.view_layer.objects.active = grp_objs[0]
            bpy.ops.object.bake(type="EMIT", use_clear=False, margin=0)

            tmp_img.pixels.foreach_get(read_buf)
            px = read_buf.reshape(resolution, resolution, 4)
            mask = px[:, :, 3] > 0.5
            acc_ao[mask] = px[mask, 0]
            filled[mask] = True
    finally:
        # 无论是否异常都恢复全部对象可见性与原始材质槽
        for o in bpy.data.objects:
            if o.name in orig_hide_render:
                o.hide_render = orig_hide_render[o.name]
        for obj in eligible:
            obj.data.materials.clear()
            for m in orig_mats[obj.name]:
                obj.data.materials.append(m)

    # 5. UV 岛外无串色 5 轮邻域外扩 + 雕塑化 ORM 通道合成
    acc_ao = _dilate_unfilled(acc_ao, filled, passes=5)
    ao_s = np.clip(0.22 + 0.78 * np.power(np.clip(acc_ao, 0.0, 1.0), 1.35), 0.22, 1.0)
    rough_mult = np.clip(0.78 + 0.28 * (1.0 - ao_s), 0.78, 1.0)
    b_chan = np.ones_like(ao_s)
    orm_bottom_up = np.stack([ao_s, rough_mult, b_chan], axis=-1)
    # make_packed_image 内部执行 flipud，此处先翻转为 top-left 约定以保证 PNG 与 UVMap_AO V 轴 1:1 对齐
    orm_u8 = np.clip(np.flipud(orm_bottom_up) * 255.0, 0, 255).astype(np.uint8)
    orm_img = make_packed_image(f"BakedORM_{col_name}", orm_u8, colorspace="Non-Color")

    # 6. 为集合内合格材质独立克隆并挂接 BakedORM（TEXCOORD_1）
    mat_cache: dict[str, bpy.types.Material] = {}
    for obj in eligible:
        for slot_idx, mat in enumerate(obj.data.materials):
            if _is_skip_mat(mat):
                continue
            obj.data.materials[slot_idx] = _wire_baked_orm_material(mat, col_name, orm_img, mat_cache)
        # 恢复 UV0 为 active / active_render，保证主纹理与法线仍采样 TEXCOORD_0
        uv0 = obj.data.uv_layers.get(uv0_names[obj.name])
        if uv0 is not None:
            obj.data.uv_layers.active = uv0
            uv0.active_render = True

    # 清理临时资源
    bpy.data.materials.remove(tmp_mat)
    bpy.data.images.remove(tmp_img)

    elapsed = time.perf_counter() - t0
    ao_mean = float(ao_s[filled].mean()) if filled.any() else 1.0
    ao_min = float(ao_s[filled].min()) if filled.any() else 1.0
    coverage = float(filled.mean()) * 100.0
    print(
        f"[AO烘焙] 完成 col={col_name} device={device} res={resolution} groups={len(groups)} "
        f"meshes={len(eligible)} coverage={coverage:.1f}% aoMin={ao_min:.2f} aoMean={ao_mean:.2f} sec={elapsed:.2f}"
    )
    return orm_img
