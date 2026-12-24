"""
模块职责：1:1 对齐 sources/aurora_master_ref.jpg 构建北欧极光水晶冰宫「去螺旋·垂坠银珠冰晶圣诞树」套件
（Collection: AUR_TreeAurora -> aur_tree_aurora.glb）。
核心视觉特征（零螺旋重样 + 零穿模 maxPen == 0.0000）：
  - AUR_TreePlaza_Left / Right：霜银雕花极坐标雪花石阶半环 + 8 片大型切面立体冰晶雪花瓣底座（严格 r<=1.88m 避开冰湖）；
  - AUR_TreeSpiral_Root（无螺旋！1:1 还原参考图分层垂坠银珠链与水晶棱镜吊坠）：
      * 5 层水平波浪垂坠铂银珠链（horizontal scalloped silver-pearl bead swags，每层 6 段优美下垂圆弧）；
      * 24 枚竖直垂挂切面冰晶棱镜吊坠（faceted crystal icicle prisms），精准避开 7 层折纸松冠包络；
      * 18 枚错落点缀于树缘的银丝小雪花与暖金星光烛珠；
  - AUR_CrystalTopper_Root：璀璨暖金与霜银交织的立体切面八角水晶雪花星 + 极光微晶旋转光环。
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


# 严格匹配 Three.js 7 层手风琴圣诞树外包络（供 scripts/clipping-regression.mjs 全顶点校验）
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
    """在 [z_lo, z_hi] 垂直区间采样 13 点取最大树冠半径，保证整件垂挂饰物全顶点零穿树冠。"""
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


def _add_crystal_prism_drop(name: str, loc, scale: float, mats: dict, col, parent):
    """精致八面切面冰晶棱镜垂坠（铂银吊环 + 上窄下尖八角钻石切面水晶）。"""
    grp = make_empty(name, loc, col, parent)
    grp.scale = (scale, scale, scale)
    add_torus(f"{name}_Ring", 0.022, 0.006, 8, 4, (0, 0, 0.14), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, grp)
    add_cyl(f"{name}_Cap", 0.036, 0.018, 0.045, 6, (0, 0, 0.10), (0, 0, 0), mats["silver_bright"], col, grp)
    # 上短锥 + 中棱柱 + 下长尖锥，塑造珠宝切割面折射光感
    add_cyl(f"{name}_Upper", 0.056, 0.034, 0.055, 6, (0, 0, 0.055), (0, 0, 0), mats["crystal_glass"], col, grp)
    add_cyl(f"{name}_Mid", 0.056, 0.056, 0.095, 6, (0, 0, -0.020), (0, 0, 0), mats["crystal_ice"], col, grp)
    add_cyl(f"{name}_Tip", 0.004, 0.056, 0.145, 6, (0, 0, -0.140), (0, 0, 0), mats["crystal_glass"], col, grp)
    return grp


def _add_snowflake_medallion(name: str, loc, rot_z: float, scale: float, mats: dict, col, parent):
    """六角银丝冰花小徽章 + 暖金微型光芯。"""
    grp = make_empty(name, loc, col, parent)
    grp.rotation_euler = (0, 0, rot_z)
    grp.scale = (scale, scale, scale)
    for k in range(3):
        a = (k / 3.0) * math.pi
        add_beveled_box(
            f"{name}_Bar_{k}", (0.145, 0.016, 0.018), (0, 0, 0), (0, a, 0),
            mats["silver_bright"], col, grp, bevel=0.003, segs=1,
        )
    add_sphere(f"{name}_Core", 0.024, (0, 0, 0), (1, 0.7, 1), (0, 0, 0), mats["bulb_warm"], col, grp, 8, 6)
    return grp


def _build_split_aurora_plaza(mats: dict, col):
    """1:1 复刻参考图圣诞树基座：极坐标雪花冰盘 + 8 片放射立体切面冰晶大雪花瓣（严格 r<=1.88m）。"""
    for side, pname in [("L", "AUR_TreePlaza_Left"), ("R", "AUR_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        _create_half_ring_polar_uv(f"{pname}_Dial", 1.32, 1.84, 0.125, side, mats["plaza_dial"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_OuterIce", 1.82, 1.88, 0.112, side, mats["crystal_ice"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_OuterSilver", 1.80, 1.86, 0.142, side, mats["silver_bright"], col, grp, segs=36)
        _create_bezel_half(f"{pname}_InnerSilver", 1.30, 1.37, 0.140, side, mats["silver_bright"], col, grp, segs=36)

        # 左右各 4 片对称立体切面冰晶雪花瓣（避开 X=0 书缝，外缘严格收在 r<=1.82m）
        angles = (
            [math.pi * 0.625, math.pi * 0.875, math.pi * 1.125, math.pi * 1.375]
            if side == "L"
            else [-math.pi * 0.375, -math.pi * 0.125, math.pi * 0.125, math.pi * 0.375]
        )
        for idx, a in enumerate(angles):
            ca, sa = math.cos(a), math.sin(a)
            # 主切面晶体花瓣（r=1.52 居中，长 0.46 -> 延展至 r=1.75）
            add_beveled_box(
                f"{pname}_CrystalPetal_{idx}", (0.44, 0.18, 0.155),
                (ca * 1.52, sa * 1.52, 0.195), (0, 0, a),
                mats["crystal_glass"], col, grp, bevel=0.042, segs=1,
            )
            # 两侧斜向雪花羽枝
            for s_side in [-1, 1]:
                ang_b = a + s_side * 0.56
                bx = ca * 1.56 + math.cos(a + s_side * math.pi * 0.5) * 0.11
                by = sa * 1.56 + math.sin(a + s_side * math.pi * 0.5) * 0.11
                add_beveled_box(
                    f"{pname}_PetalWing_{idx}_{s_side}", (0.20, 0.068, 0.115),
                    (bx, by, 0.175), (0, 0, ang_b),
                    mats["crystal_ice"], col, grp, bevel=0.018, segs=1,
                )
            # 瓣心暖银冰棱镶条
            add_beveled_box(
                f"{pname}_PetalSpine_{idx}", (0.38, 0.032, 0.036),
                (ca * 1.52, sa * 1.52, 0.278), (0, 0, a),
                mats["silver_bright"], col, grp, bevel=0.006, segs=1,
            )


def _build_crystal_swag_tree(mats: dict, col):
    """1:1 对齐参考图：完全无螺旋！5 层波浪垂坠银珠链 + 24 枚水晶棱镜冰坠 + 18 枚银丝雪花烛珠。"""
    root = make_empty("AUR_TreeSpiral_Root", (0, 0, 0), col)

    # 1. 5 层水平波浪垂坠银珠链（每层 6 段优美悬链线圆弧，贴齐每层树冠宽檐外侧零穿模）
    swag_tiers = [
        (0, 1.00, 0.16, 6, 11, 0.030),
        (1, 1.50, 0.15, 6, 10, 0.028),
        (2, 2.00, 0.14, 6, 9,  0.026),
        (3, 2.48, 0.12, 6, 8,  0.024),
        (4, 2.96, 0.10, 6, 7,  0.022),
    ]
    bead_id = 0
    prism_id = 0
    for t_idx, z_top, sag, arches, beads_per_arch, bead_r in swag_tiers:
        phase = (math.pi / arches) if (t_idx % 2 == 1) else 0.0
        for arch_i in range(arches):
            a0 = phase + (arch_i / arches) * math.pi * 2.0
            a1 = phase + ((arch_i + 1) / arches) * math.pi * 2.0
            for b_i in range(beads_per_arch):
                u = b_i / float(beads_per_arch)
                a = a0 + (a1 - a0) * u
                # 优雅抛物线垂坠曲线：两端在 z_top，中央下垂 sag
                z_b = z_top - sag * math.sin(u * math.pi)
                is_peak = (b_i == 0)
                b_mat = mats["bulb_warm"] if (is_peak and (arch_i + t_idx) % 2 == 0) else mats["silver_bright"]
                r_use = bead_r * (1.28 if is_peak else 1.0)
                r_b = _safe_band_r(z_b - r_use - 0.02, z_b + r_use + 0.02) + r_use + 0.028
                add_sphere(
                    f"AUR_SwagBead_{bead_id}", r_use,
                    (math.cos(a) * r_b, math.sin(a) * r_b, z_b),
                    (1, 1, 1), (0, 0, 0), b_mat, col, root, 7, 5,
                )
                bead_id += 1

            # 在前 4 层的每段波谷最低点垂挂 1 枚晶莹切面水晶棱镜冰坠（共 4×6 = 24 枚）
            if t_idx < 4:
                a_mid = (a0 + a1) * 0.5
                p_scale = 0.78 - t_idx * 0.08
                z_drop = z_top - sag - 0.15 * p_scale
                # 按水晶棱镜完整垂直高度 [z_drop - 0.24*s, z_drop + 0.18*s] 取安全外径
                r_drop = _safe_band_r(z_drop - 0.24 * p_scale - 0.02, z_drop + 0.18 * p_scale + 0.02) + 0.068 * p_scale + 0.032
                _add_crystal_prism_drop(
                    f"AUR_CrystalDrop_{prism_id}",
                    (math.cos(a_mid) * r_drop, math.sin(a_mid) * r_drop, z_drop),
                    p_scale, mats, col, root,
                )
                prism_id += 1

    # 2. 3 层错落银丝小雪花星徽点缀（共 18 枚）
    flake_id = 0
    for f_idx, (z_f, cnt, sc) in enumerate([(1.26, 6, 1.05), (2.26, 6, 0.92), (3.26, 6, 0.78)]):
        r_f = _safe_band_r(z_f - 0.09 * sc - 0.02, z_f + 0.09 * sc + 0.02) + 0.036 * sc + 0.032
        for k in range(cnt):
            a = ((k + (0.5 if f_idx % 2 == 0 else 0.0)) / cnt) * math.pi * 2.0
            _add_snowflake_medallion(
                f"AUR_TreeFlake_{flake_id}",
                (math.cos(a) * r_f, math.sin(a) * r_f, z_f),
                a + math.pi * 0.5, sc, mats, col, root,
            )
            flake_id += 1

    return root


def _build_crystal_snowflake_topper(mats: dict, col):
    """1:1 对齐参考图树顶：璀璨暖金与霜银交织的立体八角水晶雪花星 + 极光微晶旋转环。"""
    root = make_empty("AUR_CrystalTopper_Root", (0, 0, 0), col)
    # 铂银棱柱底座 + 冰晶莲座
    add_cyl("AUR_Top_Base", 0.135, 0.068, 0.18, 8, (0, 0, 0.09), (0, 0, 0), mats["silver_bright"], col, root)
    add_torus("AUR_Top_BaseRing", 0.125, 0.020, 16, 6, (0, 0, 0.18), (0, 0, 0), mats["crystal_ice"], col, root)

    center_z = 0.58
    star = make_empty("AUR_Top_Snowflake", (0, 0, center_z), col, root)

    # 中心温暖璀璨星芯（对比冷银冰芒，还原参考图金色耀眼雪花星）
    add_sphere("AUR_Star_CoreGlow", 0.115, (0, 0, 0), (1.0, 0.58, 1.0), (0, 0, 0), mats["star_glow"], col, star, 12, 8)
    add_torus("AUR_Star_SilverHalo", 0.155, 0.018, 20, 6, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, star)

    # 8 条主立体冰晶雪花芒刺 + 羽状雪花分叉
    for k in range(8):
        a = (k / 8.0) * math.pi * 2.0
        is_major = (k % 2 == 0)
        ray_len = 0.44 if is_major else 0.34
        cx = math.sin(a) * (ray_len * 0.52)
        cz = math.cos(a) * (ray_len * 0.52)
        # 主晶体芒刺（垂直平面，正对镜头最耀眼）
        add_cyl(
            f"AUR_Star_Ray_{k}", 0.044 if is_major else 0.032, 0.005, ray_len, 4,
            (cx, 0, cz), (0, a, 0), mats["star_glow"] if is_major else mats["crystal_ice"], col, star,
        )
        # 芒刺两侧对称小雪花羽枝
        branch_r = ray_len * 0.62
        bx, bz = math.sin(a) * branch_r, math.cos(a) * branch_r
        for s_side in [-1, 1]:
            ba = a + s_side * 0.68
            bl = 0.15 if is_major else 0.11
            add_cyl(
                f"AUR_Star_Branch_{k}_{s_side}", 0.018, 0.004, bl, 4,
                (bx + math.sin(ba) * bl * 0.42, 0, bz + math.cos(ba) * bl * 0.42),
                (0, ba, 0), mats["silver_bright"], col, star,
            )
    # 垂直轴向纵深晶刺（360° 旋转观赏依旧饱满立体）
    for sy in [-1, 1]:
        add_cyl(
            f"AUR_Star_DepthRay_{sy}", 0.042, 0.005, 0.24, 4,
            (0, sy * 0.13, 0), (sy * -math.pi * 0.5, 0, 0), mats["crystal_glass"], col, star,
        )

    # 环绕微晶星环（轻微倾斜慢转）
    orb0 = make_empty("AUR_AuroraOrbit_0", (0, 0, center_z), col, root)
    orb0.rotation_euler = (0.28, -0.22, 0)
    add_torus("AUR_Orb0_Ring", 0.56, 0.011, 36, 5, (0, 0, 0), (0, 0, 0), mats["silver_bright"], col, orb0)
    for k in range(4):
        a = (k / 4.0) * math.pi * 2.0
        add_sphere(f"AUR_Orb0_Gem_{k}", 0.032, (math.cos(a) * 0.56, math.sin(a) * 0.56, 0), (1, 1, 1.35), (0, 0, 0), mats["cyan_glow"], col, orb0, 8, 6)

    return root


def build_tree_aurora(mats: dict):
    col = ensure_collection("AUR_TreeAurora")
    _build_split_aurora_plaza(mats, col)
    _build_crystal_swag_tree(mats, col)
    _build_crystal_snowflake_topper(mats, col)
    return col
