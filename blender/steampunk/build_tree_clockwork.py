"""
模块职责：构建中央圣诞树的蒸汽朋克机械改造套件（Collection: SP_TreeClockwork -> sp_tree_clockwork.glb）。
严格参照 sources/steampunk_tree_orrery_assembly.jpg，全组件严格拆分独立可动层级：
  - SP_TreePlaza_Left / SP_TreePlaza_Right：严格沿 X=0 切分的两半圆黄铜阶梯广场底座（内嵌半圆齿轮齿缘与外沿铆钉青铜边），
    挂于左右书页确保翻书 0°~180° 零穿模！
  - SP_TreeCollar_Root：圣诞树中下腰部 3 层独立大齿圈（SP_Collar_Gear_0..2）+ 8 枚卫星小齿轮（SP_Collar_SatGear_0..7）
                        + 4 盏竖直发光玻璃管真空灯笼（SP_Collar_Lantern_0..3）+ 铜护栏管与铆钉青铜腰环
  - SP_Orrery_Root：树顶黄铜天体仪（花冠伞齿轮底座 + 发光圆月 + 3 层倾斜行星轨道环 SP_Orrery_Ring_0..2 + 12 芒金日）
"""
import math
import bmesh
from mathutils import Matrix
from common_materials import (
    ensure_collection,
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
    _box_project_uv,
    _finish_mesh,
)
from steampunk.primitives import add_spur_gear, add_vacuum_lantern, add_rivet_ring


def _create_half_ring(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 20):
    """创建严格按 X=0 分割的左半圆（side='L', x<=0）或右半圆（side='R', x>=0）阶梯圆环。"""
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
    # 封左右两个端面（严格贴 X=0 分缝）
    bm.faces.new((vi_b[0], vo_b[0], vo_t[0], vi_t[0]))
    bm.faces.new((vo_b[-1], vi_b[-1], vi_t[-1], vo_t[-1]))
    _box_project_uv(bm, 1.2)
    return _finish_mesh(name, bm, (0, 0, height * 0.5), (0, 0, 0), mat, col, parent, smooth=False)


def _create_half_gear_rim(name: str, pitch_r: float, teeth_half: int, thickness: float, side: str, mat, col, parent):
    """创建半圆形嵌入式外齿缘（与双半圆黄铜广场无缝啮合）。"""
    bm = bmesh.new()
    a0 = math.pi * 0.5 if side == "L" else -math.pi * 0.5
    span = math.pi
    inner_r = pitch_r - 0.14
    root_r = pitch_r - 0.038
    outer_r = pitch_r + 0.042
    hz = thickness * 0.5
    vt_o, vb_o, vt_i, vb_i = [], [], [], []
    step = span / teeth_half
    for t in range(teeth_half):
        base = a0 + t * step
        for frac, r in [(0.08, root_r), (0.24, outer_r), (0.56, outer_r), (0.72, root_r)]:
            a = base + step * frac
            ca, sa = math.cos(a), math.sin(a)
            vt_o.append(bm.verts.new((ca * r, sa * r, hz)))
            vb_o.append(bm.verts.new((ca * r, sa * r, -hz)))
            vt_i.append(bm.verts.new((ca * inner_r, sa * inner_r, hz)))
            vb_i.append(bm.verts.new((ca * inner_r, sa * inner_r, -hz)))
    n = len(vt_o)
    for i in range(n - 1):
        bm.faces.new((vt_o[i], vt_o[i + 1], vt_i[i + 1], vt_i[i]))
        bm.faces.new((vb_i[i], vb_i[i + 1], vb_o[i + 1], vb_o[i]))
        bm.faces.new((vb_o[i], vb_o[i + 1], vt_o[i + 1], vt_o[i]))
        bm.faces.new((vt_i[i], vt_i[i + 1], vb_i[i + 1], vb_i[i]))
    bm.faces.new((vb_i[0], vb_o[0], vt_o[0], vt_i[0]))
    bm.faces.new((vb_o[-1], vb_i[-1], vt_i[-1], vt_o[-1]))
    _box_project_uv(bm, 1.3)
    return _finish_mesh(name, bm, (0, 0, thickness * 0.5), (0, 0, 0), mat, col, parent, smooth=False)


