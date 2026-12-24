"""
模块职责：水墨雪韵冬景（InkWinter）专属高清程序化贴图与东方丝滑 PBR 材质库。
视觉设定：
  - 宣纸暖白（#f2ebdc）+ 松烟墨青（#1c2630）+ 千里江山青绿（#3d766b / #78ada0）
  - 宫墙朱砂红漆（#b82620）+ 古法鎏金（#deb050）+ 暖琥珀宫灯微光（#ffbc62）
  - 含极坐标云纹回纹星盘、祥云朱红丝带、琉璃青瓦屋檐、窗棂纹等无损 PNG 贴图。
"""
import math
import numpy as np
from common_materials import (
    _clamp_u8,
    _rng,
    make_packed_image,
    make_textured_material,
    make_solid_material,
)


def _draw_segment(canvas: np.ndarray, x0: float, y0: float, x1: float, y1: float, color, width: float):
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


def _draw_ring(canvas: np.ndarray, cx: float, cy: float, radius: float, thickness: float, color):
    h, w, _ = canvas.shape
    pad = int(math.ceil(radius + thickness + 2))
    ix0 = max(0, int(math.floor(cx)) - pad)
    ix1 = min(w - 1, int(math.ceil(cx)) + pad)
    iy0 = max(0, int(math.floor(cy)) - pad)
    iy1 = min(h - 1, int(math.ceil(cy)) + pad)
    if ix1 < ix0 or iy1 < iy0:
        return
    yy, xx = np.mgrid[iy0:iy1 + 1, ix0:ix1 + 1]
    dist = np.abs(np.hypot(xx - cx, yy - cy) - radius)
    alpha = np.clip(1.0 - (dist - thickness * 0.5) / 1.2, 0.0, 1.0)
    for c in range(3):
        canvas[iy0:iy1 + 1, ix0:ix1 + 1, c] = (
            canvas[iy0:iy1 + 1, ix0:ix1 + 1, c] * (1.0 - alpha) + color[c] * alpha
        )


def _gen_ink_plaza_tex(size: int = 1024) -> np.ndarray:
    """1024x1024 青瓷玉 × 宣纸白 × 鎏金回纹/八卦祥云星盘底座贴图。"""
    xuan = np.array([238.0, 232.0, 218.0], dtype=np.float32)
    celadon = np.array([154.0, 188.0, 176.0], dtype=np.float32)
    ink = (36, 46, 56)
    vermilion = (182, 42, 36)
    gold = (212, 166, 76)

    canvas = np.full((size, size, 3), xuan, dtype=np.float32)
    cx = cy = size * 0.5
    yy, xx = np.mgrid[0:size, 0:size]
    rr = np.hypot(xx - cx, yy - cy) / (size * 0.5)

    # 温润青瓷径向水墨晕染
    t = np.clip((rr - 0.74) / 0.24, 0.0, 1.0)
    wash = 0.35 + 0.45 * np.sin(t * math.pi)
    for c in range(3):
        canvas[:, :, c] = xuan[c] * (1.0 - wash * 0.55) + celadon[c] * (wash * 0.55)

    # 内外朱砂线 + 墨青回纹边界
    canvas[np.abs(rr - 0.762) < 0.006] = vermilion
    canvas[np.abs(rr - 0.782) < 0.003] = gold
    canvas[np.abs(rr - 0.942) < 0.003] = gold
    canvas[np.abs(rr - 0.960) < 0.006] = vermilion

    # 8 大宫位（八卦分界线 + 古典双圆祥云章）
    for i in range(16):
        a = (i / 16.0) * math.pi * 2.0
        r_a = size * 0.5 * 0.765
        r_b = size * 0.5 * 0.955
        _draw_segment(canvas, cx + math.cos(a) * r_a, cy + math.sin(a) * r_a, cx + math.cos(a) * r_b, cy + math.sin(a) * r_b, ink, 3.6)

        a_mid = ((i + 0.5) / 16.0) * math.pi * 2.0
        mx = cx + math.cos(a_mid) * (size * 0.5 * 0.86)
        my = cy + math.sin(a_mid) * (size * 0.5 * 0.86)
        if i % 2 == 0:
            # 鎏金团寿/云章
            _draw_ring(canvas, mx, my, size * 0.032, 4.5, gold)
            _draw_ring(canvas, mx, my, size * 0.018, 3.2, vermilion)
            _draw_dot(canvas, mx, my, size * 0.007, gold)
        else:
            # 墨色三重卦象短横
            ca, sa = math.cos(a_mid), math.sin(a_mid)
            tx, ty = -sa, ca
            for row, gap in [(-1, False), (0, True), (1, False)]:
                rr_row = size * 0.5 * (0.86 + row * 0.022)
                rx = cx + ca * rr_row
                ry = cy + sa * rr_row
                span = size * 0.028
                if not gap:
                    _draw_segment(canvas, rx - tx * span, ry - ty * span, rx + tx * span, ry + ty * span, ink, 5.2)
                else:
                    _draw_segment(canvas, rx - tx * span, ry - ty * span, rx - tx * span * 0.22, ry - ty * span * 0.22, ink, 5.2)
                    _draw_segment(canvas, rx + tx * span * 0.22, ry + ty * span * 0.22, rx + tx * span, ry + ty * span, ink, 5.2)

    return _clamp_u8(canvas)


