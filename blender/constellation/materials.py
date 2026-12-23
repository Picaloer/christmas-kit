"""
模块职责：星空星座主题（Constellation / Zodiac）专属无损高清程序化贴图与丝滑 PBR 材质库。
严格对齐 4 张已确认设计草稿（sources/constellation_decomposed/01..04_*.jpg）：
  - 圣诞树螺旋带：深孔雀青底（#16444b）+ 香槟金立体双轨 + 1:1 等弧长无损 4096×256 PNG
  - 树底十二宫星盘：温润象牙瓷釉 + 72 格精密外度盘 + 深影亮金三层描边符号（2048×2048 无损 PNG）
  - 列车/木马：午夜蓝烤漆（#152842）+ 暗金星图连线无损 PNG（彻底消除 JPEG 压缩糊边）
  - 金属/瓷釉一律使用纯净零噪点丝滑 PBR，依靠 Cycles 暖冷双色 HDRI 与精确粗糙度塑形。
"""
import math
import numpy as np
from common_materials import (
    _clamp_u8,
    make_packed_image,
    make_textured_material,
    make_solid_material,
)


def _draw_segment(canvas: np.ndarray, x0: float, y0: float, x1: float, y1: float, color, width: float):
    """抗锯齿线段绘制（浮点画布精确覆盖）。"""
    h, w, _ = canvas.shape
    pad = int(math.ceil(width + 2))
    ix0 = max(0, int(math.floor(min(x0, x1))) - pad)
    ix1 = min(w - 1, int(math.ceil(max(x0, x1))) + pad)
    iy0 = max(0, int(math.floor(min(y0, y1))) - pad)
    iy1 = min(h - 1, int(math.ceil(max(y0, y1))) + pad)
    if ix1 < ix0 or iy1 < iy0:
        return
    yy, xx = np.mgrid[iy0:iy1 + 1, ix0:ix1 + 1]
    vx, vy = x1 - x0, y1 - y0
    denom = vx * vx + vy * vy + 1e-8
    t = np.clip(((xx - x0) * vx + (yy - y0) * vy) / denom, 0.0, 1.0)
    dist = np.hypot(xx - (x0 + t * vx), yy - (y0 + t * vy))
    alpha = np.clip(1.0 - (dist - width * 0.5) / 1.25, 0.0, 1.0)
    for c in range(3):
        canvas[iy0:iy1 + 1, ix0:ix1 + 1, c] = (
            canvas[iy0:iy1 + 1, ix0:ix1 + 1, c] * (1.0 - alpha) + color[c] * alpha
        )


def _draw_dot(canvas: np.ndarray, cx: float, cy: float, radius: float, color):
    h, w, _ = canvas.shape
    pad = int(math.ceil(radius + 2))
    ix0 = max(0, int(math.floor(cx)) - pad)
    ix1 = min(w - 1, int(math.ceil(cx)) + pad)
    iy0 = max(0, int(math.floor(cy)) - pad)
    iy1 = min(h - 1, int(math.ceil(cy)) + pad)
    if ix1 < ix0 or iy1 < iy0:
        return
    yy, xx = np.mgrid[iy0:iy1 + 1, ix0:ix1 + 1]
    dist = np.hypot(xx - cx, yy - cy)
    alpha = np.clip(1.0 - (dist - radius) / 1.2, 0.0, 1.0)
    for c in range(3):
        canvas[iy0:iy1 + 1, ix0:ix1 + 1, c] = (
            canvas[iy0:iy1 + 1, ix0:ix1 + 1, c] * (1.0 - alpha) + color[c] * alpha
        )


def _draw_sparkle(canvas: np.ndarray, cx: float, cy: float, size: float, color):
    _draw_segment(canvas, cx - size, cy, cx + size, cy, color, max(1.8, size * 0.16))
    _draw_segment(canvas, cx, cy - size, cx, cy + size, color, max(1.8, size * 0.16))
    _draw_dot(canvas, cx, cy, max(2.2, size * 0.24), color)


