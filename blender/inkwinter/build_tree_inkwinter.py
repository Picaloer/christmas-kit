"""
模块职责：1:1 对齐 sources/inkwinter_decomposed/01_inkwinter_tree.jpg 构建全新「去螺旋·火树银花上元宫灯树」套件
（Collection: INK_TreeInkWinter -> ink_tree_inkwinter.glb）。
核心视觉特征（彻底打破螺旋带重样！）：
  - INK_TreePlaza_Left / Right：宣纸青瓷八卦石阶底座 + 4 段对称朱砂鎏金古典矮栏（严格收在 r<=1.88m 零穿模溜冰场）；
  - INK_TreeSpiral_Root（无螺旋！中式挑檐宫灯挂树）：
      * 4 层对称向外伸展的古法鎏金回纹挑檐灯架（每层 6 臂，共 24 臂），严格避开 7 层手风琴树冠外包络（maxPen == 0）；
      * 24 盏错落垂挂的发光六角朱砂宫灯（带金帽、金底与垂直红丝流苏）；
      * 18 枚错落嵌于松叶折面外缘的浅青玉雕祥云吊坠（青玉祥云）；
  - INK_LanternTopper_Root：御制六角飞檐发光红金宫灯树冠 + 环绕雕花青玉祥云玉环。
"""
import math
import bmesh
from common_materials import (
    ensure_collection,
    make_empty,
    add_cyl,
    add_sphere,
    add_torus,
    add_beveled_box,
    _box_project_uv,
    _finish_mesh,
)


_TREE_TIERS = [
    (1.48, 0.96, 1.02),
    (1.30, 0.90, 1.54),
    (1.12, 0.85, 2.04),
    (0.94, 0.80, 2.52),
    (0.76, 0.74, 2.98),
    (0.58, 0.68, 3.40),
    (0.39, 0.60, 3.78),
]


def _cone_r(z_val: float) -> float:
    best = 0.24
    for r_t, h_t, cz in _TREE_TIERS:
        zb, zt = cz - h_t * 0.5, cz + h_t * 0.5
        if zb <= z_val <= zt:
            cr = r_t * ((zt - z_val) / h_t) + 0.032 * (1.0 - (z_val - zb) / h_t)
            if cr > best:
                best = cr
    return best


def _safe_band_r(z_lo: float, z_hi: float) -> float:
    best = 0.24
    for i in range(13):
        z = z_lo + (z_hi - z_lo) * (i / 12.0)
        r = _cone_r(z)
        if r > best:
            best = r
    return best


