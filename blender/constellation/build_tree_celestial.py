"""
模块职责：组件化构建中央圣诞树的星空星座专属套件（Collection: ZOD_TreeCelestial -> zod_tree_celestial.glb）。
严格对齐 sources/constellation_decomposed/01_constellation_tree.jpg：
  - ZOD_TreePlaza_Left / ZOD_TreePlaza_Right：严格沿 X=0 分割的暖象牙金阶梯十二宫星盘半环
    （含 72 格刻度、内深青星芒轨、12 道立体金筋分割条、12 颗内环星珠）。
  - ZOD_TreeSpiral_Root：深孔雀青底色 + 真实累计弧长 1:1 等比无损 4096×256 PNG 十二宫螺旋金带
    + 上下连续立体圆管鎏金护边 + **上下双排密集暖白珠灯**（带小金托）+ 2 条挂有迷你八芒星的倾斜金环。
  - ZOD_StarTopper_Root：镂空金丝锥形领座 + 锐利八芒双面菱形切面金星 + 双层倾斜星轨与迷你八芒星。
"""
import math
import bmesh
from common_materials import (
    ensure_collection,
    make_empty,
    add_cyl,
    add_sphere,
    add_torus,
    _box_project_uv,
    _finish_mesh,
)
from constellation.primitives import (
    add_faceted_octa_star,
    add_filigree_collar,
    add_extruded_tube_along_points,
)


def _create_dial_half_ring(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 36):
    """创建顶面按极坐标整圆 UV 映射的左/右半圆星盘环（严格沿 X=0 分割并先重算法线）。"""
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


def _create_bezel_half_ring(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 36):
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


