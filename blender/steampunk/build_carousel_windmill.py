"""
模块职责：构建旋转木马黄铜齿轮改造底座与完整蒸汽朋克机械风车
（Collection: SP_CarouselWindmill -> sp_carousel_windmill.glb）。
严格参照 sources/steampunk_aerial_buildings_assembly.jpg：
  - SP_Carousel_GearKit：适配 Carousel_Root 底座的重型青铜铆钉台 + 旋转外齿圈（SP_Carousel_RingGear）
                         + 4 枚外挂行星齿轮 + 4 根斜向铜排气管 + 顶部黄铜镂空皇冠饰件
  - SP_Windmill_Root：铆钉石铜八角基座 + 深红木收分塔身 + 3 道铆钉红铜箍 + 圆暖光窗 + 齿轮阳台
                      + 外置立式红铜锅炉罐与弯头排气管 + 铆钉红铜穹顶帽 + 大型黄铜齿轮轮毂四叶风帆（SP_Windmill_Rotor）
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
from steampunk.primitives import add_spur_gear, add_pipe_run, add_rivet_ring


def build_carousel_and_windmill(mats: dict):
    col = ensure_collection("SP_CarouselWindmill")

    # 1. 旋转木马蒸汽朋克齿轮底座与冠饰套件
    c_kit = make_empty("SP_Carousel_GearKit", (0, 0, 0), col)
    # 重型青铜基座中空外环（包围原木马台座外沿 r=1.52，绝不遮盖木马旋转地板）
    add_spur_gear(
        "SP_Car_PlinthRim",
        1.54,
        24,
        0.14,
        1.34,
        0,
        0.18,
        (0, 0, 0.07),
        (0, 0, 0),
        mats["bronze"],
        mats["copper"],
        col,
        c_kit,
        with_rivets=False,
        hollow_ring=True,
    )
    add_torus("SP_Car_RimBot", 1.56, 0.032, 24, 6, (0, 0, 0.04), (0, 0, 0), mats["brass"], col, c_kit)
    add_rivet_ring("SP_Car_Riv", 1.58, 16, 0.022, (0, 0, 0.08), (0, 0, 0), mats["brass_bright"], col, c_kit)

    # 旋转中空大外齿圈（围绕原木马底座外围，绝不遮挡转盘地板）
    add_spur_gear(
        "SP_Carousel_RingGear",
        1.52,
        28,
        0.09,
        1.30,
        0,
        0.16,
        (0, 0, 0.20),
        (0, 0, 0),
        mats["brass"],
        mats["copper"],
        col,
        c_kit,
        with_rivets=True,
        hollow_ring=True,
    )

    # 4 枚外圈啮合行星小齿轮 + 4 根斜向黄铜排气管
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0 + math.pi * 0.25
        gx, gy = math.cos(a) * 1.72, math.sin(a) * 1.72
        add_spur_gear(
            f"SP_Carousel_SatGear_{i}",
            0.22,
            10,
            0.075,
            0.045,
            4,
            0.052,
            (gx, gy, 0.20),
            (0, 0, 0),
            mats["copper"],
            mats["brass_bright"],
            col,
            c_kit,
            with_rivets=False,
        )
        add_cyl(f"SP_Carousel_SatBase_{i}", 0.10, 0.14, 0.16, 10, (gx, gy, 0.08), (0, 0, 0), mats["bronze"], col, c_kit)
        # 斜向铜排气管（沿对角线错开）
        pa = a + math.pi * 0.25
        px, py = math.cos(pa) * 1.48, math.sin(pa) * 1.48
        add_pipe_run(
            f"SP_Car_Exhaust_{i}",
            [(px, py, 0.18), (px * 1.16, py * 1.16, 0.34), (px * 1.24, py * 1.24, 0.68)],
            0.042,
            mats["copper"],
            mats["brass"],
            col,
            c_kit,
        )

    # 伞顶黄铜皇冠饰件（位于原木马顶高 z=2.55，单独作为顶层节点导出方便与木马顶同步定位）
    crown = make_empty("SP_Carousel_Crown", (0, 0, 2.52), col, c_kit)
    add_spur_gear("SP_Car_CrownGear", 0.34, 14, 0.05, 0.08, 5, 0.06, (0, 0, 0), (0, 0, 0), mats["brass_bright"], mats["copper"], col, crown, with_rivets=False)
    add_torus("SP_Car_CrownRing", 0.24, 0.025, 16, 6, (0, 0, 0.10), (0, 0, 0), mats["brass_bright"], col, crown)
    add_sphere("SP_Car_CrownTop", 0.085, (0, 0, 0.28), (1, 1, 1.2), (0, 0, 0), mats["brass_bright"], col, crown, 10, 8)

    # 2. 蒸汽朋克机械风车（完全匹配现风车占地与缩放 scale=0.76）
    wm = make_empty("SP_Windmill_Root", (0, 0, 0), col)
    # 铆钉石铜八角基座
    add_cyl("SP_WM_Plinth", 0.76, 0.66, 0.28, 8, (0, 0, 0.14), (0, 0, math.pi / 8), mats["stone_base"], col, wm)
    add_torus("SP_WM_PlinthRing", 0.68, 0.028, 8, 6, (0, 0, 0.28), (0, 0, math.pi / 8), mats["copper"], col, wm)
    # 深红木收分塔身
    add_cyl("SP_WM_Tower", 0.58, 0.38, 1.84, 8, (0, 0, 1.18), (0, 0, math.pi / 8), mats["mahogany"], col, wm)
    # 3 道铆钉红铜箍带
    for idx, (rz, rr) in enumerate([(0.56, 0.54), (1.08, 0.49), (1.68, 0.42)]):
        add_torus(f"SP_WM_Band_{idx}", rr, 0.026, 16, 6, (0, 0, rz), (0, 0, 0), mats["copper"], col, wm)
        add_rivet_ring(f"SP_WM_Riv_{idx}", rr + 0.018, 12, 0.014, (0, 0, rz), (0, 0, 0), mats["brass_bright"], col, wm)

    # 拱形铜框木门 + 暖光圆形舷窗（前移确保完全露出收分塔身外表面）
    add_beveled_box("SP_WM_DoorFrame", (0.34, 0.08, 0.52), (0, -0.58, 0.46), (0, 0, 0), mats["bronze"], col, wm, bevel=0.03, segs=1)
    add_beveled_box("SP_WM_Door", (0.26, 0.06, 0.44), (0, -0.61, 0.43), (0, 0, 0), mats["mahogany"], col, wm, bevel=0.02, segs=1)
    add_sphere("SP_WM_WinGlow", 0.145, (0, -0.49, 1.38), (1, 0.35, 1), (0, 0, 0), mats["window_glow"], col, wm, 14, 10)
    add_torus("SP_WM_WinRing", 0.155, 0.024, 18, 6, (0, -0.505, 1.38), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, wm)

    # 观景齿轮护栏阳台 + 牛腿支架
    add_cyl("SP_WM_Balcony", 0.66, 0.64, 0.06, 8, (0, 0, 1.04), (0, 0, math.pi / 8), mats["bronze"], col, wm)
    add_torus("SP_WM_BalRail", 0.62, 0.024, 16, 6, (0, 0, 1.26), (0, 0, 0), mats["brass"], col, wm)
    for p in range(8):
        a = (p / 8.0) * math.pi * 2.0 + math.pi / 8.0
        add_cyl(f"SP_WM_Post_{p}", 0.02, 0.02, 0.24, 6, (math.cos(a) * 0.61, math.sin(a) * 0.61, 1.15), (0, 0, 0), mats["brass_bright"], col, wm)
        add_beveled_box(f"SP_WM_Corbel_{p}", (0.045, 0.14, 0.16), (math.cos(a) * 0.54, math.sin(a) * 0.54, 0.94), (-0.45, 0, a - math.pi * 0.5), mats["bronze"], col, wm, bevel=0.008, segs=1)

    # 右侧外挂立式红铜锅炉罐 + 弯头蒸汽管
    add_cyl("SP_WM_Boiler", 0.17, 0.17, 0.68, 14, (0.62, 0.08, 1.28), (0, 0, 0), mats["copper"], col, wm)
    add_sphere("SP_WM_BoilerTop", 0.17, (0.62, 0.08, 1.62), (1, 1, 0.55), (0, 0, 0), mats["copper"], col, wm, 12, 8)
    add_sphere("SP_WM_BoilerBot", 0.17, (0.62, 0.08, 0.94), (1, 1, 0.55), (0, 0, 0), mats["copper"], col, wm, 12, 8)
    add_pipe_run(
        "SP_WM_SteamPipe",
        [(0.62, 0.08, 1.70), (0.62, 0.08, 1.98), (0.34, 0.08, 2.02)],
        0.044,
        mats["copper"],
        mats["brass"],
        col,
        wm,
    )
    add_pipe_run(
        "SP_WM_SteamPipeLow",
        [(0.62, 0.08, 0.86), (0.62, 0.08, 0.42), (0.48, 0.08, 0.36)],
        0.040,
        mats["brass"],
        mats["bronze"],
        col,
        wm,
        with_valve=True,
        valve_mat=mats["valve_red"],
    )

    # 铆钉红铜穹顶帽 + 顶饰铜球
    add_cyl("SP_WM_Cap", 0.48, 0.14, 0.58, 12, (0, 0, 2.34), (0, 0, 0), mats["copper"], col, wm)
    add_torus("SP_WM_CapRim", 0.49, 0.028, 16, 6, (0, 0, 2.06), (0, 0, 0), mats["brass"], col, wm)
    add_sphere("SP_WM_Finial", 0.075, (0, 0, 2.66), (1, 1, 1.2), (0, 0, 0), mats["brass_bright"], col, wm, 10, 8)

    # 大型黄铜齿轮轮毂 + 4 叶铜框木格机械风帆（独立旋转 SP_Windmill_Rotor）
    rotor = make_empty("SP_Windmill_Rotor", (0, -0.48, 1.88), col, wm)
    add_spur_gear("SP_WM_HubGear", 0.24, 14, 0.085, 0.055, 5, 0.052, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], mats["copper"], col, rotor)
    for i in range(4):
        blade = make_empty(f"SP_WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"SP_WM_Spar_{i}", (0.06, 0.042, 1.12), (0, -0.04, 0.58), (0, 0, 0), mats["brass"], col, blade, bevel=0.008, segs=1)
        add_beveled_box(f"SP_WM_Outer_{i}", (0.028, 0.030, 0.84), (0.30, -0.046, 0.66), (0, 0, 0), mats["brass_bright"], col, blade, bevel=0.005, segs=1)
        add_beveled_box(f"SP_WM_Mid_{i}", (0.020, 0.024, 0.84), (0.16, -0.046, 0.66), (0, 0, 0), mats["copper"], col, blade, bevel=0.004, segs=1)
        for r in range(7):
            add_beveled_box(f"SP_WM_Slat_{i}_{r}", (0.29, 0.028, 0.022), (0.16, -0.048, 0.26 + r * 0.13), (0, 0, 0), mats["bronze"], col, blade, bevel=0.003, segs=1)
        add_beveled_box(f"SP_WM_Sail_{i}", (0.26, 0.010, 0.82), (0.16, -0.036, 0.66), (0, 0, 0), mats["sail_cloth"], col, blade, bevel=0.0, segs=0)

    return col
