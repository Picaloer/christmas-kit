"""
模块职责：构建中央圣诞树的原生一体蒸汽朋克机械套件（Collection: SP_TreeClockwork -> sp_tree_clockwork.glb）。
严格对照 01_steampunk_tree.jpg，摒弃旧版外凸大铁笼与厚重铆钉环：
  - SP_TreePlaza_Left / SP_TreePlaza_Right：两级紧凑优雅的拉丝黄铜/青铜外镶边半圆环（严格沿 X=0 切分）。
  - SP_TreeCollar_Root：嵌入树腰（第 2 层纸松收缩后显露）的双层中空古铜/黄铜齿圈
                        + 4 枚内嵌行星小齿轮 + 4 盏修长圆顶爱迪生玻璃罩提灯。
  - SP_Orrery_Root：纤细轻盈的树顶天体仪（发光圆月 + 3 层细铜轨道环 + 双行星 + 12 芒金日）。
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
from steampunk.primitives import add_spur_gear, add_vacuum_lantern


def _create_half_ring(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 18):
    """创建严格按 X=0 分割的左半圆（x<=0）或右半圆（x>=0）阶梯圆环。"""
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
    _box_project_uv(bm, 1.2)
    return _finish_mesh(name, bm, (0, 0, height * 0.5), (0, 0, 0), mat, col, parent, smooth=False)


def _build_split_plaza(mats: dict, col):
    """仅保留紧凑优雅的两级拉丝黄铜/青铜外镶边半圆环（贴合原石砖广场外沿，零冗余铆钉）。"""
    for side, pname in [("L", "SP_TreePlaza_Left"), ("R", "SP_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        _create_half_ring(f"{pname}_OuterCurb", 1.74, 1.88, 0.115, side, mats["bronze"], col, grp, segs=18)
        _create_half_ring(f"{pname}_InnerTrim", 1.66, 1.78, 0.135, side, mats["brass"], col, grp, segs=18)


def _build_tree_collar(mats: dict, col):
    """嵌入圣诞树腰部开合空间（z ∈ [0.92, 1.68]）的精致双层齿圈灯笼画廊。"""
    root = make_empty("SP_TreeCollar_Root", (0, 0, 0), col)

    # 中央深青铜轴芯与两层内置传动盘（收拢树冠间隙不显空洞）
    add_cyl("SP_Collar_Core", 0.42, 0.44, 0.74, 14, (0, 0, 1.29), (0, 0, 0), mats["bronze"], col, root)
    add_torus("SP_Collar_CoreRing0", 0.45, 0.022, 18, 5, (0, 0, 1.06), (0, 0, 0), mats["brass"], col, root)
    add_torus("SP_Collar_CoreRing1", 0.44, 0.020, 18, 5, (0, 0, 1.38), (0, 0, 0), mats["copper"], col, root)

    # 2 层修长中空古铜/黄铜大齿圈（对应 01_steampunk_tree.jpg 简洁通透腰环）
    gear_specs = [
        ("SP_Collar_Gear_0", 1.28, 26, 0.068, 0.96, 0, 0.16, 1.06, "brass", "bronze"),
        ("SP_Collar_Gear_1", 1.18, 24, 0.062, 0.88, 0, 0.14, 1.34, "copper", "brass"),
    ]
    for gname, pr, teeth, thk, br, sp, rw, gz, mk, hk in gear_specs:
        add_spur_gear(
            gname, pr, teeth, thk, br, sp, rw,
            (0, 0, gz), (0, 0, 0), mats[mk], mats[hk],
            col, root, with_rivets=False, hollow_ring=True,
        )

    # 4 枚内嵌式行星小齿轮（完全收在双层齿圈内部 r=0.82，绝不外凸突兀）
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0
        add_spur_gear(
            f"SP_Collar_SatGear_{i}",
            0.16, 10, 0.046, 0.03, 4, 0.036,
            (math.cos(a) * 0.82, math.sin(a) * 0.82, 1.12),
            (0, 0, a),
            mats["brass_bright"] if i % 2 == 0 else mats["copper"],
            mats["bronze"],
            col, root, with_rivets=False,
        )

    # 4 盏竖直爱迪生玻璃罩提灯（立于下层齿圈台面 r=1.04，通透暖光）
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        lx, ly = math.cos(a) * 1.04, math.sin(a) * 1.04
        add_vacuum_lantern(f"SP_Collar_Lantern_{i}", 0.58, 0.115, mats, col, root, loc=(lx, ly, 1.10))

    return root


def _build_sun_emblem(name: str, outer_r: float, mats: dict, col, parent, loc=(0, 0, 0)):
    """轻盈 12 芒立体发光金日饰件。"""
    sun = make_empty(name, loc, col, parent)
    add_sphere(f"{name}_Core", outer_r * 0.48, (0, 0, 0), (1, 0.65, 1), (0, 0, 0), mats["sun_glow"], col, sun, 10, 8)
    add_torus(f"{name}_Rim", outer_r * 0.52, outer_r * 0.08, 14, 5, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, sun)
    for i in range(12):
        a = (i / 12.0) * math.pi * 2.0
        ray_len = outer_r * (0.56 if i % 2 == 0 else 0.40)
        dist = outer_r * 0.48 + ray_len * 0.44
        add_cyl(
            f"{name}_Ray_{i}",
            outer_r * 0.09, 0.006, ray_len, 5,
            (math.cos(a) * dist, 0, math.sin(a) * dist),
            (0, math.pi * 0.5 - a, 0),
            mats["brass_bright"] if i % 2 == 0 else mats["sun_glow"],
            col, sun,
        )
    return sun


def _build_orrery(mats: dict, col):
    """纤细轻盈的树顶黄铜天体仪（原点位于底座底面，替代纸艺五角星）。"""
    root = make_empty("SP_Orrery_Root", (0, 0, 0), col)

    base = make_empty("SP_Orrery_Base", (0, 0, 0), col, root)
    add_cyl("SP_Orrery_Pedestal", 0.30, 0.20, 0.16, 10, (0, 0, 0.08), (0, 0, 0), mats["bronze"], col, base)
    add_torus("SP_Orrery_BaseRim", 0.30, 0.022, 14, 5, (0, 0, 0.03), (0, 0, 0), mats["brass_bright"], col, base)
    add_spur_gear("SP_Orrery_BaseGear", 0.24, 14, 0.042, 0.045, 5, 0.044, (0, 0, 0.19), (0, 0, 0), mats["brass_bright"], mats["copper"], col, base, with_rivets=False)
    add_cyl("SP_Orrery_Shaft", 0.032, 0.028, 0.56, 8, (0, 0, 0.42), (0, 0, 0), mats["brass"], col, base)
    add_spur_gear("SP_Orrery_SideGear_0", 0.12, 10, 0.028, 0.022, 4, 0.024, (0.24, 0, 0.34), (0, math.pi * 0.5, 0), mats["copper"], mats["brass_bright"], col, base, with_rivets=False)

    moon_z = 0.72
    moon = make_empty("SP_Orrery_Moon", (0, 0, moon_z), col, root)
    add_sphere("SP_Orrery_MoonBall", 0.21, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["moon_glow"], col, moon, 12, 10)
    add_torus("SP_Orrery_MoonBand", 0.22, 0.015, 18, 5, (0, 0, 0), (0, 0, 0), mats["brass"], col, moon)

    r0 = make_empty("SP_Orrery_Ring_0", (0, 0, moon_z), col, root)
    r0.rotation_euler = (0.30, -0.18, 0)
    add_torus("SP_Orrery_Track_0", 0.48, 0.015, 28, 5, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, r0)
    add_sphere("SP_Orrery_Planet_Teal", 0.080, (-0.48, 0, 0.07), (1, 1, 1), (0, 0, 0), mats["planet_teal"], col, r0, 10, 8)
    add_cyl("SP_Orrery_Pin_Teal", 0.010, 0.010, 0.07, 5, (-0.48, 0, 0.035), (0, 0, 0), mats["brass"], col, r0)

    r1 = make_empty("SP_Orrery_Ring_1", (0, 0, moon_z), col, root)
    r1.rotation_euler = (-0.42, 0.24, 0)
    add_torus("SP_Orrery_Track_1", 0.72, 0.015, 28, 5, (0, 0, 0), (0, 0, 0), mats["brass"], col, r1)
    amber = make_empty("SP_Orrery_Saturn", (0.72, 0, 0.07), col, r1)
    add_sphere("SP_Orrery_Planet_Amber", 0.088, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["planet_amber"], col, amber, 10, 8)
    add_torus("SP_Orrery_Planet_Ring", 0.135, 0.012, 16, 5, (0, 0, 0), (0.35, 0.2, 0), mats["brass_bright"], col, amber)
    add_spur_gear("SP_Orrery_TrackGear_1", 0.10, 10, 0.022, 0.018, 4, 0.022, (-0.72, 0, 0), (0, 0, 0), mats["copper"], mats["brass_bright"], col, r1, with_rivets=False)

    r2 = make_empty("SP_Orrery_Ring_2", (0, 0, moon_z), col, root)
    r2.rotation_euler = (0.18, 0.32, 0)
    add_torus("SP_Orrery_Track_2A", 0.98, 0.015, 28, 5, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, r2)
    add_sphere("SP_Orrery_Planet_Crim", 0.072, (-0.98, 0, 0.05), (1, 1, 1), (0, 0, 0), mats["planet_crimson"], col, r2, 10, 8)
    _build_sun_emblem("SP_Orrery_Sun", 0.24, mats, col, r2, loc=(0.98, 0, 0.10))

    return root


def build_tree_clockwork(mats: dict):
    col = ensure_collection("SP_TreeClockwork")
    _build_split_plaza(mats, col)
    _build_tree_collar(mats, col)
    _build_orrery(mats, col)
    return col
