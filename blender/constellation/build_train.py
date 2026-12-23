"""
模块职责：组件化构建星空星座主题午夜蓝烫金星辰列车编组（Collection: ZOD_Train -> zod_train.glb）。
严格对齐 sources/constellation_decomposed/02_constellation_train.jpg，尺寸与原点严格匹配 hero_train.glb：
  - 机车增加铜铃、两侧暗金星图侧板（ZOD_TrainPanel 无损 PNG）、前门星饰；
  - 煤水车堆叠发光切面金星晶簇与双交叉黄铜浑天仪环；
  - 双节普尔曼客车厢配备高清星图下侧板、金拱暖窗、双层天窗顶与铜栏杆观景台。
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
from constellation.primitives import add_faceted_octa_star


def _add_gold_spoked_wheel(name: str, radius: float, width: float, loc, mats: dict, col, parent):
    wheel = make_empty(name, loc, col, parent)
    add_torus(f"{name}_Tire", radius - 0.015, 0.018, 14, 5, (0, 0, 0), (0, math.pi * 0.5, 0), mats["gold"], col, wheel)
    add_cyl(f"{name}_Flange", radius * 0.90, radius * 0.90, width * 0.52, 14, (0, 0, 0), (0, math.pi * 0.5, 0), mats["iron"], col, wheel)
    add_cyl(f"{name}_Hub", radius * 0.28, radius * 0.28, width * 1.15, 8, (0, 0, 0), (0, math.pi * 0.5, 0), mats["brass"], col, wheel)
    for i in range(6):
        a = (i / 6.0) * math.pi * 2.0
        add_beveled_box(
            f"{name}_Spoke_{i}", (width * 0.55, radius * 1.65, 0.020), (0, 0, 0), (a, 0, 0),
            mats["gold"], col, wheel, bevel=0.0, segs=0,
        )
    return wheel


def build_constellation_train(mats: dict):
    col = ensure_collection("ZOD_Train")

    # ==================== 1. 星辰机车 ZOD_Train_Engine ====================
    eng = make_empty("ZOD_Train_Engine", (0, 0, 0), col)
    add_beveled_box("ZOD_Eng_Chassis", (0.50, 1.16, 0.13), (0, 0, 0.20), (0, 0, 0), mats["midnight_dark"], col, eng, bevel=0.02, segs=2)
    for sx in [-0.27, 0.27]:
        add_beveled_box(f"ZOD_Eng_RunBoard_{sx}", (0.08, 0.92, 0.028), (sx, -0.04, 0.27), (0, 0, 0), mats["gold"], col, eng, bevel=0.006, segs=1)
        add_cyl(f"ZOD_Eng_Cylinder_{sx}", 0.082, 0.082, 0.28, 12, (sx, -0.36, 0.18), (math.pi * 0.5, 0, 0), mats["midnight"], col, eng)
        add_torus(f"ZOD_Eng_CylBand_{sx}", 0.085, 0.012, 12, 5, (sx, -0.46, 0.18), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)

    add_cyl("ZOD_Eng_Boiler", 0.215, 0.215, 0.70, 16, (0, -0.19, 0.45), (math.pi * 0.5, 0, 0), mats["midnight"], col, eng)
    add_cyl("ZOD_Eng_Smokebox", 0.222, 0.222, 0.20, 16, (0, -0.49, 0.45), (math.pi * 0.5, 0, 0), mats["midnight_dark"], col, eng)
    add_torus("ZOD_Eng_DoorRing", 0.105, 0.016, 18, 6, (0, -0.595, 0.45), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)
    add_faceted_octa_star("ZOD_Eng_DoorStar", 0.072, loc=(0, -0.608, 0.45), mat=mats["star_glow"], col=col, parent=eng, points=8)
    for idx, by in enumerate([0.07, -0.09, -0.27, -0.42]):
        add_torus(f"ZOD_Eng_Band_{idx}", 0.220, 0.016, 22, 6, (0, by, 0.45), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)

    for sx in [-1, 1]:
        add_cyl(f"ZOD_Eng_Handrail_{sx}", 0.012, 0.012, 0.62, 8, (sx * 0.235, -0.19, 0.52), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)
        # 驾驶室下侧星纹饰板（对齐 02_constellation_train.jpg 右上特写）
        add_beveled_box(f"ZOD_Eng_CabStarPanel_{sx}", (0.018, 0.36, 0.14), (sx * 0.252, 0.30, 0.36), (0, 0, 0), mats["train_panel"], col, eng, bevel=0.0, segs=0)

    # 金色蒸汽包 + 黄铜钟铃 + 午夜蓝砂包
    add_cyl("ZOD_Eng_Dome", 0.10, 0.09, 0.16, 16, (0, -0.05, 0.66), (0, 0, 0), mats["gold"], col, eng)
    add_sphere("ZOD_Eng_DomeTop", 0.092, (0, -0.05, 0.74), (1, 1, 0.75), (0, 0, 0), mats["gold"], col, eng, 14, 8)
    add_cyl("ZOD_Eng_Bell", 0.054, 0.024, 0.080, 12, (0, -0.21, 0.70), (0, 0, 0), mats["gold"], col, eng)
    add_cyl("ZOD_Eng_Chimney", 0.064, 0.125, 0.36, 18, (0, -0.43, 0.75), (0, 0, 0), mats["midnight_dark"], col, eng)
    add_torus("ZOD_Eng_ChimneyRim", 0.124, 0.022, 18, 6, (0, -0.43, 0.92), (0, 0, 0), mats["gold"], col, eng)

    # 星辉黄铜前大灯
    add_beveled_box("ZOD_Eng_LampBrk", (0.09, 0.10, 0.09), (0, -0.58, 0.62), (0, 0, 0), mats["midnight_dark"], col, eng, bevel=0.012, segs=1)
    add_cyl("ZOD_Eng_LampDrum", 0.072, 0.072, 0.12, 14, (0, -0.58, 0.69), (math.pi * 0.5, 0, 0), mats["gold"], col, eng)
    add_sphere("ZOD_Eng_Headlight", 0.058, (0, -0.642, 0.69), (1, 0.55, 1), (0, 0, 0), mats["bulb_warm"], col, eng, 12, 8)

    # 午夜蓝金饰驾驶室
    add_beveled_box("ZOD_Eng_Cab", (0.50, 0.44, 0.54), (0, 0.30, 0.54), (0, 0, 0), mats["midnight"], col, eng, bevel=0.036, segs=2)
    add_beveled_box("ZOD_Eng_CabRoof", (0.60, 0.54, 0.072), (0, 0.30, 0.83), (0, 0, 0), mats["midnight_dark"], col, eng, bevel=0.024, segs=2)
    add_torus("ZOD_Eng_CabTrim", 0.28, 0.014, 16, 5, (0, 0.30, 0.83), (0, 0, 0), mats["gold"], col, eng)
    for sx in [-0.256, 0.256]:
        add_beveled_box(f"ZOD_Eng_CabWin_{sx}", (0.020, 0.24, 0.21), (sx, 0.30, 0.58), (0, 0, 0), mats["window_glow"], col, eng, bevel=0.004, segs=1)
        add_beveled_box(f"ZOD_Eng_CabBar_{sx}", (0.026, 0.018, 0.22), (sx, 0.30, 0.58), (0, 0, 0), mats["gold"], col, eng, bevel=0.003, segs=1)

    add_beveled_box("ZOD_Eng_CowBar", (0.48, 0.055, 0.042), (0, -0.57, 0.18), (0, 0, 0), mats["gold"], col, eng, bevel=0.008, segs=1)
    for i in range(-3, 4):
        add_beveled_box(
            f"ZOD_Eng_CowSlat_{i}", (0.026, 0.028, 0.24), (i * 0.066, -0.64 + abs(i) * 0.018, 0.11),
            (0.52, 0, -i * 0.12), mats["gold"], col, eng, bevel=0.004, segs=1,
        )

    wi = 0
    for sx in [-0.27, 0.27]:
        for wy in [0.32, -0.04, -0.36]:
            _add_gold_spoked_wheel(f"ZOD_Train_Wheel_{wi}", 0.122, 0.050, (sx, wy, 0.14), mats, col, eng)
            wi += 1
        rname = "ZOD_Train_Rod_R" if sx > 0 else "ZOD_Train_Rod_L"
        add_beveled_box(rname, (0.028, 0.72, 0.038), (sx + (0.040 if sx > 0 else -0.040), -0.02, 0.14), (0, 0, 0), mats["gold"], col, eng, bevel=0.006, segs=1)

    # ==================== 2. 星晶浑天仪煤水车 ZOD_Train_Tender ====================
    ten = make_empty("ZOD_Train_Tender", (0, 0, 0), col)
    add_beveled_box("ZOD_Ten_Chassis", (0.48, 0.68, 0.12), (0, 0, 0.18), (0, 0, 0), mats["iron"], col, ten, bevel=0.02, segs=2)
    add_beveled_box("ZOD_Ten_Body", (0.50, 0.64, 0.34), (0, 0, 0.38), (0, 0, 0), mats["midnight"], col, ten, bevel=0.028, segs=2)
    add_beveled_box("ZOD_Ten_Lip", (0.53, 0.67, 0.042), (0, 0, 0.55), (0, 0, 0), mats["gold"], col, ten, bevel=0.01, segs=1)
    for sx in [-1, 1]:
        add_beveled_box(f"ZOD_Ten_StarPanel_{sx}", (0.016, 0.56, 0.22), (sx * 0.252, 0, 0.38), (0, 0, 0), mats["train_panel"], col, ten, bevel=0.0, segs=0)

    # 堆叠发光切面金星 + 星球 + 双交叉黄铜浑天仪环
    orb_specs = [
        (0.0, 0.0, 0.66, 0.11, "star_glow"),
        (-0.14, -0.14, 0.59, 0.075, "bulb_warm"),
        (0.14, -0.12, 0.60, 0.080, "star_glow"),
        (-0.12, 0.14, 0.59, 0.070, "star_glow"),
        (0.13, 0.13, 0.59, 0.078, "cyan_glow"),
    ]
    for idx, (ox, oy, oz, r, mk) in enumerate(orb_specs):
        add_sphere(f"ZOD_Ten_Orb_{idx}", r, (ox, oy, oz), (1, 1, 1), (0, 0, 0), mats[mk], col, ten, 10, 8)
    add_faceted_octa_star("ZOD_Ten_StarTop", 0.12, loc=(0, 0, 0.72), mat=mats["star_glow"], col=col, parent=ten, points=8)
    add_torus("ZOD_Ten_Astro_0", 0.18, 0.012, 20, 5, (0, 0, 0.67), (0.55, -0.35, 0), mats["gold"], col, ten)
    add_torus("ZOD_Ten_Astro_1", 0.16, 0.011, 20, 5, (0, 0, 0.67), (-0.42, 0.52, 0), mats["brass"], col, ten)
    for wy in [-0.19, 0.19]:
        for sx in [-0.25, 0.25]:
            _add_gold_spoked_wheel(f"ZOD_Ten_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, ten)

    # ==================== 3. 两节星辰普尔曼客车厢 ====================
    for cname in ["ZOD_Train_Coach_0", "ZOD_Train_Coach_1"]:
        cc = make_empty(cname, (0, 0, 0), col)
        add_beveled_box(f"{cname}_Base", (0.48, 0.98, 0.12), (0, 0, 0.18), (0, 0, 0), mats["iron"], col, cc, bevel=0.02, segs=2)
        add_beveled_box(f"{cname}_Body", (0.50, 0.94, 0.44), (0, 0, 0.46), (0, 0, 0), mats["midnight"], col, cc, bevel=0.032, segs=2)
        add_beveled_box(f"{cname}_Roof", (0.57, 1.02, 0.072), (0, 0, 0.70), (0, 0, 0), mats["midnight_dark"], col, cc, bevel=0.026, segs=2)
        add_beveled_box(f"{cname}_RoofTrim", (0.58, 1.03, 0.018), (0, 0, 0.675), (0, 0, 0), mats["gold"], col, cc, bevel=0.004, segs=1)
        add_beveled_box(f"{cname}_Clerestory", (0.30, 0.76, 0.105), (0, 0, 0.76), (0, 0, 0), mats["midnight"], col, cc, bevel=0.024, segs=2)
        add_beveled_box(f"{cname}_ClereTrim", (0.32, 0.78, 0.024), (0, 0, 0.81), (0, 0, 0), mats["gold"], col, cc, bevel=0.006, segs=1)
        for sx in [-1, 1]:
            add_beveled_box(f"{cname}_StarPanel_{sx}", (0.016, 0.90, 0.135), (sx * 0.252, 0, 0.305), (0, 0, 0), mats["train_panel"], col, cc, bevel=0.0, segs=0)
            for wy in [-0.30, -0.10, 0.10, 0.30]:
                add_beveled_box(f"{cname}_Win_{sx}_{wy}", (0.018, 0.13, 0.20), (sx * 0.252, wy, 0.495), (0, 0, 0), mats["window_glow"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_Frame_{sx}_{wy}", (0.024, 0.15, 0.020), (sx * 0.252, wy, 0.390), (0, 0, 0), mats["gold"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_Arch_{sx}_{wy}", (0.024, 0.15, 0.024), (sx * 0.252, wy, 0.600), (0, 0, 0), mats["gold"], col, cc, bevel=0.006, segs=1)
        for ey in [-0.48, 0.48]:
            add_beveled_box(f"{cname}_EndRail_{ey}", (0.40, 0.022, 0.022), (0, ey, 0.35), (0, 0, 0), mats["gold"], col, cc, bevel=0.004, segs=1)
            for rx in [-0.19, -0.06, 0.06, 0.19]:
                add_beveled_box(f"{cname}_EndPost_{ey}_{rx}", (0.018, 0.018, 0.15), (rx, ey, 0.28), (0, 0, 0), mats["brass"], col, cc, bevel=0.003, segs=1)
        for wy in [-0.28, 0.28]:
            for sx in [-0.25, 0.25]:
                _add_gold_spoked_wheel(f"{cname}_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, cc)

    return col
