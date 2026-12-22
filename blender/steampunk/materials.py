"""
模块职责：蒸汽朋克专属 512×512 numpy 程序化贴图与 PBR 材质库。
设计说明：
  - 复用 common_materials.py 的 make_packed_image / make_textured_material / make_solid_material，
    所有贴图保存至 blender/textures/SP_*.png 并执行 pack()，导出 .glb 时自动内嵌、离线可用。
  - 所有材质名统一使用 Mat_SP_* 前缀；发光材质包含 Glow / Bulb 关键字，供 Three.js 端自动识别接入昼夜联动。
"""
import math
import numpy as np
from common_materials import (
    _rng,
    _clamp_u8,
    make_packed_image,
    make_textured_material,
    make_solid_material,
)


def _height_to_normal_rgb(height_u8: np.ndarray, strength: float = 1.0) -> np.ndarray:
    """将灰度高度图转换为标准切线空间法线图（平坦处严格为 (128, 128, 255) 蓝紫色，绝无负 Z）。"""
    h = height_u8[:, :, 0].astype(np.float32) / 255.0
    dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * 0.5 * strength
    dy = (np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)) * 0.5 * strength
    nx = -dx
    ny = -dy
    nz = np.ones_like(h)
    inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz)
    rgb = np.stack([(nx * inv_len * 0.5 + 0.5) * 255.0, (ny * inv_len * 0.5 + 0.5) * 255.0, (nz * inv_len * 0.5 + 0.5) * 255.0], axis=-1)
    return _clamp_u8(rgb)


