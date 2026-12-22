"""
模块职责：在独立无头 Blender 5.2.2 进程中，严格参照 sources/hero_assets_ref.jpg
精细化建模全部 6 大英雄资产 + 广场通用道具，保存 .blend 工程、导出 7 个内嵌贴图 .glb，
并渲染暖米色摄影棚 3×2 对比图与 03 号小屋剖面特写。

运行方式（绝不干扰用户正在运行的 live Blender 窗口）：
  & "D:\Softwares\Blender\blender.exe" --background --python blender/build_hero_assets.py
"""
import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Matrix

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
MODELS_DIR = os.path.join(PROJECT_ROOT, "assets", "models")
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from common_materials import (
    build_material_library,
    ensure_collection,
    link_to,
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
    apply_unit_box_uv,
    _box_project_uv,
    _finish_mesh,
    export_collection_glb,
)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


# ==================== 通用精细雕塑几何助手 ====================

def create_scalloped_tree_tier(name, radius, height, lobes, inner_ratio, loc, rot_z, mat, col, parent, droop=0.08):
    """创建带柔滑下垂弧度与花瓣折痕的羊毛毡圣诞树裙层（对齐参考图圆润 7 层圣诞树）。"""
    bm = bmesh.new()
    rings = 4
    count = lobes * 2
    ring_verts = []
    for ri in range(rings):
        t = ri / (rings - 1)  # 0=顶, 1=底
        r_base = lerp(radius * 0.14, radius, t ** 0.92)
        z_base = lerp(height * 0.5, -height * 0.5, t)
        verts = []
        for i in range(count):
            a = (i / count) * math.pi * 2.0
            is_outer = (i % 2 == 0)
            wave = 1.0 if is_outer else inner_ratio
            r = r_base * lerp(0.92, wave, t)
            z = z_base + (-droop if is_outer else droop * 0.65) * (t ** 1.4)
            verts.append(bm.verts.new((math.cos(a) * r, math.sin(a) * r, z)))
        ring_verts.append(verts)

    for ri in range(rings - 1):
        for i in range(count):
            ni = (i + 1) % count
            bm.faces.new((ring_verts[ri][i], ring_verts[ri + 1][i], ring_verts[ri + 1][ni], ring_verts[ri][ni]))

    top_c = bm.verts.new((0, 0, height * 0.52))
    bot_c = bm.verts.new((0, 0, -height * 0.42))
    for i in range(count):
        ni = (i + 1) % count
        bm.faces.new((top_c, ring_verts[0][i], ring_verts[0][ni]))
        bm.faces.new((bot_c, ring_verts[-1][ni], ring_verts[-1][i]))

    _box_project_uv(bm, 0.8)
    return _finish_mesh(name, bm, loc, (0, 0, rot_z), mat, col, parent, smooth=True)


def create_star_mesh(name, outer_r, inner_r, depth, points, loc, rot, mat, col, parent):
    """创建立体鼓面双面尖角星（比平切挤出更具雕塑光泽）。"""
    bm = bmesh.new()
    n = points * 2
    rim = []
    for i in range(n):
        a = (i / n) * math.pi * 2.0 + math.pi * 0.5
        r = outer_r if i % 2 == 0 else inner_r
        rim.append(bm.verts.new((math.cos(a) * r, 0.0, math.sin(a) * r)))
    front = bm.verts.new((0.0, -depth * 0.55, 0.0))
    back = bm.verts.new((0.0, depth * 0.55, 0.0))
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((front, rim[ni], rim[i]))
        bm.faces.new((back, rim[i], rim[ni]))
    _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=False)


def create_gable_prism(name, width, depth, height, loc, mat, col, parent):
    """沿 X 轴延伸的双坡三角山墙棱柱（正面朝 -Y/+Y）。"""
    bm = bmesh.new()
    hw, hd = width * 0.5, depth * 0.5
    v_fl = bm.verts.new((-hw, -hd, 0))
    v_bl = bm.verts.new((-hw, hd, 0))
    v_tl = bm.verts.new((-hw, 0, height))
    v_fr = bm.verts.new((hw, -hd, 0))
    v_br = bm.verts.new((hw, hd, 0))
    v_tr = bm.verts.new((hw, 0, height))
    bm.faces.new((v_fl, v_tl, v_bl))
    bm.faces.new((v_fr, v_br, v_tr))
    bm.faces.new((v_fl, v_fr, v_tr, v_tl))
    bm.faces.new((v_br, v_bl, v_tl, v_tr))
    bm.faces.new((v_fl, v_bl, v_br, v_fr))
    apply_unit_box_uv(bm, (width, depth, height))
    return _finish_mesh(name, bm, loc, (0, 0, 0), mat, col, parent, smooth=False)


def create_snow_blanket_slope(name, width, slope_len, thick, loc, rot, mat, col, parent, seed_phase=0.0):
    """创建下缘带自然波浪垂滴厚雪感的雕塑屋顶雪毯。"""
    bm = bmesh.new()
    nx, ny = 14, 6
    verts_top = []
    verts_bot = []
    for iy in range(ny):
        ty = iy / (ny - 1)  # 0=下沿檐口, 1=屋脊
        row_t = []
        row_b = []
        for ix in range(nx):
            tx = ix / (nx - 1)
            x = (tx - 0.5) * width
            # 下沿自然起伏波浪曲线
            scallop = math.sin(tx * math.pi * 5.0 + seed_phase) * 0.045 + math.cos(tx * math.pi * 9.0) * 0.02
            y = lerp(-slope_len * 0.5 + scallop, slope_len * 0.5, ty)
            # 边缘柔和圆鼓收边，中间厚实
            edge_x = math.sin(tx * math.pi) ** 0.45
            edge_y = math.sin(ty * math.pi) ** 0.35
            h = thick * (0.42 + 0.72 * edge_x * edge_y)
            if ty < 0.22:
                h += 0.028 * (1.0 - ty / 0.22)  # 檐口微厚雪唇
            row_t.append(bm.verts.new((x, y, h)))
            row_b.append(bm.verts.new((x, y, 0.0)))
        verts_top.append(row_t)
        verts_bot.append(row_b)

    for iy in range(ny - 1):
        for ix in range(nx - 1):
            bm.faces.new((verts_top[iy][ix], verts_top[iy][ix + 1], verts_top[iy + 1][ix + 1], verts_top[iy + 1][ix]))
            bm.faces.new((verts_bot[iy][ix], verts_bot[iy + 1][ix], verts_bot[iy + 1][ix + 1], verts_bot[iy][ix + 1]))
    # 封四周边缘形成完整封闭水密雪块
    for ix in range(nx - 1):
        bm.faces.new((verts_bot[0][ix], verts_bot[0][ix + 1], verts_top[0][ix + 1], verts_top[0][ix]))
        bm.faces.new((verts_top[-1][ix], verts_top[-1][ix + 1], verts_bot[-1][ix + 1], verts_bot[-1][ix]))
    for iy in range(ny - 1):
        bm.faces.new((verts_bot[iy][0], verts_top[iy][0], verts_top[iy + 1][0], verts_bot[iy + 1][0]))
        bm.faces.new((verts_top[iy][-1], verts_bot[iy][-1], verts_bot[iy + 1][-1], verts_top[iy + 1][-1]))

    _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=True)


def create_felt_person(name, coat_mat, scarf_mat, hat_mat, skin_mat, iron_mat, snow_mat, col, parent=None, is_skater=False, pose_idx=0):
    """参考图同款精致羊毛毡村民/滑冰小人（针织帽绒球、立体围巾垂尾、小靴/冰刀）。"""
    root = make_empty(name, (0, 0, 0), col, parent)
    # 腿部（滑冰者单腿后蹬微抬动态）
    l_rot = (-0.28, 0, 0) if is_skater else (0, 0, 0)
    r_rot = (0.42, 0, 0) if is_skater else (0, 0, 0)
    for side, sname, rx in [(-0.045, "L", l_rot), (0.045, "R", r_rot)]:
        y_off = 0.045 if (is_skater and sname == "R") else 0.0
        leg = add_beveled_box(f"{name}_Leg_{sname}", (0.052, 0.056, 0.16), (side, y_off, 0.09), rx, iron_mat, col, root, bevel=0.015, segs=1)
        if is_skater:
            add_beveled_box(f"{name}_Blade_{sname}", (0.016, 0.17, 0.024), (0, -0.02, -0.088), (0, 0, 0), snow_mat, col, leg, bevel=0.005, segs=1)
        else:
            add_sphere(f"{name}_Boot_{sname}", 0.036, (0, -0.02, -0.075), (0.95, 1.25, 0.72), (0, 0, 0), iron_mat, col, leg, 8, 6)

    # 圆润毛毡大衣裙摆
    add_cyl(f"{name}_Coat", 0.135, 0.072, 0.34, 14, (0, 0, 0.28), (0, 0, 0), coat_mat, col, root)
    add_torus(f"{name}_CoatHem", 0.128, 0.02, 14, 6, (0, 0, 0.13), (0, 0, 0), snow_mat, col, root)

    # 双臂张开保持平衡
    arm_tilt = 0.72 if is_skater else 0.38
    for side, sname, rz in [(-0.125, "L", arm_tilt), (0.125, "R", -arm_tilt)]:
        add_cyl(f"{name}_Arm_{sname}", 0.032, 0.028, 0.19, 8, (side, -0.02 if is_skater else 0.0, 0.34), (0.35 if is_skater else 0.0, rz, 0), coat_mat, col, root)
        mitten_x = side + (-0.055 if side < 0 else 0.055) * (0.9 if is_skater else 0.5)
        add_sphere(f"{name}_Mitten_{sname}", 0.028, (mitten_x, -0.03 if is_skater else 0.0, 0.27 if not is_skater else 0.31), (1, 1, 1), (0, 0, 0), scarf_mat, col, root, 8, 6)

    # 圆脸 + 围巾 + 飘尾
    add_sphere(f"{name}_Head", 0.092, (0, 0, 0.51), (1, 1, 0.96), (0, 0, 0), skin_mat, col, root, 14, 10)
    add_torus(f"{name}_Scarf", 0.088, 0.026, 14, 8, (0, 0, 0.44), (0, 0, 0), scarf_mat, col, root)
    tail_y = 0.1 if is_skater else 0.06
    add_beveled_box(f"{name}_ScarfTail", (0.044, 0.16 if is_skater else 0.12, 0.022), (0.06, tail_y, 0.4), (0.45 if is_skater else 0.2, 0, -0.25), scarf_mat, col, root, bevel=0.008, segs=1)

    # 针织毛线帽 + 白绒滚边 + 绒球
    add_sphere(f"{name}_Hat", 0.095, (0, 0.01, 0.56), (1.02, 1.04, 0.9), (-0.12, 0, 0), hat_mat, col, root, 12, 8)
    add_torus(f"{name}_HatBrim", 0.092, 0.022, 14, 8, (0, 0.005, 0.535), (-0.12, 0, 0), snow_mat, col, root)
    add_sphere(f"{name}_Pom", 0.036, (0, 0.04, 0.65), (1, 1, 1), (0, 0, 0), snow_mat, col, root, 10, 8)
    if is_skater and pose_idx % 2 == 1:
        root.rotation_euler = (0.08, -0.1, 0)
    return root


# ==================== 1. 圣诞树 (Hero_Tree) ====================

