"""
模块职责：构建暖心小屋的蒸汽朋克外部机械改造套件（Collection: SP_CottageKit -> sp_cottage_kit.glb）。
尺寸精准贴合 hero_cottage.glb 外廓（W=1.72, D=1.36, H=1.06, base_z=0.20），留出安全贴合余量防止闪烁：
  - SP_Cottage_WallKit：挂载在每栋小屋 root 下
      * 左侧/右侧外墙立式红铜排气管路（锅炉罐 + 弯头法兰 + 手轮阀 + 压力表）
      * 四角铆钉黄铜护甲角条
      * 正面山墙上方的复古罗马数字铜钟面（独立时针/分针）+ 咬合双黄铜齿轮
      * 门口黄铜管道拱架与悬吊小真空门灯
  - SP_Cottage_RoofKit：挂载在 Cottage_RoofLocal 下（03 号小屋掀顶时无缝随屋顶掀开！）
      * 烟囱扩展铜帽 + 弯头排气铜管
      * 屋顶坡面外露的咬合双黄铜齿轮组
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


def _add_pressure_gauge(name: str, loc, rot, mats: dict, col, parent):
    g = make_empty(name, loc, col, parent)
    g.rotation_euler = rot
    add_cyl(f"{name}_Case", 0.082, 0.082, 0.045, 14, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass"], col, g)
    add_cyl(f"{name}_Dial", 0.068, 0.068, 0.012, 14, (0, -0.022, 0), (math.pi * 0.5, 0, 0), mats["clock_dial"], col, g)
    add_torus(f"{name}_Bezel", 0.078, 0.012, 14, 6, (0, -0.022, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, g)
    return g


def build_cottage_kit(mats: dict):
    col = ensure_collection("SP_CottageKit")
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20

    # 1. 墙面固定套件（不随屋顶掀开）
    wall_kit = make_empty("SP_Cottage_WallKit", (0, 0, 0), col)

    # 四角铆钉黄铜包边护甲
    for sx in [-1, 1]:
        for sy in [-1, 1]:
            cx = sx * (W * 0.5 + 0.032)
            cy = sy * (D * 0.5 + 0.032)
            add_beveled_box(
                f"SP_Cot_CornerArmor_{sx}_{sy}",
                (0.085, 0.085, H + 0.03),
                (cx, cy, base_z + H * 0.5),
                (0, 0, 0),
                mats["bronze"],
                col,
                wall_kit,
                bevel=0.012,
                segs=1,
            )
            for ri in range(4):
                add_sphere(
                    f"SP_Cot_CornerRiv_{sx}_{sy}_{ri}",
                    0.016,
                    (cx + sx * 0.032, cy + sy * 0.032, base_z + 0.16 + ri * 0.25),
                    (1, 1, 1),
                    (0, 0, 0),
                    mats["brass_bright"],
                    col,
                    wall_kit,
                    6,
                    5,
                )

    # 左侧外墙：立式红铜锅炉罐 + 双弯头排气铜管 + 压力表 + 红手轮阀
    lx = -W * 0.5 - 0.15
    add_cyl("SP_Cot_BoilerTank_L", 0.13, 0.13, 0.54, 14, (lx, 0.12, base_z + 0.34), (0, 0, 0), mats["copper"], col, wall_kit)
    add_sphere("SP_Cot_BoilerTop_L", 0.13, (lx, 0.12, base_z + 0.61), (1, 1, 0.55), (0, 0, 0), mats["copper"], col, wall_kit, 12, 8)
    add_torus("SP_Cot_BoilerBand_L0", 0.135, 0.014, 14, 6, (lx, 0.12, base_z + 0.24), (0, 0, 0), mats["brass"], col, wall_kit)
    add_torus("SP_Cot_BoilerBand_L1", 0.135, 0.014, 14, 6, (lx, 0.12, base_z + 0.48), (0, 0, 0), mats["brass"], col, wall_kit)
    add_pipe_run(
        "SP_Cot_Pipe_L",
        [(lx, 0.12, base_z + 0.66), (lx, 0.12, base_z + 1.06), (lx + 0.12, 0.12, base_z + 1.16), (lx, -0.22, base_z + 1.02)],
        0.042,
        mats["copper"],
        mats["brass"],
        col,
        wall_kit,
        with_valve=True,
        valve_mat=mats["valve_red"],
    )
    add_pipe_run(
        "SP_Cot_Pipe_L_Low",
        [(lx, -0.18, base_z + 0.12), (lx, -0.18, base_z + 0.42), (lx + 0.14, -0.18, base_z + 0.42)],
        0.036,
        mats["brass"],
        mats["bronze"],
        col,
        wall_kit,
    )
    _add_pressure_gauge("SP_Cot_Gauge_L", (lx - 0.02, -0.22, base_z + 0.54), (0, 0, math.pi * 0.5), mats, col, wall_kit)

    # 右侧外墙：对称简约双立铜排气管
    rx = W * 0.5 + 0.11
    add_pipe_run(
        "SP_Cot_Pipe_R",
        [(rx, -0.16, base_z + 0.08), (rx, -0.16, base_z + 0.94), (rx - 0.09, -0.16, base_z + 1.02)],
        0.040,
        mats["copper"],
        mats["brass"],
        col,
        wall_kit,
        with_valve=True,
        valve_mat=mats["valve_red"],
    )
    add_pipe_run(
        "SP_Cot_Pipe_R2",
        [(rx, 0.18, base_z + 0.18), (rx, 0.18, base_z + 0.72), (rx - 0.08, 0.18, base_z + 0.78)],
        0.030,
        mats["brass"],
        mats["bronze"],
        col,
        wall_kit,
    )

    # 正面山墙上方：复古罗马数字铜钟盘 + 左右两枚咬合黄铜齿轮
    front_y = -D * 0.5 - 0.068
    clock_z = base_z + H - 0.08
    clock = make_empty("SP_Cottage_Clock", (0, front_y, clock_z), col, wall_kit)
    add_cyl("SP_Clock_Case", 0.215, 0.215, 0.075, 20, (0, 0.02, 0), (math.pi * 0.5, 0, 0), mats["bronze"], col, clock)
    add_torus("SP_Clock_Bezel", 0.21, 0.024, 20, 8, (0, -0.022, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, clock)
    add_cyl("SP_Clock_Face", 0.192, 0.192, 0.012, 20, (0, -0.020, 0), (math.pi * 0.5, 0, 0), mats["clock_dial"], col, clock)
    # 独立时针与分针
    hand_h = make_empty("SP_Cottage_HandH", (0, -0.036, 0), col, clock)
    add_beveled_box("SP_Clock_HandH_Mesh", (0.018, 0.01, 0.10), (0, 0, 0.042), (0, 0, 0), mats["iron"], col, hand_h, bevel=0.002, segs=1)
    hand_m = make_empty("SP_Cottage_HandM", (0, -0.042, 0), col, clock)
    add_beveled_box("SP_Clock_HandM_Mesh", (0.013, 0.01, 0.145), (0, 0, 0.064), (0, 0, 0), mats["iron"], col, hand_m, bevel=0.002, segs=1)
    add_sphere("SP_Clock_Cap", 0.022, (0, -0.045, 0), (1, 0.6, 1), (0, 0, 0), mats["brass_bright"], col, clock, 8, 6)

    # 钟面左右咬合旋转双齿轮
    add_spur_gear("SP_Cottage_Gear_0", 0.145, 12, 0.036, 0.028, 5, 0.036, (-0.31, front_y - 0.005, clock_z - 0.08), (math.pi * 0.5, 0, 0), mats["brass"], mats["copper"], col, wall_kit, with_rivets=False)
    add_spur_gear("SP_Cottage_Gear_1", 0.115, 10, 0.036, 0.024, 4, 0.030, (0.30, front_y - 0.005, clock_z - 0.06), (math.pi * 0.5, 0, 0), mats["copper"], mats["brass_bright"], col, wall_kit, with_rivets=False)

    # 门廊黄铜管道拱架
    for sx in [-1, 1]:
        add_cyl(f"SP_Cot_DoorPipe_{sx}", 0.018, 0.018, 0.62, 8, (sx * 0.27, -D * 0.5 - 0.06, base_z + 0.32), (0, 0, 0), mats["brass"], col, wall_kit)

    # 2. 屋顶随动套件（原点对应 Cottage_RoofLocal 原点，随掀顶动作一并翻开！）
    roof_kit = make_empty("SP_Cottage_RoofKit", (0, 0, 0), col)
    # 屋顶正面坡外露双咬合黄铜齿轮（与 hero_cottage 坡屋面贴合，位于本地 y=-0.42, z=0.45 左右）
    # hero_cottage 的 RoofLocal 原点位于后墙顶沿 (0, D*0.5, base_z+H) = (0, 0.68, 1.26)
    # 屋脊在 RoofLocal (0, -0.68, 0.68)，前坡中点约在 (x, -1.04, 0.34)，倾角约 +40° 绕 X
    add_spur_gear("SP_Cottage_RoofGear_0", 0.21, 14, 0.044, 0.038, 5, 0.048, (-0.42, -1.02, 0.41), (0.82, 0, 0), mats["brass"], mats["copper"], col, roof_kit)
    add_spur_gear("SP_Cottage_RoofGear_1", 0.14, 10, 0.044, 0.028, 4, 0.034, (-0.08, -0.94, 0.50), (0.82, 0, 0), mats["copper"], mats["brass_bright"], col, roof_kit)
    # 烟囱铜帽扩展罩（对齐 hero_cottage chimney 位置 x=0.52, RoofLocal y=-0.90, z=0.92）
    add_cyl("SP_Cot_ChimneyCowl", 0.16, 0.19, 0.22, 12, (0.52, -0.90, 0.88), (0, 0, 0), mats["copper"], col, roof_kit)
    add_cyl("SP_Cot_ChimneyCap", 0.24, 0.08, 0.12, 12, (0.52, -0.90, 1.07), (0, 0, 0), mats["brass"], col, roof_kit)
    add_torus("SP_Cot_ChimneyBand", 0.175, 0.018, 14, 6, (0.52, -0.90, 0.80), (0, 0, 0), mats["brass_bright"], col, roof_kit)
    add_rivet_ring("SP_Cot_ChimneyRiv", 0.175, 8, 0.012, (0.52, -0.90, 0.94), (0, 0, 0), mats["brass_bright"], col, roof_kit)

    return col