# 12 组清晰几何十二宫符号笔画（严格 1:1 归一化坐标 [-1, 1]）
_ZODIAC_GLYPHS = [
    # Aries ♈
    [[(-0.55, 0.25), (-0.30, 0.65), (0.0, 0.20), (0.0, -0.65)], [(0.0, 0.20), (0.30, 0.65), (0.55, 0.25)]],
    # Taurus ♉
    [[(-0.55, 0.60), (0.0, 0.25), (0.55, 0.60)], [(-0.35, -0.25), (0.0, -0.60), (0.35, -0.25), (0.0, 0.12), (-0.35, -0.25)]],
    # Gemini ♊
    [[(-0.50, 0.60), (0.50, 0.60)], [(-0.50, -0.60), (0.50, -0.60)], [(-0.22, -0.60), (-0.22, 0.60)], [(0.22, -0.60), (0.22, 0.60)]],
    # Cancer ♋
    [[(-0.55, 0.25), (0.15, 0.25), (0.45, 0.45)], [(0.55, -0.25), (-0.15, -0.25), (-0.45, -0.45)], [(-0.35, 0.25), (-0.55, 0.45)]],
    # Leo ♌
    [[(-0.45, -0.35), (-0.45, 0.10), (-0.10, 0.50), (0.25, 0.40), (0.30, -0.10), (0.55, -0.45)]],
    # Virgo ♍
    [[(-0.50, -0.45), (-0.50, 0.45), (-0.15, 0.45), (-0.15, -0.45)], [(-0.15, 0.45), (0.20, 0.45), (0.20, -0.55), (0.55, -0.15)]],
    # Libra ♎
    [[(-0.55, -0.45), (0.55, -0.45)], [(-0.55, -0.08), (-0.25, -0.08), (0.0, 0.45), (0.25, -0.08), (0.55, -0.08)]],
    # Scorpio ♏
    [[(-0.50, -0.40), (-0.50, 0.45), (-0.15, 0.45), (-0.15, -0.40)], [(-0.15, 0.45), (0.20, 0.45), (0.20, -0.40), (0.55, -0.15)]],
    # Sagittarius ♐
    [[(-0.50, -0.50), (0.50, 0.50)], [(0.15, 0.50), (0.50, 0.50), (0.50, 0.15)], [(-0.35, 0.05), (0.05, -0.35)]],
    # Capricorn ♑
    [[(-0.50, 0.40), (-0.25, -0.40), (0.05, 0.35), (0.40, 0.30), (0.55, -0.20), (0.30, -0.55)]],
    # Aquarius ♒
    [[(-0.55, 0.25), (-0.25, 0.45), (0.0, 0.15), (0.25, 0.45), (0.55, 0.25)], [(-0.55, -0.25), (-0.25, -0.05), (0.0, -0.35), (0.25, -0.05), (0.55, -0.25)]],
    # Pisces ♓
    [[(-0.40, 0.60), (-0.18, 0.0), (-0.40, -0.60)], [(0.40, 0.60), (0.18, 0.0), (0.40, -0.60)], [(-0.55, 0.0), (0.55, 0.0)]],
]


def _draw_glyph(canvas: np.ndarray, idx: int, cx: float, cy: float, size: float, angle: float, color, width: float):
    ca, sa = math.cos(angle), math.sin(angle)
    for stroke in _ZODIAC_GLYPHS[idx % len(_ZODIAC_GLYPHS)]:
        for i in range(len(stroke) - 1):
            # numpy 行号向下递增，先翻转 py 符号让 _ZODIAC_GLYPHS 的 +y 朝上（同时修正螺旋带与星盘外向正读）
            px0, py0 = stroke[i][0], -stroke[i][1]
            px1, py1 = stroke[i + 1][0], -stroke[i + 1][1]
            x0 = cx + (px0 * ca - py0 * sa) * size
            y0 = cy + (px0 * sa + py0 * ca) * size
            x1 = cx + (px1 * ca - py1 * sa) * size
            y1 = cy + (px1 * sa + py1 * ca) * size
            _draw_segment(canvas, x0, y0, x1, y1, color, width)


