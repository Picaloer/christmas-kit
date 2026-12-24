"""
模块职责：构建旋转木马简洁外齿圈底座套件与原生一体原木蒸汽风车
（Collection: SP_CarouselWindmill -> sp_carousel_windmill.glb）。
严格对照 06_steampunk_carousel_windmill_sky.jpg：
  - SP_Carousel_GearKit：仅保留贴于木马底座正下方的一圈纤细古铜大外齿圈（SP_Carousel_RingGear）
                         + 顶部精致黄铜皇冠饰件（彻底删除外凸 4 行星齿轮与 4 排气管）。
  - SP_Windmill_Root：温暖八角原木塔身（wood_warm）+ 石基座 + 2 道红铜铆钉腰箍 + 暖光拱门与小窗
                      + 右底小巧红铜弯头排气管 + 锥形木瓦屋顶与细铜烟管 + 齿轮轮毂四叶木格奶白帆。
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
from steampunk.primitives import add_spur_gear, add_pipe_run


def build_carousel_and_windmill(mats: dict):
    col = ensure_collection("SP_CarouselWindmill")

    # 1. 旋转木马：贴底纤细古铜外齿圈 + 顶部精致皇冠
    c_kit = make_empty("SP_Carousel_GearKit", (0, 0, 0), col)
    add_spur_gear(
        "SP_Carousel_RingGear",
        1.46, 32, 0.08, 1.28, 0, 0.14,
        (0, 0, 0.06), (0, 0, 0),
        mats["brass"], mats["bronze"],
        col, c_kit, with_rivets=False, hollow_ring=True,
    )
    add_torus("SP_Car_BaseRim", 1.44, 0.022, 24, 5, (0, 0, 0.11), (0, 0, 0), mats["bronze"], col, c_kit)

    crown = make_empty("SP_Carousel_Crown", (0, 0, 2.52), col, c_kit)
    add_torus("SP_Car_CrownRing", 0.22, 0.020, 14, 5, (0, 0, 0.06), (0, 0, 0), mats["brass_bright"], col, crown)
    add_cyl("SP_Car_CrownSpire", 0.09, 0.018, 0.24, 10, (0, 0, 0.14), (0, 0, 0), mats["brass"], col, crown)
    add_sphere("SP_Car_CrownTop", 0.062, (0, 0, 0.27), (1, 1, 1.2), (0, 0, 0), mats["brass_bright"], col, crown, 8, 6)

    # 2. 原木蒸汽风车（贴合 06_steampunk_carousel_windmill_sky.jpg，匹配原风车 scale=0.76）
    wm = make_empty("SP_Windmill_Root", (0, 0, 0), col)
    # 简洁石基座
    add_cyl("SP_WM_Plinth", 0.74, 0.64, 0.26, 8, (0, 0, 0.13), (0, 0, math.pi / 8), mats["stone_base"], col, wm)
    # 温暖八角原木收分塔身
    add_cyl("SP_WM_Tower", 0.57, 0.38, 1.84, 8, (0, 0, 1.18), (0, 0, math.pi / 8), mats["wood_warm"], col, wm)
    # 2 道简洁红铜腰箍
    for idx, (rz, rr) in enumerate([(0.92, 0.51), (1.42, 0.45)]):
        add_torus(f"SP_WM_Band_{idx}", rr, 0.024, 16, 5, (0, 0, rz), (0, 0, 0), mats["copper"], col, wm)

    # 温暖木拱门与圆形暖光小窗
    add_beveled_box("SP_WM_DoorFrame", (0.32, 0.07, 0.48), (0, -0.55, 0.44), (0, 0, 0), mats["bronze"], col, wm, bevel=0.024, segs=1)
    add_beveled_box("SP_WM_Door", (0.24, 0.05, 0.41), (0, -0.575, 0.41), (0, 0, 0), mats["mahogany"], col, wm, bevel=0.015, segs=1)
    add_sphere("SP_WM_WinGlow", 0.125, (0.22, -0.46, 0.78), (0.85, 0.35, 1.05), (0, 0, -0.42), mats["window_glow"], col, wm, 10, 8)
    add_torus("SP_WM_WinRing", 0.132, 0.018, 14, 5, (0.225, -0.47, 0.78), (math.pi * 0.5, 0, -0.42), mats["bronze"], col, wm)

    # 右底小巧红铜弯头排气管（替代旧版臃肿外挂锅炉罐）
    add_pipe_run(
        "SP_WM_SidePipe",
        [(0.48, 0.02, 0.68), (0.72, 0.02, 0.68), (0.72, 0.02, 0.24), (0.58, 0.02, 0.24)],
        0.048, mats["copper"], mats["brass"], col, wm, with_valve=False,
    )

    # 锥形木瓦屋顶 + 后侧细红铜烟管
    add_cyl("SP_WM_Cap", 0.46, 0.12, 0.54, 10, (0, 0, 2.32), (0, 0, 0), mats["mahogany"], col, wm)
    add_torus("SP_WM_CapRim", 0.47, 0.024, 16, 5, (0, 0, 2.06), (0, 0, 0), mats["bronze"], col, wm)
    add_cyl("SP_WM_Flue", 0.036, 0.032, 0.56, 8, (0.28, 0.24, 2.38), (0, 0, 0), mats["copper"], col, wm)
    add_torus("SP_WM_FlueCap", 0.046, 0.010, 10, 5, (0.28, 0.24, 2.66), (0, 0, 0), mats["brass"], col, wm)

    # 古铜齿轮轮毂 + 前伸传动轴 + 4 叶木格栅奶白布帆（独立旋转节点 SP_Windmill_Rotor，确保 360° 旋转零穿模塔身与窗环）
    add_cyl("SP_WM_Shaft", 0.068, 0.068, 0.28, 12, (0, -0.47, 1.84), (math.pi * 0.5, 0, 0), mats["bronze"], col, wm)
    rotor = make_empty("SP_Windmill_Rotor", (0, -0.60, 1.84), col, wm)
    add_spur_gear("SP_WM_HubGear", 0.22, 14, 0.070, 0.05, 5, 0.046, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass"], mats["bronze"], col, rotor, with_rivets=False)
    for i in range(4):
        blade = make_empty(f"SP_WM_Blade_{i}", (0, 0, 0), col, rotor)
        blade.rotation_euler = (0, i * math.pi * 0.5, 0)
        add_beveled_box(f"SP_WM_Spar_{i}", (0.054, 0.038, 1.08), (0, -0.04, 0.56), (0, 0, 0), mats["bronze"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"SP_WM_Outer_{i}", (0.024, 0.026, 0.80), (0.28, -0.044, 0.64), (0, 0, 0), mats["wood_warm"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"SP_WM_Mid_{i}", (0.018, 0.022, 0.80), (0.15, -0.044, 0.64), (0, 0, 0), mats["wood_warm"], col, blade, bevel=0.0, segs=0)
        for r in range(6):
            add_beveled_box(f"SP_WM_Slat_{i}_{r}", (0.27, 0.024, 0.020), (0.15, -0.046, 0.26 + r * 0.14), (0, 0, 0), mats["bronze"], col, blade, bevel=0.0, segs=0)
        add_beveled_box(f"SP_WM_Sail_{i}", (0.25, 0.010, 0.78), (0.15, -0.034, 0.64), (0, 0, 0), mats["sail_cloth"], col, blade, bevel=0.0, segs=0)

    return col