def build_hero_tree(mats: dict) -> bpy.types.Collection:
    col = ensure_collection("Hero_Tree")
    root = make_empty("Tree_Root", (0, 0, 0), col)
    spin = make_empty("Tree_SpinGroup", (0, 0, 0), col, root)

    # 粗实微收树干
    add_cyl("Tree_Trunk", 0.34, 0.22, 0.72, 12, (0, 0, 0.36), (0, 0, 0), mats["wood_dark_tex"], col, spin)

    # 7 层圆润波浪雪边毛毡树冠（完全对齐参考图左上格 7 层造型）
    tiers = [
        (1.48, 0.94, 1.00, "felt_green"),
        (1.30, 0.88, 1.50, "felt_green_light"),
        (1.12, 0.82, 1.98, "felt_green"),
        (0.94, 0.76, 2.44, "felt_green_light"),
        (0.76, 0.70, 2.88, "felt_green"),
        (0.58, 0.64, 3.28, "felt_green_light"),
        (0.40, 0.56, 3.64, "felt_green"),
    ]
    for i, (r, h, z, mk) in enumerate(tiers):
        create_scalloped_tree_tier(
            f"Tree_Tier_{i}", r, h, 14, 0.76, (0, 0, z), i * 0.23, mats[mk], col, spin, droop=0.075
        )
        # 白色雪边波浪镶边裙
        create_scalloped_tree_tier(
            f"Tree_SnowEdge_{i}", r + 0.032, 0.16, 14, 0.78, (0, 0, z - h * 0.45), i * 0.23, mats["snow"], col, spin, droop=0.045
        )

    # 144 颗 3D 金属螺旋垂坠金珠链（真实颗颗立体圆珠）
    bead_count = 144
    for i in range(bead_count):
        t = i / (bead_count - 1)
        a = t * math.pi * 9.6
        sag = math.sin(a * 3.5) * 0.055
        z = 0.72 + t * 2.98 + sag
        r = lerp(1.44, 0.30, t) + 0.045
        br = lerp(0.042, 0.026, t)
        add_sphere(f"Tree_Bead_{i}", br, (math.cos(a) * r, math.sin(a) * r, z), (1, 1, 1), (0, 0, 0), mats["gold"], col, spin, 8, 6)

    # 22 颗带金帽红/金圣诞球
    for i in range(22):
        t = (i + 0.35) / 22.0
        a = i * 2.24
        z = 0.84 + t * 2.58
        r = lerp(1.36, 0.40, t) + 0.02
        bmat = mats["crimson"] if i % 2 == 0 else mats["gold"]
        ball = add_sphere(f"Tree_Bauble_{i}", 0.095, (math.cos(a) * r, math.sin(a) * r, z), (1, 1, 1), (0, 0, 0), bmat, col, spin, 12, 8)
        add_cyl(f"Tree_BaubleCap_{i}", 0.032, 0.032, 0.04, 6, (0, 0, 0.096), (0, 0, 0), mats["brass"], col, ball)

    # 36 颗发光呼吸彩灯珠（命名 Tree_FairyBulb_* 供 Three.js 识别夜光呼吸动画）
    bulb_mats = [mats["bulb_warm"], mats["bulb_red"], mats["bulb_ice"], mats["bulb_warm"]]
    for i in range(36):
        t = i / 35.0
        a = t * math.pi * 9.0 + 0.55
        z = 0.74 + t * 2.98
        r = lerp(1.40, 0.28, t) + 0.04
        add_sphere(f"Tree_FairyBulb_{i}", 0.056, (math.cos(a) * r, math.sin(a) * r, z), (1, 1, 1), (0, 0, 0), bulb_mats[i % 4], col, spin, 8, 6)

    # 树顶雪帽 + 双层 8 芒立体雕塑烫金伯利恒顶星
    add_cyl("Tree_TopSnow", 0.24, 0.04, 0.26, 12, (0, 0, 3.88), (0, 0, 0), mats["snow"], col, spin)
    star_grp = make_empty("Tree_Star", (0, 0, 4.24), col, spin)
    create_star_mesh("Tree_Star_Outer", 0.42, 0.16, 0.16, 8, (0, 0, 0), (0, 0, 0), mats["gold"], col, star_grp)
    create_star_mesh("Tree_Star_Inner", 0.30, 0.11, 0.22, 4, (0, 0, 0), (0, math.pi / 4, 0), mats["gold"], col, star_grp)
    return col


# ==================== 1B. 通用广场道具 (Hero_Props) ====================

def build_hero_props(mats: dict) -> bpy.types.Collection:
    col = ensure_collection("Hero_Props")

    # 板条木长椅 Prop_Bench（参考图圣诞树两侧）
    bench = make_empty("Prop_Bench", (0, 0, 0), col)
    for sy in [-0.065, 0.065]:
        add_beveled_box(f"Bench_Seat_{sy:.2f}", (0.68, 0.10, 0.04), (0, sy, 0.16), (0, 0, 0), mats["wood_plank"], col, bench, bevel=0.012, segs=2)
    for bz in [0.25, 0.34]:
        add_beveled_box(f"Bench_Back_{bz:.2f}", (0.68, 0.036, 0.055), (0, 0.105, bz), (0.14, 0, 0), mats["wood_plank"], col, bench, bevel=0.01, segs=1)
    for lx in [-0.28, 0.28]:
        add_beveled_box(f"Bench_Leg_{lx:.2f}", (0.05, 0.22, 0.18), (lx, 0, 0.09), (0, 0, 0), mats["wood_dark"], col, bench, bevel=0.012, segs=1)
        add_beveled_box(f"Bench_Arm_{lx:.2f}", (0.048, 0.22, 0.038), (lx, 0, 0.24), (0, 0, 0), mats["wood_dark"], col, bench, bevel=0.01, segs=1)
        add_beveled_box(f"Bench_Post_{lx:.2f}", (0.042, 0.042, 0.24), (lx, 0.105, 0.26), (0.14, 0, 0), mats["wood_dark"], col, bench, bevel=0.01, segs=1)

    # 3 款丝带立体蝴蝶结礼盒 Prop_Gift_0..2
    gift_specs = [
        (0.24, 0.22, 0.20, "crimson", "gold"),
        (0.20, 0.20, 0.28, "kraft", "crimson"),
        (0.26, 0.24, 0.18, "felt_green", "gold"),
    ]
    for i, (gx, gy, gz, bm, rm) in enumerate(gift_specs):
        g = make_empty(f"Prop_Gift_{i}", (0, 0, 0), col)
        add_beveled_box(f"Gift_{i}_Body", (gx, gy, gz), (0, 0, gz * 0.5), (0, 0, 0), mats[bm], col, g, bevel=0.018, segs=2)
        add_beveled_box(f"Gift_{i}_Lid", (gx + 0.024, gy + 0.024, 0.045), (0, 0, gz - 0.01), (0, 0, 0), mats[bm], col, g, bevel=0.012, segs=1)
        add_beveled_box(f"Gift_{i}_RibX", (gx + 0.032, 0.038, gz + 0.024), (0, 0, gz * 0.5 + 0.004), (0, 0, 0), mats[rm], col, g, bevel=0.006, segs=1)
        add_beveled_box(f"Gift_{i}_RibY", (0.038, gy + 0.032, gz + 0.024), (0, 0, gz * 0.5 + 0.004), (0, 0, 0), mats[rm], col, g, bevel=0.006, segs=1)
        for sx in [-0.042, 0.042]:
            add_torus(f"Gift_{i}_Bow_{sx:.2f}", 0.04, 0.014, 12, 6, (sx, 0, gz + 0.036), (math.pi * 0.5, 0, 0), mats[rm], col, g)

    # 六角玻璃提灯铁艺复古路灯 Prop_Lamp
    lamp = make_empty("Prop_Lamp", (0, 0, 0), col)
    add_cyl("Lamp_Base", 0.11, 0.072, 0.14, 6, (0, 0, 0.07), (0, 0, 0), mats["iron"], col, lamp)
    add_cyl("Lamp_Collar", 0.07, 0.05, 0.09, 6, (0, 0, 0.18), (0, 0, 0), mats["iron"], col, lamp)
    add_cyl("Lamp_Pole", 0.04, 0.028, 0.88, 6, (0, 0, 0.62), (0, 0, 0), mats["iron"], col, lamp)
    add_cyl("Lamp_Tray", 0.06, 0.12, 0.05, 6, (0, 0, 1.05), (0, 0, 0), mats["iron"], col, lamp)
    add_cyl("Lamp_Glass", 0.08, 0.10, 0.18, 6, (0, 0, 1.16), (0, 0, 0), mats["bulb_warm"], col, lamp)
    for i in range(6):
        a = (i / 6) * math.pi * 2
        add_beveled_box(f"Lamp_Rib_{i}", (0.014, 0.014, 0.2), (math.cos(a) * 0.095, math.sin(a) * 0.095, 1.16), (0, 0, a), mats["iron"], col, lamp, bevel=0.003, segs=1)
    add_cyl("Lamp_Cap", 0.155, 0.01, 0.12, 6, (0, 0, 1.30), (0, 0, 0), mats["iron"], col, lamp)
    add_sphere("Lamp_Finial", 0.025, (0, 0, 1.38), (1, 1, 1), (0, 0, 0), mats["brass"], col, lamp, 8, 6)
    return col


# ==================== 2. 都铎半木筋暖心小屋 (Hero_Cottage) ====================

