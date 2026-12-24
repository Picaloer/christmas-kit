"""
模块职责：1:1 对齐 sources/inkwinter_decomposed/02_inkwinter_assets.jpg（左下 & 右下）构建：
  - INK_Carousel_Kit / Canopy：八角黛青琉璃瓦飞檐亭顶木马 + 8 盏挂檐红宫灯 + 莲花宝顶；
  - INK_Windmill_Root：三层雪覆黛青飞檐宝塔风车 + 竹格宣纸四叶帆；
  - INK_Market_LanternPole：1:1 对称双臂卷草金饰朱砂宫灯灯柱（总高精确 1.06m）；
  - INK_Crane_Root：立于多窍青玉太湖石上的优雅丹顶白鹤雕塑；
  - INK_SkyLantern_0..2：修长优雅上圆下收、带细竹筋与暖琥珀焰芯的立体孔明灯。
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


def _build_sky_lantern(name: str, scale: float, mats: dict, col):
    """1:1 对齐 02_inkwinter_assets.jpg 右下：修长优雅的暖琥珀竹骨孔明灯（告别矮胖茶杯感）。"""
    root = make_empty(name, (0, 0, 0), col)
    root.scale = (scale, scale, scale)
    # 修长微鼓灯体（下窄 0.17 -> 中鼓 0.27 -> 圆润顶穹，高 0.62）
    add_cyl(f"{name}_Lower", 0.17, 0.26, 0.34, 12, (0, 0, 0.20), (0, 0, 0), mats["sky_lantern_glow"], col, root)
    add_cyl(f"{name}_Upper", 0.26, 0.24, 0.22, 12, (0, 0, 0.48), (0, 0, 0), mats["sky_lantern_glow"], col, root)
    add_sphere(f"{name}_Dome", 0.24, (0, 0, 0.59), (1.0, 1.0, 0.46), (0, 0, 0), mats["sky_lantern_glow"], col, root, 12, 8)
    # 细竹骨底圈 + 交叉铁丝 + 内部炽暖焰心
    add_torus(f"{name}_BotRing", 0.172, 0.012, 14, 5, (0, 0, 0.03), (0, 0, 0), mats["bronze"], col, root)
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0
        add_beveled_box(f"{name}_Wire_{i}", (0.34, 0.008, 0.008), (0, 0, 0.03), (0, 0, a), mats["bronze"], col, root, bevel=0.0, segs=0)
    add_sphere(f"{name}_Flame", 0.068, (0, 0, 0.10), (1, 1, 1.45), (0, 0, 0), mats["bulb_warm"], col, root, 8, 6)
    return root


def build_inkwinter_carousel_windmill(mats: dict):
    col = ensure_collection("INK_CarouselWindmill")

    # ==================== 1. 八角飞檐亭顶木马 ====================
    ckit = make_empty("INK_Carousel_Kit", (0, 0, 0), col)
    add_torus("INK_Carousel_RingGear", 1.42, 0.044, 32, 6, (0, 0, 0.045), (0, 0, 0), mats["gold"], col, ckit)
    plinth = _create_cyl_band("INK_Car_Plinth", 1.38, 1.36, 0.14, mats["vermilion"], col, ckit, segs=32)
    plinth.location = (0, 0, 0.11)
    add_torus("INK_Car_PlinthJade", 1.37, 0.024, 32, 6, (0, 0, 0.18), (0, 0, 0), mats["gold"], col, ckit)

    canopy = make_empty("INK_Carousel_Canopy", (0, 0, 0), col)
    cone = _create_cyl_band("INK_Car_CanopyMesh", 1.44, 0.08, 0.88, mats["canopy_tile"], col, canopy, segs=8)
    cone.location = (0, 0, 2.10)
    for i in range(8):
        a = (i / 8.0) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        p0 = Vector((ca * 1.44, sa * 1.44, 1.66))
        p1 = Vector((ca * 0.08, sa * 0.08, 2.54))
        vec = p1 - p0
        add_cyl(f"INK_Car_Ridge_{i}", 0.024, 0.016, vec.length, 6, tuple((p0 + p1) * 0.5), tuple(vec.to_track_quat("Z", "Y").to_euler()), mats["gold"], col, canopy)
        add_beveled_box(
            f"INK_Car_Tip_{i}", (0.18, 0.065, 0.032),
            (ca * 1.52, sa * 1.52, 1.72), (0, -0.48, a),
            mats["gold"], col, canopy, bevel=0.008, segs=1,
        )
        add_sphere(f"INK_Car_Lantern_{i}", 0.060, (ca * 1.47, sa * 1.47, 1.53), (1, 1, 1.25), (0, 0, 0), mats["lantern_glow"], col, canopy, 8, 6)
        add_cyl(f"INK_Car_Tassel_{i}", 0.008, 0.016, 0.08, 5, (ca * 1.47, sa * 1.47, 1.42), (0, 0, 0), mats["vermilion"], col, canopy)
    valance = _create_cyl_band("INK_Car_Valance", 1.36, 1.36, 0.24, mats["cloud_panel"], col, canopy, segs=8)
    valance.location = (0, 0, 1.52)
    add_torus("INK_Car_EaveGold", 1.38, 0.026, 32, 6, (0, 0, 1.66), (0, 0, 0), mats["gold"], col, canopy)

    crown = make_empty("INK_Carousel_Crown", (0, 0, 2.54), col, canopy)
    add_cyl("INK_Car_CrownBase", 0.16, 0.10, 0.14, 8, (0, 0, 0.07), (0, 0, 0), mats["vermilion"], col, crown)
    add_sphere("INK_Car_CrownLotus", 0.155, (0, 0, 0.24), (1, 1, 1.35), (0, 0, 0), mats["gold"], col, crown, 12, 8)
    add_sphere("INK_Car_CrownPearl", 0.075, (0, 0, 0.44), (1, 1, 1.2), (0, 0, 0), mats["lantern_glow"], col, crown, 10, 8)

    # ==================== 2. 三层黛青飞檐宝塔风车 INK_Windmill_Root ====================
    wm = make_empty("INK_Windmill_Root", (0, 0, 0), col)
    add_cyl("INK_WM_Plinth0", 0.78, 0.72, 0.14, 6, (0, 0, 0.07), (0, 0, 0), mats["jade_white"], col, wm)
    add_cyl("INK_WM_Plinth1", 0.68, 0.62, 0.14, 6, (0, 0, 0.21), (0, 0, 0), mats["ink_slate"], col, wm)
    add_cyl("INK_WM_Tower", 0.56, 0.38, 1.84, 6, (0, 0, 1.18), (0, 0, 0), mats["vermilion"], col, wm)
    for idx, (rz, rr_bot, rr_top) in enumerate([(0.92, 0.76, 0.50), (1.50, 0.66, 0.44), (2.06, 0.60, 0.08)]):
        h_eave = 0.20 if idx < 2 else 0.48
        add_cyl(f"INK_WM_Eave_{idx}", rr_bot, rr_top, h_eave, 6, (0, 0, rz + h_eave * 0.5), (0, 0, 0), mats["ink_roof"], col, wm)
        add_torus(f"INK_WM_EaveGold_{idx}", rr_bot, 0.020, 12, 5, (0, 0, rz), (0, 0, 0), mats["gold"], col, wm)
    add_sphere("INK_WM_TopFinial", 0.095, (0, 0, 2.62), (1, 1, 1.45), (0, 0, 0), mats["gold"], col, wm, 10, 8)
    add_beveled_box("INK_WM_DoorFrame", (0.32, 0.07, 0.48), (0, -0.53, 0.44), (0, 0, 0), mats["gold"], col, wm, bevel=0.02, segs=1)
    add_beveled_box("INK_WM_Door", (0.24, 0.05, 0.41), (0, -0.555, 0.41), (0, 0, 0), mats["window_glow"], col, wm, bevel=0.012, segs=1)
    add_sphere("INK_WM_WinGlow", 0.115, (0.0, -0.45, 1.32), (0.95, 0.35, 1.05), (0, 0, 0), mats["window_glow"], col, wm, 10, 8)
    add_torus("INK_WM_WinRing", 0.122, 0.018, 14, 5, (0.0, -0.46, 1.32), (math.pi * 0.5, 0, 0), mats["gold"], col, wm)

    # 朱砂漆出挑轴匣 + 鎏金传动主轴，将叶片推至 y=-0.86 彻底避开宝塔三层宽飞檐（r<=0.78）实现 360° 零穿模！
    add_beveled_box("INK_WM_ShaftHouse", (0.20, 0.34, 0.20), (0, -0.52, 1.88), (0, 0, 0), mats["vermilion"], col, wm, bevel=0.025, segs=1)
    add_cyl("INK_WM_Shaft", 0.060, 0.060, 0.36, 12, (0, -0.70, 1.88), (math.pi * 0.5, 0, 0), mats["gold"], col, wm)
    rotor = make_empty("INK_Windmill_Rotor", (0, -0.86, 1.88), col, wm)
    add_cyl("INK_WM_Hub", 0.14, 0.14, 0.10, 12, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["gold"], col, rotor)
    add_sphere("INK_WM_HubCenter", 0.075, (0, -0.05, 0), (1, 0.6, 1), (0, 0, 0), mats["vermilion"], col, rotor, 8, 6)
    for i in range(4):
        blade = make_empty(f"INK_WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"INK_WM_Spar_{i}", (0.052, 0.038, 1.08), (0, -0.04, 0.56), (0, 0, 0), mats["bronze"], col, blade, bevel=0.006, segs=1)
        add_beveled_box(f"INK_WM_Outer_{i}", (0.026, 0.026, 0.80), (0.28, -0.044, 0.64), (0, 0, 0), mats["bronze"], col, blade, bevel=0.004, segs=1)
        for r in range(6):
            add_beveled_box(f"INK_WM_Slat_{i}_{r}", (0.27, 0.022, 0.018), (0.15, -0.046, 0.26 + r * 0.14), (0, 0, 0), mats["bronze"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"INK_WM_Sail_{i}", (0.25, 0.010, 0.78), (0.15, -0.034, 0.64), (0, 0, 0), mats["sail_cloth"], col, blade, bevel=0.0, segs=0)

    # ==================== 3. 1:1 对称双臂卷草朱砂宫灯灯柱（总高 1.06m） ====================
    pole = make_empty("INK_Market_LanternPole", (0, 0, 0), col)
    add_cyl("INK_Pole_StoneBase", 0.078, 0.056, 0.10, 8, (0, 0, 0.05), (0, 0, 0), mats["bronze"], col, pole)
    add_cyl("INK_Pole_Shaft", 0.024, 0.020, 0.90, 8, (0, 0, 0.55), (0, 0, 0), mats["vermilion"], col, pole)
    add_sphere("INK_Pole_TopFinial", 0.040, (0, 0, 1.03), (1, 1, 1.3), (0, 0, 0), mats["gold"], col, pole, 8, 6)
    for sx in [-1, 1]:
        arm_pts = [(0.0, 0.0, 0.92), (sx * 0.08, 0.0, 0.98), (sx * 0.16, 0.0, 0.96), (sx * 0.18, 0.0, 0.89)]
        add_extruded_tube_along_points(f"INK_Pole_Arm_{sx}", arm_pts, 0.013, mats["bronze"], col, pole, sides=6)
        add_cyl(f"INK_Pole_LanGlow_{sx}", 0.048, 0.040, 0.11, 6, (sx * 0.18, 0.0, 0.79), (0, 0, 0), mats["lantern_glow"], col, pole)
        add_cyl(f"INK_Pole_LanCapT_{sx}", 0.062, 0.022, 0.036, 6, (sx * 0.18, 0.0, 0.865), (0, 0, 0), mats["vermilion"], col, pole)
        add_cyl(f"INK_Pole_LanCapB_{sx}", 0.044, 0.032, 0.024, 6, (sx * 0.18, 0.0, 0.72), (0, 0, 0), mats["gold"], col, pole)
        add_cyl(f"INK_Pole_Tassel_{sx}", 0.008, 0.016, 0.075, 6, (sx * 0.18, 0.0, 0.67), (0, 0, 0), mats["vermilion"], col, pole)

    # ==================== 4. 1:1 青玉太湖石丹顶仙鹤雕塑 INK_Crane_Root ====================
    crane = make_empty("INK_Crane_Root", (0, 0, 0), col)
    # 多瓣起伏雕琢的青玉太湖石（对齐 02_inkwinter_assets.jpg 左下）
    rock_blobs = [
        (0.0, 0.0, 0.09, 0.18, 0.15, 0.11),
        (-0.11, 0.02, 0.14, 0.11, 0.10, 0.13),
        (0.11, -0.02, 0.13, 0.12, 0.10, 0.12),
        (0.02, 0.04, 0.21, 0.11, 0.09, 0.11),
        (-0.04, -0.04, 0.22, 0.09, 0.08, 0.09),
    ]
    for idx, (rx, ry, rz, sx, sy, sz) in enumerate(rock_blobs):
        add_sphere(f"INK_Crane_Rock_{idx}", 1.0, (rx, ry, rz), (sx, sy, sz), (0, 0, idx * 0.7), mats["celadon_light"] if idx % 2 else mats["celadon"], col, crane, 10, 8)
    # 优雅伫立太湖石巅的白玉丹顶仙鹤
    z_off = 0.22
    add_cyl("INK_Crane_LegL", 0.012, 0.010, 0.32, 6, (-0.035, 0.0, z_off + 0.16), (0, 0, 0), mats["ink_slate"], col, crane)
    add_cyl("INK_Crane_LegR", 0.012, 0.010, 0.28, 6, (0.040, -0.03, z_off + 0.16), (0.28, 0, 0), mats["ink_slate"], col, crane)
    add_sphere("INK_Crane_Body", 0.125, (0, 0.0, z_off + 0.35), (0.65, 1.40, 0.74), (0.22, 0, 0), mats["jade_white"], col, crane, 14, 10)
    add_beveled_box("INK_Crane_Tail", (0.10, 0.18, 0.050), (0, 0.18, z_off + 0.31), (-0.42, 0, 0), mats["ink_slate"], col, crane, bevel=0.020, segs=2)
    neck_pts = [(0, -0.09, z_off + 0.40), (0, -0.14, z_off + 0.49), (0, -0.13, z_off + 0.60), (0, -0.17, z_off + 0.68)]
    add_extruded_tube_along_points("INK_Crane_Neck", neck_pts, 0.028, mats["jade_white"], col, crane, sides=8)
    add_sphere("INK_Crane_Head", 0.048, (0, -0.18, z_off + 0.69), (0.85, 1.12, 0.90), (0, 0, 0), mats["jade_white"], col, crane, 10, 8)
    add_sphere("INK_Crane_Crown", 0.028, (0, -0.17, z_off + 0.73), (0.9, 1.0, 0.65), (0, 0, 0), mats["vermilion"], col, crane, 8, 6)
    add_cyl("INK_Crane_Beak", 0.014, 0.002, 0.13, 6, (0, -0.27, z_off + 0.675), (math.pi * 0.5 + 0.14, 0, 0), mats["gold"], col, crane)
    for side_sign, wname in [(-1, "INK_Crane_WingL"), (1, "INK_Crane_WingR")]:
        w = make_empty(wname, (side_sign * 0.055, -0.01, z_off + 0.39), col, crane)
        add_beveled_box(f"{wname}_Inner", (0.22, 0.16, 0.032), (side_sign * 0.11, 0.02, 0.04), (0.15, side_sign * -0.40, side_sign * 0.16), mats["jade_white"], col, w, bevel=0.014, segs=2)
        add_beveled_box(f"{wname}_Tip", (0.19, 0.12, 0.024), (side_sign * 0.25, 0.05, 0.10), (0.18, side_sign * -0.28, side_sign * 0.22), mats["ink_slate"], col, w, bevel=0.008, segs=1)

    # ==================== 5. 三盏修长暖琥珀孔明灯 ====================
    _build_sky_lantern("INK_SkyLantern_0", 1.05, mats, col)
    _build_sky_lantern("INK_SkyLantern_1", 0.92, mats, col)
    _build_sky_lantern("INK_SkyLantern_2", 0.84, mats, col)

    return col