def _gen_zodiac_dial_tex(size: int = 2048) -> np.ndarray:
    """2048×2048 极简典雅暖象牙瓷釉星盘贴图（严格对齐 01_constellation_tree.jpg：无杂乱蓝环与密集刻度）。"""
    ivory_hi = np.array([239.0, 229.0, 208.0], dtype=np.float32)
    ivory_lo = np.array([218.0, 204.0, 176.0], dtype=np.float32)
    bronze_line = (146, 110, 56)
    bronze_glyph = (118, 86, 40)
    gold_hi = (206, 166, 88)

    canvas = np.full((size, size, 3), ivory_hi, dtype=np.float32)
    cx = cy = size * 0.5
    yy, xx = np.mgrid[0:size, 0:size]
    rr = np.hypot(xx - cx, yy - cy) / (size * 0.5)

    # 极轻柔和径向瓷盘过渡（干净高级、零蓝带干扰）
    grad_t = np.clip((rr - 0.72) / 0.28, 0.0, 1.0)
    arch = 1.0 - np.abs(grad_t - 0.5) * 1.8
    for c in range(3):
        canvas[:, :, c] = ivory_lo[c] + (ivory_hi[c] - ivory_lo[c]) * arch

    # 简洁优雅的双道细金同心线
    for r_ring, half_w, col in [
        (0.758, 0.0045, bronze_line),
        (0.772, 0.0022, gold_hi),
        (0.946, 0.0022, gold_hi),
        (0.962, 0.0052, bronze_line),
    ]:
        canvas[np.abs(rr - r_ring) <= half_w] = col

    # 12 扇区简洁分割线 + 大号清晰棕金浮雕感十二宫符号
    for i in range(12):
        a_sep = (i / 12.0) * math.pi * 2.0
        r_a = size * 0.5 * 0.760
        r_b = size * 0.5 * 0.960
        _draw_segment(canvas, cx + math.cos(a_sep) * r_a, cy + math.sin(a_sep) * r_a, cx + math.cos(a_sep) * r_b, cy + math.sin(a_sep) * r_b, bronze_line, 5.2)

        a_mid = ((i + 0.5) / 12.0) * math.pi * 2.0
        gx = cx + math.cos(a_mid) * (size * 0.5 * 0.860)
        gy = cy + math.sin(a_mid) * (size * 0.5 * 0.860)
        _draw_glyph(canvas, i, gx, gy, size * 0.048, a_mid + math.pi * 0.5, bronze_glyph, 11.5)
        _draw_glyph(canvas, i, gx, gy, size * 0.048, a_mid + math.pi * 0.5, gold_hi, 3.8)

    return _clamp_u8(canvas)


def _gen_zodiac_ribbon_tex(w: int = 4096, h: int = 256) -> np.ndarray:
    """4096×256 深孔雀青底 + 大号粗香槟金十二宫带（严格对齐 01_constellation_tree.jpg 右下特写，无杂点）。"""
    canvas = np.full((h, w, 3), [9, 58, 66], dtype=np.float32)
    yy, _ = np.mgrid[0:h, 0:w]
    center_glow = 1.0 - np.abs((yy / float(h - 1)) - 0.5) * 2.0
    canvas[:, :, 0] += center_glow * 4.0
    canvas[:, :, 1] += center_glow * 18.0
    canvas[:, :, 2] += center_glow * 22.0

    gold_dark = (128, 94, 38)
    gold_main = (224, 182, 92)
    gold_hi = (252, 228, 152)

    # 清晰厚实香槟金上下框线
    canvas[0:22, :, :] = gold_main
    canvas[0:8, :, :] = gold_hi
    canvas[22:28, :, :] = gold_dark
    canvas[h - 22:h, :, :] = gold_main
    canvas[h - 8:h, :, :] = gold_hi
    canvas[h - 28:h - 22, :, :] = gold_dark

    step = w / 12.0
    for i in range(12):
        cx = (i + 0.5) * step
        # 放大到占带宽 66% 并大幅加粗笔画，全景与特写都能一眼辨识十二宫符号
        _draw_glyph(canvas, i, cx, h * 0.5, h * 0.33, 0.0, (8, 24, 28), 21.0)
        _draw_glyph(canvas, i, cx, h * 0.5, h * 0.33, 0.0, gold_main, 14.5)
        _draw_glyph(canvas, i, cx, h * 0.5, h * 0.33, 0.0, gold_hi, 6.2)

        # 干净竖向分割金筋（去除杂乱星芒和小圆点）
        sx = i * step
        _draw_segment(canvas, sx, 28, sx, h - 28, gold_dark, 10.0)
        _draw_segment(canvas, sx, 28, sx, h - 28, gold_main, 4.6)

    return _clamp_u8(canvas)


