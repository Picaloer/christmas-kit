"""
模块职责：1:1 对齐 sources/candyland_decomposed/01_candyland_tree.jpg 构建全新「去螺旋」法式翻糖蛋糕圣诞树套件
（Collection: CND_TreeCandy -> cnd_tree_candy.glb）。
核心视觉特征（彻底打破螺旋带重样！）：
  - CND_TreePlaza_Left / Right：红白薄荷旋纹内盘 + 焦糖姜饼外圈 + 糖霜花边 + 4 根对称矗立拐杖糖（外径 <= 1.88m 零穿模溜冰场）；
  - CND_TreeSpiral_Root（无螺旋！水平层叠翻糖挂件群）：
      * 6 层贴合 7 层手风琴树冠外包络的「波浪奶油糖霜垂边花边（Scalloped Royal Icing Swags & Drips）」；
      * 饱满双层法式马卡龙（草莓粉/开心果绿/柠檬黄）、高光泽放射薄荷漩涡糖盘、糖霜五角星姜饼曲奇与迷你拐杖糖垂挂装饰；
  - CND_CandyTopper_Root：红白薄荷糖霜皇冠座（8 瓣奶油糖珠尖冠）+ 发光糖霜五角星姜饼树顶 + 精致微马卡龙光环。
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
from constellation.primitives import add_faceted_octa_star, add_extruded_tube_along_points


# 7 层手风琴纸树外包络（严格与 dioramaWorld / clipping-regression 保持一致）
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
    """返回高度区间 [z_lo, z_hi] 内 7 层手风琴树冠的最大外包络半径，保证垂挂件全高零穿模。"""
    best = 0.24
    steps = 12
    for i in range(steps + 1):
        z = z_lo + (z_hi - z_lo) * (i / steps)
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


def _add_candy_cane(name: str, loc, rot, scale: float, mats: dict, col, parent):
    grp = make_empty(name, loc, col, parent)
    grp.rotation_euler = rot
    grp.scale = (scale, scale, scale)
    pts = [
        (0.0, 0.0, 0.0),
        (0.0, 0.0, 0.22),
        (0.0, 0.0, 0.36),
        (0.032, 0.0, 0.43),
        (0.088, 0.0, 0.45),
        (0.135, 0.0, 0.40),
        (0.145, 0.0, 0.32),
    ]
    add_extruded_tube_along_points(f"{name}_Shaft", pts, 0.025, mats["peppermint"], col, grp, sides=8)
    return grp


def _add_macaron_ornament(name: str, loc, rot, radius: float, shell_mat, mats: dict, col, parent):
    """精致法式双层马卡龙（上下圆壳 + 奶油夹心）。"""
    grp = make_empty(name, loc, col, parent)
    grp.rotation_euler = rot
    add_sphere(f"{name}_Top", radius, (0, 0, radius * 0.36), (1.0, 1.0, 0.52), (0, 0, 0), shell_mat, col, grp, 10, 7)
    add_sphere(f"{name}_Bot", radius, (0, 0, -radius * 0.36), (1.0, 1.0, 0.52), (0, 0, 0), shell_mat, col, grp, 10, 7)
    add_torus(f"{name}_Cream", radius * 0.88, radius * 0.24, 14, 5, (0, 0, 0), (0, 0, 0), mats["icing"], col, grp)
    return grp


def _add_peppermint_disc_ornament(name: str, loc, rot, radius: float, mats: dict, col, parent):
    """极坐标 UV 放射红白薄荷硬糖圆盘挂件。"""
    bm = bmesh.new()
    segs = 18
    ht = 0.024
    vt, vb = [], []
    for i in range(segs):
        a = (i / segs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        vt.append(bm.verts.new((ca * radius, -ht, sa * radius)))
        vb.append(bm.verts.new((ca * radius, ht, sa * radius)))
    cf = bm.verts.new((0, -ht * 1.15, 0))
    cb = bm.verts.new((0, ht * 1.15, 0))
    for i in range(segs):
        ni = (i + 1) % segs
        bm.faces.new((cf, vt[ni], vt[i]))
        bm.faces.new((cb, vb[i], vb[ni]))
        bm.faces.new((vt[i], vt[ni], vb[ni], vb[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    uv_layer = bm.loops.layers.uv.verify()
    inv_r = 0.49 / max(radius, 0.01)
    for f in bm.faces:
        for lp in f.loops:
            co = lp.vert.co
            lp[uv_layer].uv = (co.x * inv_r + 0.5, co.z * inv_r + 0.5)
    return _finish_mesh(name, bm, loc, rot, mats["peppermint_disc"], col, parent, smooth=False)


def _build_split_candy_plaza(mats: dict, col):
    """左右对半红白薄荷姜饼底座 + 4 根对称矗立拐杖糖（严格收在 r<=1.88m 零穿模溜冰场）。"""
    for side, pname in [("L", "CND_TreePlaza_Left"), ("R", "CND_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        _create_half_ring_polar_uv(f"{pname}_Dial", 1.38, 1.84, 0.128, side, mats["plaza_dial"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_OuterBiscuit", 1.82, 1.88, 0.112, side, mats["gingerbread"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_OuterIcing", 1.80, 1.86, 0.146, side, mats["icing"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_InnerIcing", 1.36, 1.42, 0.138, side, mats["icing"], col, grp, segs=36)
        # 对齐 01_candyland_tree.jpg：左右各 2 根对称矗立红白拐杖糖（共 4 根，严格位于 r=1.74m 处不超外径 1.88m）
        angles = [math.pi * 0.72, math.pi * 1.28] if side == "L" else [-math.pi * 0.28, math.pi * 0.28]
        for k, a in enumerate(angles):
            cx, cy = math.cos(a) * 1.72, math.sin(a) * 1.72
            _add_candy_cane(f"{pname}_StandCane_{k}", (cx, cy, 0.12), (0, 0, a), 1.05, mats, col, grp)


def _build_patisserie_tier_ornaments(mats: dict, col):
    """1:1 对齐 01_candyland_tree.jpg：完全去螺旋！改用 6 层水平波浪奶油糖霜垂边 + 马卡龙/薄荷糖盘/姜饼星曲奇/迷你拐杖糖挂件。"""
    # 沿用节点名 CND_TreeSpiral_Root 以保持 loader/layer 零断链，但内部彻底为非螺旋法式蛋糕层叠结构！
    root = make_empty("CND_TreeSpiral_Root", (0, 0, 0), col)
    mac_mats = [mats["strawberry"], mats["mint"], mats["lemon"], mats["strawberry"]]

    # 1. 5 层水平波浪奶油糖霜花边（Scalloped Royal-Icing Swags）+ 垂坠糖霜滴珠
    swag_specs = [
        (0, 0.78, 10, 0.068, 0.030),
        (1, 1.30, 9, 0.062, 0.028),
        (2, 1.82, 8, 0.056, 0.026),
        (3, 2.34, 7, 0.050, 0.024),
        (4, 2.86, 6, 0.044, 0.022),
        (5, 3.36, 5, 0.036, 0.020),
    ]
    drip_idx = 0
    for tier_idx, z_base, waves, amp, tube_r in swag_specs:
        segs = waves * 10
        pts = []
        for s in range(segs + 1):
            u = s / segs
            a = u * math.pi * 2.0
            sag = abs(math.sin(u * math.pi * waves))
            z_pt = z_base + (1.0 - sag) * amp
            # 按管径上下垂直跨度取最大树冠包络 + 安全净空，保证 maxPen == 0
            r_pt = _safe_band_r(z_pt - tube_r - 0.02, z_pt + tube_r + 0.02) + tube_r + 0.025
            pts.append((math.cos(a) * r_pt, math.sin(a) * r_pt, z_pt))
        add_extruded_tube_along_points(f"CND_IcingSwag_{tier_idx}", pts, tube_r, mats["icing"], col, root, sides=6)

        for w_i in range(waves):
            a_val = ((w_i + 0.5) / waves) * math.pi * 2.0
            z_val = z_base - 0.018
            drip_h = tube_r * 0.92 * 1.65
            r_val = _safe_band_r(z_val - 0.028 - drip_h, z_val + drip_h) + tube_r + 0.032
            add_sphere(
                f"CND_IcingDrip_{drip_idx}", tube_r * 0.92,
                (math.cos(a_val) * r_val, math.sin(a_val) * r_val, z_val - 0.028),
                (0.75, 0.75, 1.65), (0, 0, 0), mats["icing"], col, root, 6, 5,
            )
            drip_idx += 1

    # 2. 错落垂挂的法式甜点大挂件（按每个挂件完整垂直高度带取安全半径，杜绝穿入下层松叶）
    orn_layers = [
        (0.92, 8, 0.095),
        (1.48, 7, 0.088),
        (2.02, 7, 0.082),
        (2.56, 6, 0.078),
        (3.12, 6, 0.072),
    ]
    orn_id = 0
    for l_idx, (z_c, count, sz) in enumerate(orn_layers):
        for k in range(count):
            a = ((k + (0.5 if l_idx % 2 else 0.0)) / count) * math.pi * 2.0
            face_rot_z = a + math.pi * 0.5
            kind = (orn_id + l_idx) % 4
            if kind == 0:
                r_o = _safe_band_r(z_c - sz * 1.1, z_c + sz * 1.1) + sz * 1.05 + 0.02
                ox, oy = math.cos(a) * r_o, math.sin(a) * r_o
                _add_macaron_ornament(
                    f"CND_Mac_{orn_id}", (ox, oy, z_c), (0.35, 0, face_rot_z),
                    sz * 0.92, mac_mats[orn_id % len(mac_mats)], mats, col, root,
                )
            elif kind == 1:
                r_o = _safe_band_r(z_c - sz, z_c + sz) + 0.055
                ox, oy = math.cos(a) * r_o, math.sin(a) * r_o
                _add_peppermint_disc_ornament(
                    f"CND_MintDisc_{orn_id}", (ox, oy, z_c), (0.18, 0, face_rot_z),
                    sz * 0.90, mats, col, root,
                )
            elif kind == 2:
                r_o = _safe_band_r(z_c - sz * 1.1, z_c + sz * 1.1) + 0.055
                ox, oy = math.cos(a) * r_o, math.sin(a) * r_o
                add_faceted_octa_star(
                    f"CND_StarCookie_{orn_id}", sz * 1.02, inner_r=sz * 0.44, thickness=0.024,
                    loc=(ox, oy, z_c), rot=(0.15, 0, face_rot_z),
                    mat=mats["gingerbread"], col=col, parent=root, points=5,
                )
                add_sphere(f"CND_StarCookieIcing_{orn_id}", sz * 0.22, (ox * 1.02, oy * 1.02, z_c), (1, 1, 1), (0, 0, 0), mats["icing"], col, root, 6, 5)
            else:
                r_o = _safe_band_r(z_c - 0.16, z_c + 0.14) + 0.045
                ox, oy = math.cos(a) * r_o, math.sin(a) * r_o
                _add_candy_cane(f"CND_TreeCane_{orn_id}", (ox, oy, z_c - 0.14), (0, 0, a), 0.56, mats, col, root)
            orn_id += 1

    return root


def _build_candy_topper(mats: dict, col):
    """1:1 对齐 01_candyland_tree.jpg：红白薄荷糖霜皇冠座 + 发光糖霜五角星姜饼树冠 + 迷你马卡龙公转环。"""
    root = make_empty("CND_CandyTopper_Root", (0, 0, 0), col)
    # 1. 红白薄荷皇冠底座 + 8 瓣带草莓糖珠的奶油皇冠尖
    crown_base = make_empty("CND_Top_Crown", (0, 0, 0.08), col, root)
    add_torus("CND_Crown_Band", 0.21, 0.055, 22, 8, (0, 0, 0.05), (0, 0, 0), mats["peppermint"], col, crown_base)
    add_torus("CND_Crown_IcingBot", 0.22, 0.024, 22, 6, (0, 0, 0.0), (0, 0, 0), mats["icing"], col, crown_base)
    for i in range(8):
        a = (i / 8.0) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        add_cyl(f"CND_Crown_Prong_{i}", 0.036, 0.012, 0.16, 6, (ca * 0.21, sa * 0.21, 0.15), (sa * -0.18, ca * 0.18, 0), mats["icing"], col, crown_base)
        add_sphere(f"CND_Crown_Pearl_{i}", 0.032, (ca * 0.225, sa * 0.225, 0.24), (1, 1, 1), (0, 0, 0), mats["strawberry"], col, crown_base, 8, 6)

    # 2. 发光五角姜饼星（外焦糖姜饼星 + 白糖霜描边 + 中心暖金发光星）
    star_z = 0.56
    star_grp = make_empty("CND_Top_Lollipop", (0, 0, star_z), col, root)
    add_faceted_octa_star("CND_Top_GingerStar", 0.42, inner_r=0.18, thickness=0.075, mat=mats["gingerbread"], col=col, parent=star_grp, points=5)
    add_faceted_octa_star("CND_Top_IcingStar", 0.35, inner_r=0.145, thickness=0.086, mat=mats["icing"], col=col, parent=star_grp, points=5)
    add_faceted_octa_star("CND_Top_GlowStar", 0.26, inner_r=0.105, thickness=0.095, mat=mats["star_glow"], col=col, parent=star_grp, points=5)

    # 3. 轻盈公转马卡龙与拐杖糖小星环（对齐 candyland_master_ref.jpg 树顶漂浮感）
    orb0 = make_empty("CND_CandyOrbit_0", (0, 0, star_z), col, root)
    orb0.rotation_euler = (0.24, -0.16, 0)
    add_torus("CND_Orb0_SugarRing", 0.66, 0.010, 36, 5, (0, 0, 0), (0, 0, 0), mats["icing"], col, orb0)
    for k, (a_deg, mk) in enumerate([(0, "strawberry"), (90, "mint"), (180, "lemon"), (270, "strawberry")]):
        a = math.radians(a_deg)
        _add_macaron_ornament(f"CND_Orb0_Mac_{k}", (math.cos(a) * 0.66, math.sin(a) * 0.66, 0), (0.3, 0, a), 0.068, mats[mk], mats, col, orb0)
    return root


def build_tree_candy(mats: dict):
    col = ensure_collection("CND_TreeCandy")
    _build_split_candy_plaza(mats, col)
    _build_patisserie_tier_ornaments(mats, col)
    _build_candy_topper(mats, col)
    return col