def _gen_ink_ribbon_tex(w: int = 2048, h: int = 256) -> np.ndarray:
    """2048x256 朱砂丝绸底 + 鎏金回纹框边 + 连续卷草祥云纹螺旋锦带贴图。"""
    canvas = np.full((h, w, 3), [168.0, 34.0, 30.0], dtype=np.float32)
    yy, _ = np.mgrid[0:h, 0:w]
    sheen = 1.0 - np.abs((yy / float(h - 1)) - 0.5) * 2.0
    canvas[:, :, 0] += sheen * 22.0
    canvas[:, :, 1] += sheen * 8.0
    canvas[:, :, 2] += sheen * 5.0

    gold_dark = (146, 104, 38)
    gold_main = (228, 184, 88)
    gold_hi = (252, 228, 148)
    canvas[0:22, :, :] = gold_main
    canvas[0:7, :, :] = gold_hi
    canvas[22:28, :, :] = gold_dark
    canvas[h - 22:h, :, :] = gold_main
    canvas[h - 7:h, :, :] = gold_hi
    canvas[h - 28:h - 22, :, :] = gold_dark

    # 12 组古典鎏金祥云卷纹与团花隔断
    step = w / 12.0
    for i in range(12):
        cx = (i + 0.5) * step
        cy = h * 0.5
        # 中心祥云三圆叠加造型
        _draw_ring(canvas, cx, cy, h * 0.24, 9.0, gold_main)
        _draw_ring(canvas, cx - step * 0.20, cy + h * 0.06, h * 0.14, 7.5, gold_main)
        _draw_ring(canvas, cx + step * 0.20, cy - h * 0.06, h * 0.14, 7.5, gold_main)
        _draw_dot(canvas, cx, cy, h * 0.09, gold_hi)
        # 左右连接云尾飘线
        _draw_segment(canvas, cx - step * 0.42, cy + h * 0.14, cx - step * 0.22, cy + h * 0.14, gold_hi, 5.5)
        _draw_segment(canvas, cx + step * 0.22, cy - h * 0.14, cx + step * 0.42, cy - h * 0.14, gold_hi, 5.5)
        # 竖向回纹隔断
        sx = i * step
        _draw_segment(canvas, sx, 28, sx, h - 28, gold_dark, 8.0)
        _draw_segment(canvas, sx, 28, sx, h - 28, gold_main, 3.8)

    return _clamp_u8(canvas)


def _gen_canopy_tile_tex(w: int = 1024, h: int = 256) -> np.ndarray:
    """1024x256 黛青琉璃瓦亭顶贴图（带纵向瓦垄与下沿朱砂金边檐口）。"""
    canvas = np.full((h, w, 3), [36.0, 62.0, 66.0], dtype=np.float32)
    yy, xx = np.mgrid[0:h, 0:w]
    # 48 道细腻筒瓦波峰阴影
    rib = np.sin(xx / float(w) * math.pi * 2.0 * 48.0)
    tile_row = ((yy % 36) < 4).astype(np.float32)
    canvas[:, :, 0] += rib * 10.0 - tile_row * 12.0
    canvas[:, :, 1] += rib * 16.0 - tile_row * 16.0
    canvas[:, :, 2] += rib * 16.0 - tile_row * 14.0

    # 底部琉璃金滴水瓦当带 + 朱砂额枋
    canvas[h - 28:h - 14, :, :] = (218, 174, 82)
    canvas[h - 14:h, :, :] = (168, 36, 30)
    for i in range(32):
        cx = (i + 0.5) * (w / 32.0)
        _draw_dot(canvas, cx, h - 20, 6.0, (248, 220, 134))
    return _clamp_u8(canvas)


def _gen_cloud_panel_tex(w: int = 512, h: int = 256) -> np.ndarray:
    """512x256 朱红漆面 + 鎏金祥云回纹饰板（用于列车车厢下围板）。"""
    canvas = np.full((h, w, 3), [158.0, 32.0, 28.0], dtype=np.float32)
    gold = (226, 182, 86)
    canvas[0:14, :, :] = gold
    canvas[h - 14:h, :, :] = gold
    for i in range(4):
        cx = (i + 0.5) * (w / 4.0)
        _draw_ring(canvas, cx, h * 0.5, h * 0.24, 6.0, gold)
        _draw_ring(canvas, cx - 34, h * 0.52, h * 0.14, 5.0, gold)
        _draw_ring(canvas, cx + 34, h * 0.48, h * 0.14, 5.0, gold)
    return _clamp_u8(canvas)