def _gen_canopy_tex(w: int = 2048, h: int = 512) -> np.ndarray:
    """2048×512 深午夜星穹木马顶棚贴图（对齐 04_constellation_pond_carousel.jpg，无损高清星图）。"""
    canvas = np.full((h, w, 3), [18, 34, 68], dtype=np.float32)
    gold = (228, 188, 98)
    gold_hi = (255, 232, 152)
    cyan_star = (182, 224, 255)
    yy, _ = np.mgrid[0:h, 0:w]
    grad = np.clip(yy / float(h), 0.0, 1.0)
    canvas[:, :, 0] += (1.0 - grad) * 14.0
    canvas[:, :, 1] += (1.0 - grad) * 22.0
    canvas[:, :, 2] += (1.0 - grad) * 34.0

    panel_w = w / 8.0
    patterns = [
        [(0.20, 0.34), (0.48, 0.24), (0.76, 0.42), (0.56, 0.64), (0.28, 0.68)],
        [(0.24, 0.28), (0.52, 0.42), (0.78, 0.30), (0.62, 0.66), (0.30, 0.58)],
    ]
    for p in range(8):
        x0 = p * panel_w
        _draw_segment(canvas, x0, 0, x0, h, gold, 6.0)
        tpl = patterns[p % 2]
        abs_pts = [(x0 + u * panel_w, v * h) for (u, v) in tpl]
        for k in range(len(abs_pts) - 1):
            _draw_segment(canvas, abs_pts[k][0], abs_pts[k][1], abs_pts[k + 1][0], abs_pts[k + 1][1], (216, 182, 112), 3.4)
        for k, (sx, sy) in enumerate(abs_pts):
            _draw_sparkle(canvas, sx, sy, 12.0 if k % 2 == 0 else 8.0, cyan_star if k == 2 else gold_hi)
        # 散落微星点
        for dx, dy in [(0.16, 0.78), (0.82, 0.22), (0.42, 0.80), (0.72, 0.72), (0.34, 0.16)]:
            _draw_dot(canvas, x0 + dx * panel_w, dy * h, 3.2, (238, 224, 182))

    canvas[h - 26:h, :, :] = gold
    canvas[h - 42:h - 34, :, :] = (166, 130, 62)
    return _clamp_u8(canvas)


def _gen_valance_tex(w: int = 2048, h: int = 256) -> np.ndarray:
    """2048×256 木马雕花金檐环带贴图（对齐 04_constellation_pond_carousel.jpg 卷草花纹与中央星芒）。"""
    canvas = np.full((h, w, 3), [18, 34, 68], dtype=np.float32)
    gold = (224, 182, 92)
    gold_hi = (255, 232, 152)
    canvas[0:18, :, :] = gold
    canvas[h - 18:h, :, :] = gold
    pw = w / 8.0
    for p in range(8):
        x0 = p * pw
        cx = x0 + pw * 0.5
        _draw_segment(canvas, x0, 0, x0, h, gold, 10.0)
        # 优雅拱形卷草线 + 中央星芒
        pts = [(x0 + 24, h * 0.34), (x0 + pw * 0.28, h * 0.16), (cx, h * 0.44), (x0 + pw * 0.72, h * 0.16), (x0 + pw - 24, h * 0.34)]
        for i in range(len(pts) - 1):
            _draw_segment(canvas, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], gold, 6.5)
        _draw_sparkle(canvas, cx, h * 0.68, 22.0, gold_hi)
    return _clamp_u8(canvas)