def _gen_brushed_metal_tex(base_rgb: tuple[int, int, int], seed: int, size: int = 256) -> tuple[np.ndarray, np.ndarray]:
    """生成拉丝复古黄铜/鎏金黄铜漫反射与微细凹凸贴图。"""
    rng = _rng(seed)
    yy, xx = np.mgrid[0:size, 0:size]
    rgb = np.full((size, size, 3), base_rgb, dtype=np.float32)
    # 水平拉丝细纹 + 低频温润氧化云斑
    row_noise = rng.normal(0.0, 5.5, (size, 1))
    fine = np.sin(xx * 0.11 + rng.uniform(0, 6.28)) * 2.5
    mottle = np.sin(xx * 0.025) * np.cos(yy * 0.03) * 8.0
    grain = rng.normal(0.0, 2.2, (size, size))
    delta = row_noise + fine + mottle + grain
    for c in range(3):
        rgb[:, :, c] += delta * (0.85 if c == 2 else 1.0)
    bump = np.full((size, size, 3), 128.0, dtype=np.float32) + (row_noise * 2.4 + grain * 1.6)[:, :, None]
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_hammered_copper_tex(size: int = 256) -> tuple[np.ndarray, np.ndarray]:
    """生成暖红锤纹红铜漫反射与锤点凹凸图。"""
    rng = _rng(3102)
    yy, xx = np.mgrid[0:size, 0:size]
    rgb = np.full((size, size, 3), [166, 98, 62], dtype=np.float32)
    bump = np.full((size, size, 3), 138.0, dtype=np.float32)
    for _ in range(56):
        cx = rng.uniform(0, size)
        cy = rng.uniform(0, size)
        rad = rng.uniform(10, 22)
        dx = np.minimum(np.abs(xx - cx), size - np.abs(xx - cx))
        dy = np.minimum(np.abs(yy - cy), size - np.abs(yy - cy))
        d2 = (dx * dx + dy * dy) / (rad * rad)
        mask = d2 < 1.0
        dent = np.where(mask, np.maximum(0.0, 1.0 - d2) ** 0.7, 0.0)
        bump[:, :, :] -= dent[:, :, None] * 26.0
        rgb[:, :, 0] += dent * 14.0 - mask * 6.0
        rgb[:, :, 1] += dent * 8.0 - mask * 4.0
        rgb[:, :, 2] += dent * 4.0 - mask * 3.0
    rgb += rng.normal(0.0, 2.5, (size, size, 1))
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_riveted_bronze_tex(size: int = 256) -> tuple[np.ndarray, np.ndarray]:
    """生成深青铜铆钉铁板拼缝贴图（用于煤水车箱体、底座、桥梁腹板）。"""
    rng = _rng(3103)
    rgb = np.full((size, size, 3), [114, 86, 62], dtype=np.float32)
    bump = np.full((size, size, 3), 120.0, dtype=np.float32)
    yy, xx = np.mgrid[0:size, 0:size]
    # 分 2x2 钢板拼缝
    for p in [0, size // 2]:
        seam_x = np.abs(xx - p) < 2
        seam_y = np.abs(yy - p) < 2
        seam = seam_x | seam_y
        rgb[seam] *= 0.56
        bump[seam] = 50.0
    # 沿拼缝两侧排布圆凸铆钉
    rivets = []
    step = 24
    for p in [0, size // 2]:
        for k in range(12, size, step):
            rivets.append(((p + 9) % size, k))
            rivets.append(((p - 9) % size, k))
            rivets.append((k, (p + 9) % size))
            rivets.append((k, (p - 9) % size))
    for rx, ry in rivets:
        dx = xx - rx
        dy = yy - ry
        d2 = (dx * dx + dy * dy) / (4.0 * 4.0)
        m = d2 < 1.0
        dome = np.where(m, np.sqrt(np.clip(1.0 - d2, 0.0, 1.0)), 0.0)
        rgb[:, :, 0] = np.where(m, 148 + dome * 32, rgb[:, :, 0])
        rgb[:, :, 1] = np.where(m, 110 + dome * 24, rgb[:, :, 1])
        rgb[:, :, 2] = np.where(m, 68 + dome * 16, rgb[:, :, 2])
        bump[:, :, :] = np.where(m[:, :, None], 130 + dome[:, :, None] * 115, bump)
    rgb += rng.normal(0.0, 3.5, (size, size, 1))
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_mahogany_tex(size: int = 256) -> tuple[np.ndarray, np.ndarray]:
    """生成维多利亚深红木精细直纹与黄铜镶线面板贴图。"""
    rng = _rng(3104)
    yy, xx = np.mgrid[0:size, 0:size]
    rgb = np.full((size, size, 3), [108, 48, 30], dtype=np.float32)
    wave = np.sin(yy * 0.24 + np.sin(xx * 0.045) * 2.0) * 12.0
    streak = rng.normal(0.0, 3.6, (size, 1))
    rgb[:, :, 0] += wave + streak
    rgb[:, :, 1] += (wave + streak) * 0.45
    rgb[:, :, 2] += (wave + streak) * 0.30
    bump = np.full((size, size, 3), 128.0, dtype=np.float32) + (wave * 1.4)[:, :, None]
    # 细金边边框提示木作镶嵌感
    margin = 12
    border = (
        ((xx >= margin) & (xx <= margin + 3))
        | ((xx >= size - margin - 3) & (xx <= size - margin))
        | ((yy >= margin) & (yy <= margin + 3))
        | ((yy >= size - margin - 3) & (yy <= size - margin))
    )
    rgb[border] = [188, 148, 82]
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_clock_dial_tex(size: int = 256) -> np.ndarray:
    """生成 256×256 象牙底复古刻度钟盘贴图（无数字、双刻度环 + 中心星饰）。"""
    rgb = np.full((size, size, 3), [236, 222, 194], dtype=np.float32)
    cx, cy = size * 0.5, size * 0.5
    yy, xx = np.mgrid[0:size, 0:size]
    dx = xx - cx
    dy = yy - cy
    rr = np.sqrt(dx * dx + dy * dy)
    ang = np.arctan2(dy, dx)

    vignette = np.clip((rr / (size * 0.5)), 0.0, 1.0) ** 2.2 * 34.0
    rgb -= vignette[:, :, None]

    # 外圈黄铜装饰环与刻度圈（按 256 比例缩放）
    rgb[(rr >= 110) & (rr <= 124)] = [174, 134, 68]
    rgb[(rr >= 93) & (rr <= 97)] = [56, 38, 22]
    rgb[(rr >= 60) & (rr <= 63)] = [152, 114, 54]

    for i in range(60):
        a = (i / 60.0) * math.pi * 2.0
        is_hr = (i % 5 == 0)
        r0 = 96 if is_hr else 102
        r1 = 108
        w = 2.4 if is_hr else 1.0
        px, py = np.cos(a), np.sin(a)
        proj = dx * px + dy * py
        perp = np.abs(-dx * py + dy * px)
        mask = (proj >= r0) & (proj <= r1) & (perp <= w)
        rgb[mask] = [44, 28, 18]

    for h in range(12):
        a = (h / 12.0) * math.pi * 2.0 - math.pi * 0.5
        rx = cx + math.cos(a) * 77
        ry = cy + math.sin(a) * 77
        d2 = (xx - rx) ** 2 + (yy - ry) ** 2
        if h % 3 == 0:
            dist_l1 = np.abs(xx - rx) + np.abs(yy - ry)
            rgb[dist_l1 < 9] = [42, 26, 18]
            rgb[(dist_l1 >= 9) & (dist_l1 < 12)] = [180, 138, 66]
        else:
            rgb[d2 < 4.8 * 4.8] = [54, 34, 20]

    star_r = 23 + 22 * np.abs(np.cos(ang * 4.0)) ** 3.0
    rgb[rr < star_r] = [174, 132, 62]
    rgb[rr < 11] = [58, 36, 22]
    rgb[rr < 5] = [204, 162, 84]
    return _clamp_u8(rgb)


def _gen_airship_canvas_tex(size: int = 256) -> np.ndarray:
    """生成米黄复古亚麻飞艇气囊贴图（分瓣纵缝 + 暖金压边线）。"""
    rng = _rng(3105)
    yy, xx = np.mgrid[0:size, 0:size]
    rgb = np.full((size, size, 3), [224, 208, 174], dtype=np.float32)
    weave = (np.sin(xx * 0.85) + np.sin(yy * 0.85)) * 2.2 + rng.normal(0.0, 2.8, (size, size))
    rgb += weave[:, :, None]
    gores = 12
    gw = size / gores
    gi = np.floor(xx / gw).astype(np.int32)
    alt = (gi % 2 == 0).astype(np.float32)
    rgb[:, :, 0] += (alt - 0.5) * 12.0
    rgb[:, :, 1] += (alt - 0.5) * 10.0
    rgb[:, :, 2] += (alt - 0.5) * 7.0
    local_x = np.mod(xx, gw)
    seam = (local_x < 1.8) | (local_x > gw - 1.8)
    rgb[seam] = [158, 122, 68]
    for hy in [48, 128, 208]:
        rgb[np.abs(yy - hy) < 2] = [172, 134, 68]
    return _clamp_u8(rgb)


def _gen_balloon_tex(
    color_a: tuple[int, int, int],
    color_b: tuple[int, int, int],
    gold: tuple[int, int, int],
    seed: int,
    size: int = 256,
) -> np.ndarray:
    """生成复古热气球分瓣竖条纹 + 赤道菱格金边贴图。"""
    rng = _rng(seed)
    yy, xx = np.mgrid[0:size, 0:size]
    gores = 12
    gw = size / gores
    gi = np.floor(xx / gw).astype(np.int32)
    rgb = np.zeros((size, size, 3), dtype=np.float32)
    for c in range(3):
        rgb[:, :, c] = np.where(gi % 2 == 0, color_a[c], color_b[c])
    band = (yy > size * 0.34) & (yy < size * 0.66)
    diamond = np.abs(np.mod(xx, 32) - 16) + np.abs(np.mod(yy, 32) - 16)
    d_line = band & (diamond > 13) & (diamond < 16.5)
    rgb[d_line] = gold
    lx = np.mod(xx, gw)
    seam = (lx < 1.8) | (lx > gw - 1.8)
    rgb[seam] = gold
    edge_h = (np.abs(yy - size * 0.34) < 3) | (np.abs(yy - size * 0.66) < 3)
    rgb[edge_h] = gold
    rgb += rng.normal(0.0, 2.8, (size, size, 1))
    return _clamp_u8(rgb)


def build_steampunk_materials() -> dict:
    """构建并返回全部蒸汽朋克 PBR 材质字典（256×256 轻量贴图，自动 pack）。"""
    # 收敛为温润缎面复古黄铜/古铜色板；黄铜去除凹凸贴图彻底杜绝斜纹，其余材质转为真正切线空间法线图
    brass_rgb, _ = _gen_brushed_metal_tex((190, 148, 78), 3101)
    brass_hi_rgb, _ = _gen_brushed_metal_tex((216, 174, 96), 3106)
    copper_rgb, copper_bump = _gen_hammered_copper_tex()
    bronze_rgb, bronze_bump = _gen_riveted_bronze_tex()
    mahog_rgb, mahog_bump = _gen_mahogany_tex()
    dial_rgb = _gen_clock_dial_tex()
    airship_rgb = _gen_airship_canvas_tex()
    b_red_rgb = _gen_balloon_tex((162, 62, 52), (226, 198, 138), (198, 158, 82), 3201)
    b_teal_rgb = _gen_balloon_tex((72, 130, 122), (224, 204, 152), (196, 158, 84), 3202)
    b_purple_rgb = _gen_balloon_tex((124, 90, 138), (222, 196, 142), (198, 158, 84), 3203)

    img_brass = make_packed_image("SP_Brass", brass_rgb)
    img_brass_hi = make_packed_image("SP_BrassBright", brass_hi_rgb)
    img_copper = make_packed_image("SP_Copper", copper_rgb)
    img_copper_n = make_packed_image("SP_CopperNormal", _height_to_normal_rgb(copper_bump, 0.65), colorspace="Non-Color")
    img_bronze = make_packed_image("SP_Bronze", bronze_rgb)
    img_bronze_n = make_packed_image("SP_BronzeNormal", _height_to_normal_rgb(bronze_bump, 0.85), colorspace="Non-Color")
    img_mahog = make_packed_image("SP_Mahogany", mahog_rgb)
    img_mahog_n = make_packed_image("SP_MahoganyNormal", _height_to_normal_rgb(mahog_bump, 0.55), colorspace="Non-Color")
    img_dial = make_packed_image("SP_ClockDial", dial_rgb)
    img_airship = make_packed_image("SP_AirshipCanvas", airship_rgb)
    img_b_red = make_packed_image("SP_BalloonRed", b_red_rgb)
    img_b_teal = make_packed_image("SP_BalloonTeal", b_teal_rgb)
    img_b_purple = make_packed_image("SP_BalloonPurple", b_purple_rgb)

    return {
        "brass": make_textured_material("Mat_SP_Brass", img_brass, roughness=0.34, metallic=0.64, bump_strength=0.0),
        "brass_bright": make_textured_material("Mat_SP_BrassBright", img_brass_hi, roughness=0.28, metallic=0.68, bump_strength=0.0),
        "copper": make_textured_material("Mat_SP_Copper", img_copper, roughness=0.32, metallic=0.66, normal_image=img_copper_n, normal_strength=0.3),
        "bronze": make_textured_material("Mat_SP_Bronze", img_bronze, roughness=0.40, metallic=0.54, normal_image=img_bronze_n, normal_strength=0.3),
        "mahogany": make_textured_material("Mat_SP_Mahogany", img_mahog, roughness=0.46, metallic=0.04, normal_image=img_mahog_n, normal_strength=0.28),
        "wood_warm": make_solid_material("Mat_SP_WoodWarm", (0.50, 0.34, 0.21), roughness=0.74, metallic=0.0),
        "clock_dial": make_textured_material("Mat_SP_ClockDial", img_dial, roughness=0.42, metallic=0.08, bump_strength=0.0),
        "airship_canvas": make_textured_material("Mat_SP_AirshipCanvas", img_airship, roughness=0.78, metallic=0.0, bump_strength=0.0),
        "balloon_red": make_textured_material("Mat_SP_BalloonRed", img_b_red, roughness=0.74, metallic=0.0),
        "balloon_teal": make_textured_material("Mat_SP_BalloonTeal", img_b_teal, roughness=0.74, metallic=0.0),
        "balloon_purple": make_textured_material("Mat_SP_BalloonPurple", img_b_purple, roughness=0.74, metallic=0.0),
        "iron": make_solid_material("Mat_SP_Iron", (0.16, 0.14, 0.13), roughness=0.42, metallic=0.76),
        "wood_plank": make_solid_material("Mat_SP_WoodPlank", (0.48, 0.30, 0.17), roughness=0.68, metallic=0.0),
        "wicker": make_solid_material("Mat_SP_Wicker", (0.56, 0.39, 0.22), roughness=0.88, metallic=0.0),
        "stone_base": make_solid_material("Mat_SP_StoneBase", (0.56, 0.50, 0.43), roughness=0.86, metallic=0.0),
        "sail_cloth": make_solid_material("Mat_SP_SailCloth", (0.93, 0.88, 0.76), roughness=0.86, metallic=0.0, alpha=0.58),
        "rope": make_solid_material("Mat_SP_Rope", (0.36, 0.26, 0.17), roughness=0.92, metallic=0.0),
        "valve_red": make_solid_material("Mat_SP_ValveRed", (0.64, 0.19, 0.14), roughness=0.46, metallic=0.18),
        "lantern_glass": make_solid_material("Mat_SP_LanternGlass", (0.98, 0.90, 0.72), roughness=0.08, metallic=0.0, alpha=0.34),
        "filament_glow": make_solid_material("Mat_SP_FilamentGlow", (1.0, 0.82, 0.42), roughness=0.18, emission_strength=3.6, emission_color=(1.0, 0.72, 0.24)),
        "moon_glow": make_solid_material("Mat_SP_MoonGlow", (1.0, 0.93, 0.70), roughness=0.22, emission_strength=3.2, emission_color=(1.0, 0.86, 0.48)),
        "sun_glow": make_solid_material("Mat_SP_SunGlow", (1.0, 0.78, 0.30), roughness=0.16, emission_strength=3.8, emission_color=(1.0, 0.70, 0.18)),
        "burner_glow": make_solid_material("Mat_SP_BurnerGlow", (1.0, 0.62, 0.18), roughness=0.2, emission_strength=4.0, emission_color=(1.0, 0.50, 0.12)),
        "window_glow": make_solid_material("Mat_SP_WindowGlow", (1.0, 0.84, 0.48), roughness=0.2, emission_strength=2.2, emission_color=(1.0, 0.72, 0.28)),
        "bulb_warm": make_solid_material("Mat_SP_BulbWarm", (1.0, 0.88, 0.56), roughness=0.15, emission_strength=2.8, emission_color=(1.0, 0.78, 0.34)),
        "planet_teal": make_solid_material("Mat_SP_PlanetTeal", (0.28, 0.66, 0.72), roughness=0.24, metallic=0.22),
        "planet_amber": make_solid_material("Mat_SP_PlanetAmber", (0.86, 0.58, 0.22), roughness=0.26, metallic=0.28),
        "planet_crimson": make_solid_material("Mat_SP_PlanetCrimson", (0.72, 0.28, 0.24), roughness=0.28, metallic=0.18),
    }
