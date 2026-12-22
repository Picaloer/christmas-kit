"""
模块职责：构建轻量古铜 X 桁架拱桥、克制的雪边暗铜小齿轮与市集原位替换古铜齿轮灯柱
（Collection: SP_BridgeGears -> sp_bridge_gears.glb）。
对照 04_market & 05_pond_bridge 拆解图，已移除臃肿的 SP_Lamp_Steampunk 与大尺寸 SP_GroundGear_L：
  - SP_PondBridge_Root：跨越冰湖窄口的古铜木板 X 桁架拱桥
  - SP_GroundGear_M / S：两款低矮扁平暗古铜装饰齿轮（极克制点缀）
  - SP_Market_GearPole：精准匹配 buildMarketGlb 原木柱高（1.06）的纤细拉丝古铜齿轮顶灯柱
"""
import math
from common_materials import (
    ensure_collection,
    make_empty,
    add_cyl,
    add_sphere,
    add_torus,
)
from steampunk.primitives import add_spur_gear, add_truss_arch_span


def build_bridge_and_gears(mats: dict):
    col = ensure_collection("SP_BridgeGears")

    # 1. 跨越左前冰湖后颈的古铜木板 X 桁架拱桥
    add_truss_arch_span("SP_PondBridge_Root", span=1.62, arch_h=0.38, width=0.46, segments=6, mats=mats, col=col, parent=None)

    # 2. 两款低矮暗古铜雪边点缀小齿轮
    add_spur_gear("SP_GroundGear_M", 0.28, 12, 0.038, 0.052, 5, 0.064, (0, 0, 0.019), (0, 0, 0), mats["bronze"], mats["brass"], col, None, with_rivets=False)
    add_spur_gear("SP_GroundGear_S", 0.19, 9, 0.032, 0.036, 4, 0.044, (0, 0, 0.016), (0, 0, 0), mats["copper"], mats["bronze"], col, None, with_rivets=False)

    # 3. 市集原位替换古铜齿轮灯柱（严格对齐 buildMarketGlb 原木柱总高 1.06）
    pole = make_empty("SP_Market_GearPole", (0, 0, 0), col)
    add_cyl("SP_MP_Base0", 0.056, 0.044, 0.06, 8, (0, 0, 0.03), (0, 0, 0), mats["bronze"], col, pole)
    add_cyl("SP_MP_Base1", 0.042, 0.032, 0.06, 8, (0, 0, 0.09), (0, 0, 0), mats["brass"], col, pole)
    add_cyl("SP_MP_Shaft", 0.026, 0.022, 0.90, 8, (0, 0, 0.57), (0, 0, 0), mats["brass"], col, pole)
    add_torus("SP_MP_Collar", 0.030, 0.008, 10, 5, (0, 0, 1.00), (0, 0, 0), mats["bronze"], col, pole)
    add_sphere("SP_MP_Finial", 0.034, (0, 0, 1.05), (1, 1, 1.15), (0, 0, 0), mats["brass_bright"], col, pole, 8, 6)
    # 灯串挂点旁附着 1 枚优雅纤细的镂空古铜装饰齿轮
    add_spur_gear("SP_Market_PoleGear", 0.115, 10, 0.022, 0.024, 5, 0.026, (0, 0, 0.90), (math.pi * 0.5, 0, 0), mats["brass"], mats["bronze"], col, pole, with_rivets=False)

    return col
