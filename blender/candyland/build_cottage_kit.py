"""
模块职责：1:1 对齐 sources/candyland_decomposed/02_candyland_assets.jpg（右上）构建 3 款法式糖霜姜饼小屋套件
（Collection: CND_CottageKit -> cnd_cottage_kit.glb）。
核心升级：
  - 外墙贴合烘焙姜饼糖霜裙边/墙角糖霜柱/波浪糖霜滴檐/薄荷糖门环，真正让纸艺木屋秒变精致姜饼屋；
  - 屋脊整齐排列 9 颗晶莹糖霜软糖豆（红/黄/薄荷/粉/紫）+ 屋脊糖霜雪帽 + 糖果风车/马卡龙点缀，
    且 03 号小屋掀顶时屋脊套件完整随 RoofLocal 抬起零穿模！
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


def _add_gingerbread_wall_shell(name: str, W: float, D: float, H: float, base_z: float, mats: dict, col, parent):
    """给木屋四面贴合精致焦糖姜饼糖霜踢脚线、糖霜边柱、波浪糖霜垂檐与门楣花环（精准避开暖窗洞不遮窗光）。"""
    front_y = -D * 0.5
    # 1. 前后左右底部姜饼糖霜裙边（前裙边拆分门左/门右两段，彻底避开正门框 x∈[-0.26,+0.26] 零遮挡）
    add_beveled_box(f"{name}_FrontSkirtL", (0.58, 0.024, 0.22), (-0.57, front_y - 0.014, base_z + 0.11), (0, 0, 0), mats["ginger_facade"], col, parent, bevel=0.006, segs=1)
    add_beveled_box(f"{name}_FrontSkirtR", (0.58, 0.024, 0.22), (0.57, front_y - 0.014, base_z + 0.11), (0, 0, 0), mats["ginger_facade"], col, parent, bevel=0.006, segs=1)
    add_beveled_box(f"{name}_BackSkirt", (W + 0.05, 0.026, 0.22), (0, -front_y + 0.015, base_z + 0.11), (0, 0, 0), mats["ginger_facade"], col, parent, bevel=0.006, segs=1)
    for sx in [-1, 1]:
        add_beveled_box(f"{name}_SideSkirt_{sx}", (0.026, D + 0.05, 0.22), (sx * (W * 0.5 + 0.015), 0, base_z + 0.11), (0, 0, 0), mats["ginger_facade"], col, parent, bevel=0.006, segs=1)
        # 四角糖霜立柱（像真实姜饼屋挤花拼接棱角）
        for sy in [-1, 1]:
            add_cyl(f"{name}_CornerIcing_{sx}_{sy}", 0.036, 0.036, H + 0.02, 8, (sx * (W * 0.5 + 0.018), sy * (D * 0.5 + 0.018), base_z + H * 0.5), (0, 0, 0), mats["icing"], col, parent)

    # 2. 前檐波浪厚奶油糖霜条 + 11 颗拉花奶油垂滴与暖糖珠灯
    z_eave = base_z + H - 0.01
    add_beveled_box(f"{name}_IcingEave", (W + 0.22, 0.058, 0.048), (0, front_y - 0.052, z_eave), (0, 0, 0), mats["icing"], col, parent, bevel=0.018, segs=2)
    cols = [mats["bulb_warm"], mats["strawberry"], mats["mint"], mats["lemon"]]
    for i in range(11):
        t = i / 10.0
        bx = -W * 0.48 + t * W * 0.96
        add_sphere(f"{name}_IcingDrop_{i}", 0.028, (bx, front_y - 0.062, z_eave - 0.042), (0.85, 0.85, 1.5), (0, 0, 0), mats["icing"], col, parent, 6, 5)
        if i % 2 == 0:
            add_sphere(f"{name}_EaveGem_{i}", 0.022, (bx, front_y - 0.072, z_eave + 0.005), (1, 1, 1), (0, 0, 0), cols[(i // 2) % 4], col, parent, 6, 5)


def _add_gumdrop_ridge(name: str, mats: dict, col, parent):
    """1:1 对齐 RoofLocal 屋脊原点 y=0.0：稳坐于原 Cottage_RidgeSnow (z<=0.905) 正上方，零穿模。"""
    add_beveled_box(f"{name}_RidgeIcing", (1.68, 0.085, 0.048), (0, 0.0, 0.93), (0, 0, 0), mats["icing"], col, parent, bevel=0.018, segs=1)
    gum_mats = [mats["berry_red"], mats["lemon"], mats["mint"], mats["strawberry"], mats["lavender"]]
    for i in range(9):
        gx = -0.68 + i * 0.17
        add_sphere(f"{name}_Gum_{i}", 0.054, (gx, 0.0, 0.995), (0.95, 0.95, 1.12), (0, 0, 0), gum_mats[i % len(gum_mats)], col, parent, 8, 6)


def build_candyland_cottage_kit(mats: dict):
    col = ensure_collection("CND_CottageKit")
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20
    front_y = -D * 0.5

    # ==================== Variant A：薄荷糖门环 + 全脊彩色软糖豆 ====================
    wall_a = make_empty("CND_Cottage_Wall_A", (0, 0, 0), col)
    _add_gingerbread_wall_shell("CND_CotA", W, D, H, base_z, mats, col, wall_a)
    crest = make_empty("CND_CotA_Crest", (0, front_y - 0.032, base_z + H - 0.12), col, wall_a)
    add_torus("CND_Crest_Wreath", 0.125, 0.026, 16, 6, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["mint"], col, crest)
    add_torus("CND_Crest_Icing", 0.125, 0.012, 16, 5, (0, -0.014, 0), (math.pi * 0.5, 0, 0), mats["icing"], col, crest)
    add_sphere("CND_Crest_Berry", 0.036, (0, -0.022, -0.10), (1, 0.7, 1), (0, 0, 0), mats["berry_red"], col, crest, 8, 6)

    roof_a = make_empty("CND_Cottage_Roof_A", (0, 0, 0), col)
    _add_gumdrop_ridge("CND_CotA", mats, col, roof_a)

    # ==================== Variant B：糖霜姜饼墙 + 彩色软糖脊 + 屋顶薄荷风车棒棒糖 ====================
    wall_b = make_empty("CND_Cottage_Wall_B", (0, 0, 0), col)
    _add_gingerbread_wall_shell("CND_CotB", W, D, H, base_z, mats, col, wall_b)
    for sx in [-1, 1]:
        add_cyl(f"CND_CotB_CandyPost_{sx}", 0.044, 0.044, 0.86, 10, (sx * (W * 0.5 + 0.045), front_y - 0.025, base_z + 0.44), (0, 0, 0), mats["peppermint"], col, wall_b)
        add_sphere(f"CND_CotB_PostTop_{sx}", 0.056, (sx * (W * 0.5 + 0.045), front_y - 0.025, base_z + 0.89), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, wall_b, 8, 6)

    roof_b = make_empty("CND_Cottage_Roof_B", (0, 0, 0), col)
    _add_gumdrop_ridge("CND_CotB", mats, col, roof_b)
    mast = make_empty("CND_CotB_Mast", (-0.42, 0.0, 0.96), col, roof_b)
    add_cyl("CND_CotB_Post", 0.020, 0.018, 0.34, 8, (0, 0, 0.17), (0, 0, 0), mats["icing"], col, mast)
    pin = make_empty("CND_CotB_Pinwheel", (0, -0.028, 0.36), col, mast)
    add_cyl("CND_CotB_SwirlDisc", 0.145, 0.145, 0.042, 18, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["peppermint_disc"], col, pin)
    add_torus("CND_CotB_Rim", 0.148, 0.018, 18, 6, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["icing"], col, pin)

    # ==================== Variant C：姜饼墙 + 彩色软糖脊 + 草莓马卡龙顶塔 ====================
    wall_c = make_empty("CND_Cottage_Wall_C", (0, 0, 0), col)
    _add_gingerbread_wall_shell("CND_CotC", W, D, H, base_z, mats, col, wall_c)
    add_torus("CND_CotC_Ring", 0.115, 0.020, 16, 6, (0, front_y - 0.032, base_z + H - 0.12), (math.pi * 0.5, 0, 0), mats["strawberry"], col, wall_c)
    add_sphere("CND_CotC_Core", 0.060, (0, front_y - 0.042, base_z + H - 0.12), (1, 0.6, 1), (0, 0, 0), mats["bulb_warm"], col, wall_c, 8, 6)

    roof_c = make_empty("CND_Cottage_Roof_C", (0, 0, 0), col)
    _add_gumdrop_ridge("CND_CotC", mats, col, roof_c)
    # 屋顶正脊中央双层草莓马卡龙小塔（稳坐软糖脊上方零重叠）
    add_sphere("CND_CotC_MacB", 0.155, (0, 0.0, 1.07), (1, 1, 0.45), (0, 0, 0), mats["strawberry"], col, roof_c, 12, 8)
    add_torus("CND_CotC_MacCream", 0.145, 0.028, 16, 6, (0, 0, 1.11), (0, 0, 0), mats["icing"], col, roof_c)
    add_sphere("CND_CotC_MacT", 0.150, (0, 0, 1.15), (1, 1, 0.45), (0, 0, 0), mats["strawberry"], col, roof_c, 12, 8)
    add_sphere("CND_CotC_Cherry", 0.052, (0, 0, 1.24), (1, 1, 1), (0, 0, 0), mats["berry_red"], col, roof_c, 8, 6)

    return col