def _gen_train_panel_tex(w: int = 1024, h: int = 256) -> np.ndarray:
    """1024×256 午夜蓝列车镶金星纹侧板贴图（对齐 02_constellation_train.jpg，清晰无压缩糊边）。"""
    canvas = np.full((h, w, 3), [20, 40, 74], dtype=np.float32)
    gold = (224, 182, 92)
    gold_hi = (255, 236, 168)
    canvas[0:14, :, :] = gold
    canvas[h - 14:h, :, :] = gold
    canvas[20:24, :, :] = (148, 118, 56)
    canvas[h - 24:h - 20, :, :] = (148, 118, 56)

    pts = [
        (0.08, 0.64), (0.18, 0.40), (0.28, 0.56), (0.39, 0.32),
        (0.50, 0.58), (0.62, 0.36), (0.72, 0.62), (0.83, 0.40), (0.92, 0.56),
    ]
    abs_pts = [(u * w, v * h) for (u, v) in pts]
    for i in range(len(abs_pts) - 1):
        _draw_segment(canvas, abs_pts[i][0], abs_pts[i][1], abs_pts[i + 1][0], abs_pts[i + 1][1], (196, 164, 96), 3.4)
    for i, (sx, sy) in enumerate(abs_pts):
        _draw_sparkle(canvas, sx, sy, 14.0 if i % 2 == 0 else 9.0, gold_hi)
    for (u, v) in [(0.14, 0.72), (0.34, 0.70), (0.56, 0.74), (0.78, 0.28), (0.45, 0.22)]:
        _draw_dot(canvas, u * w, v * h, 4.0, (196, 228, 255))
    return _clamp_u8(canvas)


def _gen_carousel_plinth_tex(w: int = 2048, h: int = 256) -> np.ndarray:
    """2048×256 木马底座十二宫金环贴图（对齐 04_constellation_pond_carousel.jpg）。"""
    canvas = np.full((h, w, 3), [18, 34, 68], dtype=np.float32)
    gold_main = (224, 180, 82)
    gold_hi = (255, 234, 158)
    canvas[0:22, :, :] = gold_main
    canvas[h - 22:h, :, :] = gold_main
    step = w / 12.0
    for i in range(12):
        cx = (i + 0.5) * step
        _draw_glyph(canvas, i, cx, h * 0.5, h * 0.26, 0.0, gold_main, 8.0)
        _draw_glyph(canvas, i, cx, h * 0.5, h * 0.26, 0.0, gold_hi, 2.8)
        _draw_segment(canvas, i * step, 24, i * step, h - 24, (148, 114, 48), 5.0)
    return _clamp_u8(canvas)


