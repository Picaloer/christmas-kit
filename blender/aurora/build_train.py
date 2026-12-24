"""
模块职责：1:1 对齐 sources/aurora_master_ref.jpg 构建极地霜银水晶特快列车（Collection: AUR_Train -> aur_train.glb）。
原点与尺寸严格匹配 hero_train.glb：
  - AUR_Train_Engine：高光拉丝铂银锅炉 + 铂银凸箍 + 银色烟囱与汽包 + 暖光水晶前照灯 + 银色暖光窗驾驶室 + 6 枚银辐条轮；
  - AUR_Train_Tender：拉丝霜银煤水车，车斗满载切面晶莹冰晶簇（1:1 复刻参考图水晶煤炭！）；
  - AUR_Train_Coach_0 / AUR_Train_Coach_1：拉丝银车架 + 拱形霜雾水晶玻璃车顶 + 温暖明亮车窗的双节极地水晶客车厢。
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


def _add_silver_wheel(name: str, radius: float, width: float, loc, mats: dict, col, parent):
    wheel = make_empty(name, loc, col, parent)
    add_torus(f"{name}_Tire", radius - 0.015, 0.018, 14, 5, (0, 0, 0), (0, math.pi * 0.5, 0), mats["silver_bright"], col, wheel)
    add_cyl(f"{name}_Rim", radius * 0.88, radius * 0.88, width * 0.52, 14, (0, 0, 0), (0, math.pi * 0.5, 0), mats["silver_dark"], col, wheel)
    add_cyl(f"{name}_Hub", radius * 0.28, radius * 0.28, width * 1.15, 8, (0, 0, 0), (0, math.pi * 0.5, 0), mats["silver_bright"], col, wheel)
    for i in range(6):
        a = (i / 6.0) * math.pi * 2.0
        add_beveled_box(f"{name}_Spoke_{i}", (width * 0.55, radius * 1.64, 0.018), (0, 0, 0), (a, 0, 0), mats["silver_bright"], col, wheel, bevel=0.0, segs=0)
    return wheel


def build_aurora_train(mats: dict):
    col = ensure_collection("AUR_Train")

    # ==================== 1. 极地铂银蒸汽机车 AUR_Train_Engine ====================
    eng = make_empty("AUR_Train_Engine", (0, 0, 0), col)
    add_beveled_box("AUR_Eng_Chassis", (0.50, 1.16, 0.13), (0, 0, 0.20), (0, 0, 0), mats["silver_dark"], col, eng, bevel=0.02, segs=2)
    for sx in [-0.27, 0.27]:
        add_beveled_box(f"AUR_Eng_RunBoard_{sx}", (0.08, 0.92, 0.028), (sx, -0.04, 0.27), (0, 0, 0), mats["silver_bright"], col, eng, bevel=0.006, segs=1)
        add_cyl(f"AUR_Eng_Cyl_{sx}", 0.082, 0.082, 0.28, 12, (sx, -0.36, 0.18), (math.pi * 0.5, 0, 0), mats["silver_mid"], col, eng)
        add_torus(f"AUR_Eng_CylBand_{sx}", 0.085, 0.012, 12, 5, (sx, -0.46, 0.18), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, eng)

    # 高光拉丝铂银长锅炉 + 精细镀铬环箍
    add_cyl("AUR_Eng_Boiler", 0.215, 0.215, 0.70, 18, (0, -0.19, 0.45), (math.pi * 0.5, 0, 0), mats["silver_mid"], col, eng)
    add_cyl("AUR_Eng_Smokebox", 0.222, 0.222, 0.20, 18, (0, -0.49, 0.45), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, eng)
    add_torus("AUR_Eng_FrontRing", 0.130, 0.018, 18, 6, (0, -0.595, 0.45), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, eng)
    add_sphere("AUR_Eng_FrontGem", 0.068, (0, -0.60, 0.45), (1, 0.45, 1), (0, 0, 0), mats["crystal_ice"], col, eng, 10, 8)
    for idx, by in enumerate([0.07, -0.09, -0.27, -0.42]):
        add_torus(f"AUR_Eng_Band_{idx}", 0.223, 0.016, 20, 6, (0, by, 0.45), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, eng)

    # 双银色汽包 + 喇叭形铂银烟囱
    add_cyl("AUR_Eng_Dome", 0.10, 0.085, 0.16, 14, (0, -0.05, 0.65), (0, 0, 0), mats["silver_bright"], col, eng)
    add_sphere("AUR_Eng_DomeTop", 0.090, (0, -0.05, 0.73), (1, 1, 0.80), (0, 0, 0), mats["crystal_ice"], col, eng, 12, 8)
    add_cyl("AUR_Eng_SandDome", 0.072, 0.065, 0.11, 12, (0, -0.23, 0.64), (0, 0, 0), mats["silver_bright"], col, eng)
    add_cyl("AUR_Eng_Chimney", 0.062, 0.122, 0.36, 16, (0, -0.43, 0.75), (0, 0, 0), mats["silver_dark"], col, eng)
    add_torus("AUR_Eng_ChimneyRim", 0.122, 0.022, 16, 6, (0, -0.43, 0.92), (0, 0, 0), mats["silver_bright"], col, eng)

    # 水晶暖光前照灯
    add_cyl("AUR_Eng_LampBody", 0.068, 0.068, 0.12, 8, (0, -0.58, 0.69), (math.pi * 0.5, 0, 0), mats["silver_bright"], col, eng)
    add_sphere("AUR_Eng_Headlight", 0.056, (0, -0.642, 0.69), (1, 0.55, 1), (0, 0, 0), mats["bulb_warm"], col, eng, 10, 8)

    # 拉丝银驾驶室 + 霜雪水晶拱顶 + 温暖透光侧窗
    add_beveled_box("AUR_Eng_Cab", (0.50, 0.44, 0.54), (0, 0.30, 0.54), (0, 0, 0), mats["silver_bright"], col, eng, bevel=0.030, segs=2)
    add_beveled_box("AUR_Eng_CabRoof", (0.58, 0.52, 0.068), (0, 0.30, 0.835), (0, 0, 0), mats["crystal_ice"], col, eng, bevel=0.024, segs=2)
    add_beveled_box("AUR_Eng_CabRidge", (0.52, 0.06, 0.036), (0, 0.30, 0.880), (0, 0, 0), mats["silver_bright"], col, eng, bevel=0.012, segs=1)
    for sx in [-0.255, 0.255]:
        add_beveled_box(f"AUR_Eng_CabWin_{sx}", (0.020, 0.24, 0.22), (sx, 0.30, 0.58), (0, 0, 0), mats["window_glow"], col, eng, bevel=0.004, segs=1)
        add_beveled_box(f"AUR_Eng_CabBarV_{sx}", (0.026, 0.018, 0.23), (sx, 0.30, 0.58), (0, 0, 0), mats["silver_dark"], col, eng, bevel=0.003, segs=1)

    # 铂银排障器
    add_beveled_box("AUR_Eng_CowBar", (0.48, 0.055, 0.042), (0, -0.57, 0.18), (0, 0, 0), mats["silver_bright"], col, eng, bevel=0.008, segs=1)
    for i in range(-3, 4):
        add_beveled_box(
            f"AUR_Eng_CowSlat_{i}", (0.024, 0.026, 0.24), (i * 0.066, -0.64 + abs(i) * 0.018, 0.11),
            (0.52, 0, -i * 0.12), mats["silver_bright"], col, eng, bevel=0.004, segs=1,
        )

    wi = 0
    for sx in [-0.27, 0.27]:
        for wy in [0.32, -0.04, -0.36]:
            _add_silver_wheel(f"AUR_Train_Wheel_{wi}", 0.122, 0.050, (sx, wy, 0.14), mats, col, eng)
            wi += 1
        rname = "AUR_Train_Rod_R" if sx > 0 else "AUR_Train_Rod_L"
        add_beveled_box(rname, (0.026, 0.72, 0.036), (sx + (0.040 if sx > 0 else -0.040), -0.02, 0.14), (0, 0, 0), mats["silver_bright"], col, eng, bevel=0.006, segs=1)

    # ==================== 2. 满载冰晶矿簇的霜银煤水车 AUR_Train_Tender ====================
    ten = make_empty("AUR_Train_Tender", (0, 0, 0), col)
    add_beveled_box("AUR_Ten_Chassis", (0.48, 0.68, 0.12), (0, 0, 0.18), (0, 0, 0), mats["silver_dark"], col, ten, bevel=0.02, segs=2)
    add_beveled_box("AUR_Ten_Body", (0.50, 0.64, 0.34), (0, 0, 0.38), (0, 0, 0), mats["silver_mid"], col, ten, bevel=0.026, segs=2)
    add_beveled_box("AUR_Ten_Lip", (0.54, 0.68, 0.042), (0, 0, 0.55), (0, 0, 0), mats["silver_bright"], col, ten, bevel=0.010, segs=1)
    for sx in [-1, 1]:
        add_beveled_box(f"AUR_Ten_Panel_{sx}", (0.016, 0.56, 0.22), (sx * 0.252, 0, 0.38), (0, 0, 0), mats["silver_panel"], col, ten, bevel=0.0, segs=0)
    # 满堆晶莹切面冰晶矿簇（6 棱柱尖晶错落斜插，1:1 复刻参考图！）
    crystal_specs = [
        (0.00,  0.00, 0.64, 0.095, 0.26, (0.08, -0.06, 0.2), "crystal_glass"),
        (-0.11, -0.10, 0.61, 0.076, 0.22, (0.28, -0.32, 0.7), "crystal_ice"),
        (0.12, -0.08, 0.62, 0.080, 0.24, (-0.25, 0.30, 1.1), "crystal_glass"),
        (-0.10, 0.14, 0.60, 0.072, 0.20, (-0.34, -0.22, 0.5), "crystal_ice"),
        (0.11, 0.13, 0.61, 0.075, 0.21, (0.30, 0.26, 0.9), "crystal_deep"),
        (0.01, -0.18, 0.59, 0.068, 0.19, (0.42, 0.08, 0.3), "crystal_ice"),
        (-0.02, 0.21, 0.58, 0.066, 0.18, (-0.40, 0.10, 1.4), "crystal_glass"),
    ]
    for idx, (cx, cy, cz, rad, h_c, rot, mk) in enumerate(crystal_specs):
        add_cyl(f"AUR_Ten_Crystal_{idx}", rad, rad * 0.18, h_c, 6, (cx, cy, cz), rot, mats[mk], col, ten)
    for wy in [-0.19, 0.19]:
        for sx in [-0.25, 0.25]:
            _add_silver_wheel(f"AUR_Ten_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, ten)

    # ==================== 3. 两节霜雾水晶玻璃与拉丝银极地客车厢 ====================
    for cname in ["AUR_Train_Coach_0", "AUR_Train_Coach_1"]:
        cc = make_empty(cname, (0, 0, 0), col)
        add_beveled_box(f"{cname}_Base", (0.48, 0.98, 0.12), (0, 0, 0.18), (0, 0, 0), mats["silver_dark"], col, cc, bevel=0.02, segs=2)
        add_beveled_box(f"{cname}_Body", (0.50, 0.94, 0.44), (0, 0, 0.46), (0, 0, 0), mats["silver_mid"], col, cc, bevel=0.028, segs=2)
        # 晶莹水晶玻璃拱顶（透出温暖内光！）
        add_beveled_box(f"{cname}_Roof", (0.56, 1.00, 0.072), (0, 0, 0.70), (0, 0, 0), mats["crystal_glass"], col, cc, bevel=0.024, segs=2)
        add_beveled_box(f"{cname}_RoofTrim", (0.58, 1.02, 0.022), (0, 0, 0.672), (0, 0, 0), mats["silver_bright"], col, cc, bevel=0.004, segs=1)
        add_beveled_box(f"{cname}_Clerestory", (0.34, 0.78, 0.095), (0, 0, 0.768), (0, 0, 0), mats["crystal_ice"], col, cc, bevel=0.020, segs=2)
        add_beveled_box(f"{cname}_ClerestoryTrim", (0.36, 0.82, 0.024), (0, 0, 0.822), (0, 0, 0), mats["silver_bright"], col, cc, bevel=0.005, segs=1)
        for sx in [-1, 1]:
            add_beveled_box(f"{cname}_Panel_{sx}", (0.016, 0.90, 0.135), (sx * 0.252, 0, 0.305), (0, 0, 0), mats["silver_panel"], col, cc, bevel=0.0, segs=0)
            for wy in [-0.30, -0.10, 0.10, 0.30]:
                add_beveled_box(f"{cname}_Win_{sx}_{wy}", (0.018, 0.145, 0.21), (sx * 0.252, wy, 0.495), (0, 0, 0), mats["window_glow"], col, cc, bevel=0.004, segs=1)
                add_beveled_box(f"{cname}_FrameB_{sx}_{wy}", (0.024, 0.16, 0.018), (sx * 0.252, wy, 0.388), (0, 0, 0), mats["silver_bright"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_FrameT_{sx}_{wy}", (0.024, 0.16, 0.022), (sx * 0.252, wy, 0.604), (0, 0, 0), mats["silver_bright"], col, cc, bevel=0.004, segs=1)
        for ey in [-0.48, 0.48]:
            add_beveled_box(f"{cname}_EndRail_{ey}", (0.40, 0.022, 0.022), (0, ey, 0.35), (0, 0, 0), mats["silver_bright"], col, cc, bevel=0.004, segs=1)
            for rx in [-0.19, -0.06, 0.06, 0.19]:
                add_beveled_box(f"{cname}_EndPost_{ey}_{rx}", (0.018, 0.018, 0.15), (rx, ey, 0.28), (0, 0, 0), mats["silver_dark"], col, cc, bevel=0.003, segs=1)
        for wy in [-0.28, 0.28]:
            for sx in [-0.25, 0.25]:
                _add_silver_wheel(f"{cname}_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, cc)

    return col
