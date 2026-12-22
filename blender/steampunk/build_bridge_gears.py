"""
模块职责：构建拱形黄铜桁架机械小桥、多规格雪地齿轮群、复古双臂黄铜路灯与市集齿轮顶灯柱
（Collection: SP_BridgeGears -> sp_bridge_gears.glb）。
严格参照 sources/steampunk_train_bridge_assembly.jpg 下半两格：
  - SP_PondBridge_Root：4 座石铜铆钉桥墩 + 双主拱肋 + 14 块圆弧木桥板 + X 交叉斜撑桁架护栏
  - SP_GroundGear_L / M / S：大(18齿)、中(12齿)、小(9齿) 镂空辐条精密齿轮
  - SP_Lamp_Steampunk：带齿轮领圈与双弯臂暖光玻璃球灯的复古黄铜路灯
  - SP_Market_GearPole：顶部带可旋转黄铜齿轮花饰（SP_Market_PoleGear）的市集机械灯柱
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
from steampunk.primitives import add_spur_gear, add_truss_arch_span


def build_bridge_and_gears(mats: dict):
    col = ensure_collection("SP_BridgeGears")

    # 1. 跨越左前冰湖后颈的拱形黄铜桁架小桥
    add_truss_arch_span("SP_PondBridge_Root", span=1.64, arch_h=0.40, width=0.48, segments=7, mats=mats, col=col, parent=None)

    # 2. 三种规格的地面咬合镂空辐条齿轮
    add_spur_gear("SP_GroundGear_L", 0.42, 18, 0.068, 0.075, 6, 0.095, (0, 0, 0.034), (0, 0, 0), mats["brass"], mats["copper"], col, None, with_rivets=True)
    add_spur_gear("SP_GroundGear_M", 0.28, 12, 0.062, 0.052, 5, 0.068, (0, 0, 0.031), (0, 0, 0), mats["copper"], mats["brass_bright"], col, None, with_rivets=True)
    add_spur_gear("SP_GroundGear_S", 0.19, 9, 0.054, 0.036, 4, 0.048, (0, 0, 0.027), (0, 0, 0), mats["brass_bright"], mats["bronze"], col, None, with_rivets=False)

    # 3. 复古双臂弯杆黄铜路灯（杆身带小齿轮领圈与双暖光灯球）
    lamp = make_empty("SP_Lamp_Steampunk", (0, 0, 0), col)
    add_cyl("SP_Lamp_Base0", 0.11, 0.08, 0.12, 10, (0, 0, 0.06), (0, 0, 0), mats["bronze"], col, lamp)
    add_cyl("SP_Lamp_Base1", 0.075, 0.05, 0.16, 10, (0, 0, 0.20), (0, 0, 0), mats["brass"], col, lamp)
    add_cyl("SP_Lamp_Post", 0.034, 0.026, 0.88, 10, (0, 0, 0.72), (0, 0, 0), mats["brass"], col, lamp)
    add_spur_gear("SP_Lamp_CollarGear", 0.095, 10, 0.026, 0.028, 4, 0.022, (0, 0, 0.76), (math.pi * 0.5, 0, 0), mats["brass_bright"], mats["copper"], col, lamp, with_rivets=False)
    for sx, az in [(-1, 1.12), (1, 0.96)]:
        add_cyl(f"SP_Lamp_Arm_{sx}", 0.016, 0.014, 0.22, 6, (sx * 0.11, 0, az), (0, sx * 1.12, 0), mats["brass_bright"], col, lamp)
        add_cyl(f"SP_Lamp_Shade_{sx}", 0.035, 0.095, 0.07, 10, (sx * 0.21, 0, az + 0.01), (0, 0, 0), mats["copper"], col, lamp)
        add_sphere(f"SP_Lamp_Bulb_{sx}", 0.052, (sx * 0.21, 0, az - 0.045), (1, 1, 1.15), (0, 0, 0), mats["bulb_warm"], col, lamp, 10, 8)
    add_sphere("SP_Lamp_TopFinial", 0.038, (0, 0, 1.19), (1, 1, 1.3), (0, 0, 0), mats["brass_bright"], col, lamp, 8, 6)

    # 4. 市集顶饰旋转黄铜齿轮机械灯柱
    pole = make_empty("SP_Market_GearPole", (0, 0, 0), col)
    add_cyl("SP_MP_Base", 0.085, 0.055, 0.14, 10, (0, 0, 0.07), (0, 0, 0), mats["bronze"], col, pole)
    add_cyl("SP_MP_Shaft", 0.028, 0.022, 0.96, 8, (0, 0, 0.60), (0, 0, 0), mats["bronze"], col, pole)
    add_cyl("SP_MP_Lantern", 0.068, 0.082, 0.16, 6, (0, 0, 1.12), (0, 0, 0), mats["window_glow"], col, pole)
    add_cyl("SP_MP_Cap", 0.10, 0.028, 0.09, 6, (0, 0, 1.24), (0, 0, 0), mats["copper"], col, pole)
    add_spur_gear("SP_Market_PoleGear", 0.145, 10, 0.028, 0.028, 5, 0.032, (0, 0, 1.40), (math.pi * 0.5, 0, 0), mats["brass_bright"], mats["copper"], col, pole, with_rivets=False)

    return col
