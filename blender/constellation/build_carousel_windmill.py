"""
模块职责：组件化构建星空星座主题的旋转木马星穹顶棚套件、天文台风车、市集星辉灯柱与优美飞马雕塑
（Collection: ZOD_CarouselWindmill -> zod_carousel_windmill.glb）。
严格对齐 sources/constellation_decomposed/03_constellation_cottages_market.jpg & 04_constellation_pond_carousel.jpg：
  - ZOD_Carousel_Kit：贴底十二宫金环底座（无损 PNG ZOD_CarouselPlinth）。
  - ZOD_Carousel_Canopy：8 瓣星空帐篷顶棚 + 8 道立体金棱 + 雕花金檐环带（ZOD_Valance）+ 16 颗密集珠灯 + 镂空金丝座八芒金星尖顶。
  - ZOD_Windmill_Root：深午夜蓝台阶石座 + 八角原木塔身 + 中层木栏阳台 + 8 棱蓝穹天文帽 + 八芒星顶 + 4 叶木格帆。
  - ZOD_Market_StarPole：严格匹配 buildMarketGlb 原木柱高 1.06 的复古灯笼星顶柱（add_star_streetlamp）。
  - ZOD_Pegasus_Root：优美舒展的三层羽毛飞马雕塑（add_feathered_wing）。
"""
import math
import bmesh
from common_materials import (
    ensure_collection,
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
    _finish_mesh,
)
from constellation.primitives import (
    add_faceted_octa_star,
    add_filigree_collar,
    add_star_streetlamp,
    add_feathered_wing,
)


def _create_cyl_band(name: str, r_bot: float, r_top: float, height: float, mat, col, parent, segs: int = 24):
    """创建柱面展开 UV 的圆台/圆筒外环带（无接缝贴合无损星图/雕花金檐/十二宫底座贴图）。"""
    bm = bmesh.new()
    vb, vt = [], []
    hz = height * 0.5
    for i in range(segs + 1):
        u = i / segs
        a = u * math.pi * 2.0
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


