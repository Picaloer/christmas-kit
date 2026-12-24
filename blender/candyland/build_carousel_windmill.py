"""
模块职责：1:1 对齐 sources/candyland_decomposed/02_candyland_assets.jpg（左下 & 右下）构建：
  - CND_Carousel_Kit / Canopy：粉绿奶白法式条纹木马帐篷、珠边糖霜檐、薄荷漩涡圆盘尖顶；
  - CND_Gingerbread_Root：1:1 精致姜饼胡桃夹子小兵雕塑（高顶礼帽、红金制服、黑靴、饼干底座）；
  - CND_Windmill_Root：烘焙姜饼塔身 + 蓬松草莓奶油圆顶 + 巧克力威化格子四叶帆；
  - CND_Market_CandyPole：高光泽红白拐杖糖市集灯柱 + 暖金六角糖灯；
  - CND_Balloon_Pink（真实双层草莓奶油法式马卡龙热气球！）+ CND_Balloon_Mint + CND_Balloon_Lemon。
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


def _create_cyl_band(name: str, r_bot: float, r_top: float, height: float, mat, col, parent, segs: int = 28):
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


def _add_peppermint_finial_disc(name: str, loc, radius: float, mats: dict, col, parent):
    bm = bmesh.new()
    segs = 22
    ht = 0.042
    vt, vb = [], []
    for i in range(segs):
        a = (i / segs) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        vt.append(bm.verts.new((ca * radius, -ht, sa * radius)))
        vb.append(bm.verts.new((ca * radius, ht, sa * radius)))
    cf = bm.verts.new((0, -ht * 1.12, 0))
    cb = bm.verts.new((0, ht * 1.12, 0))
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
    return _finish_mesh(name, bm, loc, (0, 0, 0), mats["peppermint_disc"], col, parent, smooth=False)


def _build_macaron_balloon(name: str, shell_mat, mats: dict, col):
    """正宗扁圆法式双层马卡龙热气球（扁平上下饼壳 scaleZ=0.33 + 蕾丝花边裙脚 + 厚奶油夹心 + 金丝吊绳 + 威化吊篮）。"""
    root = make_empty(name, (0, 0, 0), col)
    # 扁圆上下马卡龙饼壳 + 双圈裙边 + 厚实奶油夹心（整体扁圆宽幅比例，一眼辨识为法式马卡龙！）
    add_sphere(f"{name}_BotShell", 0.58, (0, 0, 0.56), (1.0, 1.0, 0.32), (0, 0, 0), shell_mat, col, root, 22, 10)
    add_torus(f"{name}_BotRuffle", 0.55, 0.044, 24, 6, (0, 0, 0.64), (0, 0, 0), shell_mat, col, root)
    add_torus(f"{name}_CreamLayer", 0.56, 0.068, 24, 8, (0, 0, 0.71), (0, 0, 0), mats["icing"], col, root)
    add_torus(f"{name}_TopRuffle", 0.55, 0.044, 24, 6, (0, 0, 0.78), (0, 0, 0), shell_mat, col, root)
    add_sphere(f"{name}_TopShell", 0.58, (0, 0, 0.86), (1.0, 1.0, 0.32), (0, 0, 0), shell_mat, col, root, 22, 10)
    # 4 根细金丝吊绳 + 编织威化吊篮
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        p0 = Vector((math.cos(a) * 0.24, math.sin(a) * 0.24, 0.42))
        p1 = Vector((math.cos(a) * 0.13, math.sin(a) * 0.13, -0.05))
        vec = p1 - p0
        add_cyl(f"{name}_Rope_{i}", 0.007, 0.007, vec.length, 5, tuple((p0 + p1) * 0.5), tuple(vec.to_track_quat("Z", "Y").to_euler()), mats["caramel_gold"], col, root)
    add_cyl(f"{name}_Basket", 0.14, 0.18, 0.22, 12, (0, 0, -0.16), (0, 0, 0), mats["wafer"], col, root)
    add_torus(f"{name}_BasketRim", 0.18, 0.020, 14, 5, (0, 0, -0.05), (0, 0, 0), mats["gingerbread"], col, root)
    add_sphere(f"{name}_BurnerGlow", 0.055, (0, 0, 0.14), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, root, 8, 6)
    return root


def _build_striped_balloon(name: str, body_mat, accent_mat, mats: dict, col):
    """经典柔和法式条纹热气球（对齐 candyland_master_ref.jpg 右上与左上热气球）。"""
    root = make_empty(name, (0, 0, 0), col)
    add_sphere(f"{name}_Envelope", 0.48, (0, 0, 0.86), (1.0, 1.0, 1.16), (0, 0, 0), body_mat, col, root, 18, 12)
    add_torus(f"{name}_MidBand", 0.485, 0.036, 22, 6, (0, 0, 0.86), (0, 0, 0), mats["icing"], col, root)
    add_torus(f"{name}_GoldTrim", 0.46, 0.018, 22, 5, (0, 0, 0.62), (0, 0, 0), mats["caramel_gold"], col, root)
    add_torus(f"{name}_TopRing", 0.30, 0.024, 18, 6, (0, 0, 1.28), (0, 0, 0), accent_mat, col, root)
    add_cyl(f"{name}_Neck", 0.14, 0.20, 0.14, 12, (0, 0, 0.28), (0, 0, 0), mats["icing"], col, root)
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        p0 = Vector((math.cos(a) * 0.14, math.sin(a) * 0.14, 0.22))
        p1 = Vector((math.cos(a) * 0.12, math.sin(a) * 0.12, -0.06))
        vec = p1 - p0
        add_cyl(f"{name}_Rope_{i}", 0.007, 0.007, vec.length, 5, tuple((p0 + p1) * 0.5), tuple(vec.to_track_quat("Z", "Y").to_euler()), mats["caramel_gold"], col, root)
    add_cyl(f"{name}_Basket", 0.14, 0.17, 0.22, 12, (0, 0, -0.17), (0, 0, 0), mats["wafer"], col, root)
    add_torus(f"{name}_BasketRim", 0.17, 0.018, 14, 5, (0, 0, -0.06), (0, 0, 0), mats["caramel_gold"], col, root)
    add_sphere(f"{name}_BurnerGlow", 0.055, (0, 0, 0.12), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, root, 8, 6)
    return root


def build_candyland_carousel_windmill(mats: dict):
    col = ensure_collection("CND_CarouselWindmill")

    # ==================== 1. 法式甜点旋转木马 ====================
    ckit = make_empty("CND_Carousel_Kit", (0, 0, 0), col)
    add_torus("CND_Carousel_RingGear", 1.42, 0.044, 32, 6, (0, 0, 0.045), (0, 0, 0), mats["strawberry"], col, ckit)
    plinth = _create_cyl_band("CND_Car_Plinth", 1.38, 1.36, 0.14, mats["strawberry"], col, ckit, segs=32)
    plinth.location = (0, 0, 0.11)
    add_torus("CND_Car_PlinthIcing", 1.37, 0.024, 32, 6, (0, 0, 0.18), (0, 0, 0), mats["caramel_gold"], col, ckit)

    canopy = make_empty("CND_Carousel_Canopy", (0, 0, 0), col)
    cone = _create_cyl_band("CND_Car_CanopyMesh", 1.38, 0.07, 0.88, mats["canopy"], col, canopy, segs=32)
    cone.location = (0, 0, 2.10)
    for i in range(8):
        a = (i / 8.0) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        p0 = Vector((ca * 1.38, sa * 1.38, 1.66))
        p1 = Vector((ca * 0.07, sa * 0.07, 2.54))
        vec = p1 - p0
        add_cyl(f"CND_Car_Rib_{i}", 0.018, 0.014, vec.length, 6, tuple((p0 + p1) * 0.5), tuple(vec.to_track_quat("Z", "Y").to_euler()), mats["caramel_gold"], col, canopy)
    add_torus("CND_Car_CanopyRim", 1.38, 0.032, 32, 6, (0, 0, 1.66), (0, 0, 0), mats["icing"], col, canopy)
    valance = _create_cyl_band("CND_Car_Valance", 1.37, 1.37, 0.24, mats["canopy"], col, canopy, segs=32)
    valance.location = (0, 0, 1.52)
    add_torus("CND_Car_ValanceBot", 1.375, 0.024, 32, 6, (0, 0, 1.40), (0, 0, 0), mats["icing"], col, canopy)
    for i in range(16):
        a = (i / 16.0) * math.pi * 2.0
        add_sphere(f"CND_Car_Bulb_{i}", 0.038, (math.cos(a) * 1.40, math.sin(a) * 1.40, 1.64), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, canopy, 6, 5)

    # 旋转放射薄荷漩涡糖顶冠（1:1 对齐 02_candyland_assets.jpg 左下）
    crown = make_empty("CND_Carousel_Crown", (0, 0, 2.54), col, canopy)
    add_cyl("CND_Car_CrownCollar", 0.14, 0.06, 0.18, 12, (0, 0, 0.09), (0, 0, 0), mats["caramel_gold"], col, crown)
    _add_peppermint_finial_disc("CND_Car_MintFinial", (0, 0, 0.40), 0.22, mats, col, crown)
    add_torus("CND_Car_CrownRim", 0.224, 0.020, 22, 6, (0, 0, 0.40), (math.pi * 0.5, 0, 0), mats["icing"], col, crown)

    # ==================== 2. 烘焙姜饼草莓奶油顶风车（1:1 对齐 02_candyland_assets.jpg 右下） ====================
    wm = make_empty("CND_Windmill_Root", (0, 0, 0), col)
    add_cyl("CND_WM_Plinth0", 0.78, 0.72, 0.14, 10, (0, 0, 0.07), (0, 0, 0), mats["gingerbread"], col, wm)
    add_torus("CND_WM_PlinthIcing", 0.72, 0.032, 18, 6, (0, 0, 0.15), (0, 0, 0), mats["icing"], col, wm)
    add_cyl("CND_WM_Tower", 0.58, 0.39, 1.88, 10, (0, 0, 1.12), (0, 0, 0), mats["gingerbread"], col, wm)
    for idx, (rz, rr) in enumerate([(0.72, 0.53), (1.34, 0.46), (1.92, 0.41)]):
        add_torus(f"CND_WM_IcingBand_{idx}", rr, 0.022, 18, 6, (0, 0, rz), (0, 0, 0), mats["icing"], col, wm)
    add_beveled_box("CND_WM_DoorFrame", (0.32, 0.07, 0.48), (0, -0.55, 0.44), (0, 0, 0), mats["ginger_dark"], col, wm, bevel=0.024, segs=1)
    add_beveled_box("CND_WM_Door", (0.24, 0.05, 0.41), (0, -0.575, 0.41), (0, 0, 0), mats["window_glow"], col, wm, bevel=0.015, segs=1)
    add_sphere("CND_WM_WinGlow", 0.125, (0.0, -0.46, 1.32), (0.95, 0.35, 1.05), (0, 0, 0), mats["window_glow"], col, wm, 10, 8)
    add_torus("CND_WM_WinRing", 0.132, 0.020, 14, 6, (0.0, -0.47, 1.32), (math.pi * 0.5, 0, 0), mats["icing"], col, wm)

    # 蓬松草莓粉色糖霜圆顶 + 顶部奶油点
    add_sphere("CND_WM_Cap", 0.46, (0, 0, 2.08), (1.0, 1.0, 0.98), (0, 0, 0), mats["strawberry"], col, wm, 18, 12)
    add_torus("CND_WM_CapIcing", 0.465, 0.036, 18, 6, (0, 0, 2.05), (0, 0, 0), mats["icing"], col, wm)
    add_sphere("CND_WM_CapPeak", 0.095, (0, 0, 2.55), (0.85, 0.85, 1.25), (0, 0, 0), mats["icing"], col, wm, 10, 8)

    # 4 叶焦糖威化饼干格栅风帆（前伸焦糖传动轴推至 y=-0.60，确保 360° 转动完全零穿模塔身与糖霜腰带）
    add_cyl("CND_WM_Shaft", 0.068, 0.068, 0.28, 12, (0, -0.47, 1.84), (math.pi * 0.5, 0, 0), mats["ginger_dark"], col, wm)
    rotor = make_empty("CND_Windmill_Rotor", (0, -0.60, 1.84), col, wm)
    add_cyl("CND_WM_Hub", 0.14, 0.14, 0.10, 14, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["ginger_dark"], col, rotor)
    add_torus("CND_WM_HubRim", 0.145, 0.018, 14, 5, (0, -0.04, 0), (math.pi * 0.5, 0, 0), mats["icing"], col, rotor)
    for i in range(4):
        blade = make_empty(f"CND_WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"CND_WM_Spar_{i}", (0.056, 0.040, 1.08), (0, -0.04, 0.56), (0, 0, 0), mats["ginger_dark"], col, blade, bevel=0.008, segs=1)
        add_beveled_box(f"CND_WM_Outer_{i}", (0.030, 0.030, 0.82), (0.28, -0.044, 0.64), (0, 0, 0), mats["ginger_dark"], col, blade, bevel=0.006, segs=1)
        for r in range(6):
            add_beveled_box(f"CND_WM_Slat_{i}_{r}", (0.27, 0.022, 0.022), (0.15, -0.046, 0.25 + r * 0.15), (0, 0, 0), mats["ginger_dark"], col, blade, bevel=0.004, segs=1)
        add_beveled_box(f"CND_WM_Sail_{i}", (0.24, 0.012, 0.78), (0.15, -0.032, 0.64), (0, 0, 0), mats["wafer"], col, blade, bevel=0.004, segs=1)

    # ==================== 3. 市集拐杖糖灯柱（精确总高 1.06m） ====================
    pole = make_empty("CND_Market_CandyPole", (0, 0, 0), col)
    add_cyl("CND_Pole_Base", 0.075, 0.055, 0.08, 12, (0, 0, 0.04), (0, 0, 0), mats["gingerbread"], col, pole)
    add_torus("CND_Pole_BaseIcing", 0.068, 0.016, 12, 5, (0, 0, 0.08), (0, 0, 0), mats["icing"], col, pole)
    hook_pts = [
        (0.0, 0.0, 0.08),
        (0.0, 0.0, 0.72),
        (0.0, 0.0, 0.94),
        (0.045, 0.0, 1.01),
        (0.11, 0.0, 1.03),
        (0.165, 0.0, 0.99),
        (0.18, 0.0, 0.92),
    ]
    add_extruded_tube_along_points("CND_Pole_Cane", hook_pts, 0.026, mats["peppermint"], col, pole, sides=8)
    add_cyl("CND_Pole_LanternCap", 0.060, 0.024, 0.045, 6, (0.18, 0.0, 0.87), (0, 0, 0), mats["caramel_gold"], col, pole)
    add_cyl("CND_Pole_LanternGlow", 0.052, 0.042, 0.11, 6, (0.18, 0.0, 0.795), (0, 0, 0), mats["bulb_warm"], col, pole)
    add_cyl("CND_Pole_LanternBot", 0.038, 0.018, 0.03, 6, (0.18, 0.0, 0.725), (0, 0, 0), mats["caramel_gold"], col, pole)

    # ==================== 4. 1:1 姜饼胡桃夹子小兵雕塑 CND_Gingerbread_Root ====================
    nut = make_empty("CND_Gingerbread_Root", (0, 0, 0), col)
    add_cyl("CND_Nut_Plinth", 0.22, 0.20, 0.048, 16, (0, 0, 0.024), (0, 0, 0), mats["gingerbread"], col, nut)
    add_torus("CND_Nut_PlinthIcing", 0.205, 0.016, 16, 5, (0, 0, 0.048), (0, 0, 0), mats["caramel_gold"], col, nut)
    # 黑色长靴 + 白色裤腿
    for sx in [-0.055, 0.055]:
        add_cyl(f"CND_Nut_Boot_{sx}", 0.044, 0.040, 0.16, 10, (sx, 0, 0.125), (0, 0, 0), mats["nutcracker_black"], col, nut)
        add_cyl(f"CND_Nut_Leg_{sx}", 0.038, 0.038, 0.09, 10, (sx, 0, 0.24), (0, 0, 0), mats["icing"], col, nut)
    # 红金礼服军装躯干 + 黑色腰带金扣 + 金色胸章横条
    add_beveled_box("CND_Nut_Torso", (0.20, 0.11, 0.28), (0, 0, 0.42), (0, 0, 0), mats["nutcracker_coat"], col, nut, bevel=0.030, segs=2)
    add_beveled_box("CND_Nut_Belt", (0.215, 0.12, 0.040), (0, 0, 0.315), (0, 0, 0), mats["nutcracker_black"], col, nut, bevel=0.008, segs=1)
    add_beveled_box("CND_Nut_Buckle", (0.055, 0.030, 0.048), (0, -0.062, 0.315), (0, 0, 0), mats["caramel_gold"], col, nut, bevel=0.006, segs=1)
    for bz in [0.39, 0.45, 0.51]:
        add_beveled_box(f"CND_Nut_Braid_{bz}", (0.14, 0.022, 0.018), (0, -0.058, bz), (0, 0, 0), mats["caramel_gold"], col, nut, bevel=0.004, segs=1)
    # 姜饼脸 + 白色小胡子 + 黑色高顶礼帽金徽
    add_sphere("CND_Nut_Head", 0.105, (0, 0, 0.65), (0.95, 0.85, 0.95), (0, 0, 0), mats["gingerbread"], col, nut, 12, 10)
    add_beveled_box("CND_Nut_Mustache", (0.10, 0.032, 0.024), (0, -0.090, 0.625), (0, 0, 0), mats["icing"], col, nut, bevel=0.010, segs=1)
    for sx in [-0.036, 0.036]:
        add_sphere(f"CND_Nut_Eye_{sx}", 0.015, (sx, -0.088, 0.675), (1, 0.7, 1), (0, 0, 0), mats["nutcracker_black"], col, nut, 6, 5)
    add_cyl("CND_Nut_Hat", 0.102, 0.118, 0.21, 14, (0, 0, 0.82), (0, 0, 0), mats["chocolate"], col, nut)
    add_torus("CND_Nut_HatBand", 0.108, 0.016, 16, 5, (0, 0, 0.73), (0, 0, 0), mats["caramel_gold"], col, nut)
    add_sphere("CND_Nut_HatEmblem", 0.030, (0, -0.112, 0.82), (1, 0.5, 1), (0, 0, 0), mats["caramel_gold"], col, nut, 8, 6)
    # 可微动双臂 + 金色肩章
    arm_l = make_empty("CND_Gingy_ArmL", (-0.12, 0, 0.51), col, nut)
    add_sphere("CND_Nut_EpL", 0.038, (0, 0, 0.02), (1, 1, 0.7), (0, 0, 0), mats["caramel_gold"], col, arm_l, 8, 6)
    add_cyl("CND_Nut_ArmLMesh", 0.034, 0.030, 0.21, 8, (-0.02, 0, -0.09), (0, 0.12, 0), mats["nutcracker_coat"], col, arm_l)
    arm_r = make_empty("CND_Gingy_ArmR", (0.12, 0, 0.51), col, nut)
    add_sphere("CND_Nut_EpR", 0.038, (0, 0, 0.02), (1, 1, 0.7), (0, 0, 0), mats["caramel_gold"], col, arm_r, 8, 6)
    add_cyl("CND_Nut_ArmRMesh", 0.034, 0.030, 0.21, 8, (0.02, 0, -0.09), (0, -0.12, 0), mats["nutcracker_coat"], col, arm_r)

    # ==================== 5. 五只正宗扁圆法式马卡龙热气球（五色齐聚，彻底去除圆球造型！） ====================
    _build_macaron_balloon("CND_Balloon_Pink", mats["strawberry"], mats, col)
    _build_macaron_balloon("CND_Balloon_Mint", mats["mint"], mats, col)
    _build_macaron_balloon("CND_Balloon_Lemon", mats["lemon"], mats, col)
    _build_macaron_balloon("CND_Balloon_Lavender", mats["lavender"], mats, col)
    _build_macaron_balloon("CND_Balloon_Peach", mats["peach"], mats, col)

    return col