def build_constellation_materials() -> dict:
    """构建并返回对齐 4 张设计草稿的全部无噪点丝滑 PBR 与无损 PNG 贴图材质字典。"""
    img_dial = make_packed_image("ZOD_DialRing", _gen_zodiac_dial_tex())
    img_ribbon = make_packed_image("ZOD_Ribbon", _gen_zodiac_ribbon_tex())
    img_canopy = make_packed_image("ZOD_Canopy", _gen_canopy_tex())
    img_valance = make_packed_image("ZOD_Valance", _gen_valance_tex())
    img_train_panel = make_packed_image("ZOD_TrainStar", _gen_train_panel_tex())
    img_car_plinth = make_packed_image("ZOD_CarouselPlinth", _gen_carousel_plinth_tex())

    return {
        # 核心色系（对齐 01..04 拆解草稿）
        "midnight": make_solid_material("Mat_ZOD_Midnight", (0.08, 0.16, 0.29), roughness=0.30, metallic=0.26),
        "midnight_dark": make_solid_material("Mat_ZOD_MidnightDark", (0.05, 0.10, 0.20), roughness=0.36, metallic=0.30),
        "teal_enamel": make_solid_material("Mat_ZOD_TealEnamel", (0.11, 0.34, 0.38), roughness=0.32, metallic=0.22),
        "copper_bronze": make_solid_material("Mat_ZOD_CopperBronze", (0.48, 0.30, 0.20), roughness=0.34, metallic=0.68),
        "gold": make_solid_material("Mat_ZOD_Gold", (0.86, 0.69, 0.34), roughness=0.22, metallic=0.80),
        "brass": make_solid_material("Mat_ZOD_Brass", (0.74, 0.57, 0.29), roughness=0.28, metallic=0.72),
        "bronze": make_solid_material("Mat_ZOD_Bronze", (0.42, 0.33, 0.25), roughness=0.36, metallic=0.58),
        "ivory": make_solid_material("Mat_ZOD_Ivory", (0.91, 0.87, 0.79), roughness=0.68, metallic=0.0),
        "wood_warm": make_solid_material("Mat_ZOD_WoodWarm", (0.48, 0.33, 0.21), roughness=0.72, metallic=0.0),
        "stone_base": make_solid_material("Mat_ZOD_StoneBase", (0.44, 0.42, 0.40), roughness=0.86, metallic=0.0),
        "iron": make_solid_material("Mat_ZOD_Iron", (0.14, 0.16, 0.22), roughness=0.40, metallic=0.76),
        "pegasus_coat": make_solid_material("Mat_ZOD_Pegasus", (0.56, 0.64, 0.90), roughness=0.30, metallic=0.22),
        "pegasus_wing": make_solid_material("Mat_ZOD_PegasusWing", (0.90, 0.93, 1.0), roughness=0.36, metallic=0.10),
        "sail_cloth": make_solid_material("Mat_ZOD_SailCloth", (0.92, 0.90, 0.86), roughness=0.82, metallic=0.0, alpha=0.68),
        # 高清无损 PNG 纹理材质
        "dial_ring": make_textured_material("Mat_ZOD_DialRing", img_dial, roughness=0.42, metallic=0.18, bump_strength=0.0, emission_strength=0.0),
        "ribbon_glow": make_textured_material("Mat_ZOD_RibbonGlow", img_ribbon, roughness=0.52, metallic=0.06, bump_strength=0.0, emission_strength=0.16),
        "canopy": make_textured_material("Mat_ZOD_Canopy", img_canopy, roughness=0.38, metallic=0.22, bump_strength=0.0, emission_strength=0.38),
        "valance": make_textured_material("Mat_ZOD_Valance", img_valance, roughness=0.34, metallic=0.34, bump_strength=0.0, emission_strength=0.28),
        "train_panel": make_textured_material("Mat_ZOD_TrainPanel", img_train_panel, roughness=0.32, metallic=0.26, bump_strength=0.0, emission_strength=0.22),
        "carousel_plinth": make_textured_material("Mat_ZOD_CarouselPlinth", img_car_plinth, roughness=0.34, metallic=0.30, bump_strength=0.0, emission_strength=0.20),
        # 发光材质（自动跳过 AO 烘焙并接入昼夜联动）
        "star_glow": make_solid_material("Mat_ZOD_StarGlow", (1.0, 0.90, 0.56), roughness=0.18, emission_strength=3.4, emission_color=(1.0, 0.84, 0.40)),
        "cyan_glow": make_solid_material("Mat_ZOD_CyanGlow", (0.56, 0.88, 1.0), roughness=0.20, emission_strength=2.6, emission_color=(0.45, 0.80, 1.0)),
        "window_glow": make_solid_material("Mat_ZOD_WindowGlow", (1.0, 0.86, 0.52), roughness=0.20, emission_strength=2.4, emission_color=(1.0, 0.76, 0.34)),
        "bulb_warm": make_solid_material("Mat_ZOD_BulbWarm", (1.0, 0.92, 0.68), roughness=0.15, emission_strength=2.9, emission_color=(1.0, 0.84, 0.46)),
    }
