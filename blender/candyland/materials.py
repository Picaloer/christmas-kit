"""
模块职责：糖果姜饼仙境（Candyland）1:1 对齐 Nano Banana 参考图的高清程序化贴图与丝滑 PBR 材质库。
对齐参考：sources/candyland_master_ref.jpg & sources/candyland_decomposed/01_candyland_tree.jpg & 02_candyland_assets.jpg。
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


def _gen_peppermint_plaza_tex(size: int = 1024) -> np.ndarray:
    """1024x1024 对齐 01_candyland_tree.jpg：红白薄荷旋转糖内盘 + 焦糖姜饼饼干外圈 + 精致白色糖霜珠边。"""
    canvas = np.full((size, size, 3), [252.0, 246.0, 238.0], dtype=np.float32)
    cx = cy = size * 0.5
    yy, xx = np.mgrid[0:size, 0:size]
    dx = (xx - cx) / (size * 0.5)
    dy = (yy - cy) / (size * 0.5)
    rr = np.hypot(dx, dy)
    ang = np.arctan2(dy, dx)

    # 内盘：红白经典薄荷旋纹（24 瓣微旋）
    swirl = np.sin(ang * 24.0 + rr * 6.0)
    is_red = swirl > 0.08
    red = np.array([208.0, 48.0, 58.0], dtype=np.float32)
    cream = np.array([252.0, 246.0, 238.0], dtype=np.float32)
    ginger = np.array([178.0, 110.0, 56.0], dtype=np.float32)
    icing = np.array([255.0, 252.0, 246.0], dtype=np.float32)

    for c in range(3):
        canvas[:, :, c] = np.where(is_red, red[c], cream[c])

    # 外圈暖焦糖姜饼边（rr >= 0.87）与糖霜细滚边
    is_outer = rr >= 0.875
    for c in range(3):
        canvas[:, :, c] = np.where(is_outer, ginger[c], canvas[:, :, c])
    canvas[np.abs(rr - 0.875) < 0.011] = icing
    canvas[np.abs(rr - 0.768) < 0.008] = icing
    canvas[np.abs(rr - 0.968) < 0.008] = icing

    # 36 颗精致糖霜花边圆珠沿外饼干圈排列
    for i in range(36):
        a = (i / 36.0) * math.pi * 2.0
        px = cx + math.cos(a) * (size * 0.5 * 0.922)
        py = cy + math.sin(a) * (size * 0.5 * 0.922)
        _draw_dot(canvas, px, py, size * 0.010, icing)

    return _clamp_u8(canvas)


def _gen_peppermint_disc_tex(size: int = 512) -> np.ndarray:
    """512x512 放射旋转红白薄荷硬糖圆盘贴图（用于树挂薄荷糖、木马顶冠与小屋花环）。"""
    canvas = np.full((size, size, 3), [254.0, 248.0, 244.0], dtype=np.float32)
    cx = cy = size * 0.5
    yy, xx = np.mgrid[0:size, 0:size]
    dx = (xx - cx) / (size * 0.5)
    dy = (yy - cy) / (size * 0.5)
    rr = np.hypot(dx, dy)
    ang = np.arctan2(dy, dx)
    swirl = np.sin(ang * 6.0 - rr * 5.2)
    is_red = swirl > 0.0
    for c, (rc, wc) in enumerate(zip((218.0, 44.0, 56.0), (254.0, 249.0, 245.0))):
        canvas[:, :, c] = np.where(is_red, rc, wc)
    # 中心亮白圆点 + 外缘奶油边
    canvas[rr < 0.12] = (255, 250, 246)
    canvas[rr > 0.92] = (255, 250, 246)
    return _clamp_u8(canvas)


def _gen_canopy_candy_tex(w: int = 1024, h: int = 256) -> np.ndarray:
    """1024x256 对齐 02_candyland_assets.jpg：草莓粉 × 奶油白 × 薄荷绿法式甜点条纹木马帐篷顶棚。"""
    canvas = np.full((h, w, 3), [254.0, 248.0, 242.0], dtype=np.float32)
    stripes = 16
    sw = w / stripes
    palette = [
        (244, 168, 184),  # 柔和法式草莓粉
        (254, 249, 244),  # 奶油白
        (162, 218, 200),  # 柔和开心果薄荷绿
        (254, 249, 244),  # 奶油白
    ]
    for i in range(stripes):
        x0, x1 = int(i * sw), int((i + 1) * sw)
        canvas[:, x0:x1, :] = palette[i % 4]
        canvas[:, max(0, x0 - 2):min(w, x0 + 2), :] = (232, 192, 118)

    # 底部柔和波浪糖霜花边与金珠
    yy, xx = np.mgrid[0:h, 0:w]
    scallop = h - 38 + np.sin(xx / float(w) * math.pi * 2.0 * 16.0) * 14.0
    is_icing = yy >= scallop
    for c, val in enumerate((255, 251, 246)):
        canvas[:, :, c] = np.where(is_icing, val, canvas[:, :, c])
    return _clamp_u8(canvas)


def _gen_gingerbread_tex(size: int = 512) -> np.ndarray:
    """512x512 烘焙焦糖姜饼饼干肌理（温暖细腻微颗粒，零刺眼网格）。"""
    rng = _rng(4101)
    rgb = np.full((size, size, 3), [168.0, 102.0, 52.0], dtype=np.float32)
    yy, xx = np.mgrid[0:size, 0:size]
    mottle = (np.sin(xx * 0.055) * np.cos(yy * 0.05) + np.sin((xx + yy) * 0.025)) * 5.0
    grain = rng.normal(0.0, 4.2, (size, size, 1))
    rgb += mottle[:, :, None] + grain
    return _clamp_u8(rgb)


def _gen_ginger_facade_tex(w: int = 512, h: int = 256) -> np.ndarray:
    """512x256 对齐 02_candyland_assets.jpg：烘焙姜饼墙面 + 精致白色皇家糖霜波浪卷草与点状镶边。"""
    rng = _rng(4209)
    rgb = np.full((h, w, 3), [158.0, 94.0, 46.0], dtype=np.float32)
    rgb += rng.normal(0.0, 3.8, (h, w, 1))
    icing = (254, 250, 244)
    # 上下糖霜描边与波浪点缀
    rgb[0:10, :, :] = icing
    rgb[h - 12:h, :, :] = icing
    for i in range(16):
        cx = (i + 0.5) * (w / 16.0)
        _draw_dot(rgb, cx, 22, 5.5, icing)
        _draw_dot(rgb, cx, h - 24, 5.5, icing)
    # 中段优雅糖霜连续弧线卷纹
    for i in range(8):
        x0 = i * (w / 8.0) + 8
        x1 = (i + 1) * (w / 8.0) - 8
        xm = (x0 + x1) * 0.5
        _draw_segment(rgb, x0, h * 0.52, xm, h * 0.36, icing, 4.0)
        _draw_segment(rgb, xm, h * 0.36, x1, h * 0.52, icing, 4.0)
        _draw_dot(rgb, xm, h * 0.58, 5.0, icing)
    return _clamp_u8(rgb)


def _gen_peppermint_stripe_tex(w: int = 512, h: int = 512) -> np.ndarray:
    """512x512 经典高光泽红白斜条拐杖糖贴图。"""
    canvas = np.full((h, w, 3), [254.0, 249.0, 244.0], dtype=np.float32)
    yy, xx = np.mgrid[0:h, 0:w]
    phase = (xx / float(w) * 6.0 + yy / float(h) * 6.0) % 1.0
    is_red = phase < 0.38
    for c, rc in enumerate((214.0, 42.0, 52.0)):
        canvas[:, :, c] = np.where(is_red, rc, canvas[:, :, c])
    return _clamp_u8(canvas)


def _gen_wafer_tex(size: int = 512) -> np.ndarray:
    """512x512 焦糖饼干威化格子纹理（用于风车叶片与姜饼塔身）。"""
    rgb = np.full((size, size, 3), [182.0, 118.0, 62.0], dtype=np.float32)
    yy, xx = np.mgrid[0:size, 0:size]
    cell = 32
    gx, gy = xx % cell, yy % cell
    ridge = (gx < 4) | (gy < 4)
    shadow = ((gx >= 4) & (gx < 8)) | ((gy >= 4) & (gy < 8))
    for c, (hi, lo) in enumerate(zip((208.0, 146.0, 86.0), (132.0, 78.0, 38.0))):
        rgb[:, :, c] = np.where(ridge, hi, np.where(shadow, lo, rgb[:, :, c]))
    return _clamp_u8(rgb)


def build_candyland_materials() -> dict:
    """构建全套糖果姜饼 1:1 高精 PBR 材质字典。"""
    img_plaza = make_packed_image("CND_Plaza", _gen_peppermint_plaza_tex(1024))
    img_disc = make_packed_image("CND_PeppermintDisc", _gen_peppermint_disc_tex(512))
    img_canopy = make_packed_image("CND_Canopy", _gen_canopy_candy_tex(1024, 256))
    img_ginger = make_packed_image("CND_Gingerbread", _gen_gingerbread_tex(512))
    img_facade = make_packed_image("CND_GingerFacade", _gen_ginger_facade_tex(512, 256))
    img_stripe = make_packed_image("CND_Peppermint", _gen_peppermint_stripe_tex(512, 512))
    img_wafer = make_packed_image("CND_Wafer", _gen_wafer_tex(512))

    return {
        "plaza_dial": make_textured_material("Mat_CND_Plaza", img_plaza, roughness=0.30, metallic=0.04),
        "peppermint_disc": make_textured_material("Mat_CND_PeppermintDisc", img_disc, roughness=0.18, metallic=0.06),
        "canopy": make_textured_material("Mat_CND_Canopy", img_canopy, roughness=0.36, metallic=0.04),
        "gingerbread": make_textured_material("Mat_CND_Gingerbread", img_ginger, roughness=0.76, metallic=0.0),
        "ginger_facade": make_textured_material("Mat_CND_GingerFacade", img_facade, roughness=0.72, metallic=0.0),
        "peppermint": make_textured_material("Mat_CND_Peppermint", img_stripe, roughness=0.20, metallic=0.06),
        "wafer": make_textured_material("Mat_CND_Wafer", img_wafer, roughness=0.70, metallic=0.0),
        # 法式马卡龙/糖霜/胡桃夹子纯色材质
        "ginger_dark": make_solid_material("Mat_CND_GingerDark", (0.44, 0.24, 0.12), roughness=0.74, metallic=0.0),
        "icing": make_solid_material("Mat_CND_Icing", (0.99, 0.97, 0.94), roughness=0.34, metallic=0.02),
        "strawberry": make_solid_material("Mat_CND_Strawberry", (0.95, 0.58, 0.68), roughness=0.24, metallic=0.04),
        "berry_red": make_solid_material("Mat_CND_BerryRed", (0.82, 0.16, 0.22), roughness=0.20, metallic=0.08),
        "mint": make_solid_material("Mat_CND_Mint", (0.56, 0.85, 0.74), roughness=0.26, metallic=0.04),
        "lemon": make_solid_material("Mat_CND_Lemon", (0.97, 0.85, 0.44), roughness=0.26, metallic=0.04),
        "lavender": make_solid_material("Mat_CND_Lavender", (0.78, 0.66, 0.92), roughness=0.26, metallic=0.04),
        "peach": make_solid_material("Mat_CND_Peach", (0.98, 0.72, 0.56), roughness=0.26, metallic=0.04),
        "caramel_gold": make_solid_material("Mat_CND_CaramelGold", (0.90, 0.70, 0.30), roughness=0.24, metallic=0.80),
        "chocolate": make_solid_material("Mat_CND_Chocolate", (0.24, 0.13, 0.08), roughness=0.34, metallic=0.06),
        "nutcracker_coat": make_solid_material("Mat_CND_NutcrackerRed", (0.76, 0.14, 0.16), roughness=0.30, metallic=0.08),
        "nutcracker_black": make_solid_material("Mat_CND_NutcrackerBlack", (0.14, 0.11, 0.10), roughness=0.36, metallic=0.10),
        # 发光暖糖星与窗火
        "star_glow": make_solid_material(
            "Mat_CND_StarGlow", (1.0, 0.93, 0.66), roughness=0.20, metallic=0.15,
            emission_strength=1.8, emission_color=(1.0, 0.88, 0.50),
        ),
        "bulb_warm": make_solid_material(
            "Mat_CND_BulbWarm", (1.0, 0.94, 0.76), roughness=0.22, metallic=0.0,
            emission_strength=1.55, emission_color=(1.0, 0.88, 0.62),
        ),
        "sugar_glow": make_solid_material(
            "Mat_CND_SugarGlow", (1.0, 0.88, 0.92), roughness=0.20, metallic=0.0,
            emission_strength=1.5, emission_color=(1.0, 0.78, 0.86),
        ),
        "window_glow": make_solid_material(
            "Mat_CND_WindowGlow", (1.0, 0.88, 0.56), roughness=0.25, metallic=0.0,
            emission_strength=1.6, emission_color=(1.0, 0.78, 0.40),
        ),
    }
