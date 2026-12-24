"""
模块职责：构建水墨雪韵冬景的朱砂飞檐瑞雪专列（Collection: INK_Train -> ink_train.glb）。
原点与尺寸严格匹配 hero_train.glb：
  - INK_Train_Engine：松烟墨青锅炉 + 鎏金云纹环箍 + 飞檐翘角朱砂驾驶楼 + 宫灯前照灯 + 6 枚鎏金辐条轮；
  - INK_Train_Tender：载满发光小宫灯与鎏金轴卷画卷的东方瑞雪煤水车；
  - INK_Train_Coach_0 / INK_Train_Coach_1：朱红漆柱 + 黛青重檐飞角屋顶 + 暖光木棂窗双节亭阁客车厢。
"""
import math
from common_materials import (
    ensure_collection,
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
)


def _add_gold_wheel(name: str, radius: float, width: float, loc, mats: dict, col, parent):
    wheel = make_empty(name, loc, col, parent)
    add_torus(f"{name}_Tire", radius - 0.015, 0.018, 14, 5, (0, 0, 0), (0, math.pi * 0.5, 0), mats["gold"], col, wheel)
    add_cyl(f"{name}_Rim", radius * 0.88, radius * 0.88, width * 0.52, 14, (0, 0, 0), (0, math.pi * 0.5, 0), mats["ink_slate"], col, wheel)
    add_cyl(f"{name}_Hub", radius * 0.28, radius * 0.28, width * 1.15, 8, (0, 0, 0), (0, math.pi * 0.5, 0), mats["vermilion"], col, wheel)
    for i in range(6):
        a = (i / 6.0) * math.pi * 2.0
        add_beveled_box(f"{name}_Spoke_{i}", (width * 0.55, radius * 1.64, 0.020), (0, 0, 0), (a, 0, 0), mats["gold"], col, wheel, bevel=0.0, segs=0)
    return wheel


