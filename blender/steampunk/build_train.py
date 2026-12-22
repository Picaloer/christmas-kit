"""
模块职责：构建蒸汽朋克黄铜列车编组（Collection: SP_Train -> sp_train.glb）。
尺寸与原点严格对齐 hero_train.glb（车头朝 Blender -Y，导出 Three.js 后为 +Z，缩放 1.22），
确保在同一条闭合铁轨上无级替换交接且完美踩轨：
  - SP_Train_Engine：铸铁底盘 + 7 片斜栅黄铜排障器 + 锤纹红铜锅炉 + 4 道铆钉黄铜箍 + 烟箱手轮门
                     + 双高耸黄铜蒸汽/沙包 + 铜蒸汽管与压力表 + 喇叭铜烟囱 + 发光黄铜前大灯
                     + 维多利亚红木黄铜拱窗驾驶室 + 6 只辐条黄铜动轮（SP_Train_Wheel_0..5）+ 往复连杆（SP_Train_Rod_L/R）
  - SP_Train_Tender：青铜铆钉+红木边框煤水车，车斗内堆满 14 枚互相咬合的精致黄铜齿轮与红铜螺旋管！
  - SP_Train_Coach_0 / SP_Train_Coach_1：两节深红木黄铜维多利亚普尔曼客车厢（拱窗、天窗、铜栏杆观景台）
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


def _add_brass_spoked_wheel(name: str, radius: float, width: float, loc, mats: dict, col, parent):
    """创建独立可绕 X 轴滚动的黄铜辐条列车轮。"""
    wheel = make_empty(name, loc, col, parent)
    add_torus(f"{name}_Tire", radius - 0.015, 0.018, 18, 6, (0, 0, 0), (0, math.pi * 0.5, 0), mats["brass_bright"], col, wheel)
    add_cyl(f"{name}_Flange", radius * 0.90, radius * 0.90, width * 0.52, 18, (0, 0, 0), (0, math.pi * 0.5, 0), mats["iron"], col, wheel)
    add_cyl(f"{name}_Hub", radius * 0.28, radius * 0.28, width * 1.15, 10, (0, 0, 0), (0, math.pi * 0.5, 0), mats["copper"], col, wheel)
    for i in range(6):
        a = (i / 6.0) * math.pi * 2.0
        add_beveled_box(
            f"{name}_Spoke_{i}",
            (width * 0.55, radius * 1.65, 0.020),
            (0, 0, 0),
            (a, 0, 0),
            mats["brass"],
            col,
            wheel,
            bevel=0.004,
            segs=1,
        )
    return wheel


def build_steampunk_train(mats: dict):
    col = ensure_collection("SP_Train")

    # ==================== 1. 蒸汽机车 SP_Train_Engine ====================
    eng = make_empty("SP_Train_Engine", (0, 0, 0), col)
    # 铸铁铆钉底盘 + 侧边铜踏板
    add_beveled_box("SP_Eng_Chassis", (0.50, 1.16, 0.13), (0, 0, 0.20), (0, 0, 0), mats["bronze"], col, eng, bevel=0.02, segs=2)
    for sx in [-0.27, 0.27]:
        add_beveled_box(f"SP_Eng_RunBoard_{sx}", (0.08, 0.92, 0.028), (sx, -0.04, 0.27), (0, 0, 0), mats["brass"], col, eng, bevel=0.006, segs=1)
        add_cyl(f"SP_Eng_Cylinder_{sx}", 0.082, 0.082, 0.28, 12, (sx, -0.36, 0.18), (math.pi * 0.5, 0, 0), mats["copper"], col, eng)
        add_torus(f"SP_Eng_CylBand_{sx}", 0.085, 0.012, 12, 5, (sx, -0.46, 0.18), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, eng)

    # 锤纹红铜主锅炉 + 深青铜烟箱 + 4 道黄铜箍环 + 铆钉圈
    add_cyl("SP_Eng_Boiler", 0.215, 0.215, 0.70, 20, (0, -0.19, 0.45), (math.pi * 0.5, 0, 0), mats["copper"], col, eng)
    add_cyl("SP_Eng_Smokebox", 0.222, 0.222, 0.20, 20, (0, -0.49, 0.45), (math.pi * 0.5, 0, 0), mats["bronze"], col, eng)
    add_rivet_ring("SP_Eng_SmokeRiv", 0.182, 10, 0.014, (0, -0.592, 0.45), (0, 0, 0), mats["brass_bright"], col, eng, axis="Y")
    # 烟箱前门铜环与中心锁轮
    add_torus("SP_Eng_DoorRing", 0.095, 0.016, 16, 6, (0, -0.595, 0.45), (math.pi * 0.5, 0, 0), mats["brass"], col, eng)
    add_torus("SP_Eng_LockWheel", 0.045, 0.009, 10, 5, (0, -0.608, 0.45), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, eng)
    for idx, by in enumerate([0.07, -0.09, -0.27, -0.42]):
        add_torus(f"SP_Eng_Band_{idx}", 0.220, 0.016, 20, 6, (0, by, 0.45), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, eng)

    # 两侧黄铜扶手 + 红铜蒸汽外管
    for sx in [-1, 1]:
        add_cyl(f"SP_Eng_Handrail_{sx}", 0.012, 0.012, 0.62, 8, (sx * 0.235, -0.19, 0.52), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, eng)
        add_pipe_run(
            f"SP_Eng_SidePipe_{sx}",
            [(sx * 0.22, -0.42, 0.34), (sx * 0.26, -0.42, 0.22), (sx * 0.24, 0.08, 0.32)],
            0.024,
            mats["copper"],
            mats["brass"],
            col,
            eng,
        )

    # 双高耸黄铜蒸汽包与沙包 + 铜铃 + 双管汽笛
    add_cyl("SP_Eng_SteamDome", 0.102, 0.092, 0.16, 14, (0, -0.05, 0.66), (0, 0, 0), mats["brass_bright"], col, eng)
    add_sphere("SP_Eng_SteamDomeTop", 0.095, (0, -0.05, 0.74), (1, 1, 0.75), (0, 0, 0), mats["brass_bright"], col, eng, 12, 8)
    add_cyl("SP_Eng_SandDome", 0.086, 0.078, 0.14, 14, (0, -0.25, 0.65), (0, 0, 0), mats["brass"], col, eng)
    add_sphere("SP_Eng_SandDomeTop", 0.080, (0, -0.25, 0.72), (1, 1, 0.72), (0, 0, 0), mats["brass"], col, eng, 12, 8)
    add_cyl("SP_Eng_Bell", 0.050, 0.024, 0.076, 12, (0, -0.15, 0.69), (0, 0, 0), mats["brass_bright"], col, eng)
    add_cyl("SP_Eng_Whistle_0", 0.018, 0.018, 0.13, 8, (0.085, 0.03, 0.70), (0, 0, 0), mats["brass_bright"], col, eng)
    add_cyl("SP_Eng_Whistle_1", 0.014, 0.014, 0.10, 8, (0.055, 0.03, 0.68), (0, 0, 0), mats["copper"], col, eng)

    # 喇叭口镶铜烟囱
    add_cyl("SP_Eng_Chimney", 0.064, 0.122, 0.36, 16, (0, -0.43, 0.75), (0, 0, 0), mats["bronze"], col, eng)
    add_torus("SP_Eng_ChimneyRim", 0.122, 0.022, 16, 6, (0, -0.43, 0.92), (0, 0, 0), mats["copper"], col, eng)

    # 复古黄铜支架前大灯（含发光暖光玻璃透镜）
    add_beveled_box("SP_Eng_LampBrk", (0.09, 0.10, 0.09), (0, -0.58, 0.62), (0, 0, 0), mats["bronze"], col, eng, bevel=0.012, segs=1)
    add_beveled_box("SP_Eng_LampBody", (0.135, 0.12, 0.135), (0, -0.58, 0.68), (0, 0, 0), mats["brass_bright"], col, eng, bevel=0.022, segs=2)
    add_sphere("SP_Eng_Headlight", 0.058, (0, -0.642, 0.68), (1, 0.6, 1), (0, 0, 0), mats["bulb_warm"], col, eng, 12, 8)

    # 维多利亚红木黄铜拱窗驾驶室
    add_beveled_box("SP_Eng_Cab", (0.50, 0.44, 0.54), (0, 0.30, 0.54), (0, 0, 0), mats["mahogany"], col, eng, bevel=0.036, segs=2)
    add_beveled_box("SP_Eng_CabRoof", (0.60, 0.54, 0.072), (0, 0.30, 0.83), (0, 0, 0), mats["bronze"], col, eng, bevel=0.024, segs=2)
    add_torus("SP_Eng_CabTrim", 0.28, 0.014, 16, 5, (0, 0.30, 0.83), (0, 0, 0), mats["brass"], col, eng)
    for sx in [-0.256, 0.256]:
        add_beveled_box(f"SP_Eng_CabWin_{sx}", (0.020, 0.24, 0.21), (sx, 0.30, 0.58), (0, 0, 0), mats["window_glow"], col, eng, bevel=0.004, segs=1)
        add_beveled_box(f"SP_Eng_CabBar_{sx}", (0.026, 0.018, 0.22), (sx, 0.30, 0.58), (0, 0, 0), mats["brass_bright"], col, eng, bevel=0.003, segs=1)

    # 7 片斜栅黄铜排障器
    add_beveled_box("SP_Eng_CowBar", (0.48, 0.055, 0.042), (0, -0.57, 0.18), (0, 0, 0), mats["brass"], col, eng, bevel=0.008, segs=1)
    for i in range(-3, 4):
        add_beveled_box(
            f"SP_Eng_CowSlat_{i}",
            (0.026, 0.028, 0.24),
            (i * 0.066, -0.64 + abs(i) * 0.018, 0.11),
            (0.52, 0, -i * 0.12),
            mats["brass_bright"],
            col,
            eng,
            bevel=0.004,
            segs=1,
        )

    # 6 只独立辐条黄铜动轮 + 两侧往复连杆
    wi = 0
    for sx in [-0.27, 0.27]:
        for wy in [0.32, -0.04, -0.36]:
            _add_brass_spoked_wheel(f"SP_Train_Wheel_{wi}", 0.122, 0.050, (sx, wy, 0.14), mats, col, eng)
            wi += 1
        rname = "SP_Train_Rod_R" if sx > 0 else "SP_Train_Rod_L"
        add_beveled_box(rname, (0.028, 0.72, 0.038), (sx + (0.040 if sx > 0 else -0.040), -0.02, 0.14), (0, 0, 0), mats["brass_bright"], col, eng, bevel=0.006, segs=1)

    # ==================== 2. 齿轮煤水车 SP_Train_Tender ====================
    ten = make_empty("SP_Train_Tender", (0, 0, 0), col)
    add_beveled_box("SP_Ten_Chassis", (0.48, 0.68, 0.12), (0, 0, 0.18), (0, 0, 0), mats["iron"], col, ten, bevel=0.02, segs=2)
    add_beveled_box("SP_Ten_Body", (0.50, 0.64, 0.34), (0, 0, 0.38), (0, 0, 0), mats["bronze"], col, ten, bevel=0.028, segs=2)
    add_beveled_box("SP_Ten_Lip", (0.53, 0.67, 0.042), (0, 0, 0.55), (0, 0, 0), mats["brass"], col, ten, bevel=0.01, segs=1)
    # 车斗内满载 14 枚错落啮合的精致黄铜齿轮 + 1 组红铜螺旋管（严格呼应参考图！）
    cargo_gears = [
        (-0.12, -0.14, 0.60, 0.13, 12, (0.35, 1.15, 0.2), "brass_bright"),
        (0.11, -0.10, 0.61, 0.11, 10, (-0.25, 0.95, 0.4), "brass"),
        (-0.02, 0.02, 0.64, 0.15, 14, (0.15, 1.25, 0.0), "brass_bright"),
        (0.13, 0.12, 0.59, 0.10, 9, (0.40, -1.05, 0.2), "copper"),
        (-0.13, 0.14, 0.58, 0.11, 10, (-0.30, 1.10, -0.3), "brass"),
        (0.02, -0.20, 0.57, 0.09, 8, (0.55, 0.35, 0.1), "copper"),
        (-0.05, 0.16, 0.62, 0.12, 11, (0.20, 1.38, 0.1), "brass_bright"),
        (0.08, 0.00, 0.59, 0.09, 9, (-0.5, 0.8, 0.3), "brass"),
        (-0.09, -0.02, 0.58, 0.08, 8, (0.6, -0.7, 0.2), "copper"),
        (0.00, 0.22, 0.57, 0.09, 9, (0.1, 0.9, -0.2), "brass_bright"),
    ]
    for idx, (gx, gy, gz, gr, teeth, grot, mk) in enumerate(cargo_gears):
        add_spur_gear(f"SP_Ten_CargoGear_{idx}", gr, teeth, 0.032, 0.02, 4, 0.028, (gx, gy, gz), grot, mats[mk], mats["bronze"], col, ten, with_rivets=False)
    # 前部红铜散热螺旋管
    for ci in range(4):
        add_torus(f"SP_Ten_Coil_{ci}", 0.088, 0.015, 14, 6, (0.04, -0.18 + ci * 0.042, 0.60), (math.pi * 0.5, 0, 0), mats["copper"], col, ten)
    for wy in [-0.19, 0.19]:
        for sx in [-0.25, 0.25]:
            _add_brass_spoked_wheel(f"SP_Ten_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, ten)

    # ==================== 3. 两节维多利亚红木黄铜普尔曼客车厢 ====================
    for cname in ["SP_Train_Coach_0", "SP_Train_Coach_1"]:
        cc = make_empty(cname, (0, 0, 0), col)
        add_beveled_box(f"{cname}_Base", (0.48, 0.98, 0.12), (0, 0, 0.18), (0, 0, 0), mats["iron"], col, cc, bevel=0.02, segs=2)
        add_beveled_box(f"{cname}_Body", (0.50, 0.94, 0.44), (0, 0, 0.46), (0, 0, 0), mats["mahogany"], col, cc, bevel=0.032, segs=2)
        # 屋顶与双层采光天窗顶
        add_beveled_box(f"{cname}_Roof", (0.56, 1.00, 0.072), (0, 0, 0.70), (0, 0, 0), mats["bronze"], col, cc, bevel=0.024, segs=2)
        add_beveled_box(f"{cname}_Clerestory", (0.30, 0.76, 0.105), (0, 0, 0.76), (0, 0, 0), mats["mahogany"], col, cc, bevel=0.024, segs=2)
        add_beveled_box(f"{cname}_ClereTrim", (0.32, 0.78, 0.028), (0, 0, 0.81), (0, 0, 0), mats["brass"], col, cc, bevel=0.008, segs=1)
        for vy in [-0.22, 0.22]:
            add_cyl(f"{cname}_Vent_{vy}", 0.042, 0.032, 0.065, 10, (0, vy, 0.84), (0, 0, 0), mats["brass_bright"], col, cc)
        # 两侧 4 扇拱形暖光窗 + 细黄铜窗框
        for sx in [-1, 1]:
            for wy in [-0.30, -0.10, 0.10, 0.30]:
                add_beveled_box(f"{cname}_Win_{sx}_{wy}", (0.018, 0.13, 0.20), (sx * 0.252, wy, 0.48), (0, 0, 0), mats["window_glow"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_Frame_{sx}_{wy}", (0.024, 0.15, 0.020), (sx * 0.252, wy, 0.375), (0, 0, 0), mats["brass_bright"], col, cc, bevel=0.003, segs=1)
                add_beveled_box(f"{cname}_Arch_{sx}_{wy}", (0.024, 0.15, 0.022), (sx * 0.252, wy, 0.585), (0, 0, 0), mats["brass_bright"], col, cc, bevel=0.004, segs=1)
            add_beveled_box(f"{cname}_Trim_{sx}", (0.020, 0.94, 0.026), (sx * 0.252, 0, 0.30), (0, 0, 0), mats["brass"], col, cc, bevel=0.004, segs=1)
        # 两端黄铜栏杆观景台
        for ey in [-0.48, 0.48]:
            add_beveled_box(f"{cname}_EndRail_{ey}", (0.40, 0.022, 0.022), (0, ey, 0.35), (0, 0, 0), mats["brass_bright"], col, cc, bevel=0.004, segs=1)
            for rx in [-0.19, -0.06, 0.06, 0.19]:
                add_beveled_box(f"{cname}_EndPost_{ey}_{rx}", (0.018, 0.018, 0.15), (rx, ey, 0.28), (0, 0, 0), mats["brass"], col, cc, bevel=0.003, segs=1)
        # 4 只黄铜辐条车轮
        for wy in [-0.28, 0.28]:
            for sx in [-0.25, 0.25]:
                _add_brass_spoked_wheel(f"{cname}_Wheel_{sx}_{wy}", 0.095, 0.04, (sx, wy, 0.12), mats, col, cc)

    return col