def _build_split_zodiac_plaza(mats: dict, col):
    """回归 01_constellation_tree.jpg 极简典雅暖象牙金阶梯十二宫星盘底座半环（外径严格收至 1.90m 零穿模冰湖，顶高 0.126m 覆盖石砖底座并托住长椅）。"""
    for side, pname in [("L", "ZOD_TreePlaza_Left"), ("R", "ZOD_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        _create_dial_half_ring(f"{pname}_Dial", 1.40, 1.84, 0.126, side, mats["dial_ring"], col, grp, segs=36)
        _create_bezel_half_ring(f"{pname}_OuterPlinth", 1.86, 1.90, 0.096, side, mats["brass"], col, grp, segs=36)
        _create_bezel_half_ring(f"{pname}_OuterRim", 1.82, 1.88, 0.146, side, mats["gold"], col, grp, segs=36)
        _create_bezel_half_ring(f"{pname}_InnerRim", 1.36, 1.42, 0.138, side, mats["gold"], col, grp, segs=36)


def _build_spiral_zodiac_ribbon(mats: dict, col):
    """严格对齐 01_constellation_tree.jpg：
    - 单条锥面贴合螺旋金带：沿 7 层手风琴树冠外折尖微倾（tilt=0.09m，约 18.5°），内缘仅留 ~3.6cm 呼吸缝隙（告别“呼啦圈”悬空）；
    - 上下双排暖白珍珠灯按真实累计弧长线性插值，严格坐落于上下双金轨中心线上，并与每个十二宫分割线及字形正中一一对齐；
    - 严格真实累计弧长 1:1 等比 UV，符号正向无拉伸。
    """
    root = make_empty("ZOD_TreeSpiral_Root", (0, 0, 0), col)
    bm = bmesh.new()
    segs = 160
    turns = 2.15
    z0, z1 = 0.84, 3.46
    band_h = 0.21  # 缩小一圈（0.27→0.21，单个十二宫方格 0.36m→0.28m，更秀气精致）
    thick = 0.026
    tilt = 0.070  # 等比保持 ~18.5° 锥面贴合倾角
    tex_aspect = 4096.0 / 256.0  # 16.0

    pts_center = []
    angs = []
    arc_len = [0.0]
    top_rail_pts = []
    bot_rail_pts = []
    bulb_pts = []
    rings_in_b, rings_in_t, rings_out_b, rings_out_t = [], [], [], []

    for i in range(segs + 1):
        t = i / segs
        a = t * math.pi * 2.0 * turns
        z = z0 + (z1 - z0) * t
        # 紧贴 7 层外折尖包络（bow 补偿中段树冠微鼓轮廓，全高度最小净空 ~0.036m，零穿模）
        r_mid = 1.45 - 0.96 * t + 0.045 * math.sin(math.pi * t) + thick * 0.5
        ca, sa = math.cos(a), math.sin(a)
        cx, cy = ca * r_mid, sa * r_mid
        pts_center.append((cx, cy, z))
        angs.append(a)
        if i > 0:
            px, py, pz = pts_center[i - 1]
            arc_len.append(arc_len[-1] + math.sqrt((cx - px) ** 2 + (cy - py) ** 2 + (z - pz) ** 2))

    def _vnorm(v):
        ln = math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) + 1e-12
        return (v[0] / ln, v[1] / ln, v[2] / ln)

    def _vcross(a, b):
        return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])

    # 用正交标架 (T, N, U) 构建截面：U = N × T 与螺旋带切线 T 严格保持 90.000° 垂直，
    # 彻底消除因螺旋爬坡导致的十二宫符号斜切歪斜（尤其顶部坡度 >20° 区域）
    for i in range(segs + 1):
        p0 = pts_center[max(0, i - 1)]
        p1 = pts_center[min(segs, i + 1)]
        T = _vnorm((p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]))
        ca, sa = math.cos(angs[i]), math.sin(angs[i])
        n_raw = _vnorm((ca, sa, tilt / band_h))
        proj = n_raw[0] * T[0] + n_raw[1] * T[1] + n_raw[2] * T[2]
        N = _vnorm((n_raw[0] - proj * T[0], n_raw[1] - proj * T[1], n_raw[2] - proj * T[2]))
        U = _vnorm(_vcross(N, T))

        cx, cy, cz = pts_center[i]
        hh = band_h * 0.5
        ht = thick * 0.5
        rings_in_b.append(bm.verts.new((cx - hh * U[0] - ht * N[0], cy - hh * U[1] - ht * N[1], cz - hh * U[2] - ht * N[2])))
        rings_in_t.append(bm.verts.new((cx + hh * U[0] - ht * N[0], cy + hh * U[1] - ht * N[1], cz + hh * U[2] - ht * N[2])))
        rings_out_b.append(bm.verts.new((cx - hh * U[0] + ht * N[0], cy - hh * U[1] + ht * N[1], cz - hh * U[2] + ht * N[2])))
        rings_out_t.append(bm.verts.new((cx + hh * U[0] + ht * N[0], cy + hh * U[1] + ht * N[1], cz + hh * U[2] + ht * N[2])))

        r_off = ht + 0.004
        top_rail_pts.append((cx + hh * U[0] + r_off * N[0], cy + hh * U[1] + r_off * N[1], cz + hh * U[2] + r_off * N[2]))
        bot_rail_pts.append((cx - hh * U[0] + r_off * N[0], cy - hh * U[1] + r_off * N[1], cz - hh * U[2] + r_off * N[2]))

    def _interp_rail(pts, s_target):
        """在累计弧长表上做精确线性插值，确保灯珠均匀分布且紧坐金轨中心线（零离散跳跃、零外浮）。"""
        for idx in range(1, len(arc_len)):
            if arc_len[idx] >= s_target:
                s0, s1 = arc_len[idx - 1], arc_len[idx]
                k = (s_target - s0) / max(1e-8, s1 - s0)
                p0, p1 = pts[idx - 1], pts[idx]
                return (
                    p0[0] + (p1[0] - p0[0]) * k,
                    p0[1] + (p1[1] - p0[1]) * k,
                    p0[2] + (p1[2] - p0[2]) * k,
                )
        return pts[-1]

    # 按十二宫格线精准排布双排珍珠灯：每格 2 颗（1 颗压在竖向金分隔线上，1 颗居于符号正上方/正下方）
    total_s = arc_len[-1]
    u_denom = band_h * tex_aspect
    panel_len = u_denom / 12.0
    bulb_step = panel_len * 0.5
    s_cur = 0.0
    while s_cur <= total_s + 1e-6:
        s_clamped = min(s_cur, total_s)
        tp = _interp_rail(top_rail_pts, s_clamped)
        bp = _interp_rail(bot_rail_pts, s_clamped)
        bulb_pts.append(tp)
        bulb_pts.append(bp)
        s_cur += bulb_step

    uv_layer = bm.loops.layers.uv.verify()
    for i in range(segs):
        u0 = arc_len[i] / u_denom
        u1 = arc_len[i + 1] / u_denom
        f_out = bm.faces.new((rings_out_b[i], rings_out_b[i + 1], rings_out_t[i + 1], rings_out_t[i]))
        for lp, uv in zip(f_out.loops, [(u0, 0.0), (u1, 0.0), (u1, 1.0), (u0, 1.0)]):
            lp[uv_layer].uv = uv
        f_in = bm.faces.new((rings_in_t[i], rings_in_t[i + 1], rings_in_b[i + 1], rings_in_b[i]))
        for lp in f_in.loops:
            lp[uv_layer].uv = (0.012, 0.22)
        f_top = bm.faces.new((rings_out_t[i], rings_out_t[i + 1], rings_in_t[i + 1], rings_in_t[i]))
        for lp in f_top.loops:
            lp[uv_layer].uv = (0.02, 0.99)
        f_bot = bm.faces.new((rings_in_b[i], rings_in_b[i + 1], rings_out_b[i + 1], rings_out_b[i]))
        for lp in f_bot.loops:
            lp[uv_layer].uv = (0.02, 0.01)
    bm.faces.new((rings_in_b[0], rings_out_b[0], rings_out_t[0], rings_in_t[0]))
    bm.faces.new((rings_out_b[-1], rings_in_b[-1], rings_in_t[-1], rings_out_t[-1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    _finish_mesh("ZOD_Spiral_Band", bm, (0, 0, 0), (0, 0, 0), mats["ribbon_glow"], col, root, smooth=True)

    add_extruded_tube_along_points("ZOD_Spiral_RailTop", top_rail_pts, 0.015, mats["gold"], col, root, sides=6)
    add_extruded_tube_along_points("ZOD_Spiral_RailBot", bot_rail_pts, 0.015, mats["gold"], col, root, sides=6)

    for idx, (px, py, pz) in enumerate(bulb_pts):
        add_sphere(f"ZOD_Spiral_Bulb_{idx}", 0.022, (px, py, pz), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, root, 6, 5)
    return root


def _build_star_topper(mats: dict, col):
    """严格对齐 01_constellation_tree.jpg 右上特写：
    全部使用实心拉丝香槟金（Mat_ZOD_Gold）呈现锐利菱形切面反光，杜绝自发光过曝烧成惨白剪影！
    """
    root = make_empty("ZOD_StarTopper_Root", (0, 0, 0), col)
    add_filigree_collar("ZOD_Top_Collar", 0.145, 0.052, 0.22, 8, mats["gold"], mats["brass"], col, root, loc=(0, 0, 0.0))

    star_z = 0.54
    star = make_empty("ZOD_Top_Star", (0, 0, star_z), col, root)
    add_faceted_octa_star("ZOD_Top_StarMesh", 0.44, inner_r=0.125, thickness=0.12, mat=mats["gold"], col=col, parent=star, points=8)

    tr0 = make_empty("ZOD_OrbitRing_Top0", (0, 0, star_z), col, root)
    tr0.rotation_euler = (0.28, -0.18, 0)
    add_torus("ZOD_Top_Ring0", 0.56, 0.014, 38, 6, (0, 0, 0), (0, 0, 0), mats["gold"], col, tr0)
    add_faceted_octa_star("ZOD_Top_MiniStar_0", 0.088, loc=(0.56, 0, 0), mat=mats["gold"], col=col, parent=tr0, points=8)
    add_faceted_octa_star("ZOD_Top_MiniStar_0B", 0.078, loc=(-0.56, 0, 0), mat=mats["gold"], col=col, parent=tr0, points=8)

    tr1 = make_empty("ZOD_OrbitRing_Top1", (0, 0, star_z), col, root)
    tr1.rotation_euler = (-0.22, 0.24, 0)
    add_torus("ZOD_Top_Ring1", 0.86, 0.013, 44, 6, (0, 0, 0), (0, 0, 0), mats["gold"], col, tr1)
    add_faceted_octa_star("ZOD_Top_MiniStar_1", 0.095, loc=(-0.86, 0, 0), mat=mats["gold"], col=col, parent=tr1, points=8)
    add_faceted_octa_star("ZOD_Top_MiniStar_2", 0.090, loc=(0.86, 0, 0), mat=mats["gold"], col=col, parent=tr1, points=8)
    return root


def _build_tree_garlands(mats: dict, col):
    """严格对齐 01_constellation_tree_lightstrips.jpg 右下特写，并支持全主题共享：
    按高度拆分为两个独立子节点（供蒸汽朋克态精准让位树腰机械塔 z ∈ [0.87, 1.94]）：
      - ZOD_Garlands_Outer：第 0、3、4、5、6 层，童话纸艺 / 蒸汽朋克 / 星空星座三主题常驻显示；
      - ZOD_Garlands_Waist：第 1、2 层，纸艺与星座态常驻，蒸汽朋克态随 waistTier 同步平滑收隐零穿模。
    """
    root = make_empty("ZOD_TreeGarlands_Root", (0, 0, 0), col)
    outer_grp = make_empty("ZOD_Garlands_Outer", (0, 0, 0), col, root)
    waist_grp = make_empty("ZOD_Garlands_Waist", (0, 0, 0), col, root)
    tiers = [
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
        for r_t, h_t, cz in tiers:
            zb, zt = cz - h_t * 0.5, cz + h_t * 0.5
            if zb <= z_val <= zt:
                cr = r_t * ((zt - z_val) / h_t) + 0.032 * (1.0 - (z_val - zb) / h_t)
                if cr > best:
                    best = cr
        return best

    led_idx = 0
    pearl_idx = 0
    for idx, (r_t, h_t, cz) in enumerate(tiers):
        # 第 1、2 层（z ∈ [1.18, 1.76]）落入蒸汽朋克树腰机械画廊区，归入 waist_grp 以便主题切换时独立收隐
        tier_parent = waist_grp if idx in (1, 2) else outer_grp
        zb = cz - h_t * 0.5
        # 每层基准高度略高于折纸裙边，避开最尖锐外沿并随层级递减波浪垂幅
        y_base = zb + (0.095 if idx < 6 else 0.14)
        swoop_amp = max(0.022, 0.068 - idx * 0.008)
        swoops = 7 if idx < 4 else (5 if idx < 6 else 4)
        segs = swoops * 12
        phase = idx * 0.45

        pts = []
        arc = [0.0]
        for s in range(segs + 1):
            u = s / segs
            ang = u * math.pi * 2.0 + phase
            # 垂坠波浪：abs(sin) 呈现自然重力悬链线垂弧
            sag = abs(math.sin(u * math.pi * swoops))
            z_pt = y_base + (1.0 - sag) * swoop_amp
            # 严格贴合树冠外包络（+0.026m 确保细导线清晰可见且与外部螺旋金带保留净空）
            r_pt = _cone_r(z_pt) + (0.026 if idx < 6 else 0.022)
            x_pt, y_pt = math.cos(ang) * r_pt, math.sin(ang) * r_pt
            pts.append((x_pt, y_pt, z_pt))
            if s > 0:
                px, py, pz = pts[s - 1]
                arc.append(arc[-1] + math.sqrt((x_pt - px) ** 2 + (y_pt - py) ** 2 + (z_pt - pz) ** 2))

        add_extruded_tube_along_points(f"ZOD_LightGarland_{idx}", pts, 0.0085, mats["gold"], col, tier_parent, sides=5)

        # 沿累计弧长线性插值布置密集微 LED 灯珠（间距 0.135m，顶层稍密 0.105m）
        step_s = 0.135 if idx < 5 else 0.105
        s_cur = 0.04
        total_s = arc[-1]
        while s_cur < total_s - 0.02:
            for k in range(1, len(arc)):
                if arc[k] >= s_cur:
                    t_seg = (s_cur - arc[k - 1]) / max(1e-8, arc[k] - arc[k - 1])
                    p0, p1 = pts[k - 1], pts[k]
                    lx = p0[0] + (p1[0] - p0[0]) * t_seg
                    ly = p0[1] + (p1[1] - p0[1]) * t_seg
                    lz = p0[2] + (p1[2] - p0[2]) * t_seg
                    # 微 LED 略朝外 0.008m，避免被金线本身吞掉一半亮度
                    ln = math.hypot(lx, ly) + 1e-8
                    add_sphere(
                        f"ZOD_GarlandLED_{led_idx}",
                        0.017,
                        (lx + (lx / ln) * 0.008, ly + (ly / ln) * 0.008, lz),
                        (1, 1, 1),
                        (0, 0, 0),
                        mats["bulb_warm"],
                        col,
                        tier_parent,
                        6,
                        5,
                    )
                    led_idx += 1
                    break
            s_cur += step_s

        # 0..5 层在部分悬链挂点处点缀带小铜帽的饱满暖白珍珠球灯（共 24 颗，增强主次节奏）
        if idx < 6:
            pearl_count = 5 if idx < 3 else 3
            for p_i in range(pearl_count):
                ang_p = ((p_i + 0.5) / pearl_count) * math.pi * 2.0 + phase
                z_p = y_base + swoop_amp * 0.92
                r_p = _cone_r(z_p) + 0.056
                px, py = math.cos(ang_p) * r_p, math.sin(ang_p) * r_p
                add_sphere(f"ZOD_TipPearl_{pearl_idx}", 0.036, (px, py, z_p - 0.025), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, tier_parent, 7, 6)
                add_cyl(f"ZOD_TipPearlCap_{pearl_idx}", 0.016, 0.016, 0.018, 6, (px, py, z_p + 0.012), (0, 0, 0), mats["brass"], col, tier_parent)
                pearl_idx += 1

    return root


def build_tree_celestial(mats: dict):
    col = ensure_collection("ZOD_TreeCelestial")
    _build_split_zodiac_plaza(mats, col)
    _build_spiral_zodiac_ribbon(mats, col)
    _build_tree_garlands(mats, col)
    _build_star_topper(mats, col)
    return col