def _build_split_plaza(mats: dict, col):
    for side, pname in [("L", "SP_TreePlaza_Left"), ("R", "SP_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        # 外层铆钉青铜阶环 + 中层鎏金黄铜阶环 + 内嵌半圆齿轮边
        _create_half_ring(f"{pname}_OuterCurb", 1.72, 1.98, 0.145, side, mats["bronze"], col, grp)
        _create_half_ring(f"{pname}_MidStep", 1.56, 1.80, 0.165, side, mats["brass"], col, grp)
        _create_half_ring(f"{pname}_InnerTrim", 1.16, 1.32, 0.175, side, mats["brass_bright"], col, grp)
        gear_rim = _create_half_gear_rim(f"{pname}_GearRim", 1.52, 14, 0.055, side, mats["copper"], col, grp)
        gear_rim.location.z = 0.155
        # 外沿铆钉弧
        a0 = math.pi * 0.56 if side == "L" else -math.pi * 0.44
        for i in range(9):
            a = a0 + (i / 8.0) * math.pi * 0.88
            add_sphere(
                f"{pname}_Riv_{i}",
                0.024,
                (math.cos(a) * 1.98, math.sin(a) * 1.98, 0.08),
                (1.0, 1.0, 0.85),
                (0, 0, 0),
                mats["brass_bright"],
                col,
                grp,
                6,
                5,
            )


def _build_tree_collar(mats: dict, col):
    """套于圣诞树中下腰部（Blender z ∈ [0.68, 1.90]）的 3 层咬合齿轮平台 + 4 盏真空玻璃提灯。"""
    root = make_empty("SP_TreeCollar_Root", (0, 0, 0), col)

    # 3 层独立中空大齿圈（套在圣诞树树身外圈，Three.js 中反向咬合旋转）
    gear_specs = [
        ("SP_Collar_Gear_0", 1.48, 30, 0.085, 1.18, 0, 0.17, 0.84, "brass", "copper"),
        ("SP_Collar_Gear_1", 1.36, 26, 0.095, 1.06, 0, 0.16, 1.24, "brass_bright", "bronze"),
        ("SP_Collar_Gear_2", 1.18, 22, 0.075, 0.90, 0, 0.14, 1.62, "copper", "brass_bright"),
    ]
    for gname, pr, teeth, thk, br, sp, rw, gz, mk, hk in gear_specs:
        add_spur_gear(gname, pr, teeth, thk, br, sp, rw, (0, 0, gz), (0, 0, 0), mats[mk], mats[hk], col, root, with_rivets=True, hollow_ring=True)

    # 中腰厚实铆钉青铜承重外箍环 + 铜护栏管
    add_torus("SP_Collar_FrameRing", 1.44, 0.055, 28, 8, (0, 0, 1.16), (0, 0, 0), mats["bronze"], col, root)
    add_rivet_ring("SP_Collar_FrameRiv", 1.50, 20, 0.022, (0, 0, 1.16), (0, 0, 0), mats["brass_bright"], col, root)
    add_torus("SP_Collar_RailTop", 1.42, 0.022, 28, 6, (0, 0, 1.42), (0, 0, 0), mats["copper"], col, root)

    # 8 枚外挂行星啮合小齿轮（绕腰环 360° 均布）
    for i in range(8):
        a = (i / 8.0) * math.pi * 2.0 + math.pi / 8.0
        r = 1.44
        gz = 1.28 if i % 2 == 0 else 0.98
        add_spur_gear(
            f"SP_Collar_SatGear_{i}",
            0.16,
            10,
            0.055,
            0.032,
            4,
            0.04,
            (math.cos(a) * r, math.sin(a) * r, gz),
            (0, 0, a),
            mats["brass_bright"] if i % 2 == 0 else mats["copper"],
            mats["bronze"],
            col,
            root,
            with_rivets=False,
        )

    # 4 盏竖直发光玻璃管真空灯笼（90° 均布于中层平台托架）
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        lx, ly = math.cos(a) * 1.46, math.sin(a) * 1.46
        # 灯笼底座承重牛腿托盘
        add_cyl(f"SP_Collar_LanBracket_{i}", 0.14, 0.18, 0.10, 10, (lx, ly, 1.14), (0, 0, 0), mats["bronze"], col, root)
        add_vacuum_lantern(f"SP_Collar_Lantern_{i}", 0.72, 0.145, mats, col, root, loc=(lx, ly, 1.18))
        # 装饰连接立管
        add_cyl(f"SP_Collar_Pipe_{i}", 0.022, 0.022, 0.34, 6, (math.cos(a + 0.39) * 1.38, math.sin(a + 0.39) * 1.38, 1.30), (0, 0, 0), mats["copper"], col, root)

    return root


def _build_sun_emblem(name: str, outer_r: float, mats: dict, col, parent, loc=(0, 0, 0)):
    """12 芒立体发光金日饰件。"""
    sun = make_empty(name, loc, col, parent)
    add_sphere(f"{name}_Core", outer_r * 0.48, (0, 0, 0), (1, 0.65, 1), (0, 0, 0), mats["sun_glow"], col, sun, 12, 10)
    add_torus(f"{name}_Rim", outer_r * 0.52, outer_r * 0.09, 16, 6, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, sun)
    for i in range(12):
        a = (i / 12.0) * math.pi * 2.0
        ray_len = outer_r * (0.58 if i % 2 == 0 else 0.42)
        dist = outer_r * 0.50 + ray_len * 0.45
        add_cyl(
            f"{name}_Ray_{i}",
            outer_r * 0.10,
            0.008,
            ray_len,
            6,
            (math.cos(a) * dist, 0, math.sin(a) * dist),
            (0, math.pi * 0.5 - a, 0),
            mats["brass_bright"] if i % 2 == 0 else mats["sun_glow"],
            col,
            sun,
        )
    return sun


def _build_orrery(mats: dict, col):
    """树顶黄铜天体仪（原点位于底座底面，Three.js 端挂载在树顶 y=4.02 替代纸艺五角星）。"""
    root = make_empty("SP_Orrery_Root", (0, 0, 0), col)

    # 花冠底座 + 水平/竖直伞齿轮驱动机构
    base = make_empty("SP_Orrery_Base", (0, 0, 0), col, root)
    add_cyl("SP_Orrery_Pedestal", 0.36, 0.24, 0.18, 12, (0, 0, 0.09), (0, 0, 0), mats["bronze"], col, base)
    add_torus("SP_Orrery_BaseRim", 0.36, 0.03, 16, 6, (0, 0, 0.04), (0, 0, 0), mats["brass_bright"], col, base)
    add_spur_gear("SP_Orrery_BaseGear", 0.28, 16, 0.05, 0.05, 5, 0.05, (0, 0, 0.21), (0, 0, 0), mats["brass_bright"], mats["copper"], col, base, with_rivets=False)
    add_cyl("SP_Orrery_Shaft", 0.04, 0.034, 0.62, 10, (0, 0, 0.44), (0, 0, 0), mats["brass"], col, base)
    # 侧面小驱动齿轮
    add_spur_gear("SP_Orrery_SideGear_0", 0.14, 10, 0.035, 0.024, 4, 0.03, (0.28, 0, 0.36), (0, math.pi * 0.5, 0), mats["copper"], mats["brass_bright"], col, base, with_rivets=False)

    # 中心发光暖金圆月 + 赤道黄铜铆钉带
    moon_z = 0.78
    moon = make_empty("SP_Orrery_Moon", (0, 0, moon_z), col, root)
    add_sphere("SP_Orrery_MoonBall", 0.23, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["moon_glow"], col, moon, 16, 12)
    add_torus("SP_Orrery_MoonBand", 0.242, 0.02, 20, 6, (0, 0, 0), (0, 0, 0), mats["brass"], col, moon)
    add_rivet_ring("SP_Orrery_MoonRiv", 0.258, 10, 0.012, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, moon)

    # 3 层倾斜黄铜行星轨道环（独立节点，在 Three.js 中按不同角速度反向旋转）
    r0 = make_empty("SP_Orrery_Ring_0", (0, 0, moon_z), col, root)
    r0.rotation_euler = (0.30, -0.18, 0)
    add_torus("SP_Orrery_Track_0", 0.52, 0.022, 32, 6, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, r0)
    add_sphere("SP_Orrery_Planet_Teal", 0.088, (-0.52, 0, 0.08), (1, 1, 1), (0, 0, 0), mats["planet_teal"], col, r0, 12, 10)
    add_cyl("SP_Orrery_Pin_Teal", 0.012, 0.012, 0.08, 6, (-0.52, 0, 0.04), (0, 0, 0), mats["brass"], col, r0)

    r1 = make_empty("SP_Orrery_Ring_1", (0, 0, moon_z), col, root)
    r1.rotation_euler = (-0.42, 0.24, 0)
    add_torus("SP_Orrery_Track_1", 0.78, 0.024, 36, 6, (0, 0, 0), (0, 0, 0), mats["brass"], col, r1)
    amber = make_empty("SP_Orrery_Saturn", (0.78, 0, 0.08), col, r1)
    add_sphere("SP_Orrery_Planet_Amber", 0.095, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["planet_amber"], col, amber, 12, 10)
    add_torus("SP_Orrery_Planet_Ring", 0.145, 0.014, 18, 5, (0, 0, 0), (0.35, 0.2, 0), mats["brass_bright"], col, amber)
    add_spur_gear("SP_Orrery_TrackGear_1", 0.11, 10, 0.024, 0.02, 4, 0.024, (-0.78, 0, 0), (0, 0, 0), mats["copper"], mats["brass_bright"], col, r1, with_rivets=False)

    r2 = make_empty("SP_Orrery_Ring_2", (0, 0, moon_z), col, root)
    r2.rotation_euler = (0.18, 0.32, 0)
    add_torus("SP_Orrery_Track_2A", 1.06, 0.022, 42, 6, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, r2)
    add_torus("SP_Orrery_Track_2B", 1.12, 0.012, 42, 5, (0, 0, 0), (0, 0, 0), mats["copper"], col, r2)
    add_sphere("SP_Orrery_Planet_Crim", 0.078, (-1.06, 0, 0.05), (1, 1, 1), (0, 0, 0), mats["planet_crimson"], col, r2, 10, 8)
    _build_sun_emblem("SP_Orrery_Sun", 0.26, mats, col, r2, loc=(1.06, 0, 0.12))

    return root


def build_tree_clockwork(mats: dict):
    col = ensure_collection("SP_TreeClockwork")
    _build_split_plaza(mats, col)
    _build_tree_collar(mats, col)
    _build_orrery(mats, col)
    return col
