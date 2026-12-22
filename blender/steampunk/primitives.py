"""
模块职责：精密蒸汽朋克机械零件工厂（纯 bmesh 构建，严格拆件并附稳定 UV）。
包含：渐开线梯形齿镂空辐条齿轮、带弯头法兰阀门的管路、独立拆件真空玻璃提灯、
圆周 3D 铆钉环、弧形桁架拱跨与齿轮冠饰，确保所有组件经得起特写审阅。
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


def add_spur_gear(
    name: str,
    pitch_r: float,
    teeth: int,
    thickness: float,
    bore_r: float,
    spokes: int,
    rim_w: float,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    mat=None,
    hub_mat=None,
    col=None,
    parent=None,
    with_rivets: bool = True,
    hollow_ring: bool = False,
):
    """创建独立可旋转的精密直齿镂空辐条齿轮（齿圈 + 梯形齿 + 镂空辐条 + 轴套 + 轴销）。
    当 hollow_ring=True 时只生成完全中空的大齿圈（供圣诞树腰环、旋转木马底座等套合使用）。"""
    root = make_empty(name, loc, col, parent)
    root.rotation_euler = rot
    tooth_h = max(0.022, pitch_r * (math.pi * 0.62 / max(teeth, 6)))
    outer_r = pitch_r + tooth_h * 0.48
    root_r = pitch_r - tooth_h * 0.52
    inner_rim_r = max(bore_r + 0.04, root_r - rim_w) if not hollow_ring else max(0.2, min(bore_r, root_r - 0.06))
    hub_r = max(bore_r + 0.045, min(inner_rim_r * 0.52, pitch_r * 0.28))

    # 1. 外齿圈主体（用 bmesh 精确挤出梯形渐开线风格齿轮轮廓，中间挖空）
    bm = bmesh.new()
    segs = teeth * 4
    hz = thickness * 0.5
    outer_top, outer_bot = [], []
    inner_top, inner_bot = [], []
    for i in range(segs):
        t_idx = i // 4
        phase = i % 4
        base_a = (t_idx / teeth) * math.pi * 2.0
        step_a = (math.pi * 2.0) / teeth
        # 梯形齿：0=齿根起, 1=齿顶起, 2=齿顶止, 3=齿根止
        if phase == 0:
            a = base_a + step_a * 0.14
            r = root_r
        elif phase == 1:
            a = base_a + step_a * 0.27
            r = outer_r
        elif phase == 2:
            a = base_a + step_a * 0.53
            r = outer_r
        else:
            a = base_a + step_a * 0.66
            r = root_r
        ca, sa = math.cos(a), math.sin(a)
        outer_top.append(bm.verts.new((ca * r, sa * r, hz)))
        outer_bot.append(bm.verts.new((ca * r, sa * r, -hz)))
        inner_top.append(bm.verts.new((ca * inner_rim_r, sa * inner_rim_r, hz)))
        inner_bot.append(bm.verts.new((ca * inner_rim_r, sa * inner_rim_r, -hz)))

    for i in range(segs):
        ni = (i + 1) % segs
        bm.faces.new((outer_top[i], outer_top[ni], inner_top[ni], inner_top[i]))
        bm.faces.new((inner_bot[i], inner_bot[ni], outer_bot[ni], outer_bot[i]))
        bm.faces.new((outer_bot[i], outer_bot[ni], outer_top[ni], outer_top[i]))
        bm.faces.new((inner_top[i], inner_top[ni], inner_bot[ni], inner_bot[i]))

    _box_project_uv(bm, 1.4)
    _finish_mesh(f"{name}_Rim", bm, (0, 0, 0), (0, 0, 0), mat, col, root, smooth=False)

    # 2. 镂空辐条（当辐条数 > 0、非中空大齿圈且空间充足时生成）
    hm = hub_mat if hub_mat is not None else mat
    if not hollow_ring and spokes > 0 and inner_rim_r > hub_r + 0.025:
        spoke_len = inner_rim_r - hub_r * 0.55
        spoke_w = max(0.022, min(rim_w * 0.85, pitch_r * 0.14))
        spoke_t = thickness * 0.72
        for s in range(spokes):
            a = (s / spokes) * math.pi * 2.0
            mid_r = (hub_r * 0.55 + inner_rim_r) * 0.5
            add_beveled_box(
                f"{name}_Spoke_{s}",
                (spoke_len, spoke_w, spoke_t),
                (math.cos(a) * mid_r, math.sin(a) * mid_r, 0),
                (0, 0, a),
                mat,
                col,
                root,
                bevel=min(0.008, spoke_t * 0.25),
                segs=1,
            )

    # 3. 中心轮毂与轴销（仅实心轴齿轮生成；中空套环齿圈改加内沿压边圆环）
    if hollow_ring:
        add_torus(f"{name}_InnerBead", inner_rim_r + 0.015, max(0.016, thickness * 0.28), max(24, teeth), 6, (0, 0, 0), (0, 0, 0), hm, col, root)
    else:
        add_cyl(f"{name}_Hub", hub_r, hub_r * 0.96, thickness * 1.28, 16, (0, 0, 0), (0, 0, 0), hm, col, root)
        if bore_r > 0.012:
            add_cyl(f"{name}_Axle", bore_r, bore_r, thickness * 1.56, 12, (0, 0, 0), (0, 0, 0), mat, col, root)

    # 4. 可选轮缘铆钉圈（提升近距微距机械质感）
    if with_rivets and (hollow_ring or spokes >= 4) and (root_r - inner_rim_r) >= 0.05:
        rr = (root_r + inner_rim_r) * 0.5
        riv_r = max(0.010, min(0.018, (root_r - inner_rim_r) * 0.18))
        rc = max(8, teeth // 2 if hollow_ring else spokes * 2)
        for ri in range(rc):
            a = (ri / rc) * math.pi * 2.0 + math.pi / rc
            add_sphere(
                f"{name}_Riv_{ri}",
                riv_r,
                (math.cos(a) * rr, math.sin(a) * rr, hz + riv_r * 0.3),
                (1.0, 1.0, 0.58),
                (0, 0, 0),
                hm,
                col,
                root,
                6,
                5,
            )
    return root


def add_rivet_ring(name: str, radius: float, count: int, rivet_r: float, loc, rot, mat, col, parent, axis: str = "Z"):
    """沿圆周均布 3D 圆顶铆钉圈（默认在 XY 平面绕 Z 轴排布）。"""
    grp = make_empty(name, loc, col, parent)
    grp.rotation_euler = rot
    for i in range(count):
        a = (i / count) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        if axis == "Z":
            pos = (ca * radius, sa * radius, 0)
            sc = (1.0, 1.0, 0.65)
        elif axis == "Y":
            pos = (ca * radius, 0, sa * radius)
            sc = (1.0, 0.65, 1.0)
        else:
            pos = (0, ca * radius, sa * radius)
            sc = (0.65, 1.0, 1.0)
        add_sphere(f"{name}_{i}", rivet_r, pos, sc, (0, 0, 0), mat, col, grp, 6, 5)
    return grp


def add_pipe_run(
    name: str,
    waypoints: list[tuple[float, float, float]],
    radius: float,
    pipe_mat,
    flange_mat,
    col,
    parent,
    with_valve: bool = False,
    valve_mat=None,
):
    """沿路径点生成直铜管段 + 球形弯头 + 六角法兰盘 + 可选手轮压力阀。"""
    grp = make_empty(name, (0, 0, 0), col, parent)
    pts = [Vector(p) for p in waypoints]
    for i in range(len(pts) - 1):
        p0, p1 = pts[i], pts[i + 1]
        vec = p1 - p0
        length = vec.length
        if length < 1e-4:
            continue
        mid = (p0 + p1) * 0.5
        quat = vec.normalized().to_track_quat("Z", "Y")
        rot = quat.to_euler()
        add_cyl(f"{name}_Seg_{i}", radius, radius, length, 10, tuple(mid), tuple(rot), pipe_mat, col, grp)
        # 在每段两端加凸起法兰环
        for f_idx, t in enumerate([0.14, 0.86]):
            fp = p0.lerp(p1, t)
            add_cyl(
                f"{name}_Flg_{i}_{f_idx}",
                radius * 1.48,
                radius * 1.48,
                max(0.022, radius * 0.65),
                8,
                tuple(fp),
                tuple(rot),
                flange_mat,
                col,
                grp,
            )
    # 拐点球形弯头
    for i in range(1, len(pts) - 1):
        add_sphere(f"{name}_Elb_{i}", radius * 1.24, tuple(pts[i]), (1, 1, 1), (0, 0, 0), flange_mat, col, grp, 10, 8)
    # 可选复古压力手轮阀（置于第一段中点）
    if with_valve and len(pts) >= 2:
        mid = pts[0].lerp(pts[1], 0.5)
        vec = (pts[1] - pts[0]).normalized()
        side = vec.cross(Vector((0, 0, 1)))
        if side.length < 0.1:
            side = Vector((1, 0, 0))
        side.normalize()
        stem_pos = mid + side * (radius * 1.65)
        stem_rot = side.to_track_quat("Z", "Y").to_euler()
        add_cyl(f"{name}_ValveStem", radius * 0.42, radius * 0.42, radius * 2.2, 8, tuple(stem_pos), tuple(stem_rot), flange_mat, col, grp)
        wheel_pos = mid + side * (radius * 2.65)
        vm = valve_mat if valve_mat is not None else flange_mat
        add_torus(f"{name}_ValveWheel", radius * 1.45, radius * 0.28, 12, 6, tuple(wheel_pos), tuple(stem_rot), vm, col, grp)
    return grp


def add_vacuum_lantern(name: str, height: float, radius: float, mats: dict, col, parent, loc=(0, 0, 0), rot=(0, 0, 0)):
    """独立拆件组装的蒸汽朋克玻璃管真空灯笼（铜底座 + 护笼 4 柱 + 玻璃管 + 发光螺旋灯丝 + 通风铜帽）。"""
    grp = make_empty(name, loc, col, parent)
    grp.rotation_euler = rot
    # 1. 阶梯黄铜底座
    add_cyl(f"{name}_Base0", radius * 1.32, radius * 1.18, height * 0.14, 12, (0, 0, height * 0.07), (0, 0, 0), mats["bronze"], col, grp)
    add_cyl(f"{name}_Base1", radius * 1.12, radius * 1.0, height * 0.08, 12, (0, 0, height * 0.18), (0, 0, 0), mats["brass"], col, grp)
    # 2. 透亮玻璃圆管
    glass_h = height * 0.56
    glass_z = height * 0.22 + glass_h * 0.5
    add_cyl(f"{name}_Glass", radius * 0.86, radius * 0.86, glass_h, 14, (0, 0, glass_z), (0, 0, 0), mats["lantern_glass"], col, grp)
    # 3. 内部暖金发光灯丝芯 + 双电极铜片
    add_cyl(f"{name}_Filament", radius * 0.26, radius * 0.22, glass_h * 0.66, 10, (0, 0, glass_z), (0, 0, 0), mats["filament_glow"], col, grp)
    add_sphere(f"{name}_FilBulb", radius * 0.34, (0, 0, glass_z + glass_h * 0.16), (1, 1, 1.25), (0, 0, 0), mats["filament_glow"], col, grp, 10, 8)
    # 4. 4 根黄铜竖向防护柱 + 中腰箍环
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        add_cyl(
            f"{name}_Guard_{i}",
            radius * 0.09,
            radius * 0.09,
            glass_h + height * 0.04,
            6,
            (math.cos(a) * radius * 0.98, math.sin(a) * radius * 0.98, glass_z),
            (0, 0, 0),
            mats["brass_bright"],
            col,
            grp,
        )
    add_torus(f"{name}_MidRing", radius * 1.0, radius * 0.07, 14, 6, (0, 0, glass_z), (0, 0, 0), mats["brass"], col, grp)
    # 5. 上层通风穹顶铜帽 + 装饰尖顶
    cap_z = height * 0.22 + glass_h
    add_cyl(f"{name}_CapCollar", radius * 1.06, radius * 1.18, height * 0.07, 12, (0, 0, cap_z + height * 0.035), (0, 0, 0), mats["brass"], col, grp)
    add_cyl(f"{name}_CapDome", radius * 1.06, radius * 0.34, height * 0.13, 12, (0, 0, cap_z + height * 0.13), (0, 0, 0), mats["copper"], col, grp)
    add_sphere(f"{name}_Finial", radius * 0.22, (0, 0, cap_z + height * 0.22), (1, 1, 1.2), (0, 0, 0), mats["brass_bright"], col, grp, 8, 6)
    return grp


def add_truss_arch_span(
    name: str,
    span: float,
    arch_h: float,
    width: float,
    segments: int,
    mats: dict,
    col,
    parent,
):
    """生成抛物线拱形黄铜桁架机械小桥（拱肋 + 木桥板 + X 交叉斜撑护栏 + 铆钉节点）。"""
    grp = make_empty(name, (0, 0, 0), col, parent)

    def arch_z(t: float) -> float:
        # t in [0, 1]，两端 0，中跨 arch_h
        return arch_h * (1.0 - (2.0 * t - 1.0) ** 2)

    half_w = width * 0.5
    half_s = span * 0.5

    # 1. 四座石铜铆钉桥墩
    for sx in [-1, 1]:
        for sy in [-1, 1]:
            px = sx * (half_s + 0.06)
            py = sy * (half_w + 0.035)
            add_beveled_box(f"{name}_Pier_{sx}_{sy}", (0.18, 0.13, 0.24), (px, py, 0.04), (0, 0, 0), mats["stone_base"], col, grp, bevel=0.018, segs=1)
            add_beveled_box(f"{name}_PierCap_{sx}_{sy}", (0.21, 0.16, 0.045), (px, py, 0.175), (0, 0, 0), mats["bronze"], col, grp, bevel=0.008, segs=1)
            add_cyl(f"{name}_PostEnd_{sx}_{sy}", 0.032, 0.028, 0.28, 8, (px, py, 0.32), (0, 0, 0), mats["brass"], col, grp)
            add_sphere(f"{name}_PostBall_{sx}_{sy}", 0.04, (px, py, 0.48), (1, 1, 1), (0, 0, 0), mats["brass_bright"], col, grp, 8, 6)

    # 2. 沿拱曲线铺设 14 块独立圆弧木桥面板
    plank_n = max(12, segments * 2)
    for i in range(plank_n):
        t = (i + 0.5) / plank_n
        x = (t - 0.5) * span
        z = arch_z(t) + 0.12
        dz_dt = -4.0 * arch_h * (2.0 * t - 1.0)
        slope = math.atan2(dz_dt, span)
        add_beveled_box(
            f"{name}_Plank_{i}",
            (span / plank_n * 0.92, width * 0.96, 0.036),
            (x, 0, z),
            (0, -slope, 0),
            mats["wood_plank"],
            col,
            grp,
            bevel=0.006,
            segs=1,
        )

    # 3. 双侧主拱肋 + 扶手上弦 + 竖杆 + X 形交叉斜撑
    rail_h = 0.22
    for sy in [-1, 1]:
        ry = sy * half_w
        pts_deck = []
        pts_top = []
        for i in range(segments + 1):
            t = i / segments
            x = (t - 0.5) * span
            zd = arch_z(t) + 0.12
            pts_deck.append(Vector((x, ry, zd)))
            pts_top.append(Vector((x, ry, zd + rail_h)))
            # 竖向桁架杆
            add_cyl(f"{name}_Vert_{sy}_{i}", 0.014, 0.014, rail_h, 6, (x, ry, zd + rail_h * 0.5), (0, 0, 0), mats["brass"], col, grp)
            add_sphere(f"{name}_NodeD_{sy}_{i}", 0.022, (x, ry, zd), (1, 1, 1), (0, 0, 0), mats["copper"], col, grp, 6, 5)
            add_sphere(f"{name}_NodeT_{sy}_{i}", 0.022, (x, ry, zd + rail_h), (1, 1, 1), (0, 0, 0), mats["brass_bright"], col, grp, 6, 5)
        for i in range(segments):
            for tag, p0, p1, r, mk in [
                ("Rib", pts_deck[i], pts_deck[i + 1], 0.024, "bronze"),
                ("Hand", pts_top[i], pts_top[i + 1], 0.018, "brass_bright"),
                ("XA", pts_deck[i], pts_top[i + 1], 0.010, "brass"),
                ("XB", pts_top[i], pts_deck[i + 1], 0.010, "brass"),
            ]:
                v = p1 - p0
                mid = (p0 + p1) * 0.5
                rot = v.normalized().to_track_quat("Z", "Y").to_euler()
                add_cyl(f"{name}_{tag}_{sy}_{i}", r, r, v.length, 6, tuple(mid), tuple(rot), mats[mk], col, grp)
    return grp
