"""
模块职责：1:1 对齐 sources/candyland_decomposed/02_candyland_assets.jpg（左上）构建薄荷姜饼糖果专列
（Collection: CND_Train -> cnd_train.glb）。
  - CND_Train_Engine：高光泽红白斜纹薄荷锅炉 + 糖霜环箍 + 焦糖姜饼糖霜顶驾驶室 + 6 枚巧克力糖霜辐条轮 + 红白排障器；
  - CND_Train_Tender：糖霜描边姜饼煤水车，满载 14 颗雪白蓬松烤棉花糖；
  - CND_Train_Coach_0（草莓粉糖霜客车）/ CND_Train_Coach_1（开心果薄荷绿糖霜客车），顶覆波浪奶油雪顶与焦糖暖光拱窗。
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


def _add_candy_spoked_wheel(name: str, radius: float, width: float, loc, mats: dict, col, parent):
    wheel = make_empty(name, loc, col, parent)
    add_torus(f"{name}_Tire", radius - 0.014, 0.018, 16, 6, (0, 0, 0), (0, math.pi * 0.5, 0), mats["icing"], col, wheel)
    add_cyl(f"{name}_Flange", radius * 0.88, radius * 0.88, width * 0.50, 14, (0, 0, 0), (0, math.pi * 0.5, 0), mats["chocolate"], col, wheel)
    add_cyl(f"{name}_Hub", radius * 0.30, radius * 0.30, width * 1.15, 8, (0, 0, 0), (0, math.pi * 0.5, 0), mats["berry_red"], col, wheel)
    for i in range(6):
        a = (i / 6.0) * math.pi * 2.0
        add_beveled_box(f"{name}_Spoke_{i}", (width * 0.55, radius * 1.62, 0.018), (0, 0, 0), (a, 0, 0), mats["icing"], col, wheel, bevel=0.0, segs=0)
    return wheel


def build_candyland_train(mats: dict):
    col = ensure_collection("CND_Train")

    # ==================== 1. 薄荷姜饼机车 CND_Train_Engine ====================
    eng = make_empty("CND_Train_Engine", (0, 0, 0), col)
    add_beveled_box("CND_Eng_Chassis", (0.50, 1.16, 0.13), (0, 0, 0.20), (0, 0, 0), mats["chocolate"], col, eng, bevel=0.02, segs=2)
    for sx in [-0.27, 0.27]:
        add_beveled_box(f"CND_Eng_RunBoard_{sx}", (0.08, 0.92, 0.028), (sx, -0.04, 0.27), (0, 0, 0), mats["icing"], col, eng, bevel=0.006, segs=1)
        add_cyl(f"CND_Eng_Cyl_{sx}", 0.082, 0.082, 0.28, 12, (sx, -0.36, 0.18), (math.pi * 0.5, 0, 0), mats["berry_red"], col, eng)
        add_torus(f"CND_Eng_CylRing_{sx}", 0.085, 0.013, 12, 5, (sx, -0.46, 0.18), (math.pi * 0.5, 0, 0), mats["icing"], col, eng)

    add_cyl("CND_Eng_Boiler", 0.215, 0.215, 0.70, 18, (0, -0.19, 0.45), (math.pi * 0.5, 0, 0), mats["peppermint"], col, eng)
    add_cyl("CND_Eng_Smokebox", 0.222, 0.222, 0.20, 18, (0, -0.49, 0.45), (math.pi * 0.5, 0, 0), mats["gingerbread"], col, eng)
    add_torus("CND_Eng_FrontIcing", 0.155, 0.020, 18, 6, (0, -0.595, 0.45), (math.pi * 0.5, 0, 0), mats["icing"], col, eng)
    add_sphere("CND_Eng_FrontGold", 0.080, (0, -0.60, 0.45), (1, 0.45, 1), (0, 0, 0), mats["caramel_gold"], col, eng, 10, 8)
    for idx, by in enumerate([0.07, -0.09, -0.27, -0.42]):
        add_torus(f"CND_Eng_Band_{idx}", 0.222, 0.016, 20, 6, (0, by, 0.45), (math.pi * 0.5, 0, 0), mats["icing"], col, eng)

    # 金色蒸汽包 + 糖霜帽红白烟囱
    add_cyl("CND_Eng_Dome", 0.095, 0.088, 0.15, 14, (0, -0.05, 0.65), (0, 0, 0), mats["berry_red"], col, eng)
    add_sphere("CND_Eng_DomeWhip", 0.094, (0, -0.05, 0.73), (1, 1, 0.78), (0, 0, 0), mats["icing"], col, eng, 12, 8)
    add_cyl("CND_Eng_Chimney", 0.064, 0.128, 0.36, 16, (0, -0.43, 0.75), (0, 0, 0), mats["berry_red"], col, eng)
    add_torus("CND_Eng_ChimneyIcing", 0.128, 0.028, 16, 6, (0, -0.43, 0.92), (0, 0, 0), mats["icing"], col, eng)

    add_cyl("CND_Eng_LampDrum", 0.072, 0.072, 0.12, 14, (0, -0.58, 0.69), (math.pi * 0.5, 0, 0), mats["caramel_gold"], col, eng)
    add_sphere("CND_Eng_Headlight", 0.058, (0, -0.642, 0.69), (1, 0.55, 1), (0, 0, 0), mats["bulb_warm"], col, eng, 10, 8)

    # 烘焙姜饼驾驶室 + 奶油雪顶 + 糖霜蕾丝墙板
    add_beveled_box("CND_Eng_Cab", (0.50, 0.44, 0.54), (0, 0.30, 0.54), (0, 0, 0), mats["ginger_facade"], col, eng, bevel=0.036, segs=2)
    add_beveled_box("CND_Eng_CabRoof", (0.61, 0.55, 0.082), (0, 0.30, 0.835), (0, 0, 0), mats["gingerbread"], col, eng, bevel=0.028, segs=2)
    add_beveled_box("CND_Eng_CabSnow", (0.63, 0.57, 0.042), (0, 0.30, 0.865), (0, 0, 0), mats["icing"], col, eng, bevel=0.018, segs=2)
    for sx in [-0.256, 0.256]:
        add_beveled_box(f"CND_Eng_CabWin_{sx}", (0.020, 0.24, 0.21), (sx, 0.30, 0.58), (0, 0, 0), mats["window_glow"], col, eng, bevel=0.004, segs=1)
        add_beveled_box(f"CND_Eng_CabBar_{sx}", (0.026, 0.020, 0.22), (sx, 0.30, 0.58), (0, 0, 0), mats["icing"], col, eng, bevel=0.004, segs=1)

    add_beveled_box("CND_Eng_CowBar", (0.48, 0.055, 0.042), (0, -0.57, 0.18), (0, 0, 0), mats["icing"], col, eng, bevel=0.008, segs=1)
    for i in range(-3, 4):
        add_beveled_box(
            f"CND_Eng_CowSlat_{i}", (0.026, 0.028, 0.24), (i * 0.066, -0.64 + abs(i) * 0.018, 0.11),
            (0.52, 0, -i * 0.12), mats["berry_red"] if i % 2 == 0 else mats["icing"], col, eng, bevel=0.004, segs=1,
        )

    wi = 0
    for sx in [-0.27, 0.27]:
        for wy in [0.32, -0.04, -0.36]:
            _add_candy_spoked_wheel(f"CND_Train_Wheel_{wi}", 0.122, 0.050, (sx, wy, 0.14), mats, col, eng)
            wi += 1
        rname = "CND_Train_Rod_R" if sx > 0 else "CND_Train_Rod_L"
        add_beveled_box(rname, (0.028, 0.72, 0.038), (sx + (0.040 if sx > 0 else -0.040), -0.02, 0.14), (0, 0, 0), mats["icing"], col, eng, bevel=0.006, segs=1)

    # ==================== 2. 满载雪白棉花糖的焦糖姜饼煤水车 ====================
    ten = make_empty("CND_Train_Tender", (0, 0, 0), col)
    add_beveled_box("CND_Ten_Chassis", (0.48, 0.68, 0.12), (0, 0, 0.18), (0, 0, 0), mats["chocolate"], col, ten, bevel=0.02, segs=2)
    add_beveled_box("CND_Ten_Body", (0.50, 0.64, 0.34), (0, 0, 0.38), (0, 0, 0), mats["ginger_facade"], col, ten, bevel=0.028, segs=2)
    add_beveled_box("CND_Ten_IcingLip", (0.54, 0.68, 0.048), (0, 0, 0.55), (0, 0, 0), mats["icing"], col, ten, bevel=0.016, segs=1)
    # 12 颗蓬松雪白圆柱形烤棉花糖堆叠（1:1 对齐 02_candyland_assets.jpg）
    m_specs = [
        (0.0, 0.0, 0.67, 0.078), (-0.13, -0.15, 0.61, 0.068), (0.13, -0.14, 0.62, 0.070),
        (-0.14, 0.13, 0.61, 0.066), (0.13, 0.15, 0.62, 0.068), (0.0, -0.20, 0.60, 0.064),
        (0.0, 0.21, 0.60, 0.064), (-0.07, -0.04, 0.70, 0.064), (0.08, 0.04, 0.70, 0.064),
        (-0.08, 0.08, 0.67, 0.060), (0.07, -0.09, 0.67, 0.060),
    ]
    for idx, (mx, my, mz, mr) in enumerate(m_specs):
        add_cyl(f"CND_Ten_Mallow_{idx}", mr, mr, mr * 1.35, 10, (mx, my, mz), (0.25 * (idx % 3 - 1), 0.22 * (idx % 2), idx * 0.6), mats["icing"], col, ten)
    for wy in [-0.19, 0.19]:
        for sx in [-0.25, 0.25]:
            _add_candy_spoked_wheel(f"CND_Ten_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, ten)

    # ==================== 3. 两节马卡龙糖霜客车厢（草莓粉 + 开心果薄荷绿） ====================
    coach_specs = [
        ("CND_Train_Coach_0", "strawberry", "icing", "mint"),
        ("CND_Train_Coach_1", "mint", "icing", "strawberry"),
    ]
    for cname, body_m, roof_m, trim_m in coach_specs:
        cc = make_empty(cname, (0, 0, 0), col)
        add_beveled_box(f"{cname}_Base", (0.48, 0.98, 0.12), (0, 0, 0.18), (0, 0, 0), mats["chocolate"], col, cc, bevel=0.02, segs=2)
        add_beveled_box(f"{cname}_Body", (0.50, 0.94, 0.44), (0, 0, 0.46), (0, 0, 0), mats[body_m], col, cc, bevel=0.032, segs=2)
        add_beveled_box(f"{cname}_BottomIcing", (0.52, 0.96, 0.030), (0, 0, 0.255), (0, 0, 0), mats["icing"], col, cc, bevel=0.008, segs=1)
        add_beveled_box(f"{cname}_Roof", (0.59, 1.03, 0.082), (0, 0, 0.70), (0, 0, 0), mats[roof_m], col, cc, bevel=0.030, segs=2)
        add_beveled_box(f"{cname}_TopCake", (0.32, 0.76, 0.11), (0, 0, 0.765), (0, 0, 0), mats[body_m], col, cc, bevel=0.028, segs=2)
        add_beveled_box(f"{cname}_TopSnow", (0.34, 0.78, 0.036), (0, 0, 0.822), (0, 0, 0), mats["icing"], col, cc, bevel=0.014, segs=1)
        for sx in [-1, 1]:
            for wy in [-0.30, -0.10, 0.10, 0.30]:
                add_beveled_box(f"{cname}_Win_{sx}_{wy}", (0.018, 0.13, 0.20), (sx * 0.252, wy, 0.495), (0, 0, 0), mats["window_glow"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_Frame_{sx}_{wy}", (0.026, 0.155, 0.024), (sx * 0.252, wy, 0.390), (0, 0, 0), mats["icing"], col, cc, bevel=0.004, segs=1)
                add_beveled_box(f"{cname}_Arch_{sx}_{wy}", (0.026, 0.155, 0.028), (sx * 0.252, wy, 0.600), (0, 0, 0), mats["icing"], col, cc, bevel=0.006, segs=1)
        for ey in [-0.48, 0.48]:
            add_beveled_box(f"{cname}_EndRail_{ey}", (0.40, 0.024, 0.024), (0, ey, 0.35), (0, 0, 0), mats["icing"], col, cc, bevel=0.005, segs=1)
            for rx in [-0.19, -0.06, 0.06, 0.19]:
                add_beveled_box(f"{cname}_EndPost_{ey}_{rx}", (0.018, 0.018, 0.15), (rx, ey, 0.28), (0, 0, 0), mats[trim_m], col, cc, bevel=0.003, segs=1)
        for wy in [-0.28, 0.28]:
            for sx in [-0.25, 0.25]:
                _add_candy_spoked_wheel(f"{cname}_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, cc)

    return col