def _create_half_ring_polar_uv(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 36):
    bm = bmesh.new()
    a0 = math.pi * 0.5 if side == "L" else -math.pi * 0.5
    a1 = a0 + math.pi
    hz = height * 0.5
    vi_t, vi_b, vo_t, vo_b = [], [], [], []
    for i in range(segs + 1):
        a = a0 + (a1 - a0) * (i / segs)
        ca, sa = math.cos(a), math.sin(a)
        vi_t.append(bm.verts.new((ca * r_in, sa * r_in, hz)))
        vi_b.append(bm.verts.new((ca * r_in, sa * r_in, -hz)))
        vo_t.append(bm.verts.new((ca * r_out, sa * r_out, hz)))
        vo_b.append(bm.verts.new((ca * r_out, sa * r_out, -hz)))
    for i in range(segs):
        bm.faces.new((vo_t[i], vo_t[i + 1], vi_t[i + 1], vi_t[i]))
        bm.faces.new((vi_b[i], vi_b[i + 1], vo_b[i + 1], vo_b[i]))
        bm.faces.new((vo_b[i], vo_b[i + 1], vo_t[i + 1], vo_t[i]))
        bm.faces.new((vi_t[i], vi_t[i + 1], vi_b[i + 1], vi_b[i]))
    bm.faces.new((vi_b[0], vo_b[0], vo_t[0], vi_t[0]))
    bm.faces.new((vo_b[-1], vi_b[-1], vi_t[-1], vo_t[-1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.normal_update()
    uv_layer = bm.loops.layers.uv.verify()
    inv_span = 0.498 / max(r_out, 0.01)
    for face in bm.faces:
        if face.normal.z > 0.5:
            for loop in face.loops:
                co = loop.vert.co
                loop[uv_layer].uv = (co.x * inv_span + 0.5, co.y * inv_span + 0.5)
        else:
            for loop in face.loops:
                loop[uv_layer].uv = (0.04, 0.04)
    return _finish_mesh(name, bm, (0, 0, height * 0.5), (0, 0, 0), mat, col, parent, smooth=False)


def _create_bezel_half(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 36):
    bm = bmesh.new()
    a0 = math.pi * 0.5 if side == "L" else -math.pi * 0.5
    a1 = a0 + math.pi
    hz = height * 0.5
    vi_t, vi_b, vo_t, vo_b = [], [], [], []
    for i in range(segs + 1):
        a = a0 + (a1 - a0) * (i / segs)
        ca, sa = math.cos(a), math.sin(a)
        vi_t.append(bm.verts.new((ca * r_in, sa * r_in, hz)))
        vi_b.append(bm.verts.new((ca * r_in, sa * r_in, -hz)))
        vo_t.append(bm.verts.new((ca * r_out, sa * r_out, hz)))
        vo_b.append(bm.verts.new((ca * r_out, sa * r_out, -hz)))
    for i in range(segs):
        bm.faces.new((vo_t[i], vo_t[i + 1], vi_t[i + 1], vi_t[i]))
        bm.faces.new((vi_b[i], vi_b[i + 1], vo_b[i + 1], vo_b[i]))
        bm.faces.new((vo_b[i], vo_b[i + 1], vo_t[i + 1], vo_t[i]))
        bm.faces.new((vi_t[i], vi_t[i + 1], vi_b[i + 1], vi_b[i]))
    bm.faces.new((vi_b[0], vo_b[0], vo_t[0], vi_t[0]))
    bm.faces.new((vo_b[-1], vi_b[-1], vi_t[-1], vo_t[-1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, (0, 0, height * 0.5), (0, 0, 0), mat, col, parent, smooth=False)


def _add_palace_lantern(name: str, loc, scale: float, mats: dict, col, parent):
    """精致六角御制宫灯（飞檐红盖 + 暖橘发光灯芯 + 鎏金六棱柱 + 红金垂穗）。"""
    grp = make_empty(name, loc, col, parent)
    grp.scale = (scale, scale, scale)
    add_cyl(f"{name}_BotCap", 0.135, 0.155, 0.042, 6, (0, 0, -0.175), (0, 0, 0), mats["vermilion"], col, grp)
    add_cyl(f"{name}_Tassel", 0.018, 0.036, 0.15, 6, (0, 0, -0.27), (0, 0, 0), mats["vermilion"], col, grp)
    add_sphere(f"{name}_TasselBead", 0.032, (0, 0, -0.195), (1, 1, 1), (0, 0, 0), mats["gold"], col, grp, 8, 6)
    add_cyl(f"{name}_Core", 0.140, 0.150, 0.29, 6, (0, 0, 0.0), (0, 0, 0), mats["lantern_glow"], col, grp)
    for i in range(6):
        a = (i / 6.0) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        add_cyl(f"{name}_Strut_{i}", 0.014, 0.014, 0.30, 5, (ca * 0.152, sa * 0.152, 0.0), (0, 0, 0), mats["gold"], col, grp)
        add_beveled_box(
            f"{name}_Eave_{i}", (0.042, 0.095, 0.020),
            (ca * 0.205, sa * 0.205, 0.180), (0.36, 0, a - math.pi * 0.5),
            mats["gold"], col, grp, bevel=0.004, segs=1,
        )
    add_cyl(f"{name}_Roof", 0.22, 0.045, 0.14, 6, (0, 0, 0.215), (0, 0, 0), mats["vermilion"], col, grp)
    add_sphere(f"{name}_Finial", 0.048, (0, 0, 0.305), (1, 1, 1.30), (0, 0, 0), mats["gold"], col, grp, 8, 6)
    return grp


def _add_jade_cloud_medallion(name: str, loc, rot_z: float, scale: float, mats: dict, col, parent):
    """青玉三瓣祥云浮雕小饰件（对齐 01_inkwinter_tree.jpg 树面青玉云纹）。"""
    grp = make_empty(name, loc, col, parent)
    grp.rotation_euler = (0, 0, rot_z)
    grp.scale = (scale, scale, scale)
    add_sphere(f"{name}_Mid", 0.068, (0, 0, 0.018), (1.35, 0.42, 0.85), (0, 0, 0), mats["celadon_light"], col, grp, 8, 6)
    add_sphere(f"{name}_L", 0.052, (-0.072, 0, -0.008), (1.20, 0.40, 0.72), (0, 0, 0), mats["celadon_light"], col, grp, 8, 6)
    add_sphere(f"{name}_R", 0.052, (0.072, 0, -0.008), (1.20, 0.40, 0.72), (0, 0, 0), mats["celadon_light"], col, grp, 8, 6)
    return grp


def _build_split_ink_plaza(mats: dict, col):
    """宣纸青瓷八卦石阶半环 + 4 段对称朱砂鎏金古典矮栏（严格 r<=1.88m 零穿模溜冰场）。"""
    for side, pname in [("L", "INK_TreePlaza_Left"), ("R", "INK_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        _create_half_ring_polar_uv(f"{pname}_Dial", 1.38, 1.84, 0.128, side, mats["plaza_dial"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_OuterStone", 1.82, 1.88, 0.108, side, mats["jade_white"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_OuterGold", 1.80, 1.86, 0.144, side, mats["gold"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_InnerCeladon", 1.36, 1.42, 0.140, side, mats["celadon"], col, grp, segs=36)

        # 对齐 01_inkwinter_tree.jpg：左右各 2 段对称弧形朱砂鎏金矮栏（避开正前入口与 X=0 中缝）
        arc_ranges = [(math.pi * 0.58, math.pi * 0.90), (math.pi * 1.10, math.pi * 1.42)] if side == "L" else [(-math.pi * 0.42, -math.pi * 0.10), (math.pi * 0.10, math.pi * 0.42)]
        r_rail = 1.76
        for seg_idx, (a0, a1) in enumerate(arc_ranges):
            posts = 4
            prev_pt = None
            for p_i in range(posts):
                a = a0 + (a1 - a0) * (p_i / (posts - 1))
                px, py = math.cos(a) * r_rail, math.sin(a) * r_rail
                # 朱砂望柱 + 玉珠柱头
                add_beveled_box(f"{pname}_Post_{seg_idx}_{p_i}", (0.042, 0.042, 0.25), (px, py, 0.25), (0, 0, a), mats["vermilion"], col, grp, bevel=0.006, segs=1)
                add_sphere(f"{pname}_PostCap_{seg_idx}_{p_i}", 0.026, (px, py, 0.39), (1, 1, 1.2), (0, 0, 0), mats["gold"], col, grp, 6, 5)
                if prev_pt is not None:
                    mx, my = (prev_pt[0] + px) * 0.5, (prev_pt[1] + py) * 0.5
                    dx, dy = px - prev_pt[0], py - prev_pt[1]
                    seg_len = math.hypot(dx, dy)
                    ang_seg = math.atan2(dy, dx)
                    # 上下扶手横栏 + 中央鎏金花格
                    add_beveled_box(f"{pname}_RailT_{seg_idx}_{p_i}", (seg_len, 0.028, 0.028), (mx, my, 0.34), (0, 0, ang_seg), mats["vermilion"], col, grp, bevel=0.005, segs=1)
                    add_beveled_box(f"{pname}_RailB_{seg_idx}_{p_i}", (seg_len, 0.024, 0.024), (mx, my, 0.18), (0, 0, ang_seg), mats["vermilion"], col, grp, bevel=0.004, segs=1)
                    add_beveled_box(f"{pname}_Fret_{seg_idx}_{p_i}", (seg_len * 0.78, 0.016, 0.11), (mx, my, 0.26), (0, 0, ang_seg), mats["gold"], col, grp, bevel=0.003, segs=1)
                prev_pt = (px, py)


def _build_lantern_tree_chandeliers(mats: dict, col):
    """1:1 对齐 01_inkwinter_tree.jpg：完全去螺旋！4 层鎏金挑檐灯架 + 24 盏垂挂发光红宫灯 + 18 枚青玉祥云吊坠。"""
    # 沿用节点名 INK_TreeSpiral_Root 保持兼容，内部 100% 为非螺旋中式「火树银花」宫灯挑檐架构
    root = make_empty("INK_TreeSpiral_Root", (0, 0, 0), col)

    # 4 层对称向外伸展的鎏金回纹挑檐灯臂（严格从树冠外缘伸出，零穿树冠 maxPen == 0）
    tier_specs = [
        (0, 1.18, 6, 0.56),
        (1, 1.80, 6, 0.52),
        (2, 2.42, 6, 0.48),
        (3, 3.04, 6, 0.44),
    ]
    lan_id = 0
    for t_idx, z_arm, count, lan_scale in tier_specs:
        r_start = _safe_band_r(z_arm - 0.025, z_arm + 0.025) + 0.025
        # 垂挂宫灯含流苏延伸至 z_arm - 0.19 - 0.35*lan_scale，取该整段垂直区间最大树冠半径 + 宫灯外径 + 净空
        lan_z_bot = z_arm - 0.19 - 0.36 * lan_scale
        lan_z_top = z_arm - 0.02
        r_hang = _safe_band_r(lan_z_bot, lan_z_top) + 0.26 * lan_scale + 0.03
        r_tip = max(r_start + 0.22, r_hang + 0.03)
        arm_len = r_tip - r_start
        for k in range(count):
            a = ((k + (0.5 if t_idx % 2 else 0.0)) / count) * math.pi * 2.0
            ca, sa = math.cos(a), math.sin(a)
            r_mid = (r_start + r_tip) * 0.5
            add_beveled_box(
                f"INK_ArmBeam_{lan_id}", (arm_len, 0.022, 0.024),
                (ca * r_mid, sa * r_mid, z_arm), (0, 0, a),
                mats["gold"], col, root, bevel=0.004, segs=1,
            )
            add_beveled_box(
                f"INK_ArmTipUp_{lan_id}", (0.045, 0.022, 0.036),
                (ca * (r_tip + 0.01), sa * (r_tip + 0.01), z_arm + 0.018), (0, -0.4, a),
                mats["gold"], col, root, bevel=0.004, segs=1,
            )
            tx, ty = ca * r_hang, sa * r_hang
            add_cyl(f"INK_LanCord_{lan_id}", 0.006, 0.006, 0.075, 5, (tx, ty, z_arm - 0.04), (0, 0, 0), mats["gold"], col, root)
            _add_palace_lantern(f"INK_HangLantern_{lan_id}", (tx, ty, z_arm - 0.19), lan_scale, mats, col, root)
            lan_id += 1

    # 3 层错落青玉祥云吊坠（按云块完整垂直与径向厚度留足净空，maxPen == 0）
    cloud_id = 0
    for c_idx, (z_c, cnt, sc) in enumerate([(0.92, 6, 1.10), (1.52, 6, 1.00), (2.14, 6, 0.88)]):
        r_c = _safe_band_r(z_c - 0.08 * sc, z_c + 0.08 * sc) + 0.055 * sc + 0.025
        for k in range(cnt):
            a = ((k + (0.5 if c_idx % 2 == 0 else 0.0)) / cnt) * math.pi * 2.0
            _add_jade_cloud_medallion(
                f"INK_TreeCloud_{cloud_id}", (math.cos(a) * r_c, math.sin(a) * r_c, z_c),
                a + math.pi * 0.5, sc, mats, col, root,
            )
            cloud_id += 1

    return root


def _build_lantern_topper(mats: dict, col):
    """1:1 对齐 01_inkwinter_tree.jpg 右上：六角御制发光宫灯 + 底座环绕青玉雕花祥云。"""
    root = make_empty("INK_LanternTopper_Root", (0, 0, 0), col)
    add_cyl("INK_Top_LotusBase", 0.145, 0.075, 0.16, 8, (0, 0, 0.08), (0, 0, 0), mats["gold"], col, root)
    add_torus("INK_Top_LotusRim", 0.135, 0.022, 16, 6, (0, 0, 0.16), (0, 0, 0), mats["vermilion"], col, root)

    center_z = 0.56
    lantern = make_empty("INK_Top_Lantern", (0, 0, center_z), col, root)
    _add_palace_lantern("INK_Top_MainLantern", (0, 0, 0), 1.48, mats, col, lantern)

    # 底座环绕 4 朵舒展青玉祥云（对齐 01_inkwinter_tree.jpg 右上宫灯座云纹）
    orb0 = make_empty("INK_CloudOrbit_0", (0, 0, 0.24), col, root)
    add_torus("INK_Orb0_JadeRing", 0.36, 0.016, 32, 6, (0, 0, 0), (0, 0, 0), mats["celadon_light"], col, orb0)
    for k in range(4):
        a = (k / 4.0) * math.pi * 2.0
        _add_jade_cloud_medallion(f"INK_TopCloud_{k}", (math.cos(a) * 0.42, math.sin(a) * 0.42, 0.0), a + math.pi * 0.5, 1.45, mats, col, orb0)

    orb1 = make_empty("INK_CloudOrbit_1", (0, 0, center_z), col, root)
    orb1.rotation_euler = (-0.18, 0.18, 0)
    add_torus("INK_Orb1_GoldRing", 0.72, 0.012, 40, 5, (0, 0, 0), (0, 0, 0), mats["gold"], col, orb1)
    for k in range(2):
        a = k * math.pi
        add_sphere(f"INK_Orb1_Lan_{k}", 0.055, (math.cos(a) * 0.72, math.sin(a) * 0.72, 0), (1, 1, 1.22), (0, 0, 0), mats["lantern_glow"], col, orb1, 8, 6)
    return root


def build_tree_inkwinter(mats: dict):
    col = ensure_collection("INK_TreeInkWinter")
    _build_split_ink_plaza(mats, col)
    _build_lantern_tree_chandeliers(mats, col)
    _build_lantern_topper(mats, col)
    return col