def build_hero_cottage(mats: dict) -> bpy.types.Collection:
    """严格对齐参考图中上格：外部完整都铎木筋石基小屋 + 可掀顶双坡屋顶 + 完整温馨壁炉内景。"""
    col = ensure_collection("Hero_Cottage")
    root = make_empty("Cottage_Root", (0, 0, 0), col)
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20

    # 1. 砌石地基 + 立体拐角石块凸起 + 双级前石阶
    add_beveled_box("Cottage_Plinth", (W + 0.16, D + 0.16, base_z), (0, 0, base_z * 0.5), (0, 0, 0), mats["stone"], col, root, bevel=0.03, segs=2)
    add_beveled_box("Cottage_Step_Low", (0.58, 0.24, 0.075), (0, -D * 0.5 - 0.13, 0.038), (0, 0, 0), mats["stone"], col, root, bevel=0.018, segs=2)
    add_beveled_box("Cottage_Step_Top", (0.50, 0.17, 0.09), (0, -D * 0.5 - 0.08, 0.115), (0, 0, 0), mats["stone"], col, root, bevel=0.018, segs=2)
    for sx in [-1, 1]:
        for sy in [-1, 1]:
            for row in range(2):
                add_beveled_box(
                    f"Cottage_Quoin_{sx}_{sy}_{row}",
                    (0.11, 0.11, 0.08),
                    (sx * (W * 0.5 + 0.06), sy * (D * 0.5 + 0.06), 0.055 + row * 0.09),
                    (0, 0, 0), mats["stone"], col, root, bevel=0.014, segs=1,
                )

    # 2. 空心四壁 + 木地板（方便 03 主屋掀顶展示全套室内景，闭合时同样严丝合缝）
    wt = 0.11
    add_beveled_box("Cottage_Wall_F", (W, wt, H), (0, -D * 0.5 + wt * 0.5, base_z + H * 0.5), (0, 0, 0), mats["tudor"], col, root, bevel=0.02, segs=2)
    add_beveled_box("Cottage_Wall_B", (W, wt, H), (0, D * 0.5 - wt * 0.5, base_z + H * 0.5), (0, 0, 0), mats["tudor"], col, root, bevel=0.02, segs=2)
    add_beveled_box("Cottage_Wall_L", (wt, D - wt * 2, H), (-W * 0.5 + wt * 0.5, 0, base_z + H * 0.5), (0, 0, 0), mats["tudor"], col, root, bevel=0.02, segs=2)
    add_beveled_box("Cottage_Wall_R", (wt, D - wt * 2, H), (W * 0.5 - wt * 0.5, 0, base_z + H * 0.5), (0, 0, 0), mats["tudor"], col, root, bevel=0.02, segs=2)
    add_beveled_box("Cottage_Floor", (W - 0.1, D - 0.1, 0.06), (0, 0, base_z + 0.03), (0, 0, 0), mats["wood_plank"], col, root, bevel=0.01, segs=1)

    # 3. 3D 半木筋外框（四角立柱 + 腰梁 + 山墙人字斜撑）
    for cx in [-W * 0.5, W * 0.5]:
        for cy in [-D * 0.5, D * 0.5]:
            add_beveled_box(f"Cottage_CornerPost_{cx:.1f}_{cy:.1f}", (0.105, 0.105, H + 0.04), (cx, cy, base_z + H * 0.5), (0, 0, 0), mats["wood_dark"], col, root, bevel=0.016, segs=1)
    for cy in [-D * 0.5 - 0.01, D * 0.5 + 0.01]:
        add_beveled_box(f"Cottage_TopBeam_{cy:.1f}", (W + 0.06, 0.08, 0.072), (0, cy, base_z + H - 0.03), (0, 0, 0), mats["wood_dark"], col, root, bevel=0.012, segs=1)
        add_beveled_box(f"Cottage_MidBeam_{cy:.1f}", (W + 0.06, 0.07, 0.056), (0, cy, base_z + 0.28), (0, 0, 0), mats["wood_dark"], col, root, bevel=0.01, segs=1)
    add_beveled_box("Cottage_LowTrim", (W + 0.07, D + 0.07, 0.055), (0, 0, base_z + 0.028), (0, 0, 0), mats["wood_dark"], col, root, bevel=0.012, segs=1)
    for sx in [-1, 1]:
        add_beveled_box(f"Cottage_SidePost_{sx}", (0.055, 0.06, H), (sx * (W * 0.5 + 0.016), 0, base_z + H * 0.5), (0, 0, 0), mats["wood_dark"], col, root, bevel=0.01, segs=1)
        for tilt, sy in [(-0.46, 0.34), (0.46, -0.34)]:
            add_beveled_box(f"Cottage_Diag_{sx}_{sy}", (0.048, 0.048, 0.88), (sx * (W * 0.5 + 0.016), sy, base_z + H * 0.54), (tilt, 0, 0), mats["wood_dark"], col, root, bevel=0.008, segs=1)

    # 4. 正面木门 + 积雪雨棚 + 双托架 + 针叶圣诞花环 + 门灯
    door_y = -D * 0.5 - 0.025
    add_beveled_box("Cottage_DoorFrame", (0.46, 0.065, 0.65), (0, door_y, base_z + 0.325), (0, 0, 0), mats["wood_dark"], col, root, bevel=0.02, segs=1)
    add_beveled_box("Cottage_Door", (0.36, 0.06, 0.56), (0, door_y - 0.014, base_z + 0.295), (0, 0, 0), mats["wood_plank"], col, root, bevel=0.018, segs=1)
    add_sphere("Cottage_DoorKnob", 0.026, (0.11, door_y - 0.052, base_z + 0.28), (1, 1, 1), (0, 0, 0), mats["gold"], col, root, 8, 6)
    add_beveled_box("Cottage_HoodWood", (0.58, 0.24, 0.055), (0, door_y - 0.085, base_z + 0.66), (0.24, 0, 0), mats["shingle"], col, root, bevel=0.014, segs=1)
    create_snow_blanket_slope("Cottage_HoodSnow", 0.56, 0.22, 0.065, (0, door_y - 0.08, base_z + 0.69), (0.24, 0, 0), mats["snow"], col, root, 0.6)
    for bx in [-0.22, 0.22]:
        add_beveled_box(f"Cottage_HoodBrace_{bx}", (0.04, 0.04, 0.16), (bx, door_y - 0.05, base_z + 0.59), (-0.6, 0, 0), mats["wood_dark"], col, root, bevel=0.008, segs=1)
    add_torus("Cottage_Wreath", 0.095, 0.032, 14, 8, (0, door_y - 0.055, base_z + 0.44), (math.pi * 0.5, 0, 0), mats["felt_green"], col, root)
    add_beveled_box("Cottage_WreathBow", (0.09, 0.032, 0.055), (0, door_y - 0.072, base_z + 0.525), (0, 0, 0), mats["crimson"], col, root, bevel=0.01, segs=1)
    add_sphere("Cottage_PorchLamp", 0.045, (0.28, door_y - 0.068, base_z + 0.56), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, root, 10, 8)

    # 5. 四面精细暖光窗（白框 + 十字木棂 + 墨绿百叶窗 + 积雪窗台 + V2 冬青红果木花箱）
    def add_window(name, loc, rot_z, with_box=False):
        wg = make_empty(name, loc, col, root)
        wg.rotation_euler = (0, 0, rot_z)
        add_beveled_box(f"{name}_Frame", (0.40, 0.04, 0.40), (0, 0, 0), (0, 0, 0), mats["snow"], col, wg, bevel=0.014, segs=1)
        add_beveled_box(f"{name}_Pane", (0.31, 0.018, 0.31), (0, -0.018, 0), (0, 0, 0), mats["window_glow"], col, wg, bevel=0.002, segs=1)
        add_beveled_box(f"{name}_BarH", (0.32, 0.026, 0.026), (0, -0.028, 0), (0, 0, 0), mats["wood_dark"], col, wg, bevel=0.005, segs=1)
        add_beveled_box(f"{name}_BarV", (0.026, 0.026, 0.32), (0, -0.028, 0), (0, 0, 0), mats["wood_dark"], col, wg, bevel=0.005, segs=1)
        add_beveled_box(f"{name}_Sill", (0.48, 0.12, 0.072), (0, -0.036, -0.20), (0, 0, 0), mats["snow"], col, wg, bevel=0.022, segs=2)
        for sx in [-0.24, 0.24]:
            add_beveled_box(f"{name}_Shutter_{sx}", (0.092, 0.034, 0.36), (sx, -0.016, 0), (0, 0, 0), mats["felt_green"], col, wg, bevel=0.01, segs=1)
        if with_box:
            # 窗下木花箱 + 冬青绿叶团 + 绯红浆果（对齐 V2 参考图左上格）
            add_beveled_box(f"{name}_Planter", (0.36, 0.10, 0.09), (0, -0.065, -0.275), (0, 0, 0), mats["wood_dark"], col, wg, bevel=0.012, segs=1)
            for bx in [-0.12, -0.04, 0.04, 0.12]:
                add_sphere(f"{name}_Holly_{bx:.2f}", 0.045, (bx, -0.065, -0.22), (1.15, 0.9, 0.72), (0, 0, 0), mats["felt_green"], col, wg, 8, 6)
            for rx in [-0.09, 0.0, 0.09]:
                add_sphere(f"{name}_Berry_{rx:.2f}", 0.02, (rx, -0.095, -0.215), (1, 1, 1), (0, 0, 0), mats["crimson"], col, wg, 6, 5)

    add_window("Cottage_Win_FL", (-0.54, -D * 0.5 - 0.016, base_z + 0.56), 0, with_box=True)
    add_window("Cottage_Win_FR", (0.54, -D * 0.5 - 0.016, base_z + 0.56), 0, with_box=True)
    add_window("Cottage_Win_R", (W * 0.5 + 0.016, 0, base_z + 0.56), math.pi * 0.5, with_box=True)
    add_window("Cottage_Win_L", (-W * 0.5 - 0.016, 0, base_z + 0.56), -math.pi * 0.5, with_box=False)

    # 墙侧迷你劈柴堆（改为沿墙纵向整齐码放于石地基边缘，杜绝横捅出墙外悬空）
    for li, (lx, lz) in enumerate([(-0.048, 0.044), (-0.01, 0.044), (-0.03, 0.11)]):
        add_cyl(f"Cottage_Firewood_{li}", 0.036, 0.036, 0.24, 8, (-W * 0.5 + lx, -0.34, base_z + lz), (math.pi * 0.5, 0, 0), mats["wood_dark_tex"], col, root)

    # 6. 完整温馨壁炉内景 (Cottage_Interior) — 对齐参考图中上格右侧剖面
    interior = make_empty("Cottage_Interior", (0, 0, base_z), col, root)
    # 编织同心圆地毯
    add_cyl("Int_Rug_Outer", 0.46, 0.46, 0.02, 24, (0.06, -0.10, 0.065), (0, 0, 0), mats["crimson"], col, interior)
    add_cyl("Int_Rug_Mid", 0.35, 0.35, 0.024, 24, (0.06, -0.10, 0.067), (0, 0, 0), mats["kraft"], col, interior)
    add_cyl("Int_Rug_In", 0.23, 0.23, 0.028, 24, (0.06, -0.10, 0.069), (0, 0, 0), mats["felt_green"], col, interior)

    # 红砖壁炉 + 柴火 + 双层火焰 + 壁炉架 + 3 只白绒红袜 + 2 支蜡烛
    fp_x, fp_y = -0.22, D * 0.5 - 0.23
    add_beveled_box("Int_Hearth", (0.56, 0.26, 0.62), (fp_x, fp_y, 0.34), (0, 0, 0), mats["brick"], col, interior, bevel=0.025, segs=2)
    add_beveled_box("Int_Mantel", (0.68, 0.32, 0.075), (fp_x, fp_y - 0.01, 0.67), (0, 0, 0), mats["wood_dark"], col, interior, bevel=0.018, segs=2)
    add_beveled_box("Int_Firebox", (0.30, 0.08, 0.24), (fp_x, fp_y - 0.11, 0.20), (0, 0, 0), mats["firebox"], col, interior, bevel=0.015, segs=1)
    add_cyl("Int_FireLog", 0.036, 0.036, 0.22, 8, (fp_x, fp_y - 0.13, 0.13), (0, math.pi * 0.5, 0), mats["wood_dark"], col, interior)
    flame = make_empty("Cottage_Flame", (fp_x, fp_y - 0.13, 0.18), col, interior)
    add_cyl("Flame_Outer", 0.105, 0.012, 0.24, 10, (0, 0, 0.08), (0, 0, 0), mats["flame_outer"], col, flame)
    add_cyl("Flame_Inner", 0.062, 0.008, 0.16, 8, (0, -0.01, 0.06), (0, 0, 0), mats["flame_inner"], col, flame)
    for sx in [-0.18, 0.0, 0.18]:
        add_beveled_box(f"Int_Sock_{sx}", (0.068, 0.044, 0.13), (fp_x + sx, fp_y - 0.15, 0.55), (0, 0, 0), mats["crimson"], col, interior, bevel=0.016, segs=1)
        add_beveled_box(f"Int_SockCuff_{sx}", (0.082, 0.052, 0.038), (fp_x + sx, fp_y - 0.15, 0.615), (0, 0, 0), mats["snow"], col, interior, bevel=0.012, segs=1)
    for cx in [-0.24, 0.24]:
        add_cyl(f"Int_Candle_{cx}", 0.024, 0.024, 0.11, 8, (fp_x + cx, fp_y, 0.76), (0, 0, 0), mats["snow"], col, interior)
        add_sphere(f"Int_CandleFlame_{cx}", 0.02, (fp_x + cx, fp_y, 0.83), (1, 1, 1.3), (0, 0, 0), mats["flame_inner"], col, interior, 8, 6)

    # 金框画廊（壁炉上方 1 幅 + 右墙 3 幅）
    def add_art(name, loc, rot_z, pw, ph, amat):
        ag = make_empty(name, loc, col, interior)
        ag.rotation_euler = (0, 0, rot_z)
        add_beveled_box(f"{name}_Frame", (pw, 0.028, ph), (0, 0, 0), (0, 0, 0), mats["gold"], col, ag, bevel=0.006, segs=1)
        add_beveled_box(f"{name}_Canvas", (pw - 0.055, 0.016, ph - 0.055), (0, -0.014, 0), (0, 0, 0), amat, col, ag, bevel=0.002, segs=1)

    add_art("Int_Art_Mantel", (fp_x, D * 0.5 - 0.125, 0.87), 0, 0.34, 0.22, mats["art_blue"])
    add_art("Int_Art_R1", (W * 0.5 - 0.125, 0.26, 0.72), math.pi * 0.5, 0.22, 0.18, mats["kraft"])
    add_art("Int_Art_R2", (W * 0.5 - 0.125, -0.04, 0.74), math.pi * 0.5, 0.20, 0.22, mats["art_green"])
    add_art("Int_Art_R3", (W * 0.5 - 0.125, -0.28, 0.54), math.pi * 0.5, 0.22, 0.16, mats["art_red"])

    # 右后角迷你挂灯室内圣诞树
    mt = make_empty("Int_MiniTree", (0.50, 0.34, 0.06), col, interior)
    add_cyl("Int_MT_Trunk", 0.045, 0.032, 0.12, 6, (0, 0, 0.06), (0, 0, 0), mats["wood_dark"], col, mt)
    create_scalloped_tree_tier("Int_MT_T1", 0.18, 0.26, 8, 0.76, (0, 0, 0.22), 0, mats["felt_green"], col, mt, 0.02)
    create_scalloped_tree_tier("Int_MT_T2", 0.13, 0.24, 8, 0.76, (0, 0, 0.38), 0.3, mats["felt_green_light"], col, mt, 0.02)
    create_star_mesh("Int_MT_Star", 0.055, 0.022, 0.03, 6, (0, 0, 0.53), (0, 0, 0), mats["gold"], col, mt)
    for k in range(5):
        a = (k / 5) * math.pi * 2
        add_sphere(f"Int_MT_Bulb_{k}", 0.022, (math.cos(a) * 0.11, math.sin(a) * 0.11, 0.25 + (k % 2) * 0.10), (1, 1, 1), (0, 0, 0), mats["bulb_warm"] if k % 2 == 0 else mats["bulb_red"], col, mt, 8, 6)

    # 圆润绯红扶手椅（含暖米抱枕）+ 小圆桌（2 个热可可杯 + 点心盘）
    chair = make_empty("Int_Armchair", (0.46, -0.16, 0.06), col, interior)
    chair.rotation_euler = (0, 0, -0.82)
    add_beveled_box("Chair_Seat", (0.32, 0.28, 0.16), (0, 0, 0.08), (0, 0, 0), mats["crimson"], col, chair, bevel=0.048, segs=2)
    add_beveled_box("Chair_Back", (0.32, 0.09, 0.30), (0, 0.095, 0.24), (0, 0, 0), mats["crimson"], col, chair, bevel=0.042, segs=2)
    add_beveled_box("Chair_Pillow", (0.16, 0.06, 0.12), (0, 0.02, 0.20), (-0.25, 0, 0), mats["kraft"], col, chair, bevel=0.024, segs=2)
    for ax in [-0.155, 0.155]:
        add_beveled_box(f"Chair_Arm_{ax}", (0.068, 0.26, 0.19), (ax, 0, 0.15), (0, 0, 0), mats["crimson"], col, chair, bevel=0.028, segs=2)

    add_cyl("Int_TableTop", 0.18, 0.18, 0.036, 16, (0.04, -0.14, 0.25), (0, 0, 0), mats["wood_plank"], col, interior)
    add_cyl("Int_TableLeg", 0.08, 0.055, 0.19, 10, (0.04, -0.14, 0.15), (0, 0, 0), mats["wood_dark"], col, interior)
    add_cyl("Int_Plate", 0.075, 0.065, 0.018, 12, (0.02, -0.12, 0.276), (0, 0, 0), mats["snow"], col, interior)
    for ci, (cx, cy) in enumerate([(-0.01, -0.11), (0.04, -0.14), (0.03, -0.09)]):
        add_cyl(f"Int_Cookie_{ci}", 0.018, 0.018, 0.012, 8, (cx, cy, 0.29), (0, 0, 0), mats["wood_warm"], col, interior)
    add_cyl("Int_Mug1", 0.032, 0.036, 0.065, 10, (0.12, -0.16, 0.296), (0, 0, 0), mats["crimson"], col, interior)
    add_cyl("Int_Mug2", 0.032, 0.036, 0.065, 10, (-0.04, -0.20, 0.296), (0, 0, 0), mats["snow"], col, interior)
    # 扶手椅旁迷你复古落地暖灯（对齐 V2 参考图）
    add_cyl("Int_FloorLampBase", 0.065, 0.05, 0.03, 10, (0.64, -0.44, 0.075), (0, 0, 0), mats["brass"], col, interior)
    add_cyl("Int_FloorLampPole", 0.012, 0.012, 0.56, 8, (0.64, -0.44, 0.36), (0, 0, 0), mats["brass"], col, interior)
    add_cyl("Int_FloorLampShade", 0.09, 0.048, 0.12, 12, (0.64, -0.44, 0.66), (0, 0, 0), mats["bulb_warm"], col, interior)

    # 室内后墙暖光小灯串
    for b in range(-3, 4):
        add_sphere(f"Int_StringBulb_{b}", 0.026, (b * 0.21, D * 0.5 - 0.145, 0.96 - math.cos(b * 0.45) * 0.04), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, interior, 8, 6)

    # 7. 双层鱼鳞木瓦屋顶 + 可掀顶铰链节点 Cottage_RoofPivot
    # 轴心精确在后墙顶沿 (0, +D/2, base_z + H) -> 导出 Three.js 后为 (0, base_z + H, -D/2)
    roof_pivot = make_empty("Cottage_RoofPivot", (0, D * 0.5, base_z + H), col, root)
    roof_local = make_empty("Cottage_RoofLocal", (0, -D * 0.5, 0), col, roof_pivot)

    # 两侧真实三角山墙（与墙体无缝合拢）
    for sx in [-1, 1]:
        create_gable_prism(f"Cottage_Gable_{sx}", 0.08, D, 0.72, (sx * (W * 0.5 - 0.04), 0, 0), mats["tudor"], col, roof_local)
        add_beveled_box(f"Cottage_GablePost_{sx}", (0.05, 0.05, 0.68), (sx * (W * 0.5 + 0.012), 0, 0.34), (0, 0, 0), mats["wood_dark"], col, roof_local, bevel=0.01, segs=1)
        add_beveled_box(f"Cottage_GableWin_{sx}", (0.03, 0.19, 0.21), (sx * (W * 0.5 + 0.022), 0, 0.30), (0, 0, 0), mats["window_glow"], col, roof_local, bevel=0.005, segs=1)

    # 掀顶可见室内 7 根深棕木椽
    for rx in range(-3, 4):
        for sign, ang in [(-1, 0.68), (1, -0.68)]:
            add_beveled_box(f"Cottage_Rafter_{rx}_{sign}", (0.055, 0.96, 0.055), (rx * 0.26, sign * 0.34, 0.38), (ang, 0, 0), mats["wood_dark"], col, roof_local, bevel=0.008, segs=1)

    # 下层双坡鱼鳞木瓦斜坡板
    slope_len = 1.20
    slope_ang = 0.70
    roof_w = W + 0.38
    add_beveled_box("Cottage_Shingle_F", (roof_w, slope_len, 0.075), (0, -0.44, 0.38), (slope_ang, 0, 0), mats["shingle"], col, roof_local, bevel=0.016, segs=2)
    add_beveled_box("Cottage_Shingle_B", (roof_w, slope_len, 0.075), (0, 0.44, 0.38), (-slope_ang, 0, 0), mats["shingle"], col, roof_local, bevel=0.016, segs=2)
    add_beveled_box("Cottage_RidgeBeam", (roof_w + 0.04, 0.095, 0.09), (0, 0, 0.76), (0, 0, 0), mats["wood_dark"], col, roof_local, bevel=0.018, segs=1)

    # 上层波浪雕塑厚雪毯（精确贴合木瓦外表面，覆盖上 70% 露出暖深棕木瓦檐口）
    create_snow_blanket_slope("Cottage_Snow_F", roof_w + 0.02, 0.84, 0.088, (0, -0.35, 0.50), (slope_ang, 0, 0), mats["snow"], col, roof_local, 0.2)
    create_snow_blanket_slope("Cottage_Snow_B", roof_w + 0.02, 0.84, 0.088, (0, 0.35, 0.50), (-slope_ang, 0, 0), mats["snow"], col, roof_local, 1.8)
    add_cyl("Cottage_RidgeSnow", 0.085, 0.085, roof_w + 0.06, 12, (0, 0, 0.82), (0, math.pi * 0.5, 0), mats["snow"], col, roof_local)

    # 正面阁楼老虎窗（带木瓦侧翼、十字窗、双坡厚雪顶）
    dormer = make_empty("Cottage_Dormer", (0, -D * 0.29, 0.46), col, roof_local)
    add_beveled_box("Dormer_Box", (0.44, 0.46, 0.36), (0, 0, 0), (0, 0, 0), mats["tudor"], col, dormer, bevel=0.02, segs=1)
    add_beveled_box("Dormer_Win", (0.22, 0.024, 0.22), (0, -0.228, 0.0), (0, 0, 0), mats["window_glow"], col, dormer, bevel=0.004, segs=1)
    add_beveled_box("Dormer_BarH", (0.23, 0.02, 0.02), (0, -0.24, 0.0), (0, 0, 0), mats["wood_dark"], col, dormer, bevel=0.004, segs=1)
    add_beveled_box("Dormer_BarV", (0.02, 0.02, 0.23), (0, -0.24, 0.0), (0, 0, 0), mats["wood_dark"], col, dormer, bevel=0.004, segs=1)
    add_cyl("Dormer_RoofShingle", 0.36, 0.01, 0.26, 4, (0, -0.02, 0.28), (0, 0, math.pi * 0.25), mats["shingle"], col, dormer)
    add_cyl("Dormer_RoofSnow", 0.33, 0.01, 0.22, 4, (0, -0.03, 0.34), (0, 0, math.pi * 0.25), mats["snow"], col, dormer)

    # 主红砖阶梯烟囱（石质压顶 + 双赤陶烟管 + 积雪边）
    add_beveled_box("Chimney_Base", (0.34, 0.34, 0.40), (0.52, 0.22, 0.56), (0, 0, 0), mats["brick"], col, roof_local, bevel=0.022, segs=1)
    add_beveled_box("Chimney_Top", (0.26, 0.26, 0.38), (0.52, 0.22, 0.89), (0, 0, 0), mats["brick"], col, roof_local, bevel=0.02, segs=1)
    add_beveled_box("Chimney_Cap", (0.34, 0.34, 0.075), (0.52, 0.22, 1.09), (0, 0, 0), mats["stone"], col, roof_local, bevel=0.018, segs=1)
    for px in [-0.06, 0.06]:
        add_cyl(f"Chimney_Pot_{px}", 0.048, 0.038, 0.13, 10, (0.52 + px, 0.22, 1.17), (0, 0, 0), mats["terracotta"], col, roof_local)
    add_beveled_box("Chimney_Snow", (0.28, 0.16, 0.048), (0.52, 0.14, 1.14), (0, 0, 0), mats["snow"], col, roof_local, bevel=0.018, segs=2)

    return col


