"""
模块职责：1:1 对齐 sources/inkwinter_decomposed/02_inkwinter_assets.jpg（右上）构建 3 款东方瑞雪飞檐亭阁小屋套件
（Collection: INK_CottageKit -> ink_cottage_kit.glb）。
核心升级：
  - 为每栋小屋屋顶装配黛青琉璃瓦坡顶壳 + 四角鎏金翘起飞檐（飞檐翘角）+ 鎏金正脊吻兽，
    让原版北欧木屋在切换至水墨雪韵时真正蜕变为故宫/江南瑞雪亭阁！
  - 墙面配朱砂漆立柱、汉白玉柱础、朱砂鎏金门楣匾额与檐角垂挂的一对暖光红绸宫灯。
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


def _add_chinese_eaves_and_pillars(name: str, W: float, D: float, H: float, base_z: float, mats: dict, col, parent):
    """朱砂漆额枋横梁、四角朱砂柱+白玉柱础、檐角双挂发光红宫灯与鎏金匾额。"""
    front_y = -D * 0.5
    z_eave = base_z + H - 0.01
    # 四角朱砂漆立柱与白玉石柱础
    for sx in [-1, 1]:
        for sy in [-1, 1]:
            px = sx * (W * 0.5 + 0.022)
            py = sy * (D * 0.5 + 0.022)
            add_cyl(f"{name}_Pillar_{sx}_{sy}", 0.036, 0.036, H, 8, (px, py, base_z + H * 0.5), (0, 0, 0), mats["vermilion"], col, parent)
            add_cyl(f"{name}_Base_{sx}_{sy}", 0.056, 0.044, 0.08, 8, (px, py, base_z + 0.04), (0, 0, 0), mats["jade_white"], col, parent)
    # 前檐朱砂额枋 + 鎏金雕线
    add_beveled_box(f"{name}_Beam", (W + 0.28, 0.052, 0.042), (0, front_y - 0.052, z_eave), (0, 0, 0), mats["vermilion_dark"], col, parent, bevel=0.008, segs=1)
    add_beveled_box(f"{name}_GoldLine", (W + 0.30, 0.056, 0.016), (0, front_y - 0.054, z_eave - 0.022), (0, 0, 0), mats["gold"], col, parent, bevel=0.003, segs=1)
    # 门楣鎏金朱砂牌匾
    add_beveled_box(f"{name}_PlaqueGold", (0.48, 0.028, 0.18), (0, front_y - 0.028, base_z + H - 0.13), (0, 0, 0), mats["gold"], col, parent, bevel=0.008, segs=1)
    add_beveled_box(f"{name}_Plaque", (0.42, 0.036, 0.135), (0, front_y - 0.034, base_z + H - 0.13), (0, 0, 0), mats["vermilion"], col, parent, bevel=0.006, segs=1)
    # 左右前檐角对称悬挂大号暖光红绸宫灯（对齐 02_inkwinter_assets.jpg 右上）
    for idx, lx in enumerate([-W * 0.48, W * 0.48]):
        add_cyl(f"{name}_Cord_{idx}", 0.007, 0.007, 0.08, 5, (lx, front_y - 0.075, z_eave - 0.045), (0, 0, 0), mats["gold"], col, parent)
        add_sphere(f"{name}_Lantern_{idx}", 0.078, (lx, front_y - 0.075, z_eave - 0.155), (1.0, 1.0, 1.18), (0, 0, 0), mats["lantern_glow"], col, parent, 10, 8)
        add_torus(f"{name}_LanCapT_{idx}", 0.052, 0.012, 12, 5, (lx, front_y - 0.075, z_eave - 0.085), (0, 0, 0), mats["gold"], col, parent)
        add_torus(f"{name}_LanCapB_{idx}", 0.048, 0.011, 12, 5, (lx, front_y - 0.075, z_eave - 0.225), (0, 0, 0), mats["gold"], col, parent)
        add_cyl(f"{name}_LanTassel_{idx}", 0.010, 0.020, 0.08, 6, (lx, front_y - 0.075, z_eave - 0.275), (0, 0, 0), mats["vermilion"], col, parent)


def _add_flying_eave_roof_shell(name: str, mats: dict, col, parent):
    """1:1 精准贴合 hero_cottage.glb Cottage_RoofLocal 原点(屋脊中心 y=0)：
    运行时会平滑收隐原纸艺屋顶瓦片/雪坡/老虎窗，由本水墨黛青琉璃瓦飞檐顶干净独占；
    同时后坡精确避让右侧烟囱(x∈[0.34,0.70], y∈[0.04,0.40])，实现 0 重叠、0 穿模！"""
    # 前坡完整黛青琉璃瓦坡壳（斜坡倾角 0.70 rad，完整遮盖屋顶前坡）
    add_beveled_box(f"{name}_TileFront", (2.14, 1.22, 0.046), (0, -0.46, 0.45), (0.70, 0, 0), mats["canopy_tile"], col, parent, bevel=0.012, segs=1)
    # 后坡拆分为左主坡 + 右边坡 + 烟囱下方檐条，精准给原红砖烟囱预留干净烟道开口（0 穿插！）
    add_beveled_box(f"{name}_TileBackL", (1.40, 1.22, 0.046), (-0.37, 0.46, 0.45), (-0.70, 0, 0), mats["canopy_tile"], col, parent, bevel=0.012, segs=1)
    add_beveled_box(f"{name}_TileBackR", (0.36, 1.22, 0.046), (0.89, 0.46, 0.45), (-0.70, 0, 0), mats["canopy_tile"], col, parent, bevel=0.012, segs=1)
    add_beveled_box(f"{name}_TileBackLow", (0.38, 0.56, 0.046), (0.52, 0.70, 0.24), (-0.70, 0, 0), mats["canopy_tile"], col, parent, bevel=0.010, segs=1)
    # 屋脊正脊黛青脊瓦 + 鎏金脊线 + 两端翘尾金吻兽（精确居中于 y=0.0 屋脊正上方）
    add_beveled_box(f"{name}_Ridge", (2.16, 0.11, 0.12), (0, 0.0, 0.87), (0, 0, 0), mats["ink_roof"], col, parent, bevel=0.018, segs=1)
    add_beveled_box(f"{name}_RidgeGold", (2.18, 0.12, 0.028), (0, 0.0, 0.94), (0, 0, 0), mats["gold"], col, parent, bevel=0.006, segs=1)
    for sx in [-1, 1]:
        add_beveled_box(f"{name}_Chiwen_{sx}", (0.12, 0.095, 0.20), (sx * 1.03, 0.0, 1.01), (0, sx * 0.28, 0), mats["gold"], col, parent, bevel=0.024, segs=1)
        # 四角优雅上翘飞檐（与黛青瓦壳四角 x=±1.07, y=±0.93 无缝衔接，零悬空缝隙）
        for sy, ey in [(-1, -0.89), (1, 0.89)]:
            add_beveled_box(
                f"{name}_FlyEave_{sx}_{sy}", (0.28, 0.24, 0.036),
                (sx * 1.04, ey, 0.085), (sy * -0.40, sx * 0.40, 0),
                mats["ink_roof"], col, parent, bevel=0.010, segs=1,
            )
            add_beveled_box(
                f"{name}_FlyTip_{sx}_{sy}", (0.14, 0.12, 0.026),
                (sx * 1.15, ey + sy * 0.08, 0.145), (sy * -0.54, sx * 0.54, 0),
                mats["gold"], col, parent, bevel=0.008, segs=1,
            )


def build_inkwinter_cottage_kit(mats: dict):
    col = ensure_collection("INK_CottageKit")
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20

    # Variant A：标准瑞雪飞檐庭院亭阁 + 屋脊青瓷宝瓶
    wall_a = make_empty("INK_Cottage_Wall_A", (0, 0, 0), col)
    _add_chinese_eaves_and_pillars("INK_CotA", W, D, H, base_z, mats, col, wall_a)
    roof_a = make_empty("INK_Cottage_Roof_A", (0, 0, 0), col)
    _add_flying_eave_roof_shell("INK_CotA", mats, col, roof_a)
    add_cyl("INK_CotA_Vase", 0.08, 0.05, 0.12, 10, (0, 0.0, 1.01), (0, 0, 0), mats["celadon"], col, roof_a)
    add_sphere("INK_CotA_VaseGold", 0.068, (0, 0.0, 1.11), (1, 1, 1.25), (0, 0, 0), mats["gold"], col, roof_a, 8, 6)

    # Variant B：飞檐亭阁 + 屋脊旋转鎏金祥云风轮
    wall_b = make_empty("INK_Cottage_Wall_B", (0, 0, 0), col)
    _add_chinese_eaves_and_pillars("INK_CotB", W, D, H, base_z, mats, col, wall_b)
    roof_b = make_empty("INK_Cottage_Roof_B", (0, 0, 0), col)
    _add_flying_eave_roof_shell("INK_CotB", mats, col, roof_b)
    mast = make_empty("INK_CotB_Mast", (0.0, 0.0, 0.94), col, roof_b)
    add_cyl("INK_CotB_Post", 0.022, 0.016, 0.30, 8, (0, 0, 0.15), (0, 0, 0), mats["gold"], col, mast)
    vane = make_empty("INK_CotB_CloudVane", (0, 0, 0.36), col, mast)
    add_torus("INK_CotB_VaneRing0", 0.145, 0.014, 20, 5, (0, 0, 0), (0.40, 0.20, 0), mats["gold"], col, vane)
    add_torus("INK_CotB_VaneRing1", 0.110, 0.012, 18, 5, (0, 0, 0), (-0.42, 0.25, 0), mats["celadon_light"], col, vane)
    add_sphere("INK_CotB_Core", 0.056, (0, 0, 0), (1, 1, 1), (0, 0, 0), mats["lantern_glow"], col, vane, 8, 6)

    # Variant C：飞檐亭阁 + 重檐小阁顶
    wall_c = make_empty("INK_Cottage_Wall_C", (0, 0, 0), col)
    _add_chinese_eaves_and_pillars("INK_CotC", W, D, H, base_z, mats, col, wall_c)
    roof_c = make_empty("INK_Cottage_Roof_C", (0, 0, 0), col)
    _add_flying_eave_roof_shell("INK_CotC", mats, col, roof_c)
    add_cyl("INK_CotC_PavBase", 0.22, 0.22, 0.16, 6, (0, 0.0, 1.02), (0, 0, 0), mats["vermilion"], col, roof_c)
    add_cyl("INK_CotC_PavRoof", 0.34, 0.05, 0.22, 6, (0, 0.0, 1.21), (0, 0, 0), mats["ink_roof"], col, roof_c)
    add_torus("INK_CotC_PavEave", 0.33, 0.018, 12, 5, (0, 0.0, 1.11), (0, 0, 0), mats["gold"], col, roof_c)
    add_sphere("INK_CotC_PavTop", 0.058, (0, 0.0, 1.36), (1, 1, 1.3), (0, 0, 0), mats["gold"], col, roof_c, 8, 6)

    return col