def build_constellation_carousel_windmill(mats: dict):
    col = ensure_collection("ZOD_CarouselWindmill")

    # 1. 旋转木马贴底十二宫金环底座（对齐 04 左下细节）
    ckit = make_empty("ZOD_Carousel_Kit", (0, 0, 0), col)
    add_torus("ZOD_Carousel_RingGear", 1.42, 0.046, 32, 6, (0, 0, 0.04), (0, 0, 0), mats["gold"], col, ckit)
    plinth = _create_cyl_band("ZOD_Car_ZodiacPlinth", 1.38, 1.36, 0.14, mats["carousel_plinth"], col, ckit, segs=32)
    plinth.location = (0, 0, 0.11)
    add_torus("ZOD_Car_PlinthTopRim", 1.37, 0.022, 32, 6, (0, 0, 0.18), (0, 0, 0), mats["gold"], col, ckit)

    # 2. 旋转木马深蓝星空顶棚 + 雕花金檐 + 8 道立体金棱 + 镂空星尖顶
    canopy = make_empty("ZOD_Carousel_Canopy", (0, 0, 0), col)
    cone = _create_cyl_band("ZOD_Car_CanopyMesh", 1.37, 0.06, 0.88, mats["canopy"], col, canopy, segs=32)
    cone.location = (0, 0, 2.10)
    # 8 道立体香槟金帐篷棱线
    for i in range(8):
        a = (i / 8.0) * math.pi * 2.0
        ca, sa = math.cos(a), math.sin(a)
        p0 = (ca * 1.37, sa * 1.37, 1.66)
        p1 = (ca * 0.06, sa * 0.06, 2.54)
        mid = ((p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5, (p0[2] + p1[2]) * 0.5)
        vec_x, vec_y, vec_z = p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]
        length = math.sqrt(vec_x ** 2 + vec_y ** 2 + vec_z ** 2)
        from mathutils import Vector
        rot = Vector((vec_x, vec_y, vec_z)).to_track_quat("Z", "Y").to_euler()
        add_cyl(f"ZOD_Car_Rib_{i}", 0.018, 0.014, length, 6, mid, tuple(rot), mats["gold"], col, canopy)

    # 雕花金檐垂边环带（对齐 04 卷草金檐）
    valance = _create_cyl_band("ZOD_Car_Valance", 1.365, 1.365, 0.28, mats["valance"], col, canopy, segs=32)
    valance.location = (0, 0, 1.52)
    add_torus("ZOD_Car_CanopyRim", 1.37, 0.030, 32, 6, (0, 0, 1.66), (0, 0, 0), mats["gold"], col, canopy)
    add_torus("ZOD_Car_ValanceBot", 1.37, 0.022, 32, 6, (0, 0, 1.38), (0, 0, 0), mats["gold"], col, canopy)
    for i in range(16):
        a = (i / 16.0) * math.pi * 2.0
        add_sphere(f"ZOD_Car_CanopyBulb_{i}", 0.038, (math.cos(a) * 1.39, math.sin(a) * 1.39, 1.66), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, canopy, 6, 5)

    # 镂空金丝座 + 八芒切面金星尖顶
    crown = make_empty("ZOD_Carousel_Crown", (0, 0, 2.54), col, canopy)
    add_filigree_collar("ZOD_Car_CrownCollar", 0.14, 0.05, 0.20, 6, mats["gold"], mats["brass"], col, crown, loc=(0, 0, 0))
    add_faceted_octa_star("ZOD_Car_CrownStar", 0.28, inner_r=0.085, thickness=0.072, loc=(0, 0, 0.36), mat=mats["star_glow"], col=col, parent=crown, points=8)

    # 3. 八角原木天文台风车（对齐 04 右下细节：含中层木栏阳台 + 8 棱蓝穹帽 + 八芒星尖）
    wm = make_empty("ZOD_Windmill_Root", (0, 0, 0), col)
    add_cyl("ZOD_WM_Plinth0", 0.78, 0.70, 0.14, 8, (0, 0, 0.07), (0, 0, math.pi / 8), mats["midnight_dark"], col, wm)
    add_cyl("ZOD_WM_Plinth1", 0.68, 0.62, 0.14, 8, (0, 0, 0.21), (0, 0, math.pi / 8), mats["midnight"], col, wm)
    add_cyl("ZOD_WM_Tower", 0.57, 0.38, 1.84, 8, (0, 0, 1.18), (0, 0, math.pi / 8), mats["wood_warm"], col, wm)
    for idx, (rz, rr) in enumerate([(0.92, 0.51), (1.42, 0.45), (1.92, 0.40)]):
        add_torus(f"ZOD_WM_Band_{idx}", rr, 0.022, 16, 5, (0, 0, rz), (0, 0, 0), mats["gold"], col, wm)
    # 中层观景阳台环栏
    add_cyl("ZOD_WM_BalconyDeck", 0.56, 0.54, 0.055, 8, (0, 0, 0.94), (0, 0, math.pi / 8), mats["bronze"], col, wm)
    add_torus("ZOD_WM_BalconyRail", 0.54, 0.016, 16, 5, (0, 0, 1.10), (0, 0, 0), mats["gold"], col, wm)
    for i in range(8):
        a = (i / 8.0) * math.pi * 2.0 + math.pi / 8.0
        add_cyl(f"ZOD_WM_BalPost_{i}", 0.018, 0.018, 0.16, 6, (math.cos(a) * 0.52, math.sin(a) * 0.52, 1.02), (0, 0, 0), mats["bronze"], col, wm)

    add_beveled_box("ZOD_WM_DoorFrame", (0.32, 0.07, 0.48), (0, -0.55, 0.44), (0, 0, 0), mats["gold"], col, wm, bevel=0.024, segs=1)
    add_beveled_box("ZOD_WM_Door", (0.24, 0.05, 0.41), (0, -0.575, 0.41), (0, 0, 0), mats["window_glow"], col, wm, bevel=0.015, segs=1)
    add_sphere("ZOD_WM_WinGlow", 0.125, (0.0, -0.46, 1.32), (0.95, 0.35, 1.05), (0, 0, 0), mats["window_glow"], col, wm, 10, 8)
    add_torus("ZOD_WM_WinRing", 0.132, 0.018, 14, 5, (0.0, -0.47, 1.32), (math.pi * 0.5, 0, 0), mats["gold"], col, wm)

    # 8 棱午夜蓝天文穹顶帽 + 八芒星尖
    add_sphere("ZOD_WM_Cap", 0.44, (0, 0, 2.08), (1, 1, 0.92), (0, 0, 0), mats["midnight"], col, wm, 16, 10)
    add_torus("ZOD_WM_CapRim", 0.45, 0.024, 18, 5, (0, 0, 2.08), (0, 0, 0), mats["gold"], col, wm)
    for ri in range(4):
        a = (ri / 4.0) * math.pi
        add_torus(f"ZOD_WM_CapRib_{ri}", 0.442, 0.012, 20, 5, (0, 0, 2.08), (math.pi * 0.5, 0, a), mats["gold"], col, wm)
    add_faceted_octa_star("ZOD_WM_TopStar", 0.22, inner_r=0.068, thickness=0.055, loc=(0, 0, 2.66), mat=mats["star_glow"], col=col, parent=wm, points=8)

    # 前伸鎏金传动轴 + 旋转叶片组（推至 y=-0.62 彻底避开中层阳台环栏 r=0.556）
    add_cyl("ZOD_WM_Shaft", 0.064, 0.064, 0.30, 12, (0, -0.48, 1.84), (math.pi * 0.5, 0, 0), mats["gold"], col, wm)
    rotor = make_empty("ZOD_Windmill_Rotor", (0, -0.62, 1.84), col, wm)
    add_sphere("ZOD_WM_Hub", 0.14, (0, 0, 0), (1, 0.5, 1), (0, 0, 0), mats["gold"], col, rotor, 10, 8)
    add_faceted_octa_star("ZOD_WM_HubStar", 0.10, loc=(0, -0.06, 0), mat=mats["star_glow"], col=col, parent=rotor, points=8)
    for i in range(4):
        blade = make_empty(f"ZOD_WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"ZOD_WM_Spar_{i}", (0.052, 0.038, 1.08), (0, -0.04, 0.56), (0, 0, 0), mats["gold"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"ZOD_WM_Outer_{i}", (0.024, 0.026, 0.80), (0.28, -0.044, 0.64), (0, 0, 0), mats["midnight"], col, blade, bevel=0.0, segs=0)
        for r in range(6):
            add_beveled_box(f"ZOD_WM_Slat_{i}_{r}", (0.27, 0.022, 0.018), (0.15, -0.046, 0.26 + r * 0.14), (0, 0, 0), mats["gold"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"ZOD_WM_Sail_{i}", (0.25, 0.010, 0.78), (0.15, -0.034, 0.64), (0, 0, 0), mats["sail_cloth"], col, blade, bevel=0.0, segs=0)

    # 4. 冬日市集复古方形玻璃灯笼星顶柱（严格对齐总高 1.06）
    add_star_streetlamp("ZOD_Market_StarPole", 1.06, mats, col, None, loc=(0, 0, 0))

    # 5. 优美舒展的蓝紫飞马雕塑（对齐 04 左前摆件，三层羽毛羽翼）
    peg = make_empty("ZOD_Pegasus_Root", (0, 0, 0), col)
    add_cyl("ZOD_Peg_Plinth", 0.25, 0.22, 0.048, 16, (0, 0, 0.024), (0, 0, 0), mats["gold"], col, peg)
    add_sphere("ZOD_Peg_Body", 0.14, (0, 0, 0.34), (0.62, 1.50, 0.68), (0, 0, 0), mats["pegasus_coat"], col, peg, 14, 10)
    add_beveled_box("ZOD_Peg_Neck", (0.10, 0.125, 0.24), (0, -0.15, 0.49), (0.44, 0, 0), mats["pegasus_coat"], col, peg, bevel=0.04, segs=2)
    add_beveled_box("ZOD_Peg_Head", (0.088, 0.18, 0.098), (0, -0.25, 0.59), (0.24, 0, 0), mats["pegasus_coat"], col, peg, bevel=0.034, segs=2)
    add_beveled_box("ZOD_Peg_Mane", (0.046, 0.07, 0.22), (0, -0.12, 0.55), (0.40, 0, 0), mats["pegasus_wing"], col, peg, bevel=0.018, segs=2)
    add_torus("ZOD_Peg_Harness", 0.10, 0.012, 14, 5, (0, -0.13, 0.39), (0.55, 0, 0), mats["gold"], col, peg)
    add_cyl("ZOD_Peg_Horn", 0.016, 0.002, 0.14, 6, (0, -0.32, 0.66), (0.72, 0, 0), mats["star_glow"], col, peg)
    add_beveled_box("ZOD_Peg_Tail", (0.046, 0.065, 0.22), (0, 0.23, 0.31), (-0.48, 0, 0), mats["pegasus_wing"], col, peg, bevel=0.018, segs=2)
    for lx, ly, rx, lz in [(-0.048, -0.13, 0.42, 0.19), (0.048, -0.13, 0.14, 0.18), (-0.048, 0.12, -0.32, 0.18), (0.048, 0.12, -0.16, 0.18)]:
        add_beveled_box(f"ZOD_Peg_Leg_{lx}_{ly}", (0.038, 0.040, 0.25), (lx, ly, lz), (rx, 0, 0), mats["pegasus_coat"], col, peg, bevel=0.014, segs=1)
    add_feathered_wing("ZOD_Peg_WingL", -1, mats, col, peg, loc=(-0.05, -0.02, 0.40))
    add_feathered_wing("ZOD_Peg_WingR", 1, mats, col, peg, loc=(0.05, -0.02, 0.40))

    return col
