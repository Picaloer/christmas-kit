"""
模块职责：北欧极光水晶冰宫（Aurora & Crystal Ice Palace）专属高清程序化贴图与冷冽冰晶 × 拉丝铂银 PBR 材质库。
视觉设定（1:1 对齐 sources/aurora_master_ref.jpg）：
  - 拉丝铂银（#dce8f4）+ 深雾霜银（#7c94ae）+ 晶莹切面冰晶（#c6e6fa）+ 清透霜雾玻璃（#e4f4ff）
  - 微闪霜白雪顶（#f0f7fc）+ 温暖琥珀烛光窗（#ffd48a）+ 冰青极光内芯（#78ecff）
  - 含极坐标冰晶八角雪花星盘、水晶铂银条纹木马穹顶、冰花霜银浮雕饰板等无损 PNG 贴图。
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


def _gen_aurora_plaza_tex(size: int = 1024) -> np.ndarray:
    """1024x1024 极坐标霜银冰川星盘 × 精细八角冰晶雪花雕纹底座贴图。"""
    ice_base = np.array([220.0, 236.0, 248.0], dtype=np.float32)
    glacier = np.array([154.0, 192.0, 220.0], dtype=np.float32)
    silver_dark = (102, 130, 156)
    silver_hi = (248, 252, 255)
    aurora_tint = (158, 236, 224)

    canvas = np.full((size, size, 3), ice_base, dtype=np.float32)
    cx = cy = size * 0.5
    yy, xx = np.mgrid[0:size, 0:size]
    rr = np.hypot(xx - cx, yy - cy) / (size * 0.5)

    # 冰川冰蓝径向过渡与微弱极光折射丝带
    t = np.clip((rr - 0.72) / 0.26, 0.0, 1.0)
    wash = 0.35 + 0.50 * np.sin(t * math.pi)
    for c in range(3):
        canvas[:, :, c] = ice_base[c] * (1.0 - wash * 0.48) + glacier[c] * (wash * 0.48)

    # 内外霜银与冰晶双环刻线
    canvas[np.abs(rr - 0.750) < 0.006] = silver_dark
    canvas[np.abs(rr - 0.768) < 0.004] = silver_hi
    canvas[np.abs(rr - 0.946) < 0.004] = silver_hi
    canvas[np.abs(rr - 0.964) < 0.006] = silver_dark

    # 16 条雪花放射冰棱线 + 8 组六角微型雪花星徽
    for i in range(16):
        a = (i / 16.0) * math.pi * 2.0
        r_a = size * 0.5 * 0.756
        r_b = size * 0.5 * 0.956
        _draw_segment(
            canvas,
            cx + math.cos(a) * r_a, cy + math.sin(a) * r_a,
            cx + math.cos(a) * r_b, cy + math.sin(a) * r_b,
            silver_dark if i % 2 == 0 else silver_hi,
            3.8 if i % 2 == 0 else 2.6,
        )
        a_mid = ((i + 0.5) / 16.0) * math.pi * 2.0
        mx = cx + math.cos(a_mid) * (size * 0.5 * 0.858)
        my = cy + math.sin(a_mid) * (size * 0.5 * 0.858)
        if i % 2 == 0:
            # 精细六角冰晶雪花徽记
            for k in range(6):
                ka = a_mid + (k / 6.0) * math.pi * 2.0
                r_f = size * 0.030
                _draw_segment(canvas, mx, my, mx + math.cos(ka) * r_f, my + math.sin(ka) * r_f, silver_hi, 3.4)
            _draw_ring(canvas, mx, my, size * 0.015, 2.8, aurora_tint)
            _draw_dot(canvas, mx, my, size * 0.006, silver_hi)
        else:
            # 菱形冰晶切面星点
            _draw_ring(canvas, mx, my, size * 0.022, 3.0, silver_dark)
            _draw_dot(canvas, mx, my, size * 0.008, silver_hi)

    return _clamp_u8(canvas)


def _gen_canopy_crystal_tex(w: int = 512, h: int = 512) -> np.ndarray:
    """512x512 霜雾水晶 × 拉丝铂银条纹木马穹顶贴图（对齐参考图左上旋转木马）。"""
    canvas = np.full((h, w, 3), [226.0, 240.0, 250.0], dtype=np.float32)
    stripes = 16
    sw = w / float(stripes)
    for i in range(stripes):
        x0 = int(round(i * sw))
        x1 = int(round((i + 1) * sw))
        if i % 2 == 0:
            col = [232.0, 244.0, 252.0]
        else:
            col = [166.0, 198.0, 224.0]
        canvas[:, x0:x1, :] = col
        # 细铂银棱边高光
        canvas[:, max(0, x0 - 2):min(w, x0 + 2), :] = [248.0, 252.0, 255.0]
    # 垂檐下方微闪冰青光晕过渡
    yy = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]
    frost = np.clip((0.28 - yy) / 0.28, 0.0, 1.0)
    canvas[:, :, 0] = canvas[:, :, 0] * (1.0 - frost * 0.16) + 242.0 * frost * 0.16
    canvas[:, :, 1] = canvas[:, :, 1] * (1.0 - frost * 0.16) + 250.0 * frost * 0.16
    canvas[:, :, 2] = canvas[:, :, 2] * (1.0 - frost * 0.16) + 255.0 * frost * 0.16
    return _clamp_u8(canvas)


def _gen_silver_filigree_panel_tex(w: int = 512, h: int = 256) -> np.ndarray:
    """512x256 霜银雪花雕花面板贴图（用于列车车身与木马围檐）。"""
    canvas = np.full((h, w, 3), [172.0, 196.0, 218.0], dtype=np.float32)
    rng = _rng(909)
    # 精细水平拉丝金属微纹
    brush = rng.normal(0.0, 4.0, (h, 1, 1)).astype(np.float32)
    canvas = np.clip(canvas + brush, 0, 255)
    silver_hi = (242, 249, 255)
    silver_deep = (92, 118, 144)
    canvas[0:14, :, :] = silver_hi
    canvas[14:20, :, :] = silver_deep
    canvas[h - 14:h, :, :] = silver_hi
    canvas[h - 20:h - 14, :, :] = silver_deep
    # 重复霜银雪花雕花纹饰
    cols = 4
    step = w / float(cols)
    for i in range(cols):
        cx = (i + 0.5) * step
        cy = h * 0.5
        _draw_ring(canvas, cx, cy, h * 0.26, 4.5, silver_hi)
        _draw_ring(canvas, cx, cy, h * 0.14, 3.0, silver_deep)
        for k in range(6):
            a = (k / 6.0) * math.pi * 2.0
            _draw_segment(canvas, cx, cy, cx + math.cos(a) * h * 0.25, cy + math.sin(a) * h * 0.25, silver_hi, 3.5)
    return _clamp_u8(canvas)


def build_aurora_materials() -> dict:
    """创建并返回北欧极光水晶冰宫全套 PBR 材质字典。"""
    mats = {}

    plaza_img = make_packed_image("AUR_PlazaDial_Tex", _gen_aurora_plaza_tex(1024))
    canopy_img = make_packed_image("AUR_Canopy_Tex", _gen_canopy_crystal_tex(512, 512))
    panel_img = make_packed_image("AUR_Panel_Tex", _gen_silver_filigree_panel_tex(512, 256))

    # 1. 拉丝铂银与深雾霜银金属
    mats["silver_bright"] = make_solid_material(
        "Mat_AUR_SilverBright", (0.86, 0.91, 0.96), metallic=0.92, roughness=0.18
    )
    mats["silver_mid"] = make_solid_material(
        "Mat_AUR_SilverMid", (0.68, 0.77, 0.86), metallic=0.88, roughness=0.26
    )
    mats["silver_dark"] = make_solid_material(
        "Mat_AUR_SilverDark", (0.36, 0.45, 0.56), metallic=0.82, roughness=0.36
    )

    # 2. 晶莹切面冰晶与清透冰晶玻璃（含 Glass 关键词自动跳过不透明黑影 AO 烘焙）
    mats["crystal_glass"] = make_solid_material(
        "Mat_AUR_CrystalGlass", (0.84, 0.94, 1.00), metallic=0.18, roughness=0.07, alpha=0.80
    )
    mats["crystal_ice"] = make_solid_material(
        "Mat_AUR_CrystalIce", (0.76, 0.90, 0.99), metallic=0.28, roughness=0.10
    )
    mats["crystal_deep"] = make_solid_material(
        "Mat_AUR_CrystalDeep", (0.54, 0.76, 0.94), metallic=0.30, roughness=0.15
    )

    # 3. 霜白积雪与微闪冰霜
    mats["frost_snow"] = make_solid_material(
        "Mat_AUR_FrostSnow", (0.93, 0.96, 0.99), metallic=0.04, roughness=0.46
    )
    mats["ice_slate"] = make_solid_material(
        "Mat_AUR_IceSlate", (0.44, 0.56, 0.68), metallic=0.30, roughness=0.36
    )

    # 4. 贴图材质（广场雪花圆盘、木马水晶条纹穹顶、霜银雕花饰板）
    mats["plaza_dial"] = make_textured_material(
        "Mat_AUR_PlazaDial", plaza_img, metallic=0.25, roughness=0.22
    )
    mats["canopy_stripe"] = make_textured_material(
        "Mat_AUR_CanopyGlass", canopy_img, metallic=0.22, roughness=0.14
    )
    mats["silver_panel"] = make_textured_material(
        "Mat_AUR_SilverPanel", panel_img, metallic=0.78, roughness=0.26
    )

    # 5. 温暖烛光与极光冰青自发光材质（与冷银冰晶形成绝美冷暖对比）
    mats["window_glow"] = make_solid_material(
        "Mat_AUR_WindowGlow", (1.00, 0.86, 0.62), roughness=0.18,
        emission_color=(1.00, 0.80, 0.46), emission_strength=3.2,
    )
    mats["star_glow"] = make_solid_material(
        "Mat_AUR_StarGlow", (1.00, 0.92, 0.72), roughness=0.12,
        emission_color=(1.00, 0.87, 0.56), emission_strength=3.8,
    )
    mats["bulb_warm"] = make_solid_material(
        "Mat_AUR_BulbWarm", (1.00, 0.90, 0.66), roughness=0.14,
        emission_color=(1.00, 0.84, 0.50), emission_strength=4.0,
    )
    mats["cyan_glow"] = make_solid_material(
        "Mat_AUR_CyanGlow", (0.68, 0.96, 1.00), roughness=0.12,
        emission_color=(0.48, 0.92, 1.00), emission_strength=2.6,
    )

    return mats
