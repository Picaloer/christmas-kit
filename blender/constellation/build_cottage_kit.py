"""
模块职责：组件化构建 3 款差异化暖心小屋星空天文台套件（Collection: ZOD_CottageKit -> zod_cottage_kit.glb）。
严格对齐 sources/constellation_decomposed/03_constellation_cottages_market.jpg，
复用 primitives.py 中的 add_observatory_dome（古铜×孔雀青拼瓣穹顶 + 多级黄铜折射望远镜）与 add_faceted_octa_star。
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
from constellation.primitives import add_observatory_dome, add_faceted_octa_star


def _add_eave_lights(name: str, W: float, front_y: float, z: float, mats: dict, col, parent):
    """在前檐下方添加细金边与 9 颗暖白星光珠灯。"""
    add_beveled_box(f"{name}_Trim", (W + 0.18, 0.036, 0.028), (0, front_y - 0.044, z), (0, 0, 0), mats["gold"], col, parent, bevel=0.004, segs=1)
    for i in range(9):
        t = i / 8.0
        bx = -W * 0.45 + t * W * 0.90
        add_sphere(f"{name}_Bulb_{i}", 0.022, (bx, front_y - 0.056, z - 0.036), (1, 1, 1), (0, 0, 0), mats["bulb_warm"], col, parent, 6, 5)


def build_constellation_cottage_kit(mats: dict):
    col = ensure_collection("ZOD_CottageKit")
    W, D, H = 1.72, 1.36, 1.06
    base_z = 0.20
    front_y = -D * 0.5

    # ==================== Variant A：古铜×孔雀青拼瓣天文穹顶 + 山墙八芒星徽 ====================
    wall_a = make_empty("ZOD_Cottage_Wall_A", (0, 0, 0), col)
    _add_eave_lights("ZOD_CotA_Eave", W, front_y, base_z + H - 0.01, mats, col, wall_a)
    crest = make_empty("ZOD_CotA_Crest", (0, front_y - 0.026, base_z + H - 0.11), col, wall_a)
    add_cyl("ZOD_Crest_Disc", 0.135, 0.135, 0.026, 16, (0, 0.008, 0), (math.pi * 0.5, 0, 0), mats["teal_enamel"], col, crest)
    add_torus("ZOD_Crest_Ring", 0.138, 0.014, 16, 5, (0, -0.008, 0), (math.pi * 0.5, 0, 0), mats["gold"], col, crest)
    add_faceted_octa_star("ZOD_Crest_Star", 0.088, loc=(0, -0.022, 0), mat=mats["star_glow"], col=col, parent=crest, points=8)

    roof_a = make_empty("ZOD_Cottage_Roof_A", (0, 0, 0), col)
    # 稳坐屋脊左侧安全位（y=0.0, z=0.91），彻底避开中央老虎窗(x∈[-0.26,0.26])与右侧烟囱(x∈[0.35,0.69])
    add_observatory_dome("ZOD_CotA_Dome", (-0.52, 0.0, 0.91), 0.76, mats, col, roof_a)

    # ==================== Variant B：屋脊旋转双环黄铜浑天仪 + 墙角八芒星灯 ====================
    wall_b = make_empty("ZOD_Cottage_Wall_B", (0, 0, 0), col)
    _add_eave_lights("ZOD_CotB_Eave", W, front_y, base_z + H - 0.01, mats, col, wall_b)
    for sx in [-1, 1]:
        add_faceted_octa_star(
            f"ZOD_CotB_CornerStar_{sx}", 0.078,
            loc=(sx * (W * 0.5 + 0.048), front_y - 0.045, base_z + H - 0.10),
            mat=mats["star_glow"], col=col, parent=wall_b, points=8,
        )

    roof_b = make_empty("ZOD_Cottage_Roof_B", (0, 0, 0), col)
    mast = make_empty("ZOD_CotB_Astrolabe", (-0.36, 0.0, 0.91), col, roof_b)
    add_cyl("ZOD_Mast_Post", 0.018, 0.014, 0.36, 8, (0, 0, 0.18), (0, 0, 0), mats["gold"], col, mast)
    orb = make_empty("ZOD_OrbitRing_CotB", (0, 0, 0.44), col, mast)
    add_torus("ZOD_CotB_Ring0", 0.145, 0.012, 20, 5, (0, 0, 0), (0.45, 0.25, 0), mats["gold"], col, orb)
    add_torus("ZOD_CotB_Ring1", 0.112, 0.010, 18, 5, (0, 0, 0), (-0.5, 0.3, 0), mats["cyan_glow"], col, orb)
    add_faceted_octa_star("ZOD_CotB_Core", 0.072, mat=mats["star_glow"], col=col, parent=orb, points=8)

    # ==================== Variant C：小天文台穹顶 + 山墙星环 ====================
    wall_c = make_empty("ZOD_Cottage_Wall_C", (0, 0, 0), col)
    _add_eave_lights("ZOD_CotC_Eave", W, front_y, base_z + H - 0.01, mats, col, wall_c)
    add_torus("ZOD_CotC_StarRing", 0.115, 0.012, 16, 5, (0, front_y - 0.032, base_z + H - 0.11), (math.pi * 0.5, 0, 0), mats["gold"], col, wall_c)
    add_faceted_octa_star("ZOD_CotC_StarCore", 0.068, loc=(0, front_y - 0.042, base_z + H - 0.11), mat=mats["cyan_glow"], col=col, parent=wall_c, points=8)

    roof_c = make_empty("ZOD_Cottage_Roof_C", (0, 0, 0), col)
    add_observatory_dome("ZOD_CotC_Dome", (-0.44, 0.0, 0.91), 0.68, mats, col, roof_c)

    return col
