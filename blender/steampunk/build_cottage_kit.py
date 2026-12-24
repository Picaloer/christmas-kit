"""
模块职责：构建 3 款差异化低矮内嵌式暖心小屋蒸汽朋克改造套件（Collection: SP_CottageKit -> sp_cottage_kit.glb）。
严格对照 03_steampunk_cottages.jpg，彻底删除外挂锅炉罐/四角铁护甲/大齿轮/红手轮阀：
  - Variant A（左屋 / 03 号掀顶主屋）：嵌入式微薄古铜山墙钟盘 + 1 根贴合墙角细铜落水管 + 屋顶小铜通风烟帽
  - Variant B（中屋）：贴合前檐与墙角的纤细红铜檐沟与落水管 + 屋脊精致无字黄铜风向标
  - Variant C（右屋）：细铜前檐线 + 贴墙内嵌 3 枚微缩暗古铜齿轮 + 屋顶修长锥帽红铜烟囱
尺寸精准贴合 hero_cottage.glb 外廓（W=1.72, D=1.36, H=1.06, base_z=0.20；RoofLocal 原点 (0, 0.68, 1.26)）。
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
from steampunk.primitives import add_spur_gear


def _slim_downspout(name: str, x: float, y: float, z0: float, z1: float, r: float, mat, clamp_mat, col, parent):
    """创建贴合墙角木筋的纤细红铜落水管与两个简洁卡箍。"""
    h = z1 - z0
    add_cyl(f"{name}_Pipe", r, r, h, 8, (x, y, z0 + h * 0.5), (0, 0, 0), mat, col, parent)
    for idx, f in enumerate([0.28, 0.72]):
        add_cyl(f"{name}_Clamp_{idx}", r * 1.38, r * 1.38, 0.028, 8, (x, y, z0 + h * f), (0, 0, 0), clamp_mat, col, parent)


def build_cottage_kit(mats: dict):
    col = ensure_collection("SP_CottageKit")
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20
    front_y = -D * 0.5

    # ==================== Variant A：嵌入式山墙钟 + 左前细铜落水管 + 左坡小铜烟帽 ====================
    wall_a = make_empty("SP_Cottage_Wall_A", (0, 0, 0), col)
    # 紧贴墙面的低矮嵌入式古铜钟盘（绝不凸出）
    clock_z = base_z + H - 0.10
    clock = make_empty("SP_Cottage_Clock", (0, front_y - 0.026, clock_z), col, wall_a)
    add_cyl("SP_Clock_Case", 0.165, 0.165, 0.036, 16, (0, 0.012, 0), (math.pi * 0.5, 0, 0), mats["bronze"], col, clock)
    add_torus("SP_Clock_Bezel", 0.162, 0.016, 16, 5, (0, -0.008, 0), (math.pi * 0.5, 0, 0), mats["brass"], col, clock)
    add_cyl("SP_Clock_Face", 0.148, 0.148, 0.010, 16, (0, -0.006, 0), (math.pi * 0.5, 0, 0), mats["clock_dial"], col, clock)
    add_beveled_box("SP_Clock_HandH", (0.014, 0.008, 0.072), (0, -0.015, 0.028), (0, 0.45, 0), mats["iron"], col, clock, bevel=0.0, segs=0)
    hand_m = make_empty("SP_Cottage_HandM", (0, -0.019, 0), col, clock)
    add_beveled_box("SP_Clock_HandM_Mesh", (0.010, 0.008, 0.105), (0, 0, 0.044), (0, 0, 0), mats["iron"], col, hand_m, bevel=0.0, segs=0)
    add_sphere("SP_Clock_Cap", 0.016, (0, -0.022, 0), (1, 0.6, 1), (0, 0, 0), mats["brass_bright"], col, clock, 6, 5)
    _slim_downspout("SP_CotA_Pipe_L", -W * 0.5 - 0.025, front_y - 0.022, base_z + 0.04, base_z + H + 0.02, 0.026, mats["copper"], mats["brass"], col, wall_a)

    roof_a = make_empty("SP_Cottage_Roof_A", (0, 0, 0), col)
    # 屋顶左屋脊小巧红铜通风烟帽（对齐 RoofLocal 原点 y=0.0，稳坐屋脊上方避开老虎窗与右烟囱）
    add_cyl("SP_CotA_Vent", 0.052, 0.052, 0.18, 10, (-0.54, 0.0, 0.99), (0, 0, 0), mats["copper"], col, roof_a)
    add_cyl("SP_CotA_VentCap", 0.095, 0.020, 0.055, 10, (-0.54, 0.0, 1.10), (0, 0, 0), mats["brass"], col, roof_a)

    # ==================== Variant B：细铜檐沟落水管 + 屋脊精致无字黄铜风向标 ====================
    wall_b = make_empty("SP_Cottage_Wall_B", (0, 0, 0), col)
    # 前檐纤细红铜檐沟
    add_beveled_box("SP_CotB_Gutter", (W + 0.18, 0.050, 0.036), (0, front_y - 0.045, base_z + H - 0.01), (0, 0, 0), mats["copper"], col, wall_b, bevel=0.004, segs=1)
    _slim_downspout("SP_CotB_Pipe_L", -W * 0.5 - 0.025, front_y - 0.022, base_z + 0.04, base_z + H - 0.02, 0.022, mats["copper"], mats["bronze"], col, wall_b)
    _slim_downspout("SP_CotB_Pipe_R", W * 0.5 + 0.025, front_y - 0.022, base_z + 0.04, base_z + H - 0.02, 0.022, mats["copper"], mats["bronze"], col, wall_b)

    roof_b = make_empty("SP_Cottage_Roof_B", (0, 0, 0), col)
    # 屋脊左侧精致无字黄铜风向标（对齐 RoofLocal 原点 y=0.0，稳坐屋脊上方零穿模）
    vane = make_empty("SP_CotB_Vane", (-0.42, 0.0, 0.91), col, roof_b)
    add_cyl("SP_Vane_Mast", 0.015, 0.012, 0.42, 6, (0, 0, 0.21), (0, 0, 0), mats["brass"], col, vane)
    add_cyl("SP_Vane_CrossX", 0.008, 0.008, 0.24, 5, (0, 0, 0.28), (0, math.pi * 0.5, 0), mats["bronze"], col, vane)
    add_cyl("SP_Vane_CrossY", 0.008, 0.008, 0.24, 5, (0, 0, 0.28), (math.pi * 0.5, 0, 0), mats["bronze"], col, vane)
    add_cyl("SP_Vane_Arrow", 0.009, 0.009, 0.30, 5, (0, 0, 0.36), (0, math.pi * 0.5, 0.35), mats["brass_bright"], col, vane)
    add_cyl("SP_Vane_Tip", 0.028, 0.004, 0.06, 6, (0.14, 0.05, 0.36), (0, math.pi * 0.5, 0.35), mats["brass_bright"], col, vane)
    add_sphere("SP_Vane_Finial", 0.024, (0, 0, 0.43), (1, 1, 1), (0, 0, 0), mats["brass_bright"], col, vane, 6, 5)

    # ==================== Variant C：檐下内嵌 3 枚微缩暗古铜齿轮 + 修长锥帽红铜烟囱 ====================
    wall_c = make_empty("SP_Cottage_Wall_C", (0, 0, 0), col)
    add_beveled_box("SP_CotC_EaveTrim", (W + 0.16, 0.042, 0.032), (0, front_y - 0.040, base_z + H - 0.01), (0, 0, 0), mats["copper"], col, wall_c, bevel=0.004, segs=1)
    # 紧贴前檐下方木梁内嵌的 3 枚微缩暗古铜齿轮（低厚度 thk=0.02，绝不外凸抢戏）
    gear_c_specs = [
        ("SP_Cottage_Gear_0", -0.46, base_z + H - 0.12, 0.095, 12, "bronze"),
        ("SP_Cottage_Gear_1", 0.0, base_z + H - 0.10, 0.075, 10, "brass"),
        ("SP_Cottage_Gear_2", 0.46, base_z + H - 0.12, 0.090, 11, "copper"),
    ]
    for gname, gx, gz, gr, teeth, mk in gear_c_specs:
        add_spur_gear(
            gname, gr, teeth, 0.020, 0.018, 4, 0.022,
            (gx, front_y - 0.022, gz), (math.pi * 0.5, 0, 0),
            mats[mk], mats["bronze"], col, wall_c, with_rivets=False,
        )

    roof_c = make_empty("SP_Cottage_Roof_C", (0, 0, 0), col)
    # 屋顶左屋脊修长锥帽红铜烟囱（对齐 RoofLocal 原点 y=0.0，避开右侧原砖烟囱与前坡老虎窗）
    add_cyl("SP_CotC_Flue", 0.068, 0.058, 0.40, 10, (-0.50, 0.0, 1.10), (0, 0, 0), mats["copper"], col, roof_c)
    add_torus("SP_CotC_FlueCollar", 0.074, 0.012, 12, 5, (-0.50, 0.0, 0.94), (0, 0, 0), mats["brass"], col, roof_c)
    add_cyl("SP_CotC_FlueCap", 0.115, 0.022, 0.075, 10, (-0.50, 0.0, 1.33), (0, 0, 0), mats["copper"], col, roof_c)

    return col