def build_inkwinter_train(mats: dict):
    col = ensure_collection("INK_Train")

    # ==================== 1. 朱砂瑞雪机车 INK_Train_Engine ====================
    eng = make_empty("INK_Train_Engine", (0, 0, 0), col)
    add_beveled_box("INK_Eng_Chassis", (0.50, 1.16, 0.13), (0, 0, 0.20), (0, 0, 0), mats["ink_slate"], col, eng, bevel=0.02, segs=2)
    for sx in [-0.27, 0.27]:
        add_beveled_box(f"INK_Eng_RunBoard_{sx}", (0.08, 0.92, 0.028), (sx, -0.04, 0.27), (0, 0, 0), mats["gold"], col, eng, bevel=0.006, segs=1)
        add_cyl(f"INK_Eng_Cyl_{sx}", 0.082, 0.082, 0.28, 12, (sx, -0.36, 0.18), (math.pi * 0.5, 0, 0), mats["vermilion"], col, eng)
        add_torus(f"INK_Eng_CylBand_{sx}", 0.085, 0.012, 12, 5, (sx, -0.46, 0.18), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)

    add_cyl("INK_Eng_Boiler", 0.215, 0.215, 0.70, 16, (0, -0.19, 0.45), (math.pi * 0.5, 0, 0), mats["ink_roof"], col, eng)
    add_cyl("INK_Eng_Smokebox", 0.222, 0.222, 0.20, 16, (0, -0.49, 0.45), (math.pi * 0.5, 0, 0), mats["vermilion_dark"], col, eng)
    add_torus("INK_Eng_FrontSeal", 0.125, 0.018, 18, 6, (0, -0.595, 0.45), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)
    add_sphere("INK_Eng_FrontJade", 0.068, (0, -0.60, 0.45), (1, 0.45, 1), (0, 0, 0), mats["lantern_glow"], col, eng, 10, 8)
    for idx, by in enumerate([0.07, -0.09, -0.27, -0.42]):
        add_torus(f"INK_Eng_Band_{idx}", 0.222, 0.016, 20, 6, (0, by, 0.45), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)

    add_cyl("INK_Eng_Dome", 0.10, 0.09, 0.15, 14, (0, -0.05, 0.65), (0, 0, 0), mats["gold"], col, eng)
    add_sphere("INK_Eng_DomeTop", 0.092, (0, -0.05, 0.73), (1, 1, 0.78), (0, 0, 0), mats["vermilion"], col, eng, 12, 8)
    add_cyl("INK_Eng_Chimney", 0.064, 0.125, 0.36, 16, (0, -0.43, 0.75), (0, 0, 0), mats["ink_slate"], col, eng)
    add_torus("INK_Eng_ChimneyRim", 0.124, 0.022, 16, 6, (0, -0.43, 0.92), (0, 0, 0), mats["gold"], col, eng)

    # 宫灯造型前照灯
    add_cyl("INK_Eng_LampBody", 0.070, 0.070, 0.12, 6, (0, -0.58, 0.69), (math.pi * 0.5, 0, 0), mats["vermilion"], col, eng)
    add_sphere("INK_Eng_Headlight", 0.056, (0, -0.642, 0.69), (1, 0.55, 1), (0, 0, 0), mats["bulb_warm"], col, eng, 10, 8)

    # 朱砂漆驾驶亭楼 + 黛青飞檐翘角屋顶
    add_beveled_box("INK_Eng_Cab", (0.50, 0.44, 0.54), (0, 0.30, 0.54), (0, 0, 0), mats["vermilion"], col, eng, bevel=0.032, segs=2)
    add_beveled_box("INK_Eng_CabRoof", (0.64, 0.58, 0.075), (0, 0.30, 0.835), (0, 0, 0), mats["ink_roof"], col, eng, bevel=0.024, segs=2)
    add_beveled_box("INK_Eng_CabRidge", (0.34, 0.06, 0.06), (0, 0.30, 0.895), (0, 0, 0), mats["gold"], col, eng, bevel=0.015, segs=1)
    # 四角鎏金飞檐翘起
    for sx in [-1, 1]:
        for sy in [-1, 1]:
            add_beveled_box(
                f"INK_Eng_Eave_{sx}_{sy}", (0.11, 0.11, 0.026),
                (sx * 0.32, 0.30 + sy * 0.29, 0.86), (sy * -0.35, sx * 0.35, 0),
                mats["gold"], col, eng, bevel=0.006, segs=1,
            )
    for sx in [-0.256, 0.256]:
        add_beveled_box(f"INK_Eng_CabWin_{sx}", (0.020, 0.24, 0.21), (sx, 0.30, 0.58), (0, 0, 0), mats["window_glow"], col, eng, bevel=0.004, segs=1)
        add_beveled_box(f"INK_Eng_CabBarV_{sx}", (0.026, 0.018, 0.22), (sx, 0.30, 0.58), (0, 0, 0), mats["gold"], col, eng, bevel=0.003, segs=1)
        add_beveled_box(f"INK_Eng_CabBarH_{sx}", (0.026, 0.24, 0.018), (sx, 0.30, 0.58), (0, 0, 0), mats["gold"], col, eng, bevel=0.003, segs=1)

    add_beveled_box("INK_Eng_CowBar", (0.48, 0.055, 0.042), (0, -0.57, 0.18), (0, 0, 0), mats["gold"], col, eng, bevel=0.008, segs=1)
    for i in range(-3, 4):
        add_beveled_box(
            f"INK_Eng_CowSlat_{i}", (0.026, 0.028, 0.24), (i * 0.066, -0.64 + abs(i) * 0.018, 0.11),
            (0.52, 0, -i * 0.12), mats["gold"], col, eng, bevel=0.004, segs=1,
        )

    wi = 0
    for sx in [-0.27, 0.27]:
        for wy in [0.32, -0.04, -0.36]:
            _add_gold_wheel(f"INK_Train_Wheel_{wi}", 0.122, 0.050, (sx, wy, 0.14), mats, col, eng)
            wi += 1
        rname = "INK_Train_Rod_R" if sx > 0 else "INK_Train_Rod_L"
        add_beveled_box(rname, (0.028, 0.72, 0.038), (sx + (0.040 if sx > 0 else -0.040), -0.02, 0.14), (0, 0, 0), mats["gold"], col, eng, bevel=0.006, segs=1)

    # ==================== 2. 宫灯画卷煤水车 INK_Train_Tender ====================
    ten = make_empty("INK_Train_Tender", (0, 0, 0), col)
    add_beveled_box("INK_Ten_Chassis", (0.48, 0.68, 0.12), (0, 0, 0.18), (0, 0, 0), mats["ink_slate"], col, ten, bevel=0.02, segs=2)
    add_beveled_box("INK_Ten_Body", (0.50, 0.64, 0.34), (0, 0, 0.38), (0, 0, 0), mats["vermilion"], col, ten, bevel=0.028, segs=2)
    add_beveled_box("INK_Ten_Lip", (0.53, 0.67, 0.042), (0, 0, 0.55), (0, 0, 0), mats["gold"], col, ten, bevel=0.01, segs=1)
    for sx in [-1, 1]:
        add_beveled_box(f"INK_Ten_Panel_{sx}", (0.016, 0.56, 0.22), (sx * 0.252, 0, 0.38), (0, 0, 0), mats["cloud_panel"], col, ten, bevel=0.0, segs=0)
    # 满载发光小宫灯 + 宣纸鎏金轴卷
    for idx, (ox, oy, oz, r) in enumerate([(0, 0, 0.65, 0.105), (-0.14, -0.14, 0.60, 0.078), (0.14, -0.12, 0.61, 0.080)]):
        add_sphere(f"INK_Ten_Lantern_{idx}", r, (ox, oy, oz), (1, 1, 1.18), (0, 0, 0), mats["lantern_glow"], col, ten, 10, 8)
        add_torus(f"INK_Ten_LanCap_{idx}", r * 0.72, 0.014, 12, 5, (ox, oy, oz + r * 0.9), (0, 0, 0), mats["gold"], col, ten)
    for k, sy in enumerate([0.12, 0.22]):
        add_cyl(f"INK_Ten_Scroll_{k}", 0.048, 0.048, 0.40, 12, (0, sy, 0.60 + k * 0.05), (0, math.pi * 0.5, 0.15), mats["xuan_paper"], col, ten)
        add_cyl(f"INK_Ten_ScrollAxis_{k}", 0.020, 0.020, 0.46, 8, (0, sy, 0.60 + k * 0.05), (0, math.pi * 0.5, 0.15), mats["gold"], col, ten)
    for wy in [-0.19, 0.19]:
        for sx in [-0.25, 0.25]:
            _add_gold_wheel(f"INK_Ten_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, ten)

    # ==================== 3. 两节朱红飞檐亭阁客车厢 ====================
    for cname in ["INK_Train_Coach_0", "INK_Train_Coach_1"]:
        cc = make_empty(cname, (0, 0, 0), col)
        add_beveled_box(f"{cname}_Base", (0.48, 0.98, 0.12), (0, 0, 0.18), (0, 0, 0), mats["ink_slate"], col, cc, bevel=0.02, segs=2)
        add_beveled_box(f"{cname}_Body", (0.50, 0.94, 0.44), (0, 0, 0.46), (0, 0, 0), mats["vermilion"], col, cc, bevel=0.030, segs=2)
        add_beveled_box(f"{cname}_Roof", (0.60, 1.04, 0.075), (0, 0, 0.70), (0, 0, 0), mats["ink_roof"], col, cc, bevel=0.024, segs=2)
        add_beveled_box(f"{cname}_RoofTrim", (0.61, 1.05, 0.020), (0, 0, 0.675), (0, 0, 0), mats["gold"], col, cc, bevel=0.004, segs=1)
        add_beveled_box(f"{cname}_UpperPav", (0.32, 0.74, 0.105), (0, 0, 0.765), (0, 0, 0), mats["celadon"], col, cc, bevel=0.020, segs=2)
        add_beveled_box(f"{cname}_UpperRidge", (0.36, 0.80, 0.028), (0, 0, 0.825), (0, 0, 0), mats["gold"], col, cc, bevel=0.006, segs=1)
        # 四角翘檐
        for sx in [-1, 1]:
            for sy in [-1, 1]:
                add_beveled_box(
                    f"{cname}_CornerEave_{sx}_{sy}", (0.095, 0.095, 0.022),
                    (sx * 0.30, sy * 0.52, 0.725), (sy * -0.32, sx * 0.32, 0),
                    mats["gold"], col, cc, bevel=0.005, segs=1,
                )
        for sx in [-1, 1]:
            add_beveled_box(f"{cname}_CloudPanel_{sx}", (0.016, 0.90, 0.135), (sx * 0.252, 0, 0.305), (0, 0, 0), mats["cloud_panel"], col, cc, bevel=0.0, segs=0)
            for wy in [-0.30, -0.10, 0.10, 0.30]:
                add_beveled_box(f"{cname}_Win_{sx}_{wy}", (0.018, 0.13, 0.20), (sx * 0.252, wy, 0.495), (0, 0, 0), mats["window_glow"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_LatticeV_{sx}_{wy}", (0.024, 0.016, 0.20), (sx * 0.254, wy, 0.495), (0, 0, 0), mats["vermilion_dark"], col, cc, bevel=0.002, segs=1)
                add_beveled_box(f"{cname}_LatticeH_{sx}_{wy}", (0.024, 0.13, 0.016), (sx * 0.254, wy, 0.495), (0, 0, 0), mats["vermilion_dark"], col, cc, bevel=0.002, segs=1)
                add_beveled_box(f"{cname}_Frame_{sx}_{wy}", (0.024, 0.15, 0.020), (sx * 0.252, wy, 0.390), (0, 0, 0), mats["gold"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_Arch_{sx}_{wy}", (0.024, 0.15, 0.022), (sx * 0.252, wy, 0.600), (0, 0, 0), mats["gold"], col, cc, bevel=0.004, segs=1)
        for ey in [-0.48, 0.48]:
            add_beveled_box(f"{cname}_EndRail_{ey}", (0.40, 0.022, 0.022), (0, ey, 0.35), (0, 0, 0), mats["gold"], col, cc, bevel=0.004, segs=1)
            for rx in [-0.19, -0.06, 0.06, 0.19]:
                add_beveled_box(f"{cname}_EndPost_{ey}_{rx}", (0.018, 0.018, 0.15), (rx, ey, 0.28), (0, 0, 0), mats["vermilion"], col, cc, bevel=0.003, segs=1)
        for wy in [-0.28, 0.28]:
            for sx in [-0.25, 0.25]:
                _add_gold_wheel(f"{cname}_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, cc)

    return col
