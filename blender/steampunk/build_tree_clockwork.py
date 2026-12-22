"""
模块职责：构建中央圣诞树的精密瑞士钟表级蒸汽朋克套件（Collection: SP_TreeClockwork -> sp_tree_clockwork.glb）。
严格对照 01_steampunk_tree.jpg 并全程使用零噪点丝滑 PBR 材质：
  - SP_TreePlaza_Left / SP_TreePlaza_Right：三阶紧凑拉丝黄铜/青铜外镶边半圆环（沿 X=0 严丝切分）。
  - SP_TreeCollar_Root：多层堆叠齿轮轴芯 + 双层中空大齿圈（SP_Collar_Gear_0..1）
                        + 6 枚内嵌咬合行星齿轮（SP_Collar_SatGear_0..5）
                        + 4 枚下挂装饰小齿轮 + 4 盏高耸高亮爱迪生玻璃罩提灯（立于小齿轮灯座）。
  - SP_Orrery_Root：钟形顶座 + 发光圆月 + 2 层倾斜内浑天仪铜环 + 2 层外行星轨环 + 12 芒金日 + 镂空小齿轮轮。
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


def _create_half_ring(name: str, r_in: float, r_out: float, height: float, side: str, mat, col, parent, segs: int = 20):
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
    """三阶精致拉丝黄铜/青铜外镶边半圆环（贴合原石砖广场外沿，零杂乱铆钉）。"""
    for side, pname in [("L", "SP_TreePlaza_Left"), ("R", "SP_TreePlaza_Right")]:
        grp = make_empty(pname, (0, 0, 0), col)
        _create_half_ring(f"{pname}_OuterCurb", 1.78, 1.90, 0.095, side, mats["bronze"], col, grp, segs=20)
        _create_half_ring(f"{pname}_MidStep", 1.70, 1.82, 0.125, side, mats["brass"], col, grp, segs=20)
        _create_half_ring(f"{pname}_InnerTrim", 1.66, 1.72, 0.138, side, mats["brass_bright"], col, grp, segs=20)


def _create_full_ring(name: str, r_in: float, r_out: float, z_bot: float, z_top: float, mat, col, parent, segs: int = 28):
    """创建闭合水平中空圆环（用于静止青铜灯笼画廊平台，确保零接缝且与旋转齿圈严格分离）。"""
    bm = bmesh.new()
    hz = (z_top - z_bot) * 0.5
    zc = (z_top + z_bot) * 0.5
    vi_t, vi_b, vo_t, vo_b = [], [], [], []
    for i in range(segs):
        a = (i / segs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        vi_t.append(bm.verts.new((ca * r_in, sa * r_in, hz)))
        vi_b.append(bm.verts.new((ca * r_in, sa * r_in, -hz)))
        vo_t.append(bm.verts.new((ca * r_out, sa * r_out, hz)))
        vo_b.append(bm.verts.new((ca * r_out, sa * r_out, -hz)))
    for i in range(segs):
        ni = (i + 1) % segs
        bm.faces.new((vo_t[i], vo_t[ni], vi_t[ni], vi_t[i]))
        bm.faces.new((vi_b[i], vi_b[ni], vo_b[ni], vo_b[i]))
        bm.faces.new((vo_b[i], vo_b[ni], vo_t[ni], vo_t[i]))
        bm.faces.new((vi_t[i], vi_t[ni], vi_b[ni], vi_b[i]))
    _box_project_uv(bm, 1.2)
    return _finish_mesh(name, bm, (0, 0, zc), (0, 0, 0), mat, col, parent, smooth=False)


def _build_tree_collar(mats: dict, col):
    """嵌入圣诞树腰部（z ∈ [0.85, 1.54]）的严格无穿模多层齿轮灯笼画廊。
    分层包络（严格留出 ≥0.020m 安全间隙，旋转齿圈均位于提灯下方）：
      - UnderGear: z ∈ [0.850, 0.890], r ∈ [1.038, 1.362]（避开 Tier 0 锥面 r<=1.002）
      - Gear_0:    z ∈ [0.928, 0.992], r ∈ [0.940, 1.382]（距 UnderGear +0.038）
      - Gear_1:    z ∈ [1.042, 1.098], r ∈ [0.900, 1.285]（距 Gear_0 +0.050）
      - Gallery:   z ∈ [1.105, 1.130], r ∈ [0.960, 1.180]（静止画廊平台，距 Gear_1 +0.007）
      - SatGear×4: z ∈ [1.128, 1.172], r ∈ [0.561, 0.879]（内嵌行星齿轮，距 CoreGear +0.035 / 距提灯 +0.067）
      - Lantern×4: z ∈ [1.130, 1.504], r ∈ [0.946, 1.194]（立于画廊台面，低于 Tier 2 裙边最低点 1.525）
    """
    root = make_empty("SP_TreeCollar_Root", (0, 0, 0), col)

    # 中央深青铜轴芯 + 3 层错落堆叠同轴齿轮（顶部 1.54，低于 Tier 2 底面）
    add_cyl("SP_Collar_Core", 0.36, 0.36, 0.64, 14, (0, 0, 1.22), (0, 0, 0), mats["bronze"], col, root)
    stack_specs = [
        ("SP_Collar_CoreGear_0", 0.50, 18, 0.048, 0.36, 1.15, "bronze", "brass"),
        ("SP_Collar_CoreGear_1", 0.47, 16, 0.046, 0.36, 1.29, "brass", "copper"),
        ("SP_Collar_CoreGear_2", 0.43, 14, 0.044, 0.36, 1.43, "copper", "brass_bright"),
    ]
    for sname, pr, teeth, thk, br, sz, mk, hk in stack_specs:
        add_spur_gear(
            sname, pr, teeth, thk, br, 0, 0.10,
            (0, 0, sz), (0, 0, 0), mats[mk], mats[hk],
            col, root, with_rivets=False, hollow_ring=True,
        )

    # 双层镂空旋转主齿圈（全部位于提灯下方，彻底消除穿模）
    add_spur_gear(
        "SP_Collar_Gear_0", 1.34, 30, 0.064, 0.94, 0, 0.17,
        (0, 0, 0.96), (0, 0, 0), mats["brass"], mats["bronze"],
        col, root, with_rivets=False, hollow_ring=True,
    )
    add_spur_gear(
        "SP_Collar_Gear_1", 1.24, 26, 0.056, 0.90, 0, 0.15,
        (0, 0, 1.07), (0, 0, 0), mats["copper"], mats["brass_bright"],
        col, root, with_rivets=False, hollow_ring=True,
    )

    # 静止青铜画廊环台（承载 4 盏爱迪生玻璃罩提灯）
    _create_full_ring("SP_Collar_GalleryDeck", 0.96, 1.18, 1.105, 1.130, mats["bronze"], col, root, segs=32)

    # 4 枚水平内嵌行星齿轮（径向位于 CoreGear 与画廊内沿之间，角向与 4 盏提灯错开 45°）
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0
        add_spur_gear(
            f"SP_Collar_SatGear_{i}",
            0.145, 10, 0.044, 0.03, 4, 0.032,
            (math.cos(a) * 0.72, math.sin(a) * 0.72, 1.15),
            (0, 0, a),
            mats["brass_bright"] if i % 2 == 0 else mats["copper"],
            mats["bronze"],
            col, root, with_rivets=False,
        )

    # 4 枚下挂装饰小齿轮（位于 Gear_0 下方且完全在 Tier 0 锥面外侧）
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        add_spur_gear(
            f"SP_Collar_UnderGear_{i}",
            0.15, 12, 0.040, 0.03, 4, 0.030,
            (math.cos(a) * 1.20, math.sin(a) * 1.20, 0.87),
            (0, 0, a),
            mats["bronze"] if i % 2 == 0 else mats["copper"],
            mats["brass"],
            col, root, with_rivets=False,
        )

    # 4 盏爱迪生玻璃罩提灯（稳稳立于静止画廊环台 z=1.130 上，顶部 1.504 低于 Tier 2 裙边）
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        lx, ly = math.cos(a) * 1.07, math.sin(a) * 1.07
        add_vacuum_lantern(f"SP_Collar_Lantern_{i}", 0.40, 0.10, mats, col, root, loc=(lx, ly, 1.130))

    return root


def _build_sun_emblem(name: str, outer_r: float, mats: dict, col, parent, loc=(0, 0, 0)):
    """大气 12 芒立体发光金日饰件。"""
    sun = make_empty(name, loc, col, parent)
    add_sphere(f"{name}_Core", outer_r * 0.50, (0, 0, 0), (1, 0.65, 1), (0, 0, 0), mats["sun_glow"], col, sun, 12, 8)
    add_torus(f"{name}_Rim", outer_r * 0.54, outer_r * 0.085, 16, 5, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, sun)
    for i in range(12):
        a = (i / 12.0) * math.pi * 2.0
        ray_len = outer_r * (0.58 if i % 2 == 0 else 0.42)
        dist = outer_r * 0.50 + ray_len * 0.44
        add_cyl(
            f"{name}_Ray_{i}",
            outer_r * 0.095, 0.006, ray_len, 5,
            (math.cos(a) * dist, 0, math.sin(a) * dist),
            (0, math.pi * 0.5 - a, 0),
            mats["brass_bright"] if i % 2 == 0 else mats["sun_glow"],
            col, sun,
        )
    return sun


def _build_orrery(mats: dict, col):
    """大气雕塑级树顶黄铜天体仪（浑天仪内双环 + 宽展外行星轨环 + 镂空小齿轮 + 金日双行星）。"""
    root = make_empty("SP_Orrery_Root", (0, 0, 0), col)

    # 钟形黄铜顶座（稳妥扣合在纸树树尖）
    base = make_empty("SP_Orrery_Base", (0, 0, 0), col, root)
    add_cyl("SP_Orrery_Pedestal", 0.34, 0.22, 0.18, 12, (0, 0, 0.09), (0, 0, 0), mats["bronze"], col, base)
    add_torus("SP_Orrery_BaseRim", 0.34, 0.025, 16, 5, (0, 0, 0.03), (0, 0, 0), mats["brass_bright"], col, base)
    add_spur_gear("SP_Orrery_BaseGear", 0.26, 16, 0.044, 0.048, 5, 0.046, (0, 0, 0.21), (0, 0, 0), mats["brass_bright"], mats["copper"], col, base, with_rivets=False)
    add_cyl("SP_Orrery_Shaft", 0.034, 0.028, 0.60, 8, (0, 0, 0.44), (0, 0, 0), mats["brass"], col, base)
    add_spur_gear("SP_Orrery_SideGear_0", 0.13, 10, 0.030, 0.022, 4, 0.026, (0.26, 0, 0.36), (0, math.pi * 0.5, 0), mats["copper"], mats["brass_bright"], col, base, with_rivets=False)

    # 中心加大发光圆月 + 紧绕圆月的 2 层倾斜内浑天仪刻度铜环
    moon_z = 0.76
    moon = make_empty("SP_Orrery_Moon", (0, 0, moon_z), col, root)
    add_sphere("SP_Orrery_MoonBall", 0.24, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["moon_glow"], col, moon, 14, 10)
    add_torus("SP_Orrery_Armillary_0", 0.34, 0.015, 22, 5, (0, 0, 0), (0.42, -0.32, 0), mats["brass_bright"], col, moon)
    add_torus("SP_Orrery_Armillary_1", 0.42, 0.014, 24, 5, (0, 0, 0), (-0.52, 0.28, 0), mats["copper"], col, moon)

    # 内外行星轨道环（SP_Orrery_Ring_0..2）
    r0 = make_empty("SP_Orrery_Ring_0", (0, 0, moon_z), col, root)
    r0.rotation_euler = (0.30, -0.20, 0)
    add_torus("SP_Orrery_Track_0", 0.56, 0.017, 28, 5, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, r0)
    add_sphere("SP_Orrery_Planet_Teal", 0.088, (-0.56, 0, 0.07), (1, 1, 1), (0, 0, 0), mats["planet_teal"], col, r0, 10, 8)
    add_cyl("SP_Orrery_Pin_Teal", 0.011, 0.011, 0.07, 5, (-0.56, 0, 0.035), (0, 0, 0), mats["brass"], col, r0)

    r1 = make_empty("SP_Orrery_Ring_1", (0, 0, moon_z), col, root)
    r1.rotation_euler = (-0.38, 0.24, 0)
    add_torus("SP_Orrery_Track_1", 0.78, 0.018, 30, 5, (0, 0, 0), (0, 0, 0), mats["brass"], col, r1)
    amber = make_empty("SP_Orrery_Saturn", (-0.78, 0, 0.07), col, r1)
    add_sphere("SP_Orrery_Planet_Amber", 0.095, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["planet_amber"], col, amber, 10, 8)
    add_torus("SP_Orrery_Planet_Ring", 0.145, 0.012, 16, 5, (0, 0, 0), (0.35, 0.2, 0), mats["brass_bright"], col, amber)
    # 右侧显眼的镂空黄铜小齿轮轮
    add_spur_gear("SP_Orrery_TrackGear_1", 0.20, 14, 0.028, 0.036, 5, 0.034, (0.78, 0, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], mats["copper"], col, r1, with_rivets=False)

    r2 = make_empty("SP_Orrery_Ring_2", (0, 0, moon_z), col, root)
    r2.rotation_euler = (0.16, 0.30, 0)
    add_torus("SP_Orrery_Track_2A", 1.12, 0.018, 34, 5, (0, 0, 0), (0, 0, 0), mats["brass_bright"], col, r2)
    # 轨道外沿两枚精致箭头端饰（呼应 01_steampunk_tree.jpg 天文仪细长箭尾）
    for sx in [-1, 1]:
        add_cyl(f"SP_Orrery_Arrow_{sx}", 0.032, 0.004, 0.12, 6, (0, sx * 1.12, 0), (0, sx * math.pi * 0.5, 0), mats["brass_bright"], col, r2)
    add_sphere("SP_Orrery_Planet_Crim", 0.080, (-1.12, 0, 0.05), (1, 1, 1), (0, 0, 0), mats["planet_crimson"], col, r2, 10, 8)
    _build_sun_emblem("SP_Orrery_Sun", 0.27, mats, col, r2, loc=(1.12, 0, 0.11))

    return root


def build_tree_clockwork(mats: dict):
    col = ensure_collection("SP_TreeClockwork")
    _build_split_plaza(mats, col)
    _build_tree_collar(mats, col)
    _build_orrery(mats, col)
    return col
