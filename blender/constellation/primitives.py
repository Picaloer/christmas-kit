"""
模块职责：星空星座主题可复用组件化 Python bmesh 建模工具库。
设计说明（面向熟悉 Python/Go 的读者）：
  - 所有高频精密件（八芒切面钻石星、镂空金丝锥座、双轨双排珠灯螺旋带、分段青铜/孔雀青天文台穹顶、
    多级黄铜折射望远镜、雕花金檐、星顶复古街灯、立体羽毛飞马翼）一律封装为纯参数化 bmesh 组件函数；
  - 新建 bmesh 网格后统一执行 recalc_face_normals() + normal_update()，彻底杜绝法线反向导致的 UV 退化与黑面；
  - 坐标约定：Blender Z-up、正面朝 -Y；导出 Three.js 后为 Y-up、正面朝 +Z。
"""
import math
import bmesh
from mathutils import Vector, Matrix
from common_materials import (
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
    _box_project_uv,
    _finish_mesh,
)


def add_faceted_octa_star(
    name: str,
    outer_r: float,
    inner_r: float | None = None,
    thickness: float | None = None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    mat=None,
    col=None,
    parent=None,
    points: int = 8,
):
    """使用 bmesh 雕刻锐利八芒（或任意偶数芒）双面菱形切面立体金星（替代粗糙圆柱拼接）。
    原理：交替取长尖/短尖外轮廓点，前后各设一个隆起中心顶点连成三角扇形刻面，光线掠过棱线呈现珠宝切面反光。
    """
    if inner_r is None:
        inner_r = outer_r * 0.30
    if thickness is None:
        thickness = outer_r * 0.28

    bm = bmesh.new()
    v_front = bm.verts.new((0.0, -thickness, 0.0))
    v_back = bm.verts.new((0.0, thickness, 0.0))
    rim_verts = []
    n = points * 2
    for i in range(n):
        a = (i / n) * math.pi * 2.0 + math.pi * 0.5
        if i % 2 == 0:
            # 偶数顶点交替为长主芒与短副芒
            r = outer_r if (i % 4 == 0) else outer_r * 0.68
        else:
            r = inner_r
        rim_verts.append(bm.verts.new((math.cos(a) * r, 0.0, math.sin(a) * r)))

    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((v_front, rim_verts[ni], rim_verts[i]))
        bm.faces.new((v_back, rim_verts[i], rim_verts[ni]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    _box_project_uv(bm, 1.0 / max(outer_r, 0.01))
    # 使用 flat shading（smooth=False）强化宝石级切面棱线反光
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=False)


def add_filigree_collar(
    name: str,
    r_bot: float,
    r_top: float,
    height: float,
    ribs: int,
    mat_gold,
    mat_accent,
    col,
    parent,
    loc=(0, 0, 0),
):
    """构建镂空金丝锥形底座（对齐 01_constellation_tree.jpg 与 04 木马星顶的雕花金丝领圈）。"""
    grp = make_empty(name, loc, col, parent)
    add_torus(f"{name}_BotRing", r_bot, r_bot * 0.14, 18, 6, (0, 0, 0.01), (0, 0, 0), mat_gold, col, grp)
    add_torus(f"{name}_MidRing", (r_bot + r_top) * 0.52, r_bot * 0.08, 16, 5, (0, 0, height * 0.52), (0, 0, 0), mat_accent, col, grp)
    add_torus(f"{name}_TopRing", r_top, r_bot * 0.14, 14, 6, (0, 0, height), (0, 0, 0), mat_gold, col, grp)
    for i in range(ribs):
        a = (i / ribs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        p0 = Vector((ca * r_bot, sa * r_bot, 0.01))
        p1 = Vector((ca * r_top, sa * r_top, height))
        mid = (p0 + p1) * 0.5
        vec = p1 - p0
        rot = vec.to_track_quat("Z", "Y").to_euler()
        add_cyl(f"{name}_Rib_{i}", r_bot * 0.075, r_bot * 0.06, vec.length, 6, tuple(mid), tuple(rot), mat_gold, col, grp)
        # 镂空拱圈交叉细斜筋
        a_next = ((i + 0.5) / ribs) * math.pi * 2.0
        p2 = Vector((math.cos(a_next) * ((r_bot + r_top) * 0.52), math.sin(a_next) * ((r_bot + r_top) * 0.52), height * 0.52))
        v_d = p2 - p0
        add_cyl(
            f"{name}_Diag_{i}", r_bot * 0.045, r_bot * 0.045, v_d.length, 5,
            tuple((p0 + p2) * 0.5), tuple(v_d.to_track_quat("Z", "Y").to_euler()), mat_accent, col, grp,
        )
    return grp


def add_extruded_tube_along_points(
    name: str,
    pts: list[tuple[float, float, float]],
    radius: float,
    mat,
    col,
    parent,
    sides: int = 8,
):
    """沿任意 3D 采样曲线挤出连续圆管护边/星轨，避免离散小圆柱产生接缝。"""
    bm = bmesh.new()
    rings = []
    n = len(pts)
    for i, (px, py, pz) in enumerate(pts):
        p_prev = pts[max(0, i - 1)]
        p_next = pts[min(n - 1, i + 1)]
        tx, ty, tz = p_next[0] - p_prev[0], p_next[1] - p_prev[1], p_next[2] - p_prev[2]
        tlen = math.sqrt(tx * tx + ty * ty + tz * tz) + 1e-8
        tx, ty, tz = tx / tlen, ty / tlen, tz / tlen
        rlen = math.hypot(px, py)
        if rlen < 1e-4:
            # 当曲线点落在 Z 轴上时（如垂直灯柱/拐杖糖杆身），回退至 +X 法向避免截面半径坍缩为零
            nx, ny, nz = 1.0, 0.0, 0.0
        else:
            nx, ny, nz = px / rlen, py / rlen, 0.0
        # 若切线与参考法向近乎平行，切换参考法向防止叉积退化
        dot_tn = tx * nx + ty * ny + tz * nz
        if abs(dot_tn) > 0.92:
            nx, ny, nz = 0.0, 1.0, 0.0
        bx = ty * nz - tz * ny
        by = tz * nx - tx * nz
        bz = tx * ny - ty * nx
        blen = math.sqrt(bx * bx + by * by + bz * bz) + 1e-8
        bx, by, bz = bx / blen, by / blen, bz / blen
        # 正交化 nx,ny,nz = B x T，保证每个拐角截面都是标准正圆
        nx = by * tz - bz * ty
        ny = bz * tx - bx * tz
        nz = bx * ty - by * tx
        ring = []
        for s in range(sides):
            ang = (s / sides) * math.pi * 2.0
            ca, sa = math.cos(ang), math.sin(ang)
            ring.append(bm.verts.new((
                px + (nx * ca + bx * sa) * radius,
                py + (ny * ca + by * sa) * radius,
                pz + (nz * ca + bz * sa) * radius,
            )))
        rings.append(ring)
    for i in range(n - 1):
        for s in range(sides):
            ns = (s + 1) % sides
            bm.faces.new((rings[i][s], rings[i + 1][s], rings[i + 1][ns], rings[i][ns]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, (0, 0, 0), (0, 0, 0), mat, col, parent, smooth=True)


def add_observatory_dome(name: str, loc, scale: float, mats: dict, col, parent):
    """组件化构建古铜×孔雀青拼瓣天文台穹顶与多级黄铜折射望远镜（对齐 03_constellation_cottages_market.jpg）。"""
    dome = make_empty(name, loc, col, parent)
    dome.scale = (scale, scale, scale)

    # 砌石/深青圆鼓基座 + 铆钉金环
    add_cyl(f"{name}_Drum", 0.255, 0.245, 0.21, 16, (0, 0, 0.105), (0, 0, 0), mats["stone_base"], col, dome)
    add_torus(f"{name}_BaseGold", 0.255, 0.020, 20, 6, (0, 0, 0.21), (0, 0, 0), mats["gold"], col, dome)
    for i in range(12):
        a = (i / 12.0) * math.pi * 2.0
        add_sphere(f"{name}_Rivet_{i}", 0.012, (math.cos(a) * 0.268, math.sin(a) * 0.268, 0.21), (1, 1, 1), (0, 0, 0), mats["brass"], col, dome, 5, 4)

    # 双色交替分段球壳（古铜/孔雀青）+ 立体金色经线筋条
    add_sphere(f"{name}_CapBronze", 0.242, (0, 0, 0.21), (1, 1, 0.94), (0, 0, 0), mats["copper_bronze"], col, dome, 16, 10)
    # 孔雀青釉面半球弧瓣装饰壳
    bm = bmesh.new()
    segs_u, segs_v = 12, 8
    r_shell = 0.246
    for panel in (1, 3, 5, 7, 9, 11):
        u0 = (panel / 12.0) * math.pi * 2.0
        u1 = ((panel + 0.92) / 12.0) * math.pi * 2.0
        # 跳过正前观星槽方向 (-Y, angle ~ -pi/2)
        mid_a = (u0 + u1) * 0.5
        if math.sin(mid_a) < -0.78:
            continue
        grid = []
        for iv in range(segs_v):
            phi = (iv / (segs_v - 1)) * (math.pi * 0.48)
            row = []
            for iu in range(3):
                theta = u0 + (u1 - u0) * (iu / 2.0)
                cp, sp = math.cos(phi), math.sin(phi)
                row.append(bm.verts.new((math.cos(theta) * cp * r_shell, math.sin(theta) * cp * r_shell, sp * r_shell * 0.94 + 0.21)))
            grid.append(row)
        for iv in range(segs_v - 1):
            for iu in range(2):
                bm.faces.new((grid[iv][iu], grid[iv][iu + 1], grid[iv + 1][iu + 1], grid[iv + 1][iu]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    _box_project_uv(bm, 2.0)
    _finish_mesh(f"{name}_TealGores", bm, (0, 0, 0), (0, 0, 0), mats["teal_enamel"], col, dome, smooth=True)

    # 立体金色经线筋条
    for ri in range(6):
        a = (ri / 6.0) * math.pi * 2.0
        if abs(math.cos(a)) < 0.2:
            continue
        add_torus(f"{name}_Rib_{ri}", 0.246, 0.011, 18, 5, (0, 0, 0.21), (math.pi * 0.5, 0, a), mats["gold"], col, dome)

    # 观星开槽与金边
    add_beveled_box(f"{name}_Slit", (0.095, 0.26, 0.23), (0, -0.09, 0.31), (0.36, 0, 0), mats["midnight_dark"], col, dome, bevel=0.008, segs=1)
    for sx in (-0.056, 0.056):
        add_beveled_box(f"{name}_SlitTrim_{sx}", (0.018, 0.27, 0.24), (sx, -0.09, 0.31), (0.36, 0, 0), mats["gold"], col, dome, bevel=0.004, segs=1)

    # 多级阶梯黄铜折射望远镜 + 发光青蓝玻璃物镜
    scope = make_empty(f"{name}_ScopeGrp", (0, -0.09, 0.31), col, dome)
    scope.rotation_euler = (1.02, 0, 0)
    add_cyl(f"{name}_ScopeStage0", 0.032, 0.038, 0.22, 12, (0, 0, 0.14), (0, 0, 0), mats["brass"], col, scope)
    add_torus(f"{name}_ScopeBand0", 0.040, 0.008, 12, 5, (0, 0, 0.24), (0, 0, 0), mats["gold"], col, scope)
    add_cyl(f"{name}_ScopeStage1", 0.040, 0.048, 0.14, 12, (0, 0, 0.30), (0, 0, 0), mats["gold"], col, scope)
    add_torus(f"{name}_LensRim", 0.050, 0.010, 14, 5, (0, 0, 0.37), (0, 0, 0), mats["brass"], col, scope)
    add_sphere(f"{name}_Lens", 0.042, (0, 0, 0.374), (1, 1, 0.36), (0, 0, 0), mats["cyan_glow"], col, scope, 10, 6)
    return dome


def add_star_streetlamp(name: str, total_h: float, mats: dict, col, parent, loc=(0, 0, 0)):
    """组件化构建午夜蓝×黄铜星顶复古灯柱（对齐 03 市集与 01 树底灯柱，严格匹配目标高度）。"""
    grp = make_empty(name, loc, col, parent)
    add_cyl(f"{name}_Foot0", 0.064, 0.048, 0.07, 8, (0, 0, 0.035), (0, 0, 0), mats["midnight_dark"], col, grp)
    add_cyl(f"{name}_Foot1", 0.044, 0.030, 0.08, 8, (0, 0, 0.105), (0, 0, 0), mats["gold"], col, grp)
    shaft_h = max(0.2, total_h - 0.34)
    add_cyl(f"{name}_Shaft", 0.025, 0.019, shaft_h, 8, (0, 0, 0.14 + shaft_h * 0.5), (0, 0, 0), mats["midnight"], col, grp)
    head_z = 0.14 + shaft_h
    add_torus(f"{name}_Collar", 0.034, 0.009, 10, 5, (0, 0, head_z), (0, 0, 0), mats["gold"], col, grp)
    # 方形暖光玻璃灯笼箱 + 四棱铜帽 + 八芒切面金星
    add_cyl(f"{name}_GlowCore", 0.042, 0.056, 0.11, 4, (0, 0, head_z + 0.065), (0, 0, math.pi * 0.25), mats["bulb_warm"], col, grp)
    add_cyl(f"{name}_Cap", 0.074, 0.014, 0.048, 4, (0, 0, head_z + 0.135), (0, 0, math.pi * 0.25), mats["midnight_dark"], col, grp)
    add_faceted_octa_star(f"{name}_Star", 0.075, loc=(0, 0, head_z + 0.20), mat=mats["star_glow"], col=col, parent=grp, points=8)
    return grp


def add_feathered_wing(name: str, side: int, mats: dict, col, parent, loc=(0, 0, 0)):
    """组件化构建三层优美后掠羽毛飞马翼（对齐 04_constellation_pond_carousel.jpg）。"""
    wg = make_empty(name, loc, col, parent)
    # 肩部弧形主骨 + 5 枚渐变长度的舒展羽片
    add_beveled_box(f"{name}_Shoulder", (0.12, 0.07, 0.034), (side * 0.04, 0.01, 0.03), (0.20, side * -0.42, 0), mats["pegasus_wing"], col, wg, bevel=0.014, segs=2)
    feather_specs = [
        (0.09, 0.04, 0.09, 0.18, 0.055, -0.58, 0.12, "pegasus_wing"),
        (0.15, 0.08, 0.15, 0.24, 0.052, -0.74, 0.22, "pegasus_wing"),
        (0.20, 0.12, 0.19, 0.22, 0.044, -0.82, 0.30, "cyan_glow"),
        (0.13, 0.10, 0.06, 0.18, 0.048, -0.48, 0.32, "pegasus_wing"),
        (0.10, 0.13, 0.01, 0.14, 0.040, -0.34, 0.42, "cyan_glow"),
    ]
    for idx, (fx, fy, fz, flen, fw, ry, rz, mk) in enumerate(feather_specs):
        add_beveled_box(
            f"{name}_Feather_{idx}", (flen, fw, 0.018),
            (side * fx, fy, fz), (0.26, side * ry, side * rz),
            mats[mk], col, wg, bevel=0.008, segs=1,
        )
    return wg