# ==================== 3. 复古铜箍蒸汽火车 (Hero_Train) ====================

def _add_spoked_wheel(name, radius, thick, loc, mats, col, parent):
    wg = make_empty(name, loc, col, parent)
    add_torus(f"{name}_Rim", radius, 0.022, 18, 8, (0, 0, 0), (0, math.pi * 0.5, 0), mats["gold"], col, wg)
    add_cyl(f"{name}_Hub", radius * 0.36, radius * 0.36, thick, 12, (0, 0, 0), (0, math.pi * 0.5, 0), mats["crimson"], col, wg)
    for s in range(6):
        ang = (s / 6) * math.pi
        add_beveled_box(f"{name}_Spoke_{s}", (thick * 0.55, 0.018, radius * 1.88), (0, 0, 0), (ang, 0, 0), mats["gold"], col, wg, bevel=0.004, segs=1)
    return wg


def build_hero_train(mats: dict) -> bpy.types.Collection:
    """车头朝 Blender -Y（导出 Three.js 后为 +Z），4 个独立节点方便沿轨吸附与轮杆联动。"""
    col = ensure_collection("Hero_Train")

    # 3A. 蒸汽机车 Train_Engine
    eng = make_empty("Train_Engine", (0, 0, 0), col)
    add_beveled_box("Eng_Chassis", (0.48, 1.12, 0.13), (0, 0, 0.20), (0, 0, 0), mats["iron"], col, eng, bevel=0.022, segs=2)
    for sx in [-0.26, 0.26]:
        add_cyl(f"Eng_Cylinder_{sx}", 0.075, 0.075, 0.26, 12, (sx, -0.36, 0.18), (math.pi * 0.5, 0, 0), mats["brass"], col, eng)

    add_cyl("Eng_Boiler", 0.21, 0.21, 0.68, 20, (0, -0.20, 0.44), (math.pi * 0.5, 0, 0), mats["crimson"], col, eng)
    add_cyl("Eng_Smokebox", 0.216, 0.216, 0.18, 20, (0, -0.49, 0.44), (math.pi * 0.5, 0, 0), mats["felt_green_dark"], col, eng)
    add_torus("Eng_DoorEmblem", 0.068, 0.014, 14, 6, (0, -0.585, 0.44), (math.pi * 0.5, 0, 0), mats["brass"], col, eng)
    add_cyl("Eng_DoorHub", 0.032, 0.032, 0.03, 10, (0, -0.592, 0.44), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)
    # 烟箱前盖 10 颗黄铜铆钉圈（对齐 V2 参考图右上格）
    for ri in range(10):
        ra = (ri / 10) * math.pi * 2
        add_sphere(f"Eng_SmokeRivet_{ri}", 0.014, (math.cos(ra) * 0.175, -0.582, 0.44 + math.sin(ra) * 0.175), (1, 0.6, 1), (0, 0, 0), mats["brass"], col, eng, 6, 5)

    for by in [0.06, -0.10, -0.28, -0.44]:
        add_torus(f"Eng_Band_{by:.2f}", 0.216, 0.016, 20, 8, (0, by, 0.44), (math.pi * 0.5, 0, 0), mats["brass"], col, eng)
    for sx in [-0.23, 0.23]:
        add_cyl(f"Eng_Handrail_{sx}", 0.012, 0.012, 0.58, 8, (sx, -0.20, 0.50), (math.pi * 0.5, 0, 0), mats["brass"], col, eng)

    add_sphere("Eng_SteamDome", 0.10, (0, -0.06, 0.65), (1, 1, 1.15), (0, 0, 0), mats["gold"], col, eng, 14, 10)
    add_sphere("Eng_SandDome", 0.084, (0, -0.26, 0.63), (1, 1, 1.05), (0, 0, 0), mats["brass"], col, eng, 14, 10)
    # 复古黄铜机车铜铃
    add_cyl("Eng_Bell", 0.048, 0.022, 0.072, 12, (0, -0.16, 0.67), (0, 0, 0), mats["gold"], col, eng)
    add_cyl("Eng_Whistle", 0.018, 0.018, 0.12, 8, (0.08, 0.02, 0.68), (0, 0, 0), mats["gold"], col, eng)

    # 喇叭口墨绿烟囱
    add_cyl("Eng_Chimney", 0.062, 0.118, 0.36, 16, (0, -0.43, 0.74), (0, 0, 0), mats["felt_green_dark"], col, eng)
    add_torus("Eng_ChimneyRim", 0.118, 0.02, 16, 8, (0, -0.43, 0.91), (0, 0, 0), mats["brass"], col, eng)

    # 支架式复古黄铜前大灯
    add_beveled_box("Eng_LampBracket", (0.08, 0.10, 0.08), (0, -0.58, 0.62), (0, 0, 0), mats["brass"], col, eng, bevel=0.012, segs=1)
    add_beveled_box("Eng_LampBody", (0.125, 0.11, 0.125), (0, -0.58, 0.67), (0, 0, 0), mats["gold"], col, eng, bevel=0.022, segs=2)
    add_sphere("Eng_Headlight", 0.056, (0, -0.638, 0.67), (1, 0.6, 1), (0, 0, 0), mats["bulb_warm"], col, eng, 12, 8)

    # 驾驶室
    add_beveled_box("Eng_Cab", (0.50, 0.42, 0.54), (0, 0.30, 0.54), (0, 0, 0), mats["coach_red"], col, eng, bevel=0.04, segs=2)
    add_beveled_box("Eng_CabRoof", (0.58, 0.52, 0.075), (0, 0.30, 0.83), (0, 0, 0), mats["gold"], col, eng, bevel=0.028, segs=2)
    for sx in [-0.256, 0.256]:
        add_beveled_box(f"Eng_CabWin_{sx}", (0.018, 0.22, 0.20), (sx, 0.30, 0.58), (0, 0, 0), mats["window_glow"], col, eng, bevel=0.003, segs=1)

    # 7 片独立斜栅格绯红排障器（对齐参考图右上格）
    add_beveled_box("Eng_CowBar", (0.46, 0.05, 0.04), (0, -0.57, 0.18), (0, 0, 0), mats["crimson"], col, eng, bevel=0.008, segs=1)
    for i in range(-3, 4):
        add_beveled_box(
            f"Eng_CowSlat_{i}", (0.026, 0.028, 0.23),
            (i * 0.064, -0.64 + abs(i) * 0.018, 0.11),
            (0.52, 0, -i * 0.12), mats["crimson"], col, eng, bevel=0.004, segs=1,
        )

    # 6 只真辐条大动轮 + 两侧银色往复连杆
    wi = 0
    for sx in [-0.27, 0.27]:
        for wy in [0.32, -0.04, -0.36]:
            _add_spoked_wheel(f"Train_Wheel_{wi}", 0.122, 0.048, (sx, wy, 0.14), mats, col, eng)
            wi += 1
        rod_name = "Train_Rod_R" if sx > 0 else "Train_Rod_L"
        add_beveled_box(rod_name, (0.028, 0.72, 0.038), (sx + (0.038 if sx > 0 else -0.038), -0.02, 0.14), (0, 0, 0), mats["silver"], col, eng, bevel=0.006, segs=1)

    # 3B. 墨绿金线煤水车 Train_Tender
    ten = make_empty("Train_Tender", (0, 0, 0), col)
    add_beveled_box("Ten_Chassis", (0.46, 0.66, 0.12), (0, 0, 0.18), (0, 0, 0), mats["iron"], col, ten, bevel=0.022, segs=2)
    add_beveled_box("Ten_Body", (0.48, 0.62, 0.34), (0, 0, 0.38), (0, 0, 0), mats["coach_green"], col, ten, bevel=0.032, segs=2)
    add_beveled_box("Ten_Lip", (0.51, 0.65, 0.038), (0, 0, 0.55), (0, 0, 0), mats["gold"], col, ten, bevel=0.01, segs=1)
    for c in range(10):
        lx = ((c % 5) - 2) * 0.07
        ly = ((c // 5) - 0.5) * 0.18
        add_sphere(f"Ten_Coal_{c}", 0.078, (lx, ly, 0.56 + (c % 2) * 0.025), (1.1, 1.0, 0.68), (c * 0.5, c * 0.3, c * 0.7), mats["coal"], col, ten, 7, 5)
    for wy in [-0.18, 0.18]:
        for sx in [-0.25, 0.25]:
            _add_spoked_wheel(f"Ten_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, ten)

    # 3C. 两节双层采光高顶复古客车厢 Train_Coach_Red / Train_Coach_Green
    for cname, bmat in [("Train_Coach_Red", mats["coach_red"]), ("Train_Coach_Green", mats["coach_green"])]:
        cc = make_empty(cname, (0, 0, 0), col)
        add_beveled_box(f"{cname}_Base", (0.46, 0.96, 0.12), (0, 0, 0.18), (0, 0, 0), mats["iron"], col, cc, bevel=0.022, segs=2)
        add_beveled_box(f"{cname}_Body", (0.48, 0.92, 0.44), (0, 0, 0.46), (0, 0, 0), bmat, col, cc, bevel=0.034, segs=2)
        add_beveled_box(f"{cname}_Roof", (0.54, 0.98, 0.072), (0, 0, 0.70), (0, 0, 0), mats["snow"], col, cc, bevel=0.026, segs=2)
        add_beveled_box(f"{cname}_Clerestory", (0.28, 0.74, 0.10), (0, 0, 0.76), (0, 0, 0), mats["gold"], col, cc, bevel=0.026, segs=2)
        for vy in [-0.22, 0.22]:
            add_cyl(f"{cname}_Vent_{vy}", 0.038, 0.038, 0.06, 10, (0, vy, 0.83), (0, 0, 0), mats["brass"], col, cc)
        for ey in [-0.47, 0.47]:
            add_beveled_box(f"{cname}_EndRail_{ey}", (0.38, 0.022, 0.022), (0, ey, 0.34), (0, 0, 0), mats["brass"], col, cc, bevel=0.004, segs=1)
            for rx in [-0.18, 0.18]:
                add_beveled_box(f"{cname}_EndPost_{ey}_{rx}", (0.02, 0.02, 0.14), (rx, ey, 0.28), (0, 0, 0), mats["brass"], col, cc, bevel=0.004, segs=1)
        for wy in [-0.30, -0.10, 0.10, 0.30]:
            for sx in [-0.244, 0.244]:
                add_beveled_box(f"{cname}_WinF_{sx}_{wy}", (0.018, 0.165, 0.22), (sx, wy, 0.48), (0, 0, 0), mats["gold"], col, cc, bevel=0.005, segs=1)
                add_beveled_box(f"{cname}_WinP_{sx}_{wy}", (0.016, 0.132, 0.172), (sx + (0.009 if sx > 0 else -0.009), wy, 0.48), (0, 0, 0), mats["window_glow"], col, cc, bevel=0.002, segs=1)
        for wy in [-0.28, 0.28]:
            for sx in [-0.25, 0.25]:
                _add_spoked_wheel(f"{cname}_Wh_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, cc)

    return col


# ==================== 4. 冬日市集 (Hero_Market) ====================

def _build_striped_awning_slope(name, width, depth, thick, loc, rot_x, stripe_mats, col, parent, n_stripes=7):
    """用多条独立倒角立体织物条纹拼出双坡遮阳篷，彻底告别条纹贴图拉伸与模糊。"""
    slope_grp = make_empty(name, loc, col, parent)
    slope_grp.rotation_euler = (rot_x, 0, 0)
    sw = width / n_stripes
    for i in range(n_stripes):
        cx = -width * 0.5 + (i + 0.5) * sw
        mat = stripe_mats[i % len(stripe_mats)]
        add_beveled_box(
            f"{name}_Strip_{i}",
            (sw + 0.002, depth, thick),
            (cx, 0, 0),
            (0, 0, 0),
            mat,
            col,
            slope_grp,
            bevel=0.011,
            segs=2,
            smooth=False,
        )
    return slope_grp


def _build_patchwork_awning_slope(name, width, depth, thick, loc, rot_x, patch_mats, col, parent):
    """为礼盒玩具铺构建 4×2 棋盘拼接毛毡遮阳篷（暖金/绯红/森绿交替，完全区别于条纹棚）。"""
    slope_grp = make_empty(name, loc, col, parent)
    slope_grp.rotation_euler = (rot_x, 0, 0)
    cols, rows = 4, 2
    cw, rd = width / cols, depth / rows
    for r in range(rows):
        for c in range(cols):
            cx = -width * 0.5 + (c + 0.5) * cw
            cy = -depth * 0.5 + (r + 0.5) * rd
            mat = patch_mats[(c + r * 2) % len(patch_mats)]
            add_beveled_box(
                f"{name}_Patch_{r}_{c}",
                (cw + 0.002, rd + 0.002, thick),
                (cx, cy, 0),
                (0, 0, 0),
                mat,
                col,
                slope_grp,
                bevel=0.012,
                segs=2,
                smooth=False,
            )
    return slope_grp


def _create_oct_frieze_ring(name, radius, height, loc, mat, col, parent):
    """八角旋转木马烫金画板环带：每面独立分配连续 UV [i/8, (i+1)/8]，彻底根治 atan2 接缝压缩。"""
    bm = bmesh.new()
    segs = 8
    uv_layer = bm.loops.layers.uv.verify()
    bot_v = []
    top_v = []
    for i in range(segs):
        a = (i / segs) * math.pi * 2.0
        x, y = math.cos(a) * radius, math.sin(a) * radius
        bot_v.append(bm.verts.new((x, y, -height * 0.5)))
        top_v.append(bm.verts.new((x, y, height * 0.5)))
    for i in range(segs):
        ni = (i + 1) % segs
        f = bm.faces.new((bot_v[i], bot_v[ni], top_v[ni], top_v[i]))
        u0, u1 = i / segs, (i + 1) / segs
        uvs = [(u0, 0.0), (u1, 0.0), (u1, 1.0), (u0, 1.0)]
        for lp, uv in zip(f.loops, uvs):
            lp[uv_layer].uv = uv
    return _finish_mesh(name, bm, loc, (0, 0, 0), mat, col, parent, smooth=False)


def _create_striped_tent_roof(name, r_bottom, r_top, height, loc, stripe_mats, gold_mat, col, parent):
    """用 8 瓣独立分色扇形锥面 + 8 根烫金脊肋构建旋转木马顶篷，零 UV 撕裂、锐利高清。"""
    roof_grp = make_empty(name, loc, col, parent)
    segs = 8
    hz = height * 0.5
    for i in range(segs):
        a0 = (i / segs) * math.pi * 2.0
        a1 = ((i + 1) / segs) * math.pi * 2.0
        bm = bmesh.new()
        v0 = bm.verts.new((math.cos(a0) * r_bottom, math.sin(a0) * r_bottom, -hz))
        v1 = bm.verts.new((math.cos(a1) * r_bottom, math.sin(a1) * r_bottom, -hz))
        v2 = bm.verts.new((math.cos(a1) * r_top, math.sin(a1) * r_top, hz))
        v3 = bm.verts.new((math.cos(a0) * r_top, math.sin(a0) * r_top, hz))
        # 外侧分色面 + 底面封口（防止仰视穿空）
        bm.faces.new((v0, v1, v2, v3))
        vc = bm.verts.new((0, 0, -hz))
        bm.faces.new((v1, v0, vc))
        _box_project_uv(bm, 1.0)
        _finish_mesh(f"{name}_Panel_{i}", bm, (0, 0, 0), (0, 0, 0), stripe_mats[i % len(stripe_mats)], col, roof_grp, smooth=False)

        # 立体烫金脊肋
        p_bot = Vector((math.cos(a0) * r_bottom, math.sin(a0) * r_bottom, -hz))
        p_top = Vector((math.cos(a0) * r_top, math.sin(a0) * r_top, hz))
        mid = (p_bot + p_top) * 0.5
        diff = p_top - p_bot
        quat = diff.normalized().to_track_quat("Z", "Y")
        rib = add_cyl(f"{name}_Rib_{i}", 0.022, 0.015, diff.length, 6, tuple(mid), quat.to_euler(), gold_mat, col, roof_grp, cap=False)
        void_var = rib
        del void_var
    return roof_grp


def _build_stall_frame(name, col, mats, candy_posts=False):
    """构建市集摊位基础木柜台、立柱与山墙桁架（4 座主题摊位共享干净底座，各自定制顶棚与商品）。"""
    sg = make_empty(name, (0, 0, 0), col)
    add_beveled_box(f"{name}_Counter", (1.18, 0.58, 0.44), (0, 0, 0.22), (0, 0, 0), mats["wood_plank"], col, sg, bevel=0.024, segs=2)
    add_beveled_box(f"{name}_Top", (1.26, 0.66, 0.064), (0, 0, 0.46), (0, 0, 0), mats["wood_warm"], col, sg, bevel=0.018, segs=2)
    add_beveled_box(f"{name}_BackWall", (1.10, 0.05, 0.52), (0, 0.25, 0.72), (0, 0, 0), mats["wood_plank"], col, sg, bevel=0.01, segs=1)

    for px, py in [(-0.53, -0.24), (0.53, -0.24), (-0.53, 0.24), (0.53, 0.24)]:
        if candy_posts and py < 0:
            # 烘焙坊前立柱改为红白相间拐杖糖造型（对齐参考图右后摊位）
            for seg in range(7):
                cm = mats["crimson"] if seg % 2 == 0 else mats["snow"]
                add_cyl(f"{name}_Candy_{px}_{seg}", 0.036, 0.036, 0.145, 10, (px, py, 0.07 + seg * 0.14), (0, 0, 0), cm, col, sg)
        else:
            add_beveled_box(f"{name}_Post_{px}_{py}", (0.065, 0.065, 0.98), (px, py, 0.49), (0, 0, 0), mats["wood_dark"], col, sg, bevel=0.012, segs=1)
    for sx in [-0.53, 0.53]:
        add_beveled_box(f"{name}_Truss_{sx}", (0.05, 0.54, 0.05), (sx, 0, 0.96), (0, 0, 0), mats["wood_dark"], col, sg, bevel=0.01, segs=1)
        add_beveled_box(f"{name}_TrussKing_{sx}", (0.044, 0.044, 0.24), (sx, 0, 1.08), (0, 0, 0), mats["wood_dark"], col, sg, bevel=0.008, segs=1)
        for sign, rot_x in [(-1, -0.68), (1, 0.68)]:
            add_beveled_box(f"{name}_TrussBrace_{sx}_{sign}", (0.036, 0.036, 0.24), (sx, sign * 0.11, 1.06), (rot_x, 0, 0), mats["wood_dark"], col, sg, bevel=0.006, segs=1)

    # 柜台前松枝红蝴蝶结花环 + 檐下暖光灯串
    add_beveled_box(f"{name}_Garland", (1.14, 0.08, 0.09), (0, -0.31, 0.34), (0, 0, 0), mats["felt_green"], col, sg, bevel=0.034, segs=2)
    add_beveled_box(f"{name}_Bow", (0.11, 0.035, 0.065), (0, -0.365, 0.34), (0, 0, 0), mats["crimson"], col, sg, bevel=0.012, segs=1)
    for gx in [-0.38, -0.18, 0.18, 0.38]:
        bm = mats["bulb_warm"] if abs(gx) == 0.18 else mats["crimson"]
        add_sphere(f"{name}_Berry_{gx:.2f}", 0.028, (gx, -0.355, 0.34), (1, 1, 1), (0, 0, 0), bm, col, sg, 8, 6)
    for b in range(-2, 3):
        add_sphere(f"Market_Bulb_{name}_{b}", 0.038, (b * 0.24, -0.44, 0.87), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, sg, 8, 6)
    return sg


def _build_stall_cocoa(col, mats):
    """摊位 1（左后）：热可可与热红酒饮品屋 — 细密红白条纹双坡篷 + 悬挂铜锅 + 陶土热可可杯。"""
    name = "Market_Stall_Cocoa"
    sg = _build_stall_frame(name, col, mats)
    stripes = [mats["crimson"], mats["snow"]]
    _build_striped_awning_slope(f"{name}_Awning_F", 1.36, 0.58, 0.072, (0, -0.22, 1.07), 0.42, stripes, col, sg, n_stripes=9)
    _build_striped_awning_slope(f"{name}_Awning_B", 1.36, 0.54, 0.072, (0, 0.20, 1.07), -0.42, stripes, col, sg, n_stripes=9)
    add_beveled_box(f"{name}_RidgeCap", (1.38, 0.088, 0.065), (0, -0.01, 1.19), (0, 0, 0), mats["snow"], col, sg, bevel=0.022, segs=2)
    for i in range(9):
        cx = -1.36 * 0.5 + (i + 0.5) * (1.36 / 9.0)
        add_cyl(f"{name}_Lobe_{i}", 0.076, 0.076, 0.034, 10, (cx, -0.46, 0.91), (math.pi * 0.5, 0, 0), stripes[i % 2], col, sg)

    # 檐下悬挂 3 只亮铜小平底锅（参考图左后神来之笔）
    for pi, px in enumerate([-0.34, -0.14, 0.06]):
        add_cyl(f"{name}_PanHandle_{pi}", 0.01, 0.01, 0.14, 6, (px, -0.34, 0.82), (0, 0, 0), mats["copper"], col, sg)
        add_cyl(f"{name}_Pan_{pi}", 0.072, 0.068, 0.032, 12, (px, -0.34, 0.72), (math.pi * 0.5, 0, 0), mats["copper"], col, sg)
    # 柜台大铜质热红酒锅 + 4 只带白奶泡陶土热可可杯 + 右柱小花环
    add_sphere(f"{name}_Cauldron", 0.135, (-0.28, -0.04, 0.58), (1.05, 1.05, 0.82), (0, 0, 0), mats["copper"], col, sg, 14, 10)
    add_torus(f"{name}_CauldronRim", 0.115, 0.018, 14, 6, (-0.28, -0.04, 0.67), (0, 0, 0), mats["gold"], col, sg)
    for mi, (mx, my) in enumerate([(0.08, -0.06), (0.24, -0.04), (0.40, -0.05), (0.16, 0.08)]):
        add_cyl(f"{name}_Mug_{mi}", 0.042, 0.048, 0.095, 10, (mx, my, 0.54), (0, 0, 0), mats["terracotta"], col, sg)
        add_sphere(f"{name}_Foam_{mi}", 0.038, (mx, my, 0.595), (1.0, 1.0, 0.55), (0, 0, 0), mats["snow"], col, sg, 8, 6)
    add_torus(f"{name}_SideWreath", 0.085, 0.026, 12, 6, (0.55, -0.26, 0.74), (math.pi * 0.5, 0, 0), mats["felt_green"], col, sg)
    return sg


def _build_stall_bakery(col, mats):
    """摊位 2（右后）：姜饼与圣诞烘焙坊 — 森绿奶白宽条纹顶 + 拐杖糖立柱 + 姜饼人 + 树根蛋糕 + 玻璃罩点心台。"""
    name = "Market_Stall_Bakery"
    sg = _build_stall_frame(name, col, mats, candy_posts=True)
    stripes = [mats["felt_green"], mats["snow"]]
    _build_striped_awning_slope(f"{name}_Awning_F", 1.36, 0.58, 0.075, (0, -0.22, 1.07), 0.42, stripes, col, sg, n_stripes=7)
    _build_striped_awning_slope(f"{name}_Awning_B", 1.36, 0.54, 0.075, (0, 0.20, 1.07), -0.42, stripes, col, sg, n_stripes=7)
    add_beveled_box(f"{name}_RidgeCap", (1.38, 0.088, 0.065), (0, -0.01, 1.19), (0, 0, 0), mats["snow"], col, sg, bevel=0.022, segs=2)
    for i in range(7):
        cx = -1.36 * 0.5 + (i + 0.5) * (1.36 / 7.0)
        add_cyl(f"{name}_Lobe_{i}", 0.095, 0.095, 0.035, 12, (cx, -0.46, 0.91), (math.pi * 0.5, 0, 0), stripes[i % 2], col, sg)

    # 左侧斜放姜饼人木托盘（3 只立体姜饼小人）
    add_beveled_box(f"{name}_Tray", (0.42, 0.26, 0.024), (-0.28, 0.02, 0.54), (0.35, 0, 0), mats["kraft"], col, sg, bevel=0.006, segs=1)
    for gi, gx in enumerate([-0.40, -0.28, -0.16]):
        add_beveled_box(f"{name}_GingerBody_{gi}", (0.065, 0.026, 0.09), (gx, 0.0, 0.60), (0.35, 0, 0), mats["ginger"], col, sg, bevel=0.01, segs=1)
        add_sphere(f"{name}_GingerHead_{gi}", 0.032, (gx, 0.02, 0.66), (1, 0.65, 1), (0, 0, 0), mats["ginger"], col, sg, 8, 6)
    # 中间巧克力圣诞树根蛋糕 + 奶油卷芯
    add_cyl(f"{name}_YuleLog", 0.062, 0.062, 0.24, 12, (0.08, -0.04, 0.555), (0, math.pi * 0.5, 0.22), mats["chocolate"], col, sg)
    add_sphere(f"{name}_YuleCream", 0.056, (0.08, -0.04, 0.61), (1.3, 0.6, 0.35), (0, 0, 0), mats["snow"], col, sg, 8, 6)
    # 右侧 2 座高脚白瓷玻璃罩蛋糕台
    for di, (dx, dy) in enumerate([(0.34, 0.04), (0.44, -0.10)]):
        add_cyl(f"{name}_Stand_{di}", 0.075, 0.068, 0.025, 12, (dx, dy, 0.53), (0, 0, 0), mats["snow"], col, sg)
        add_cyl(f"{name}_Cake_{di}", 0.055, 0.052, 0.065, 10, (dx, dy, 0.575), (0, 0, 0), mats["mustard"], col, sg)
        add_sphere(f"{name}_Dome_{di}", 0.074, (dx, dy, 0.59), (1, 1, 1.05), (0, 0, 0), mats["glass_dome"], col, sg, 12, 8)
    return sg


def _build_stall_gifts(col, mats):
    """摊位 3（左前）：手工礼盒与木偶玩具铺 — 暖金红绿棋盘拼接布篷 + 彩球花环 + 礼盒与迷你木马。"""
    name = "Market_Stall_Gifts"
    sg = _build_stall_frame(name, col, mats)
    patches = [mats["felt_green"], mats["mustard"], mats["crimson"], mats["mustard"]]
    _build_patchwork_awning_slope(f"{name}_Awning_F", 1.36, 0.58, 0.074, (0, -0.22, 1.07), 0.42, patches, col, sg)
    _build_patchwork_awning_slope(f"{name}_Awning_B", 1.36, 0.54, 0.074, (0, 0.20, 1.07), -0.42, patches, col, sg)
    add_beveled_box(f"{name}_RidgeCap", (1.38, 0.082, 0.058), (0, -0.01, 1.19), (0, 0, 0), mats["wood_dark"], col, sg, bevel=0.018, segs=1)
    # 屋脊节日雕花木牌
    for spx in [-0.14, 0.14]:
        add_beveled_box(f"{name}_SignPost_{spx}", (0.026, 0.026, 0.13), (spx, -0.04, 1.22), (0, 0, 0), mats["wood_dark"], col, sg, bevel=0.005, segs=1)
    add_beveled_box(f"{name}_SignBoard", (0.48, 0.036, 0.21), (0, -0.04, 1.31), (0, 0, 0), mats["sign"], col, sg, bevel=0.008, segs=1, smooth=False)

    # 两柱挂迷你圣诞花环 + 柜台错落金丝带礼盒堆 + 迷你木摇马
    for sx in [-0.53, 0.53]:
        add_torus(f"{name}_PostWreath_{sx}", 0.072, 0.024, 12, 6, (sx, -0.27, 0.74), (math.pi * 0.5, 0, 0), mats["felt_green"], col, sg)
    gifts = [
        (-0.36, -0.04, 0.57, (0.18, 0.17, 0.16), 0.12, "crimson", "gold"),
        (-0.14, 0.02, 0.56, (0.16, 0.15, 0.14), -0.18, "felt_green", "gold"),
        (-0.24, 0.04, 0.71, (0.13, 0.12, 0.13), 0.28, "mustard", "crimson"),
        (0.08, -0.05, 0.555, (0.14, 0.14, 0.13), 0.06, "crimson", "snow"),
    ]
    for gi, (gx, gy, gz, sz, rot, bm, rm) in enumerate(gifts):
        add_beveled_box(f"{name}_Gift_{gi}", sz, (gx, gy, gz), (0, 0, rot), mats[bm], col, sg, bevel=0.015, segs=1)
        add_beveled_box(f"{name}_GiftRib_{gi}", (sz[0] + 0.012, 0.028, sz[2] + 0.01), (gx, gy, gz), (0, 0, rot), mats[rm], col, sg, bevel=0.004, segs=1)
    # 迷你木摇马摆件
    add_beveled_box(f"{name}_ToyRocker", (0.22, 0.036, 0.026), (0.34, -0.02, 0.51), (0, 0, -0.2), mats["wood_dark"], col, sg, bevel=0.008, segs=1)
    add_beveled_box(f"{name}_ToyHorse", (0.14, 0.052, 0.12), (0.34, -0.02, 0.59), (0, 0, -0.2), mats["wood_warm"], col, sg, bevel=0.016, segs=1)
    add_beveled_box(f"{name}_ToyHead", (0.06, 0.046, 0.09), (0.41, -0.03, 0.67), (0, 0.35, -0.2), mats["wood_warm"], col, sg, bevel=0.012, segs=1)
    return sg


def _build_stall_florist(col, mats):
    """摊位 4（右前）：圣诞花环与松枝花艺摊 — 深棕鱼鳞木瓦雪檐顶 + 背墙 3 个松枝花环 + 盆栽圣诞树与红蜡烛。"""
    name = "Market_Stall_Florist"
    sg = _build_stall_frame(name, col, mats)
    # 区别于纯布棚：采用深棕鱼鳞木瓦屋顶 + 厚积雪雪毯（完美呼应参考图右下摊位！）
    add_beveled_box(f"{name}_Shingle_F", (1.38, 0.60, 0.075), (0, -0.22, 1.07), (0.44, 0, 0), mats["shingle"], col, sg, bevel=0.016, segs=2, smooth=False)
    add_beveled_box(f"{name}_Shingle_B", (1.38, 0.56, 0.075), (0, 0.20, 1.07), (-0.44, 0, 0), mats["shingle"], col, sg, bevel=0.016, segs=2, smooth=False)
    create_snow_blanket_slope(f"{name}_SnowTop", 1.34, 0.38, 0.085, (0, 0.02, 1.18), (0.32, 0, 0), mats["snow"], col, sg, 1.2)
    add_cyl(f"{name}_RidgeSnow", 0.072, 0.072, 1.38, 10, (0, -0.01, 1.21), (0, math.pi * 0.5, 0), mats["snow"], col, sg)

    # 背墙并排悬挂 3 个饱满红果松枝圣诞花环
    for wi, wx in enumerate([-0.32, 0.0, 0.32]):
        add_torus(f"{name}_WallWreath_{wi}", 0.11, 0.038, 14, 8, (wx, 0.21, 0.72), (math.pi * 0.5, 0, 0), mats["felt_green"], col, sg)
        add_beveled_box(f"{name}_WreathBow_{wi}", (0.08, 0.028, 0.048), (wx, 0.175, 0.82), (0, 0, 0), mats["crimson"], col, sg, bevel=0.008, segs=1)
        for bi in range(4):
            ba = bi * math.pi * 0.5 + 0.4
            add_sphere(f"{name}_WBerry_{wi}_{bi}", 0.018, (wx + math.cos(ba) * 0.11, 0.18, 0.72 + math.sin(ba) * 0.11), (1, 1, 1), (0, 0, 0), mats["crimson"], col, sg, 6, 5)
    # 柜台 2 盆陶土迷你圣诞树 + 3 支发光红蜡烛
    for ti, tx in enumerate([-0.38, 0.36]):
        add_cyl(f"{name}_Pot_{ti}", 0.06, 0.048, 0.09, 10, (tx, -0.04, 0.54), (0, 0, 0), mats["terracotta"], col, sg)
        add_cyl(f"{name}_Tree1_{ti}", 0.10, 0.02, 0.18, 8, (tx, -0.04, 0.66), (0, 0, 0), mats["felt_green"], col, sg)
        add_cyl(f"{name}_Tree2_{ti}", 0.075, 0.01, 0.14, 8, (tx, -0.04, 0.76), (0, 0, 0), mats["felt_green_light"], col, sg)
    for ci, (cx, ch) in enumerate([(-0.10, 0.12), (-0.02, 0.16), (0.14, 0.11)]):
        add_cyl(f"{name}_Candle_{ci}", 0.028, 0.028, ch, 10, (cx, -0.06, 0.495 + ch * 0.5), (0, 0, 0), mats["crimson"], col, sg)
        add_sphere(f"{name}_CFlame_{ci}", 0.02, (cx, -0.06, 0.505 + ch), (1, 1, 1.4), (0, 0, 0), mats["bulb_warm"], col, sg, 8, 6)
    return sg


def build_hero_market(mats: dict) -> bpy.types.Collection:
    col = ensure_collection("Hero_Market")
    _build_stall_cocoa(col, mats)
    _build_stall_bakery(col, mats)
    _build_stall_gifts(col, mats)
    _build_stall_florist(col, mats)
    create_felt_person("Market_Villager_0", mats["crimson"], mats["snow"], mats["felt_green"], mats["skin_felt"], mats["iron"], mats["snow"], col, None, False, 0)
    create_felt_person("Market_Villager_1", mats["felt_green"], mats["crimson"], mats["mustard"], mats["skin_felt"], mats["iron"], mats["snow"], col, None, False, 1)
    create_felt_person("Market_Villager_2", mats["navy"], mats["snow"], mats["crimson"], mats["skin_felt"], mats["iron"], mats["snow"], col, None, False, 2)
    return col


# ==================== 5. 肾形冰湖与滑冰人 (Hero_Pond) ====================

def _extrude_kidney_shape(name, pts_2d, height, loc, mat, col, parent, bevel_amt=0.02):
    bm = bmesh.new()
    # 用 Catmull-Rom 简化插值把 10 点控制环加密到 60 点形成圆滑有机肾形轮廓
    n = len(pts_2d)
    smooth_pts = []
    sub = 6
    for i in range(n):
        p0 = pts_2d[(i - 1) % n]
        p1 = pts_2d[i]
        p2 = pts_2d[(i + 1) % n]
        p3 = pts_2d[(i + 2) % n]
        for j in range(sub):
            t = j / sub
            t2, t3 = t * t, t * t * t
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            smooth_pts.append((x, y))
    bot = [bm.verts.new((x, y, 0.0)) for x, y in smooth_pts]
    top = [bm.verts.new((x, y, height)) for x, y in smooth_pts]
    m = len(smooth_pts)
    for i in range(m):
        ni = (i + 1) % m
        bm.faces.new((bot[i], bot[ni], top[ni], top[i]))
    bm.faces.new(top)
    bm.faces.new(list(reversed(bot)))
    if bevel_amt > 0:
        top_edges = [e for e in bm.edges if all(v.co.z > height * 0.5 for v in e.verts)]
        bmesh.ops.bevel(bm, geom=top_edges, offset=bevel_amt, segments=2, profile=0.5, affect="EDGES", clamp_overlap=True)
    # 顶面归一化 UV 以便冰面径向渐变贴图居中
    uv_layer = bm.loops.layers.uv.verify()
    xs = [p[0] for p in smooth_pts]
    ys = [p[1] for p in smooth_pts]
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    for f in bm.faces:
        for lp in f.loops:
            lp[uv_layer].uv = ((lp.vert.co.x - minx) / max(maxx - minx, 0.01), (lp.vert.co.y - miny) / max(maxy - miny, 0.01))
    return _finish_mesh(name, bm, loc, (0, 0, 0), mat, col, parent, smooth=False)


def build_hero_pond(mats: dict) -> bpy.types.Collection:
    col = ensure_collection("Hero_Pond")
    pond = make_empty("Pond_Base", (0, 0, 0), col)
    pts = [
        (-1.95, 0.15), (-1.65, 1.05), (-0.55, 1.25), (0.35, 0.85), (1.25, 1.12),
        (1.95, 0.40), (1.75, -0.68), (0.75, -1.18), (-0.45, -0.95), (-1.55, -0.88),
    ]
    pts_outer = [(x * 1.08, y * 1.08) for x, y in pts]
    pts_ice = [(x * 0.94, y * 0.94) for x, y in pts]
    _extrude_kidney_shape("Pond_Bank_Lower", pts_outer, 0.09, (0, 0, 0.0), mats["snow"], col, pond, bevel_amt=0.025)
    _extrude_kidney_shape("Pond_Bank_Upper", [(x * 1.02, y * 1.02) for x, y in pts], 0.11, (0, 0, 0.02), mats["snow"], col, pond, bevel_amt=0.022)
    _extrude_kidney_shape("Pond_Ice", pts_ice, 0.115, (0, 0, 0.032), mats["ice"], col, pond, bevel_amt=0.008)

    # 3 处低矮柔和雕塑雪堆（参考图中下格边缘积雪丘）
    for i, (mx, my, mr, sz) in enumerate([(-1.45, -1.05, 0.34, 0.36), (1.48, -0.92, 0.30, 0.34), (1.25, 1.08, 0.28, 0.32)]):
        add_sphere(f"Pond_SnowMound_{i}", mr, (mx, my, mr * sz * 0.6 + 0.08), (1.45, 0.95, sz), (0, 0, i * 0.4), mats["snow"], col, pond, 12, 8)

    # 沿湖外缘双横栏木栅栏
    for i in range(8):
        ang = -0.3 + (i / 7) * (math.pi * 1.15)
        px, py = math.cos(ang) * 2.08, -math.sin(ang) * 1.32
        add_beveled_box(f"Pond_Post_{i}", (0.082, 0.082, 0.36), (px, py, 0.24), (0, 0, 0), mats["wood_dark"], col, pond, bevel=0.02, segs=1)
        add_sphere(f"Pond_PostCap_{i}", 0.048, (px, py, 0.43), (1.05, 1.05, 0.62), (0, 0, 0), mats["snow"], col, pond, 8, 6)
        if i < 7:
            na = -0.3 + ((i + 1) / 7) * (math.pi * 1.15)
            nx, ny = math.cos(na) * 2.08, -math.sin(na) * 1.32
            length = math.hypot(nx - px, ny - py)
            rz = math.atan2(ny - py, nx - px)
            for ry in [0.22, 0.34]:
                add_beveled_box(f"Pond_Rail_{i}_{ry:.2f}", (length, 0.042, 0.046), ((px + nx) * 0.5, (py + ny) * 0.5, ry), (0, 0, rz), mats["wood_warm"], col, pond, bevel=0.012, segs=1)

    # 3 位独立滑冰小人（Three.js 中动态按无碰撞椭圆驱动）
    create_felt_person("Skater_0", mats["crimson"], mats["snow"], mats["crimson"], mats["skin_felt"], mats["iron"], mats["snow"], col, None, True, 0)
    create_felt_person("Skater_1", mats["felt_green"], mats["mustard"], mats["felt_green"], mats["skin_felt"], mats["iron"], mats["snow"], col, None, True, 1)
    create_felt_person("Skater_2", mats["mustard"], mats["crimson"], mats["navy"], mats["skin_felt"], mats["iron"], mats["snow"], col, None, True, 2)
    return col


# ==================== 6. 旋转木马与八角风车 (Hero_Carousel_Windmill) ====================

def build_carousel_and_windmill(mats: dict) -> bpy.types.Collection:
    col = ensure_collection("Hero_Carousel_Windmill")

    # 6A. 旋转木马 Carousel_Root
    car = make_empty("Carousel_Root", (0, 0, 0), col)
    add_cyl("Car_Base1", 1.34, 1.26, 0.18, 8, (0, 0, 0.09), (0, 0, 0), mats["wood_plank"], col, car)
    add_cyl("Car_Base2", 1.20, 1.16, 0.12, 8, (0, 0, 0.22), (0, 0, 0), mats["gold"], col, car)

    deck = make_empty("Carousel_Deck", (0, 0, 0.28), col, car)
    add_cyl("Car_CenterPole", 0.18, 0.14, 1.56, 8, (0, 0, 0.78), (0, 0, 0), mats["gold"], col, deck)

    # 完整外露的八角烫金边框 Frieze 画板环带（每面独立 UV，彻底杜绝接缝撕裂模糊）
    _create_oct_frieze_ring("Car_Frieze", 1.29, 0.34, (0, 0, 1.49), mats["frieze"], col, deck)
    add_torus("Car_FriezeTop", 1.31, 0.044, 8, 8, (0, 0, 1.66), (0, 0, math.pi / 8), mats["gold"], col, deck)
    add_torus("Car_FriezeBot", 1.31, 0.044, 8, 8, (0, 0, 1.32), (0, 0, math.pi / 8), mats["gold"], col, deck)
    for ci in range(8):
        ca = (ci / 8) * math.pi * 2 + math.pi / 8
        add_cyl(f"Car_FriezeCorner_{ci}", 0.036, 0.036, 0.36, 8, (math.cos(ca) * 1.29, math.sin(ca) * 1.29, 1.49), (0, 0, 0), mats["gold"], col, deck)

    # 8 瓣独立分色红白绿帐篷锥顶 + 立体烫金脊肋 + 顶球尖饰（锐利高清零 UV 畸变）
    roof_mats = [mats["crimson"], mats["snow"], mats["felt_green"], mats["snow"]]
    _create_striped_tent_roof("Car_Roof", 1.33, 0.04, 0.84, (0, 0, 2.08), roof_mats, mats["gold"], col, deck)
    add_sphere("Car_Finial", 0.13, (0, 0, 2.54), (1, 1, 1), (0, 0, 0), mats["gold"], col, deck, 12, 8)
    add_cyl("Car_FinialSpike", 0.055, 0.008, 0.18, 8, (0, 0, 2.70), (0, 0, 0), mats["gold"], col, deck)

    # 顶底双排各 16 颗暖金跑马灯珠
    for i in range(16):
        a = (i / 16) * math.pi * 2
        add_sphere(f"Car_BulbTop_{i}", 0.048, (math.cos(a) * 1.31, math.sin(a) * 1.31, 1.32), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, deck, 8, 6)
        add_sphere(f"Car_BulbMid_{i}", 0.036, (math.cos(a) * 1.31, math.sin(a) * 1.31, 1.66), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, deck, 8, 6)
        add_sphere(f"Car_BulbBot_{i}", 0.042, (math.cos(a) * 1.20, math.sin(a) * 1.20, 0.02), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, deck, 8, 6)

    # 6 匹独立雕塑奔马（流线身躯、昂首颈头、金鬃金尾、红绿马鞍）
    for i in range(6):
        a = (i / 6) * math.pi * 2
        r = 0.82
        add_cyl(f"Car_Pole_{i}", 0.022, 0.022, 1.38, 8, (math.cos(a) * r, math.sin(a) * r, 0.69), (0, 0, 0), mats["brass"], col, deck)
        horse = make_empty(f"Carousel_Horse_{i}", (math.cos(a) * r, math.sin(a) * r, 0.44), col, deck)
        horse.rotation_euler = (0, 0, a)
        hmat = mats["snow"] if i % 2 == 0 else mats["kraft"]
        smat = mats["crimson"] if i % 2 == 0 else mats["felt_green"]
        add_sphere(f"Horse_{i}_Body", 0.14, (0, 0, 0), (0.62, 1.48, 0.68), (0, 0, 0), hmat, col, horse, 12, 8)
        add_beveled_box(f"Horse_{i}_Neck", (0.11, 0.13, 0.22), (0, -0.15, 0.14), (0.38, 0, 0), hmat, col, horse, bevel=0.04, segs=2)
        add_beveled_box(f"Horse_{i}_Head", (0.095, 0.18, 0.11), (0, -0.24, 0.22), (0.2, 0, 0), hmat, col, horse, bevel=0.036, segs=2)
        add_beveled_box(f"Horse_{i}_Mane", (0.048, 0.06, 0.16), (0, -0.10, 0.18), (0.35, 0, 0), mats["gold"], col, horse, bevel=0.018, segs=1)
        add_beveled_box(f"Horse_{i}_Tail", (0.048, 0.05, 0.15), (0, 0.21, 0.02), (-0.42, 0, 0), mats["gold"], col, horse, bevel=0.018, segs=1)
        add_beveled_box(f"Horse_{i}_Saddle", (0.17, 0.16, 0.068), (0, 0, 0.085), (0, 0, 0), smat, col, horse, bevel=0.024, segs=2)
        for lx, ly, rx in [(-0.042, -0.12, 0.45), (0.042, -0.12, 0.25), (-0.042, 0.12, -0.45), (0.042, 0.12, -0.25)]:
            add_beveled_box(f"Horse_{i}_Leg_{lx}_{ly}", (0.042, 0.046, 0.18), (lx, ly, -0.11), (rx, 0, 0), hmat, col, horse, bevel=0.014, segs=1)

    # 6B. 八角搭接木板风车 Windmill_Root
    wm = make_empty("Windmill_Root", (0, 0, 0), col)
    add_cyl("WM_Plinth", 0.72, 0.62, 0.24, 8, (0, 0, 0.12), (0, 0, 0), mats["stone"], col, wm)
    add_cyl("WM_Tower", 0.58, 0.36, 1.85, 8, (0, 0, 1.12), (0, 0, 0), mats["wood_plank"], col, wm)
    for i in range(8):
        a = (i / 8) * math.pi * 2 + math.pi / 8
        rx, ry = math.cos(a) * 0.47, math.sin(a) * 0.47
        add_beveled_box(f"WM_CornerRib_{i}", (0.044, 0.044, 1.86), (rx, ry, 1.12), (math.sin(a) * 0.115, -math.cos(a) * 0.115, a), mats["wood_dark"], col, wm, bevel=0.008, segs=1)

    add_cyl("WM_Cap", 0.46, 0.02, 0.62, 8, (0, 0, 2.34), (0, 0, 0), mats["shingle"], col, wm)
    add_sphere("WM_Finial", 0.06, (0, 0, 2.66), (1, 1, 1), (0, 0, 0), mats["brass"], col, wm, 10, 8)
    # 拱形木门 + 窗棂暖光窗
    add_beveled_box("WM_DoorFrame", (0.32, 0.055, 0.50), (0, -0.55, 0.46), (0, 0, 0), mats["wood_dark"], col, wm, bevel=0.02, segs=1)
    add_beveled_box("WM_Door", (0.24, 0.06, 0.42), (0, -0.56, 0.43), (0, 0, 0), mats["wood_plank"], col, wm, bevel=0.016, segs=1)
    add_sphere("WM_Knob", 0.024, (0.07, -0.60, 0.41), (1, 1, 1), (0, 0, 0), mats["gold"], col, wm, 8, 6)
    add_beveled_box("WM_WinFrame", (0.28, 0.032, 0.32), (0, -0.41, 1.48), (0, 0, 0), mats["wood_dark"], col, wm, bevel=0.01, segs=1)
    add_beveled_box("WM_WinPane", (0.22, 0.024, 0.26), (0, -0.428, 1.48), (0, 0, 0), mats["window_glow"], col, wm, bevel=0.002, segs=1)

    # 牛腿托架八角木廊阳台 + 细柱护栏
    add_cyl("WM_Balcony", 0.62, 0.60, 0.055, 8, (0, 0, 1.04), (0, 0, 0), mats["wood_dark"], col, wm)
    add_torus("WM_RailRing", 0.58, 0.022, 8, 6, (0, 0, 1.24), (0, 0, math.pi / 8), mats["wood_dark"], col, wm)
    for p in range(8):
        a = (p / 8) * math.pi * 2 + math.pi / 8
        add_cyl(f"WM_BalPost_{p}", 0.018, 0.018, 0.22, 6, (math.cos(a) * 0.57, math.sin(a) * 0.57, 1.14), (0, 0, 0), mats["wood_dark"], col, wm)
        add_beveled_box(f"WM_Corbel_{p}", (0.04, 0.12, 0.14), (math.cos(a) * 0.50, math.sin(a) * 0.50, 0.96), (-0.45, 0, a - math.pi * 0.5), mats["wood_dark"], col, wm, bevel=0.008, segs=1)

    # 真木格栅透空 4 叶风帆 Windmill_Rotor
    rotor = make_empty("Windmill_Rotor", (0, -0.45, 1.84), col, wm)
    add_cyl("WM_Hub", 0.105, 0.105, 0.20, 12, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["wood_dark"], col, rotor)
    for i in range(4):
        blade = make_empty(f"WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"WM_Spar_{i}", (0.056, 0.036, 1.06), (0, -0.02, 0.55), (0, 0, 0), mats["wood_dark"], col, blade, bevel=0.006, segs=1)
        add_beveled_box(f"WM_OuterSpar_{i}", (0.022, 0.024, 0.80), (0.27, -0.032, 0.62), (0, 0, 0), mats["wood_dark"], col, blade, bevel=0.004, segs=1)
        add_beveled_box(f"WM_MidSpar_{i}", (0.016, 0.02, 0.80), (0.14, -0.032, 0.62), (0, 0, 0), mats["wood_warm"], col, blade, bevel=0.003, segs=1)
        for r in range(7):
            add_beveled_box(f"WM_Slat_{i}_{r}", (0.26, 0.024, 0.018), (0.145, -0.034, 0.24 + r * 0.125), (0, 0, 0), mats["wood_dark"], col, blade, bevel=0.003, segs=1)
        add_beveled_box(f"WM_Sail_{i}", (0.24, 0.008, 0.78), (0.145, -0.024, 0.62), (0, 0, 0), mats["sail_cloth"], col, blade, bevel=0.0, segs=0)

    return col


# ==================== 导出 + 暖米色棚拍 Cycles 渲染验收 ====================

def render_studio_previews(mats: dict):
    """临时将 6 大英雄资产排成 3×2 暖米色无缝摄影棚阵，用 Cycles 渲染对照图后不污染导出的 GLB。"""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    try:
        scene.cycles.use_denoising = True
    except Exception:
        pass
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.image_settings.file_format = "PNG"

    # 暖米色背景世界
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.76, 0.69, 0.56, 1.0)
    bg.inputs["Strength"].default_value = 0.75

    # 三点暖柔摄影棚布光
    def add_area(name, loc, target, power, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = power
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        direction = Vector(target) - Vector(loc)
        lo.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lo)

    add_area("KeyLight", (-7, -9, 10), (0, 0, 1.2), 1800, 7.0, (1.0, 0.94, 0.84))
    add_area("FillLight", (9, -6, 6), (0, 0, 1.2), 750, 8.0, (0.88, 0.92, 1.0))
    add_area("RimLight", (0, 10, 9), (0, 0, 1.5), 1100, 8.0, (1.0, 0.96, 0.88))

    # 展示底座地板
    studio_col = ensure_collection("_Studio_Preview")
    floor = add_beveled_box("Studio_Floor", (28, 22, 0.2), (0, 0, -0.1), (0, 0, 0), mats["kraft"], studio_col, bevel=0.01, segs=1)
    floor.location = (0, 0, -0.1)

    # 给火车微侧转，让侧面金线与辐条动轮一览无余
    bpy.data.objects["Tree_Root"].location = (-4.6, 2.2, 0)
    bpy.data.objects["Cottage_Root"].location = (0.0, 2.2, 0)
    bpy.data.objects["Cottage_Root"].scale = (1.35, 1.35, 1.35)
    bpy.data.objects["Train_Engine"].location = (4.2, 1.4, 0)
    bpy.data.objects["Train_Engine"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["Train_Tender"].location = (4.72, 2.30, 0)
    bpy.data.objects["Train_Tender"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["Train_Coach_Red"].location = (5.35, 3.36, 0)
    bpy.data.objects["Train_Coach_Red"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["Train_Coach_Green"].location = (6.02, 4.50, 0)
    bpy.data.objects["Train_Coach_Green"].rotation_euler = (0, 0, -0.58)

    bpy.data.objects["Market_Stall_Cocoa"].location = (-5.2, -1.8, 0)
    bpy.data.objects["Market_Stall_Bakery"].location = (-3.7, -1.8, 0)
    bpy.data.objects["Market_Stall_Gifts"].location = (-5.4, -3.1, 0)
    bpy.data.objects["Market_Stall_Florist"].location = (-3.5, -3.1, 0)
    bpy.data.objects["Market_Villager_0"].location = (-4.5, -2.5, 0)
    bpy.data.objects["Market_Villager_1"].location = (-4.0, -3.5, 0)
    bpy.data.objects["Market_Villager_2"].location = (-4.8, -3.5, 0)

    bpy.data.objects["Pond_Base"].location = (0.0, -2.5, 0)
    bpy.data.objects["Skater_0"].location = (-0.7, -2.5, 0.145)
    bpy.data.objects["Skater_1"].location = (0.6, -2.3, 0.145)
    bpy.data.objects["Skater_2"].location = (0.1, -3.0, 0.145)

    bpy.data.objects["Carousel_Root"].location = (3.8, -2.5, 0)
    bpy.data.objects["Carousel_Root"].scale = (0.85, 0.85, 0.85)
    bpy.data.objects["Windmill_Root"].location = (5.7, -2.4, 0)
    bpy.data.objects["Windmill_Root"].scale = (0.95, 0.95, 0.95)

    # 隐藏 Props 避免散落原点
    for obj in bpy.data.collections["Hero_Props"].all_objects:
        obj.hide_render = True

    # 1. 3×2 全景图
    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = 42
    cam_obj = bpy.data.objects.new("PreviewCam", cam_data)
    cam_obj.location = (0.2, -13.8, 9.8)
    cam_obj.rotation_euler = (Vector((0.2, 0.0, 1.1)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    scene.render.filepath = os.path.join(SCRIPT_DIR, "preview_grid.png")
    bpy.ops.render.render(write_still=True)
    print(f"[Cycles预览] 已输出 {scene.render.filepath}")

    # 2. 03 号小屋掀顶剖面特写（绕 +X 负角度向后上方掀开，正面俯拍室内全貌！）
    bpy.data.objects["Cottage_RoofPivot"].rotation_euler = (-1.12, 0, 0)
    cam_obj.location = (0.35, -1.25, 4.9)
    cam_obj.rotation_euler = (Vector((0.0, 2.2, 0.72)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    scene.render.resolution_x = 960
    scene.render.resolution_y = 720
    scene.render.filepath = os.path.join(SCRIPT_DIR, "preview_cottage.png")
    bpy.ops.render.render(write_still=True)
    print(f"[Cycles预览] 已输出 {scene.render.filepath}")


def main():
    reset_scene()
    mats = build_material_library()

    build_hero_tree(mats)
    build_hero_props(mats)
    build_hero_cottage(mats)
    build_hero_train(mats)
    build_hero_market(mats)
    build_hero_pond(mats)
    build_carousel_and_windmill(mats)

    # 先在各资产处于原点 (0,0,0) 的干净状态下导出 7 个 .glb！
    os.makedirs(MODELS_DIR, exist_ok=True)
    exports = [
        ("Hero_Tree", "hero_tree.glb"),
        ("Hero_Props", "hero_props.glb"),
        ("Hero_Cottage", "hero_cottage.glb"),
        ("Hero_Train", "hero_train.glb"),
        ("Hero_Market", "hero_market.glb"),
        ("Hero_Pond", "hero_pond.glb"),
        ("Hero_Carousel_Windmill", "hero_carousel_windmill.glb"),
    ]
    for col_name, fname in exports:
        export_collection_glb(col_name, os.path.join(MODELS_DIR, fname))

    # 再摆成 3×2 摄影棚阵并保存 .blend + 渲染 Cycles 对比图
    render_studio_previews(mats)
    blend_path = os.path.join(SCRIPT_DIR, "christmas_hero_assets.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"[Blender工程] 已保存 {blend_path}")


if __name__ == "__main__":
    main()
