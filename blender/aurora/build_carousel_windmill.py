"""
模块职责：1:1 对齐 sources/aurora_master_ref.jpg 构建极光水晶冰宫地标套件
（Collection: AUR_CarouselWindmill -> aur_carousel_windmill.glb）：
  - AUR_PondArch_Root：横跨左前冰湖窄口的标志性「雕花水晶银丝冰拱门」（跨度精准对齐 SP_PondBridge_Root 零穿滑冰小人与铁轨）；
  - AUR_Carousel_Kit / Canopy：霜雾水晶与拉丝铂银条纹穹顶木马 + 垂挂水晶冰棱花边 + 铂银螺旋尖顶；
  - AUR_Windmill_Root / Rotor：1:1 还原参考图右侧「切面水晶棱柱塔风车」（塔底透出冰青极光内发光 + 铂银镂空格栅四叶风车帆）；
  - AUR_Market_CrystalPole：1:1 复刻参考图冰湖与市集旁的拉丝银雕花雪花路灯（总高精确 1.06m）。
"""
import math
import bmesh
from mathutils import Vector
from common_materials import (
    ensure_collection,
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
    _finish_mesh,
)
from constellation.primitives import add_extruded_tube_along_points


def _create_cyl_band(name: str, r_bot: float, r_top: float, height: float, mat, col, parent, segs: int = 24):
    bm = bmesh.new()
    vb, vt = [], []
    hz = height * 0.5
    for i in range(segs + 1):
        a = (i / segs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        vb.append(bm.verts.new((ca * r_bot, sa * r_bot, -hz)))
        vt.append(bm.verts.new((ca * r_top, sa * r_top, hz)))
    uv_layer = bm.loops.layers.uv.verify()
    for i in range(segs):
        u0, u1 = i / segs, (i + 1) / segs
        f = bm.faces.new((vb[i], vb[i + 1], vt[i + 1], vt[i]))
        for lp, uv in zip(f.loops, [(u0, 0.0), (u1, 0.0), (u1, 1.0), (u0, 1.0)]):
            lp[uv_layer].uv = uv
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _finish_mesh(name, bm, (0, 0, 0), (0, 0, 0), mat, col, parent, smooth=True)


def _build_pond_crystal_archway(mats: dict, col):
    """1:1 复刻参考图冰湖标志性地标：雕花冰晶银丝拱门（跨越冰湖窄口，span=1.62m，高 1.52m，净空充裕）。"""
    arch = make_empty("AUR_PondArch_Root", (0, 0, 0), col)
    half_span = 0.78
    pillar_h = 0.86

    # 1. 左右雕花切面冰晶门柱 + 霜银柱础/柱头
    for sx in [-1, 1]:
        px = sx * half_span
        add_beveled_box(f"AUR_Arch_Plinth_{sx}", (0.24, 0.24, 0.14), (px, 0, 0.07), (0, 0, 0), mats["frost_snow"], col, arch, bevel=0.024, segs=1)
        add_beveled_box(f"AUR_Arch_BaseSilver_{sx}", (0.20, 0.20, 0.07), (px, 0, 0.175), (0, 0, 0), mats["silver_bright"], col, arch, bevel=0.014, segs=1)
        add_cyl(f"AUR_Arch_ColIce_{sx}", 0.088, 0.082, pillar_h, 6, (px, 0, 0.20 + pillar_h * 0.5), (0, 0, 0), mats["crystal_glass"], col, arch)
        # 柱身两条拉丝银纵向筋条 + 柱头
        for sy in [-0.078, 0.078]:
            add_cyl(f"AUR_Arch_ColRib_{sx}_{sy}", 0.016, 0.016, pillar_h, 6, (px, sy, 0.20 + pillar_h * 0.5), (0, 0, 0), mats["silver_bright"], col, arch)
        add_beveled_box(f"AUR_Arch_Cap_{sx}", (0.22, 0.22, 0.08), (px, 0, 0.20 + pillar_h + 0.03), (0, 0, 0), mats["silver_bright"], col, arch, bevel=0.018, segs=1)
        # 柱外侧装饰小冰晶尖刺
        add_cyl(f"AUR_Arch_SideCrystal_{sx}", 0.042, 0.006, 0.22, 6, (px + sx * 0.11, 0, 0.20 + pillar_h + 0.12), (0, sx * 0.22, 0), mats["crystal_ice"], col, arch)

    # 2. 双层优雅圆弧冰晶与拉丝铂银拱券（外拱半径 0.80，内拱半径 0.68）
    z_spring = 0.20 + pillar_h + 0.04
    segs = 20
    outer_pts = []
    inner_pts = []
    for i in range(segs + 1):
        a = math.pi * (i / float(segs))
        ca, sa = math.cos(a), math.sin(a)
        outer_pts.append((ca * 0.80, 0.0, z_spring + sa * 0.64))
        inner_pts.append((ca * 0.67, 0.0, z_spring + sa * 0.53))
    add_extruded_tube_along_points("AUR_Arch_OuterRim", outer_pts, 0.042, mats["silver_bright"], col, arch, sides=8)
    add_extruded_tube_along_points("AUR_Arch_InnerRim", inner_pts, 0.028, mats["crystal_ice"], col, arch, sides=8)
    # 前后双侧水晶拱框厚边，增强 3D 雕塑立体感
    for sy in [-0.055, 0.055]:
        mid_pts = [(math.cos(math.pi * i / segs) * 0.74, sy, z_spring + math.sin(math.pi * i / segs) * 0.59) for i in range(segs + 1)]
        add_extruded_tube_along_points(f"AUR_Arch_CrystalBand_{sy}", mid_pts, 0.026, mats["crystal_glass"], col, arch, sides=6)

    # 拱券内部放射银丝雪花卷纹 + 沿拱内缘垂挂小冰棱
    for i in range(1, 10):
        a = math.pi * (i / 10.0)
        ca, sa = math.cos(a), math.sin(a)
        p_in = Vector((ca * 0.67, 0.0, z_spring + sa * 0.53))
        p_out = Vector((ca * 0.80, 0.0, z_spring + sa * 0.64))
        mid = (p_in + p_out) * 0.5
        vec = p_out - p_in
        add_cyl(
            f"AUR_Arch_Spoke_{i}", 0.011, 0.011, vec.length, 6,
            tuple(mid), tuple(vec.to_track_quat("Z", "Y").to_euler()),
            mats["silver_bright"], col, arch,
        )
        # 奇数节点垂挂小冰晶棱镜
        if i % 2 == 1 and 2 <= i <= 8:
            add_cyl(
                f"AUR_Arch_Icicle_{i}", 0.004, 0.020, 0.13, 5,
                (p_in.x, 0.0, p_in.z - 0.075), (0, 0, 0), mats["crystal_glass"], col, arch,
            )

    # 3. 拱顶中心八角冰晶雪花冠饰（对齐参考图拱门最高点雪花王冠）
    crown_z = z_spring + 0.64 + 0.15
    add_sphere("AUR_Arch_CrownCore", 0.052, (0, 0, crown_z), (1.0, 0.65, 1.0), (0, 0, 0), mats["cyan_glow"], col, arch, 10, 8)
    for k in range(6):
        a = (k / 6.0) * math.pi * 2.0
        rl = 0.22 if k % 2 == 0 else 0.16
        add_cyl(
            f"AUR_Arch_CrownRay_{k}", 0.024, 0.004, rl, 4,
            (math.sin(a) * rl * 0.52, 0, crown_z + math.cos(a) * rl * 0.52),
            (0, a, 0), mats["silver_bright"] if k % 2 == 0 else mats["crystal_ice"], col, arch,
        )
    return arch


def build_aurora_carousel_windmill(mats: dict):
    col = ensure_collection("AUR_CarouselWindmill")

    # ==================== 1. 冰湖雕花水晶银丝拱门 ====================
    _build_pond_crystal_archway(mats, col)

    # ==================== 2. 霜雾水晶 × 拉丝银旋转木马 ====================
    ckit = make_empty("AUR_Carousel_Kit", (0, 0, 0), col)
    add_torus("AUR_Carousel_RingGear", 1.42, 0.042, 32, 6, (0, 0, 0.045), (0, 0, 0), mats["silver_bright"], col, ckit)
    plinth = _create_cyl_band("AUR_Car_Plinth", 1.38, 1.36, 0.14, mats["silver_panel"], col, ckit, segs=32)
    plinth.location = (0, 0, 0.11)
    add_torus("AUR_Car_PlinthIce", 1.37, 0.024, 32, 6, (0, 0, 0.18), (0, 0, 0), mats["crystal_ice"], col, ckit)

    canopy = make_empty("AUR_Carousel_Canopy", (0, 0, 0), col)
    cone = _create_cyl_band("AUR_Car_CanopyMesh", 1.44, 0.09, 0.88, mats["canopy_stripe"], col, canopy, segs=16)
    cone.location = (0, 0, 2.10)
    # 16 条拉丝银弧顶筋线 + 16 枚垂挂水晶棱镜冰坠 + 交替暖光小灯珠
    for i in range(16):
        a = (i / 16.0) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        if i % 2 == 0:
            p0 = Vector((ca * 1.44, sa * 1.44, 1.66))
            p1 = Vector((ca * 0.09, sa * 0.09, 2.54))
            vec = p1 - p0
            add_cyl(
                f"AUR_Car_Ridge_{i}", 0.020, 0.014, vec.length, 6,
                tuple((p0 + p1) * 0.5), tuple(vec.to_track_quat("Z", "Y").to_euler()),
                mats["silver_bright"], col, canopy,
            )
        add_cyl(
            f"AUR_Car_Icicle_{i}", 0.005, 0.032, 0.18 if i % 2 == 0 else 0.13, 5,
            (ca * 1.42, sa * 1.42, 1.54), (0, 0, 0), mats["crystal_glass"], col, canopy,
        )
        if i % 2 == 0:
            add_sphere(f"AUR_Car_Bulb_{i}", 0.038, (ca * 1.40, sa * 1.40, 1.65), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, canopy, 8, 6)
    valance = _create_cyl_band("AUR_Car_Valance", 1.37, 1.37, 0.20, mats["silver_panel"], col, canopy, segs=24)
    valance.location = (0, 0, 1.55)
    add_torus("AUR_Car_EaveSilver", 1.40, 0.026, 32, 6, (0, 0, 1.66), (0, 0, 0), mats["silver_bright"], col, canopy)

    crown = make_empty("AUR_Carousel_Crown", (0, 0, 2.54), col, canopy)
    add_cyl("AUR_Car_CrownBase", 0.16, 0.09, 0.14, 8, (0, 0, 0.07), (0, 0, 0), mats["silver_bright"], col, crown)
    add_cyl("AUR_Car_CrownSpire", 0.11, 0.008, 0.42, 6, (0, 0, 0.34), (0, 0, 0), mats["crystal_glass"], col, crown)
    add_sphere("AUR_Car_CrownOrb", 0.068, (0, 0, 0.56), (1, 1, 1.2), (0, 0, 0), mats["star_glow"], col, crown, 10, 8)

    # ==================== 3. 1:1 切面水晶棱柱塔风车 AUR_Windmill_Root ====================
    wm = make_empty("AUR_Windmill_Root", (0, 0, 0), col)
    # 霜雪冰川石台 + 底部冰青极光内发光芯 + 六面体切面水晶棱柱塔身 + 钻石切面尖顶
    add_cyl("AUR_WM_Plinth0", 0.78, 0.72, 0.14, 6, (0, 0, 0.07), (0, 0, 0), mats["frost_snow"], col, wm)
    add_cyl("AUR_WM_Plinth1", 0.68, 0.62, 0.14, 6, (0, 0, 0.21), (0, 0, 0), mats["silver_mid"], col, wm)
    # 塔身切面冰晶外壳 + 6 条拉丝银棱线
    add_cyl("AUR_WM_TowerCrystal", 0.58, 0.34, 1.90, 6, (0, 0, 1.22), (0, 0, 0), mats["crystal_glass"], col, wm)
    # 塔内底部透出的梦幻冰青极光光芯（1:1 复刻参考图右侧风车塔底的青光！）
    add_cyl("AUR_WM_InnerAuroraCore", 0.34, 0.18, 0.76, 6, (0, 0, 0.66), (0, 0, 0), mats["cyan_glow"], col, wm)
    for k in range(6):
        a = (k / 6.0) * math.pi * 2.0
        p0 = Vector((math.cos(a) * 0.59, math.sin(a) * 0.59, 0.27))
        p1 = Vector((math.cos(a) * 0.35, math.sin(a) * 0.35, 2.17))
        vec = p1 - p0
        add_cyl(
            f"AUR_WM_Edge_{k}", 0.022, 0.016, vec.length, 6,
            tuple((p0 + p1) * 0.5), tuple(vec.to_track_quat("Z", "Y").to_euler()),
            mats["silver_bright"], col, wm,
        )
    # 钻石切面水晶尖塔帽
    add_torus("AUR_WM_RoofCollar", 0.37, 0.028, 12, 5, (0, 0, 2.17), (0, 0, 0), mats["silver_bright"], col, wm)
    add_cyl("AUR_WM_CrystalRoof", 0.44, 0.012, 0.66, 6, (0, 0, 2.50), (0, 0, 0), mats["crystal_ice"], col, wm)
    add_sphere("AUR_WM_TopGem", 0.068, (0, 0, 2.86), (1, 1, 1.4), (0, 0, 0), mats["star_glow"], col, wm, 10, 8)
    # 拱形银框发光门
    add_beveled_box("AUR_WM_DoorFrame", (0.32, 0.07, 0.46), (0, -0.54, 0.44), (0, 0, 0), mats["silver_bright"], col, wm, bevel=0.02, segs=1)
    add_beveled_box("AUR_WM_Door", (0.24, 0.05, 0.38), (0, -0.565, 0.41), (0, 0, 0), mats["cyan_glow"], col, wm, bevel=0.012, segs=1)

    # 铂银水平传动主轴 + 镂空格栅四叶风车帆（推至 y=-0.58，确保 360° 转动完全零穿模棱柱塔身）
    add_cyl("AUR_WM_Shaft", 0.064, 0.064, 0.28, 12, (0, -0.45, 1.88), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, wm)
    rotor = make_empty("AUR_Windmill_Rotor", (0, -0.58, 1.88), col, wm)
    add_cyl("AUR_WM_Hub", 0.14, 0.14, 0.10, 12, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, rotor)
    add_sphere("AUR_WM_HubCenter", 0.078, (0, -0.055, 0), (1, 0.6, 1), (0, 0, 0), mats["crystal_ice"], col, rotor, 8, 6)
    for i in range(4):
        blade = make_empty(f"AUR_WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"AUR_WM_Spar_{i}", (0.048, 0.036, 1.08), (0, -0.04, 0.56), (0, 0, 0), mats["silver_bright"], col, blade, bevel=0.006, segs=1)
        add_beveled_box(f"AUR_WM_Outer_{i}", (0.026, 0.026, 0.82), (0.28, -0.044, 0.64), (0, 0, 0), mats["silver_bright"], col, blade, bevel=0.004, segs=1)
        for r in range(6):
            add_beveled_box(f"AUR_WM_Slat_{i}_{r}", (0.27, 0.020, 0.018), (0.15, -0.046, 0.25 + r * 0.145), (0, 0, 0), mats["silver_bright"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"AUR_WM_Sail_{i}", (0.25, 0.010, 0.78), (0.15, -0.034, 0.64), (0, 0, 0), mats["crystal_glass"], col, blade, bevel=0.0, segs=0)

    # ==================== 4. 1:1 拉丝银雕花暖光水晶路灯（精确总高 1.06m） ====================
    pole = make_empty("AUR_Market_CrystalPole", (0, 0, 0), col)
    add_cyl("AUR_Pole_Base0", 0.072, 0.052, 0.09, 6, (0, 0, 0.045), (0, 0, 0), mats["silver_dark"], col, pole)
    add_cyl("AUR_Pole_Base1", 0.048, 0.032, 0.08, 6, (0, 0, 0.12), (0, 0, 0), mats["silver_bright"], col, pole)
    add_cyl("AUR_Pole_Shaft", 0.024, 0.018, 0.74, 8, (0, 0, 0.52), (0, 0, 0), mats["silver_bright"], col, pole)
    add_torus("AUR_Pole_Collar", 0.034, 0.009, 12, 5, (0, 0, 0.87), (0, 0, 0), mats["crystal_ice"], col, pole)
    # 顶部六角水晶烛光灯笼（对齐参考图溜冰场与市集旁的精致古典冰银街灯）
    add_cyl("AUR_Pole_LanBase", 0.048, 0.062, 0.036, 6, (0, 0, 0.90), (0, 0, 0), mats["silver_bright"], col, pole)
    add_cyl("AUR_Pole_LanCore", 0.046, 0.056, 0.105, 6, (0, 0, 0.965), (0, 0, 0), mats["bulb_warm"], col, pole)
    add_cyl("AUR_Pole_LanCap", 0.074, 0.014, 0.060, 6, (0, 0, 1.045), (0, 0, 0), mats["silver_bright"], col, pole)
    for k in range(4):
        a = (k / 4.0) * math.pi * 2.0
        add_cyl(f"AUR_Pole_Rib_{k}", 0.007, 0.007, 0.115, 4, (math.cos(a) * 0.054, math.sin(a) * 0.054, 0.965), (0, 0, 0), mats["silver_dark"], col, pole)

    return col