def _gen_xuan_paper_tex(size: int = 512) -> np.ndarray:
    """512x512 温润熟宣纸纹理（极柔和纤维斑驳 + 淡雅暖底）。"""
    rng = _rng(5201)
    rgb = np.full((size, size, 3), [240.0, 232.0, 214.0], dtype=np.float32)
    rgb += rng.normal(0.0, 4.5, (size, size, 1))
    yy, xx = np.mgrid[0:size, 0:size]
    fiber = np.sin(xx * 0.08 + np.sin(yy * 0.03) * 2.0) * 3.5
    rgb += fiber[:, :, None]
    return _clamp_u8(rgb)


def build_inkwinter_materials() -> dict:
    """构建全套水墨雪韵东方 PBR 材质字典。"""
    img_plaza = make_packed_image("INK_Plaza", _gen_ink_plaza_tex(1024))
    img_ribbon = make_packed_image("INK_Ribbon", _gen_ink_ribbon_tex(2048, 256))
    img_canopy = make_packed_image("INK_Canopy", _gen_canopy_tile_tex(1024, 256))
    img_panel = make_packed_image("INK_CloudPanel", _gen_cloud_panel_tex(512, 256))
    img_xuan = make_packed_image("INK_XuanPaper", _gen_xuan_paper_tex(512))

    mats = {
        "plaza_dial": make_textured_material("Mat_INK_Plaza", img_plaza, roughness=0.32, metallic=0.14),
        "ribbon_silk": make_textured_material(
            "Mat_INK_Ribbon", img_ribbon, roughness=0.38, metallic=0.18,
            emission_strength=0.16,
        ),
        "canopy_tile": make_textured_material("Mat_INK_CanopyTile", img_canopy, roughness=0.28, metallic=0.16),
        "cloud_panel": make_textured_material("Mat_INK_CloudPanel", img_panel, roughness=0.26, metallic=0.18),
        "xuan_paper": make_textured_material("Mat_INK_XuanPaper", img_xuan, roughness=0.82, metallic=0.0),
        # 东方传统设色与宫廷大漆/玉石/青铜材质
        "vermilion": make_solid_material("Mat_INK_Vermilion", (0.72, 0.14, 0.12), roughness=0.24, metallic=0.12),
        "vermilion_dark": make_solid_material("Mat_INK_VermilionDark", (0.46, 0.08, 0.08), roughness=0.30, metallic=0.14),
        "ink_slate": make_solid_material("Mat_INK_Slate", (0.12, 0.16, 0.20), roughness=0.38, metallic=0.18),
        "ink_roof": make_solid_material("Mat_INK_Roof", (0.16, 0.25, 0.27), roughness=0.30, metallic=0.16),
        "celadon": make_solid_material("Mat_INK_Celadon", (0.28, 0.50, 0.46), roughness=0.24, metallic=0.10),
        "celadon_light": make_solid_material("Mat_INK_CeladonLight", (0.64, 0.80, 0.74), roughness=0.28, metallic=0.06),
        "jade_white": make_solid_material("Mat_INK_JadeWhite", (0.94, 0.93, 0.89), roughness=0.26, metallic=0.04),
        "gold": make_solid_material("Mat_INK_Gold", (0.88, 0.69, 0.30), roughness=0.24, metallic=0.84),
        "bronze": make_solid_material("Mat_INK_Bronze", (0.34, 0.26, 0.18), roughness=0.36, metallic=0.65),
        # 宫灯/孔明灯/窗棂自发光材质
        "lantern_glow": make_solid_material(
            "Mat_INK_LanternGlow", (0.98, 0.34, 0.18), roughness=0.26, metallic=0.0,
            emission_strength=1.75, emission_color=(1.0, 0.42, 0.18),
        ),
        "sky_lantern_glow": make_solid_material(
            "Mat_INK_SkyLanternGlow", (1.0, 0.78, 0.44), roughness=0.35, metallic=0.0,
            emission_strength=1.65, emission_color=(1.0, 0.68, 0.30),
        ),
        "bulb_warm": make_solid_material(
            "Mat_INK_BulbWarm", (1.0, 0.90, 0.66), roughness=0.22, metallic=0.0,
            emission_strength=1.55, emission_color=(1.0, 0.82, 0.48),
        ),
        "window_glow": make_solid_material(
            "Mat_INK_WindowGlow", (1.0, 0.84, 0.50), roughness=0.26, metallic=0.0,
            emission_strength=1.6, emission_color=(1.0, 0.76, 0.38),
        ),
        "sail_cloth": make_solid_material("Mat_INK_SailCloth", (0.96, 0.93, 0.85), roughness=0.58, metallic=0.0, alpha=0.72),
    }
    return mats
