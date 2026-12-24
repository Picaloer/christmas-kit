"""
模块职责：1:1 对齐 sources/aurora_master_ref.jpg 构建 3 款北欧冰宫水晶小屋套件
（Collection: AUR_CottageKit -> aur_cottage_kit.glb）。
视觉特点：
  - 保留原小屋温暖琥珀门窗完全透亮不遮挡；
  - 墙角包裹精致的拉丝铂银立柱与切面冰晶基石，屋檐下垂挂一整排晶莹参差的水晶冰棱垂檐（icicle eaves）；
  - 屋顶覆雪白冰霜坡壳 + 铂银水晶正脊 + 3 款差异化屋顶冰晶尖塔 / 旋转银丝雪花风向标（AUR_CotB_SnowVane）/ 冰晶小阁楼，
    全部屋顶配件挂载在 RoofLocal 节点下，随 03 号小屋掀顶动画完美联动！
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


def _add_ice_pillars_and_icicles(name: str, W: float, D: float, H: float, base_z: float, mats: dict, col, parent):
    """四角铂银冰晶柱 + 前檐水晶垂挂冰棱列 + 门楣冰晶雪花纹饰（绝不遮挡窗户）。"""
    front_y = -D * 0.5
    z_eave = base_z + H - 0.01

    # 四角切面冰晶与拉丝铂银包角柱
    for sx in [-1, 1]:
        for sy in [-1, 1]:
            px = sx * (W * 0.5 + 0.022)
            py = sy * (D * 0.5 + 0.022)
            add_cyl(f"{name}_Pillar_{sx}_{sy}", 0.038, 0.034, H, 6, (px, py, base_z + H * 0.5), (0, 0, 0), mats["crystal_ice"], col, parent)
            add_cyl(f"{name}_Base_{sx}_{sy}", 0.056, 0.046, 0.09, 6, (px, py, base_z + 0.045), (0, 0, 0), mats["silver_bright"], col, parent)
            add_cyl(f"{name}_Cap_{sx}_{sy}", 0.048, 0.056, 0.06, 6, (px, py, base_z + H - 0.03), (0, 0, 0), mats["silver_bright"], col, parent)

    # 前檐拉丝银横梁 + 11 根参差晶莹垂挂冰棱（1:1 还原参考图屋檐冰柱边）
    add_beveled_box(f"{name}_Beam", (W + 0.24, 0.048, 0.038), (0, front_y - 0.048, z_eave), (0, 0, 0), mats["silver_bright"], col, parent, bevel=0.008, segs=1)
    icicle_count = 11
    for i in range(icicle_count):
        u = (i / float(icicle_count - 1)) - 0.5
        ix = u * (W + 0.10)
        # 两端略长、中间略短避开正门檐口，参差自然
        edge_bias = 0.04 + 0.07 * (abs(u) * 2.0)
        alt_len = 0.16 + edge_bias + (0.045 if i % 2 == 0 else -0.025)
        add_cyl(
            f"{name}_Icicle_{i}", 0.004, 0.026, alt_len, 5,
            (ix, front_y - 0.060, z_eave - 0.015 - alt_len * 0.5),
            (0, 0, 0), mats["crystal_glass"] if i % 2 == 0 else mats["crystal_ice"], col, parent,
        )

    # 左右墙角挂一盏暖光水晶银丝壁灯（位于窗户最外侧，零遮挡）
    for idx, lx in enumerate([-W * 0.48, W * 0.48]):
        add_cyl(f"{name}_Cord_{idx}", 0.006, 0.006, 0.06, 5, (lx, front_y - 0.072, z_eave - 0.035), (0, 0, 0), mats["silver_bright"], col, parent)
        add_cyl(f"{name}_LampGlow_{idx}", 0.044, 0.038, 0.11, 6, (lx, front_y - 0.072, z_eave - 0.115), (0, 0, 0), mats["bulb_warm"], col, parent)
        add_cyl(f"{name}_LampCap_{idx}", 0.056, 0.020, 0.036, 6, (lx, front_y - 0.072, z_eave - 0.052), (0, 0, 0), mats["silver_bright"], col, parent)


def _add_frost_crystal_roof_shell(name: str, mats: dict, col, parent):
    """厚霜雪顶薄壳 + 铂银水晶正脊 + 四角垂檐冰晶（精确对齐 RoofLocal 原点 y=0.0 屋脊中心，完整随 RoofLocal 掀开）。"""
    add_beveled_box(f"{name}_SnowFront", (2.14, 1.18, 0.046), (0, -0.46, 0.49), (0.70, 0, 0), mats["frost_snow"], col, parent, bevel=0.016, segs=1)
    add_beveled_box(f"{name}_SnowBack", (2.14, 1.18, 0.046), (0, 0.46, 0.49), (-0.70, 0, 0), mats["frost_snow"], col, parent, bevel=0.016, segs=1)
    # 铂银屋脊与两端切面水晶脊饰（严格居中于 y=0.0 屋脊线）
    add_beveled_box(f"{name}_Ridge", (2.14, 0.095, 0.095), (0, 0.0, 0.88), (0, 0, 0), mats["silver_bright"], col, parent, bevel=0.018, segs=1)
    for sx in [-1, 1]:
        add_cyl(f"{name}_RidgeCrystal_{sx}", 0.048, 0.008, 0.22, 6, (sx * 1.00, 0.0, 1.01), (0, sx * 0.18, 0), mats["crystal_ice"], col, parent)
        # 屋檐四角银色冰霜滚边
        for sy, ey in [(-1, -0.88), (1, 0.88)]:
            add_beveled_box(
                f"{name}_EaveTrim_{sx}_{sy}", (0.20, 0.14, 0.032),
                (sx * 1.06, ey, 0.14), (sy * -0.32, sx * 0.22, 0),
                mats["crystal_ice"], col, parent, bevel=0.008, segs=1,
            )


def build_aurora_cottage_kit(mats: dict):
    col = ensure_collection("AUR_CottageKit")
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20

    # Variant A：标准北欧冰宫小屋 + 屋脊切面水晶尖塔
    wall_a = make_empty("AUR_Cottage_Wall_A", (0, 0, 0), col)
    _add_ice_pillars_and_icicles("AUR_CotA", W, D, H, base_z, mats, col, wall_a)
    roof_a = make_empty("AUR_Cottage_Roof_A", (0, 0, 0), col)
    _add_frost_crystal_roof_shell("AUR_CotA", mats, col, roof_a)
    add_cyl("AUR_CotA_SpireBase", 0.09, 0.06, 0.10, 6, (0, 0.0, 0.98), (0, 0, 0), mats["silver_bright"], col, roof_a)
    add_cyl("AUR_CotA_Spire", 0.068, 0.006, 0.34, 6, (0, 0.0, 1.20), (0, 0, 0), mats["crystal_glass"], col, roof_a)

    # Variant B：冰宫小屋 + 屋脊旋转银丝冰晶雪花风向标（AUR_CotB_SnowVane）
    wall_b = make_empty("AUR_Cottage_Wall_B", (0, 0, 0), col)
    _add_ice_pillars_and_icicles("AUR_CotB", W, D, H, base_z, mats, col, wall_b)
    roof_b = make_empty("AUR_Cottage_Roof_B", (0, 0, 0), col)
    _add_frost_crystal_roof_shell("AUR_CotB", mats, col, roof_b)
    mast = make_empty("AUR_CotB_Mast", (0.0, 0.0, 0.94), col, roof_b)
    add_cyl("AUR_CotB_Post", 0.020, 0.014, 0.30, 8, (0, 0, 0.15), (0, 0, 0), mats["silver_bright"], col, mast)
    vane = make_empty("AUR_CotB_SnowVane", (0, 0, 0.36), col, mast)
    add_torus("AUR_CotB_Ring0", 0.145, 0.013, 20, 5, (0, 0, 0), (0.35, 0.20, 0), mats["silver_bright"], col, vane)
    for k in range(3):
        a = (k / 3.0) * math.pi
        add_beveled_box(f"AUR_CotB_Ray_{k}", (0.24, 0.016, 0.016), (0, 0, 0), (0, a, 0), mats["crystal_ice"], col, vane, bevel=0.003, segs=1)
    add_sphere("AUR_CotB_Core", 0.048, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["cyan_glow"], col, vane, 8, 6)

    # Variant C：冰宫小屋 + 屋脊六角冰晶小亭穹
    wall_c = make_empty("AUR_Cottage_Wall_C", (0, 0, 0), col)
    _add_ice_pillars_and_icicles("AUR_CotC", W, D, H, base_z, mats, col, wall_c)
    roof_c = make_empty("AUR_Cottage_Roof_C", (0, 0, 0), col)
    _add_frost_crystal_roof_shell("AUR_CotC", mats, col, roof_c)
    add_cyl("AUR_CotC_Cupola", 0.19, 0.19, 0.18, 6, (0, 0.0, 1.02), (0, 0, 0), mats["window_glow"], col, roof_c)
    add_cyl("AUR_CotC_CupRoof", 0.28, 0.02, 0.28, 6, (0, 0.0, 1.25), (0, 0, 0), mats["crystal_glass"], col, roof_c)
    add_torus("AUR_CotC_CupTrim", 0.26, 0.016, 12, 5, (0, 0.0, 1.12), (0, 0, 0), mats["silver_bright"], col, roof_c)
    add_sphere("AUR_CotC_CupTip", 0.044, (0, 0.0, 1.41), (1, 1, 1.3), (0, 0, 0), mats["silver_bright"], col, roof_c, 8, 6)

    return col
