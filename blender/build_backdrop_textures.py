"""
模块职责：1:1 复刻 Three.js 三套 360° 世界背景的高精贴图生成器（NumPy + Pillow），
输出至 blender/textures/backdrops/，供 Blender Cycles 世界环境与 3D 透明图层直接采样：
  1. 童话纸艺（对齐 papercraftBackdrop.js + A_layered_papercraft_alps_ref.jpg）：
     - paper_sky_equirect.png (2560x1280)：北欧普鲁士卡纸夜空 + 棉纸纤维 + 山脊暖灯箱辉光 + 520 颗白纸星点
     - paper_moon.png (512x512 RGBA)：暖奶油发光剪纸弦月 + 纸艺微影
     - paper_cloud_0.png / paper_cloud_1.png (512x256 RGBA)：双层浮雕光滑剪纸白云（无圆盘拼接缝）
     - paper_snowflake.png (256x256 RGBA)：六瓣对称北欧剪纸雪花
     - paper_star.png (256x256 RGBA)：亮暗十面折纸金色五角星
  2. 蒸汽朋克（对齐 steampunkBackdrop.js + A_clockwork_horizon_ref.jpg）：
     - sp_sky_equirect.png (2560x1280)：维多利亚普鲁士蓝暮空 + 暖琥珀古铜蒸汽云与地平辉光 + 780 颗锐星
     - sp_dial_astrolabe.png (1024x1024 RGBA)：罗马数字大星盘 + 3 条倾斜行星椭圆轨道 + 星珠 + 八芒罗盘核
     - sp_dial_roman.png (1024x1024 RGBA)：古典罗马数字镂空钟表轮 + 36 内齿 + 8 辐条 + 古典指针
     - sp_dial_gear.png (1024x1024 RGBA)：24 齿镂空黄铜大齿轮 + 倒角高光 + 12 铆钉
  3. 星空星座（对齐 celestialBackdrop.js + B_storybook_watercolor.jpg）：
     - zod_sky_equirect.png (3072x1536)：360° 五色童话水彩银河（深普鲁士蓝底 + 兰紫/烟粉/孔雀青/奶油金 + 暗尘裂隙 + 湿边沉淀 + 水彩纸纹 + 1500 星钻）
     - zod_diamond_star.png (256x256 RGBA)：宝石级凹弧四芒菱形星钻 ✦
     - zod_glyph_leo.png / zod_glyph_libra.png (256x256 RGBA)：发光烫金 ♌ / ♎ 符号
     - zod_meteor_cyan.png / zod_meteor_gold.png (512x128 RGBA)：针尖星芒白芯 + 丝滑渐隐长锥彗尾

运行方式：
  python blender/build_backdrop_textures.py
"""
import math
import os
import time
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "textures", "backdrops")
os.makedirs(OUT_DIR, exist_ok=True)


# ---------- 快速向量化 3D 噪声（用于 360° 无缝球面天空贴图） ----------

def _hash3(ix, iy, iz):
    # 确定性无周期伪随机，与 GLSL hash31 同分布
    p = np.sin(ix * 127.1 + iy * 311.7 + iz * 74.7) * 43758.5453123
    return p - np.floor(p)


def noise3(x, y, z):
    ix = np.floor(x)
    iy = np.floor(y)
    iz = np.floor(z)
    fx = x - ix
    fy = y - iy
    fz = z - iz
    ux = fx * fx * (3.0 - 2.0 * fx)
    uy = fy * fy * (3.0 - 2.0 * fy)
    uz = fz * fz * (3.0 - 2.0 * fz)

    n000 = _hash3(ix, iy, iz)
    n100 = _hash3(ix + 1, iy, iz)
    n010 = _hash3(ix, iy + 1, iz)
    n110 = _hash3(ix + 1, iy + 1, iz)
    n001 = _hash3(ix, iy, iz + 1)
    n101 = _hash3(ix + 1, iy, iz + 1)
    n011 = _hash3(ix, iy + 1, iz + 1)
    n111 = _hash3(ix + 1, iy + 1, iz + 1)

    nx00 = n000 + (n100 - n000) * ux
    nx10 = n010 + (n110 - n010) * ux
    nx01 = n001 + (n101 - n001) * ux
    nx11 = n011 + (n111 - n011) * ux
    nxy0 = nx00 + (nx10 - nx00) * uy
    nxy1 = nx01 + (nx11 - nx01) * uy
    return nxy0 + (nxy1 - nxy0) * uz


def fbm3(x, y, z, octaves=5):
    v = np.zeros_like(x, dtype=np.float32)
    amp = 0.5
    px, py, pz = x.astype(np.float32), y.astype(np.float32), z.astype(np.float32)
    for _ in range(octaves):
        v += amp * noise3(px, py, pz)
        px = px * 2.06 + 3.1
        py = py * 2.06 + 1.7
        pz = pz * 2.06 + 2.3
        amp *= 0.5
    return v


def ridged3(x, y, z, octaves=4):
    v = np.zeros_like(x, dtype=np.float32)
    amp = 0.52
    px, py, pz = x.astype(np.float32), y.astype(np.float32), z.astype(np.float32)
    for _ in range(octaves):
        n = 1.0 - np.abs(noise3(px, py, pz) * 2.0 - 1.0)
        v += amp * (n * n)
        px = px * 2.12 + 1.9
        py = py * 2.12 + 4.3
        pz = pz * 2.12 - 2.7
        amp *= 0.48
    return v


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def equirect_three_dirs(w, h):
    """
    生成每个等距柱状像素对应的 Three.js 单位方向向量 (dx, dy, dz)，
    严格匹配 Blender Cycles Environment Texture (Equirectangular) 映射：
      Blender u = (-atan2(by, bx) + pi) / (2*pi) -> phi = pi - 2*pi*u
      Blender +Y（即 Three.js -Z 正后方）落在 u = 0.25 处。
    """
    u = (np.arange(w, dtype=np.float32) + 0.5) / w
    v = 1.0 - (np.arange(h, dtype=np.float32) + 0.5) / h
    uu, vv = np.meshgrid(u, v)
    phi = np.pi - 2.0 * np.pi * uu
    el = (vv - 0.5) * np.pi
    ce = np.cos(el)
    bx = ce * np.cos(phi)
    by = ce * np.sin(phi)
    bz = np.sin(el)
    # Blender (bx, by, bz) -> Three.js (dx=bx, dy=bz, dz=-by)
    return bx, bz, -by


def dir_to_uv_pixel(dx, dy, dz, w, h):
    """将单个 Three.js 方向向量 (dx, dy, dz) 映射回 Blender 等距柱状贴图像素坐标 (cx, cy)。"""
    bx, by, bz = dx, -dz, dy
    r = math.sqrt(bx * bx + by * by + bz * bz) + 1e-8
    bx, by, bz = bx / r, by / r, bz / r
    u = (-math.atan2(by, bx) + math.pi) / (2.0 * math.pi)
    v = (math.asin(max(-1.0, min(1.0, bz))) + math.pi * 0.5) / math.pi
    return (u % 1.0) * w, (1.0 - v) * h


def to_srgb_u8(lin_rgb):
    srgb = np.power(np.clip(lin_rgb, 0.0, 1.0), 1.0 / 2.2)
    return (srgb * 255.0 + 0.5).astype(np.uint8)


def srgb_to_lin(rgb):
    return np.power(np.array(rgb, dtype=np.float32), 2.2)


def load_serif_font(px):
    for p in [
        r"C:\Windows\Fonts\georgia.ttf",
        r"C:\Windows\Fonts\georgiab.ttf",
        r"C:\Windows\Fonts\times.ttf",
        r"C:\Windows\Fonts\cambria.ttc",
    ]:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, px)
            except Exception:
                pass
    return ImageFont.load_default()


def load_symbol_font(px):
    for p in [
        r"C:\Windows\Fonts\seguisym.ttf",
        r"C:\Windows\Fonts\cambria.ttc",
        r"C:\Windows\Fonts\georgia.ttf",
    ]:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, px)
            except Exception:
                pass
    return ImageFont.load_default()


def stamp_star(img_arr, cx, cy, radius, color_srgb, diamond=False, alpha=1.0):
    """在浮点 sRGB 图像上精确盖印一颗柔和圆星或锐利凹弧四芒星钻。"""
    h, w, _ = img_arr.shape
    r_int = max(2, int(math.ceil(radius * 2.2)))
    x0, x1 = int(cx) - r_int, int(cx) + r_int + 1
    y0, y1 = max(0, int(cy) - r_int), min(h, int(cy) + r_int + 1)
    if y0 >= y1:
        return
    xs = (np.arange(x0, x1, dtype=np.float32) - cx)[None, :]
    ys = (np.arange(y0, y1, dtype=np.float32) - cy)[:, None]
    d2 = (xs * xs + ys * ys) / (radius * radius + 1e-6)
    if diamond:
        ax = np.abs(xs) / (radius * 1.15 + 1e-6)
        ay = np.abs(ys) / (radius * 1.35 + 1e-6)
        core = np.exp(-d2 * 5.2)
        spike_v = np.exp(-ax * 8.5 - ay * 1.65)
        spike_h = np.exp(-ay * 8.5 - ax * 1.85)
        halo = np.exp(-d2 * 0.75) * 0.28
        mask = np.clip(core * 1.15 + (spike_v + spike_h) * 0.85 + halo, 0.0, 1.3) * alpha
    else:
        mask = np.exp(-d2 * 2.2) * alpha
    col_x = np.arange(x0, x1) % w
    sub = img_arr[y0:y1, col_x]
    c = np.array(color_srgb, dtype=np.float32)[None, None, :]
    img_arr[y0:y1, col_x] = np.clip(sub + c * mask[:, :, None], 0.0, 1.0)


# =====================================================================
# 1. 童话纸艺贴图组（papercraftBackdrop.js + A_layered_papercraft_alps_ref.jpg）
# =====================================================================

def build_papercraft_textures():
    t0 = time.time()
    w, h = 2560, 1280
    dx, dy, dz = equirect_three_dirs(w, h)

    # 1A. 360° 北欧普鲁士卡纸夜空 + 山脊后柔和灯箱暖辉 + 细腻棉纸纤维
    c_zenith = srgb_to_lin((0.056, 0.122, 0.222))
    c_mid = srgb_to_lin((0.112, 0.208, 0.332))
    c_backlit = srgb_to_lin((0.880, 0.680, 0.430))

    to_mid = smoothstep(-0.28, -0.14, dy)[..., None]
    to_top = smoothstep(-0.10, 0.14, dy)[..., None]
    col = c_mid * 0.85 * (1.0 - to_mid) + c_mid * to_mid
    col = col * (1.0 - to_top) + c_zenith * to_top

    # 山谷后方灯箱暖奶油微光（紧收在 dy ≈ -0.16..-0.03，衬出折纸雪山柔和剪影）
    rim = np.exp(-np.power((dy + 0.12) / 0.085, 2.0))[..., None]
    col = col + c_backlit * rim * 0.36

    # 3D 球面双频棉纸纤维肌理
    fib = noise3(dx * 24.0, dy * 24.0, dz * 24.0) * 0.55 + noise3(dx * 68.0, dy * 68.0, dz * 68.0) * 0.45
    col = col * (0.955 + 0.09 * fib[..., None])

    srgb = np.power(np.clip(col, 0.0, 1.0), 1.0 / 2.2)
    # 520 颗柔和圆润白纸星点（仅分布于深蓝上空 dy > -0.06）
    rng = np.random.default_rng(202601)
    for _ in range(520):
        th = rng.random() * math.tau
        yd = -0.04 + (rng.random() ** 0.72) * 0.98
        rh = math.sqrt(max(1e-4, 1.0 - yd * yd))
        px, py = dir_to_uv_pixel(math.sin(th) * rh, yd, -math.cos(th) * rh, w, h)
        r_star = 1.1 + rng.random() * 1.4
        stamp_star(srgb, px, py, r_star, (0.97, 0.98, 1.0), diamond=False, alpha=0.82)

    Image.fromarray((np.clip(srgb, 0.0, 1.0) * 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "paper_sky_equirect.png")
    )

    # 1B. 暖奶油发光剪纸弦月（512x512 RGBA，还原 A_layered_papercraft_alps_ref.jpg 圆润弯月）
    sz = 512
    cx, cy = sz // 2, sz // 2
    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    # 柔和暖奶油光晕
    dist_g = np.sqrt((xx - (cx - 10)) ** 2 + (yy - cy) ** 2) / 240.0
    halo_a = np.clip(np.exp(-dist_g * dist_g * 3.8) * 0.50, 0.0, 1.0)
    canvas = np.zeros((sz, sz, 4), dtype=np.float32)
    canvas[..., 0] = 1.0
    canvas[..., 1] = 0.93
    canvas[..., 2] = 0.72
    canvas[..., 3] = halo_a

    # 弦月剪纸轮廓（外圆 r=134 减去偏移内圆 (cx+56, cy-32, r=116)）
    d_out = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    d_in = np.sqrt((xx - (cx + 56.0)) ** 2 + (yy - (cy - 32.0)) ** 2)
    mask_out = np.clip((134.5 - d_out) * 0.85, 0.0, 1.0)
    mask_in = np.clip((d_in - 116.5) * 0.85, 0.0, 1.0)
    moon_m = mask_out * mask_in
    # 柔和纸艺投射阴影
    sh_img = Image.fromarray((moon_m * 115).astype(np.uint8)).filter(ImageFilter.GaussianBlur(10))
    sh_arr = np.roll(np.roll(np.array(sh_img, dtype=np.float32) / 255.0, 9, axis=0), 6, axis=1)
    # 叠加阴影再绘温暖奶油渐变月体
    grad_t = np.clip(((xx - (cx - 120)) + (yy - (cy - 120))) / 460.0, 0.0, 1.0)
    m_r = 1.00 * (1 - grad_t) + 0.93 * grad_t
    m_g = 0.97 * (1 - grad_t) + 0.82 * grad_t
    m_b = 0.87 * (1 - grad_t) + 0.54 * grad_t

    out_img = Image.fromarray((canvas * 255).astype(np.uint8), "RGBA")
    sh_rgba = np.zeros((sz, sz, 4), dtype=np.uint8)
    sh_rgba[..., 0], sh_rgba[..., 1], sh_rgba[..., 2] = 16, 28, 48
    sh_rgba[..., 3] = (sh_arr * 255).astype(np.uint8)
    out_img = Image.alpha_composite(out_img, Image.fromarray(sh_rgba, "RGBA"))

    moon_rgba = np.zeros((sz, sz, 4), dtype=np.uint8)
    moon_rgba[..., 0] = (m_r * 255).astype(np.uint8)
    moon_rgba[..., 1] = (m_g * 255).astype(np.uint8)
    moon_rgba[..., 2] = (m_b * 255).astype(np.uint8)
    moon_rgba[..., 3] = (moon_m * 255).astype(np.uint8)
    out_img = Image.alpha_composite(out_img, Image.fromarray(moon_rgba, "RGBA"))
    out_img.save(os.path.join(OUT_DIR, "paper_moon.png"))

    # 1C. 双层浮雕剪纸白云（512x256 RGBA，绝对光滑单轮廓无圆盘拼接缝）
    for variant in (0, 1):
        cw, ch = 512, 256
        puffs = (
            [(-142, 24, 46), (-80, -2, 62), (6, -24, 78), (92, 2, 58), (148, 26, 42)]
            if variant == 0
            else [(-128, 26, 44), (-52, -14, 68), (38, -8, 64), (118, 22, 46)]
        )

        def draw_cloud_mask(ox, oy, sc):
            im = Image.new("L", (cw, ch), 0)
            dr = ImageDraw.Draw(im)
            base_y = oy + 52 * sc
            x_min = ox + (puffs[0][0] - puffs[0][2] * 0.78) * sc
            x_max = ox + (puffs[-1][0] + puffs[-1][2] * 0.78) * sc
            dr.rectangle([x_min, base_y - 36 * sc, x_max, base_y], fill=255)
            for px, py, pr in puffs:
                cxp, cyp, r = ox + px * sc, oy + py * sc, pr * sc
                dr.ellipse([cxp - r, cyp - r, cxp + r, cyp + r], fill=255)
            # 切平底边形成利落手剪卡纸云底
            dr.rectangle([0, int(base_y), cw, ch], fill=0)
            return im.filter(ImageFilter.GaussianBlur(0.8))

        base_im = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        # 后层偏冷灰蓝剪纸云 + 投影
        m_back = draw_cloud_mask(cw * 0.5 + 14, ch * 0.54 - 6, 0.96)
        sh_b = m_back.filter(ImageFilter.GaussianBlur(10))
        sh_b_im = Image.new("RGBA", (cw, ch), (12, 22, 40, 0))
        sh_b_im.putalpha(sh_b.point(lambda p: int(p * 0.38)))
        base_im = Image.alpha_composite(base_im, Image.new("RGBA", (cw, ch), (0, 0, 0, 0)))
        sh_off = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        sh_off.paste(sh_b_im, (4, 10))
        base_im = Image.alpha_composite(base_im, sh_off)

        back_layer = Image.new("RGBA", (cw, ch), (196, 208, 222, 255))
        back_layer.putalpha(m_back)
        base_im = Image.alpha_composite(base_im, back_layer)

        # 前层暖奶油白厚卡纸云（上下柔和渐变，底边承接灯箱暖色）
        m_front = draw_cloud_mask(cw * 0.5 - 6, ch * 0.56, 0.92)
        sh_f = m_front.filter(ImageFilter.GaussianBlur(7))
        sh_f_im = Image.new("RGBA", (cw, ch), (16, 26, 44, 0))
        sh_f_im.putalpha(sh_f.point(lambda p: int(p * 0.30)))
        sh_fo = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        sh_fo.paste(sh_f_im, (2, 7))
        base_im = Image.alpha_composite(base_im, sh_fo)

        fg_arr = np.zeros((ch, cw, 4), dtype=np.uint8)
        gt = np.clip((np.arange(ch, dtype=np.float32)[:, None] - ch * 0.22) / (ch * 0.58), 0.0, 1.0)
        fg_arr[..., 0] = (246 * (1 - gt) + 225 * gt).astype(np.uint8)
        fg_arr[..., 1] = (247 * (1 - gt) + 209 * gt).astype(np.uint8)
        fg_arr[..., 2] = (248 * (1 - gt) + 186 * gt).astype(np.uint8)
        fg_arr[..., 3] = np.array(m_front, dtype=np.uint8)
        base_im = Image.alpha_composite(base_im, Image.fromarray(fg_arr, "RGBA"))
        base_im.save(os.path.join(OUT_DIR, f"paper_cloud_{variant}.png"))

    # 1D. 六瓣对称北欧剪纸雪花（256x256 RGBA，2x 超采样抗锯齿）
    ss = 512
    im = Image.new("RGBA", (ss, ss), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    c0 = ss * 0.5
    white = (246, 248, 252, 255)
    # 中心六角环
    hex_pts = [(c0 + math.cos(i * math.tau / 6) * 48, c0 + math.sin(i * math.tau / 6) * 48) for i in range(6)]
    for i in range(6):
        dr.line([hex_pts[i], hex_pts[(i + 1) % 6]], fill=white, width=13)
    for i in range(6):
        a = i * math.tau / 6.0
        ux, uy = math.sin(a), -math.cos(a)
        px, py = math.cos(a), math.sin(a)
        dr.line([(c0, c0), (c0 + ux * 206, c0 + uy * 206)], fill=white, width=15)
        for d_len, b_len in [(92, 52), (148, 44)]:
            bx, by = c0 + ux * d_len, c0 + uy * d_len
            for sgn in (-1, 1):
                ex = bx + (ux * 0.68 + px * sgn * 0.72) * b_len
                ey = by + (uy * 0.68 + py * sgn * 0.72) * b_len
                dr.line([(bx, by), (ex, ey)], fill=white, width=12)
        # 末梢菱形饰尖
        tip = [
            (c0 + ux * 228, c0 + uy * 228),
            (c0 + ux * 204 + px * 15, c0 + uy * 204 + py * 15),
            (c0 + ux * 180, c0 + uy * 180),
            (c0 + ux * 204 - px * 15, c0 + uy * 204 - py * 15),
        ]
        dr.polygon(tip, fill=white)
    im.resize((256, 256), Image.Resampling.LANCZOS).save(os.path.join(OUT_DIR, "paper_snowflake.png"))

    # 1E. 立体折纸金色五角星（256x256 RGBA，明暗十面折痕）
    ss = 512
    yy, xx = np.mgrid[0:ss, 0:ss].astype(np.float32)
    dist = np.sqrt((xx - ss * 0.5) ** 2 + (yy - ss * 0.5) ** 2) / (ss * 0.46)
    g_arr = np.zeros((ss, ss, 4), dtype=np.uint8)
    g_arr[..., 0], g_arr[..., 1], g_arr[..., 2] = 255, 224, 146
    g_arr[..., 3] = (np.clip(np.exp(-dist * dist * 4.5) * 0.42, 0.0, 1.0) * 255).astype(np.uint8)
    im = Image.fromarray(g_arr, "RGBA")
    dr = ImageDraw.Draw(im)
    c0 = ss * 0.5
    pts = []
    for i in range(10):
        a = i * math.pi / 5.0 - math.pi * 0.5
        r = 184 if i % 2 == 0 else 76
        pts.append((c0 + math.cos(a) * r, c0 + math.sin(a) * r))
    for i in range(10):
        col_f = (253, 227, 155, 255) if i % 2 == 0 else (210, 162, 76, 255)
        dr.polygon([(c0, c0), pts[i], pts[(i + 1) % 10]], fill=col_f)
    im.resize((256, 256), Image.Resampling.LANCZOS).save(os.path.join(OUT_DIR, "paper_star.png"))
    print(f"[贴图] 童话纸艺 6 张贴图生成完成 ({time.time() - t0:.2f}s)")


# =====================================================================
# 2. 蒸汽朋克贴图组（steampunkBackdrop.js + A_clockwork_horizon_ref.jpg）
# =====================================================================

def _draw_roman_ring(dr, base_im, cx, cy, r_out, r_in, col_stroke, col_fill):
    numerals = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"]
    for rad, lw in [(r_out, 5), (r_out * 0.965, 3), (r_in, 4), (r_in * 0.96, 2)]:
        dr.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], outline=col_stroke, width=lw)
    for i in range(60):
        a = (i / 60.0) * math.tau - math.pi * 0.5
        is_hr = (i % 5 == 0)
        r0 = r_out * (0.925 if is_hr else 0.942)
        r1 = r_out * 0.965
        dr.line(
            [(cx + math.cos(a) * r0, cy + math.sin(a) * r0),
             (cx + math.cos(a) * r1, cy + math.sin(a) * r1)],
            fill=col_stroke,
            width=4 if is_hr else 2,
        )
    r_txt = (r_out * 0.93 + r_in) * 0.5
    font = load_serif_font(max(20, int((r_out - r_in) * 0.62)))
    for i, num in enumerate(numerals):
        a = (i / 12.0) * math.tau - math.pi * 0.5
        tile = Image.new("RGBA", (180, 180), (0, 0, 0, 0))
        tdr = ImageDraw.Draw(tile)
        tdr.text((90, 90), num, font=font, fill=col_fill, anchor="mm")
        rot_deg = -math.degrees(a + math.pi * 0.5)
        rt = tile.rotate(rot_deg, resample=Image.Resampling.BICUBIC, expand=False)
        tx = int(cx + math.cos(a) * r_txt - 90)
        ty = int(cy + math.sin(a) * r_txt - 90)
        base_im.alpha_composite(rt, (tx, ty))


def build_steampunk_textures():
    t0 = time.time()
    w, h = 2560, 1280
    dx, dy, dz = equirect_three_dirs(w, h)

    # 2A. 360° 维多利亚黄昏天球穹顶（严格复刻 steampunkBackdrop.js）
    c_zenith = srgb_to_lin((0.036, 0.086, 0.162))
    c_mid_teal = srgb_to_lin((0.095, 0.188, 0.272))
    c_copper = srgb_to_lin((0.640, 0.415, 0.255))
    c_peach = srgb_to_lin((0.845, 0.605, 0.365))
    c_low = srgb_to_lin((0.200, 0.132, 0.098))

    up_low = smoothstep(-0.42, -0.23, dy)[..., None]
    to_teal = smoothstep(-0.24, -0.10, dy)[..., None]
    to_zen = smoothstep(-0.12, 0.06, dy)[..., None]
    col = c_low * (1 - up_low) + c_copper * up_low
    col = col * (1 - to_teal) + c_mid_teal * to_teal
    col = col * (1 - to_zen) + c_zenith * to_zen

    w1 = fbm3(dx * 3.4, dy * 7.2, dz * 3.4, octaves=4)
    w2 = fbm3(dx * 6.2 + w1 * 1.4, dy * 11.5 - w1 * 0.7, dz * 6.2 + w1 * 1.1, octaves=4)
    cloud_band = np.exp(-np.power((dy + 0.21) / 0.11, 2.0))[..., None]
    cloud_lobe = smoothstep(0.36, 0.76, w1 * 0.58 + w2 * 0.42)[..., None]
    cloud_col = c_copper * (1 - cloud_lobe) + c_peach * cloud_lobe
    col = col * (1 - cloud_band * cloud_lobe * 0.44) + cloud_col * (cloud_band * cloud_lobe * 0.44)

    horiz_glow = np.exp(-np.power((dy + 0.24) / 0.085, 2.0))[..., None]
    az_soft = (0.78 + 0.22 * (0.5 + 0.5 * np.cos(np.arctan2(dx, -dz))))[..., None]
    col = col + c_peach * horiz_glow * az_soft * 0.28

    upper_mist = fbm3(dx * 4.2 + 1.1, dy * 4.2 + 2.3, dz * 4.2 - 1.7, octaves=3)
    col = col * (0.93 + 0.14 * upper_mist[..., None])

    srgb = np.power(np.clip(col, 0.0, 1.0), 1.0 / 2.2)
    # 780 颗高空精细暖金星钻（近地平线暖雾自然隐退）
    rng = np.random.default_rng(189212)
    for _ in range(780):
        th = rng.random() * math.tau
        yd = -0.10 + (rng.random() ** 0.78) * 1.06
        rh = math.sqrt(max(1e-4, 1.0 - yd * yd))
        fade = float(np.clip((yd + 0.12) / 0.16, 0.0, 1.0))
        if fade < 0.05:
            continue
        px, py = dir_to_uv_pixel(math.sin(th) * rh, yd, -math.cos(th) * rh, w, h)
        is_bright = rng.random() > 0.90
        stamp_star(srgb, px, py, (2.8 + rng.random() * 1.8) if is_bright else (0.9 + rng.random() * 1.1),
                   (1.0, 0.94, 0.80), diamond=is_bright, alpha=0.88 * fade)

    Image.fromarray((np.clip(srgb, 0.0, 1.0) * 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "sp_sky_equirect.png")
    )

    # 2B. 中央主星象钟盘（1024x1024 RGBA）
    sz = 1024
    cx, cy = sz // 2, sz // 2
    im = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    _draw_roman_ring(dr, im, cx, cy, 488, 382, (242, 208, 142, 235), (248, 220, 162, 245))
    for i in range(72):
        a = (i / 72.0) * math.tau
        dr.line([(cx + math.cos(a) * 490, cy + math.sin(a) * 490),
                 (cx + math.cos(a) * 504, cy + math.sin(a) * 504)], fill=(232, 192, 122, 150), width=3)
    for r in (318, 246, 168, 92):
        dr.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(238, 200, 132, 138), width=3)
    for i in range(12):
        a = (i / 12.0) * math.tau
        dr.line([(cx + math.cos(a) * 52, cy + math.sin(a) * 52),
                 (cx + math.cos(a) * 380, cy + math.sin(a) * 380)], fill=(232, 194, 126, 95), width=2)
    # 3 条倾斜椭圆行星轨道 + 星珠
    for rx, ry, rot, beads in [
        (354, 174, -0.34, [0.35, 2.38, 4.72]),
        (326, 196, 0.42, [0.95, 3.65]),
        (274, 230, -0.18, [1.72, 5.25]),
    ]:
        pts_e = []
        cr, sr = math.cos(rot), math.sin(rot)
        for k in range(129):
            ang = (k / 128.0) * math.tau
            ex, ey = math.cos(ang) * rx, math.sin(ang) * ry
            pts_e.append((cx + ex * cr - ey * sr, cy + ex * sr + ey * cr))
        dr.line(pts_e, fill=(246, 216, 154, 190), width=3)
        for ang in beads:
            ex, ey = math.cos(ang) * rx, math.sin(ang) * ry
            bx, by = cx + ex * cr - ey * sr, cy + ex * sr + ey * cr
            dr.ellipse([bx - 12, by - 12, bx + 12, by + 12], fill=(242, 202, 130, 170))
            dr.ellipse([bx - 6, by - 6, bx + 6, by + 6], fill=(255, 246, 214, 250))
    # 中心八芒星罗盘核
    star16 = [(cx + math.cos(i * math.tau / 16) * (52 if i % 2 == 0 else 18),
               cy + math.sin(i * math.tau / 16) * (52 if i % 2 == 0 else 18)) for i in range(16)]
    dr.polygon(star16, fill=(248, 220, 162, 225))
    im.save(os.path.join(OUT_DIR, "sp_dial_astrolabe.png"))

    # 2C. 古典罗马数字镂空钟表轮（1024x1024 RGBA）
    im = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    _draw_roman_ring(dr, im, cx, cy, 474, 344, (236, 196, 128, 235), (246, 214, 154, 245))
    # 36 齿内齿圈
    teeth = 36
    g_pts = []
    for i in range(teeth):
        for off, rad in [(0.0, 286), (0.25, 318), (0.55, 318), (0.80, 286)]:
            a = ((i + off) / teeth) * math.tau
            g_pts.append((cx + math.cos(a) * rad, cy + math.sin(a) * rad))
    g_pts.append(g_pts[0])
    dr.line(g_pts, fill=(232, 190, 122, 200), width=4)
    for i in range(8):
        a = (i / 8.0) * math.tau
        dr.line([(cx + math.cos(a) * 84, cy + math.sin(a) * 84),
                 (cx + math.cos(a) * 284, cy + math.sin(a) * 284)], fill=(238, 198, 132, 190), width=8)
    dr.ellipse([cx - 242, cy - 242, cx + 242, cy + 242], outline=(238, 198, 132, 190), width=6)
    dr.ellipse([cx - 88, cy - 88, cx + 88, cy + 88], outline=(238, 198, 132, 190), width=6)
    dr.line([(cx, cy), (cx + math.cos(-0.9) * 235, cy + math.sin(-0.9) * 235)], fill=(248, 220, 164, 230), width=11)
    dr.line([(cx, cy), (cx + math.cos(-2.45) * 320, cy + math.sin(-2.45) * 320)], fill=(248, 220, 164, 230), width=7)
    im.save(os.path.join(OUT_DIR, "sp_dial_roman.png"))

    # 2D. 24 齿镂空黄铜大齿轮（1024x1024 RGBA）
    mask = Image.new("L", (sz, sz), 0)
    mdr = ImageDraw.Draw(mask)
    teeth = 24
    r_root, r_tip, r_rim_in, r_hub = 418, 486, 336, 114
    poly = []
    for i in range(teeth):
        for off, rad in [(0.0, r_root), (0.16, r_tip), (0.52, r_tip), (0.68, r_root)]:
            a = ((i + off) / teeth) * math.tau
            poly.append((cx + math.cos(a) * rad, cy + math.sin(a) * rad))
    mdr.polygon(poly, fill=230)
    # 挖出 6 个扇形镂空窗与中心轴孔
    for i in range(6):
        a0 = (i / 6.0) * math.tau + 0.14
        a1 = ((i + 1) / 6.0) * math.tau - 0.14
        cut = []
        for k in range(21):
            a = a0 + (a1 - a0) * (k / 20.0)
            cut.append((cx + math.cos(a) * r_rim_in, cy + math.sin(a) * r_rim_in))
        for k in range(20, -1, -1):
            a = a0 + (a1 - a0) * (k / 20.0)
            cut.append((cx + math.cos(a) * r_hub, cy + math.sin(a) * r_hub))
        mdr.polygon(cut, fill=0)
    mdr.ellipse([cx - 48, cy - 48, cx + 48, cy + 48], fill=0)

    gear_im = Image.new("RGBA", (sz, sz), (222, 174, 104, 255))
    gear_im.putalpha(mask)
    gdr = ImageDraw.Draw(gear_im)
    for r in (r_root - 12, r_rim_in + 8, r_hub - 8):
        gdr.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 228, 168, 235), width=5)
    r_riv = (r_root + r_rim_in) * 0.5
    for i in range(12):
        a = (i / 12.0) * math.tau
        rx, ry = cx + math.cos(a) * r_riv, cy + math.sin(a) * r_riv
        gdr.ellipse([rx - 8, ry - 8, rx + 8, ry + 8], fill=(255, 236, 184, 230))
    gear_im.save(os.path.join(OUT_DIR, "sp_dial_gear.png"))
    print(f"[贴图] 蒸汽朋克 4 张贴图生成完成 ({time.time() - t0:.2f}s)")


# =====================================================================
# 3. 星空星座贴图组（celestialBackdrop.js + B_storybook_watercolor.jpg）
# =====================================================================

def build_constellation_textures():
    t0 = time.time()
    w, h = 3072, 1536
    dx, dy, dz = equirect_three_dirs(w, h)

    # 3A. 1:1 复刻 celestialBackdrop.js 水彩银河 GLSL 着色器
    mw_n = np.array([0.6614, -0.7466, 0.0719], dtype=np.float32)
    mw_n /= np.linalg.norm(mw_n)
    mw_u = np.cross(np.array([0.0, 0.0, 1.0], dtype=np.float32), mw_n)
    mw_u /= np.linalg.norm(mw_u)
    mw_v = np.cross(mw_n, mw_u)
    mw_v /= np.linalg.norm(mw_v)

    g_dist = dx * mw_n[0] + dy * mw_n[1] + dz * mw_n[2]
    fu = (dx * mw_u[0] + dy * mw_u[1] + dz * mw_u[2]) * 3.1
    fv = g_dist * 5.2
    fw = (dx * mw_v[0] + dy * mw_v[1] + dz * mw_v[2]) * 3.1

    sky_grad = smoothstep(-0.28, 0.20, dy)[..., None]
    c_hor = srgb_to_lin((0.098, 0.148, 0.268))
    c_mid = srgb_to_lin((0.058, 0.096, 0.198))
    c_zen = srgb_to_lin((0.028, 0.050, 0.122))
    sky_base = c_hor * (1 - smoothstep(0.0, 0.50, sky_grad)) + c_mid * smoothstep(0.0, 0.50, sky_grad)
    sky_base = sky_base * (1 - smoothstep(0.42, 1.0, sky_grad)) + c_zen * smoothstep(0.42, 1.0, sky_grad)

    sky_wash = fbm3(dx * 3.4 + 1.2, dy * 3.4 - 0.7, dz * 3.4 + 2.4, octaves=4)
    sky_wash_f = fbm3(dx * 7.8 + sky_wash * 1.1, dy * 7.8 + sky_wash * 1.1, dz * 7.8 + sky_wash * 1.1, octaves=3)
    wash_tint = srgb_to_lin((0.054, 0.086, 0.182)) * (1 - sky_wash[..., None]) + srgb_to_lin((0.138, 0.194, 0.324)) * sky_wash[..., None]
    sky_base = (sky_base * 0.62 + wash_tint * 0.38) * (0.90 + 0.18 * sky_wash_f[..., None])

    w1 = fbm3(fu * 0.94, fv * 0.94, fw * 0.94, octaves=5)
    w2 = fbm3(fu * 1.72 + w1 * 1.80, fv * 1.72 - w1 * 1.50, fw * 1.72 + w1 * 1.18, octaves=5)
    fine_cloud = fbm3(fu * 3.65 + w2 * 1.35, fv * 3.65 + w1 * 0.88, fw * 3.65 - w2 * 0.98, octaves=4)

    dist_w = g_dist + (w1 - 0.5) * 0.145 + (w2 - 0.5) * 0.070
    band_outer = np.exp(-dist_w * dist_w * 40.0)
    band_mid = np.exp(-dist_w * dist_w * 106.0)
    band_core = np.exp(-dist_w * dist_w * 275.0)

    cloud_field = w2 * 0.60 + fine_cloud * 0.40
    bloom_lobe = smoothstep(0.31, 0.69, cloud_field)
    bloom_rim = bloom_lobe * (1.0 - bloom_lobe) * 4.0

    # 五色水彩星河色板（1:1 对齐方案 B）
    c_outer_ind = srgb_to_lin((0.21, 0.22, 0.44))
    c_orchid = srgb_to_lin((0.47, 0.33, 0.66))
    c_rose = srgb_to_lin((0.68, 0.31, 0.50))
    c_teal = srgb_to_lin((0.20, 0.64, 0.68))
    c_gold = srgb_to_lin((0.88, 0.75, 0.57))
    c_rift = srgb_to_lin((0.048, 0.062, 0.150))
    c_edge_pool = srgb_to_lin((0.12, 0.11, 0.29))

    teal_p = smoothstep(0.38, 0.72, fbm3(fu * 1.22 + 2.8, fv * 1.22 - 0.9, fw * 1.22 + 1.4, octaves=4))[..., None]
    rose_p = smoothstep(0.42, 0.74, fbm3(fu * 1.28 - 3.3, fv * 1.28 + 1.4, fw * 1.28 + 2.7, octaves=4))[..., None]
    gold_p = smoothstep(0.50, 0.78, fbm3(fu * 1.92 + 0.7, fv * 1.92 + 2.9, fw * 1.92 - 1.6, octaves=4))[..., None]

    neb = c_outer_ind * (1 - smoothstep(0.20, 0.70, bloom_lobe)[..., None]) + c_orchid * smoothstep(0.20, 0.70, bloom_lobe)[..., None]
    neb = neb * (1 - teal_p * 0.80) + c_teal * (teal_p * 0.80)
    neb = neb * (1 - rose_p * 0.68) + c_rose * (rose_p * 0.68)
    neb = neb * (1 - band_core[..., None] * gold_p * 0.90) + c_gold * (band_core[..., None] * gold_p * 0.90)
    neb = neb * (1 - bloom_rim[..., None] * 0.34) + c_edge_pool * (bloom_rim[..., None] * 0.34)

    rift_n = ridged3(fu * 2.45 + w1 * 1.25, fv * 2.45 + 3.6, fw * 2.45 - 2.2, octaves=4)
    dark_rift = (smoothstep(0.42, 0.80, rift_n) * np.exp(-dist_w * dist_w * 105.0))[..., None]

    neb_a = np.clip(band_outer * (0.22 + bloom_lobe * 0.66) + band_mid * (0.30 + fine_cloud * 0.56), 0.0, 0.95)[..., None]
    col = sky_base * (1 - neb_a) + (sky_base * 0.32 + neb) * neb_a
    col = col * (1 - dark_rift * 0.88) + c_rift * (dark_rift * 0.88)
    col = col + c_gold * (band_core[..., None] * gold_p * (1 - dark_rift * 0.88) * 0.30)

    # 细腻冷压水彩纸纹
    paper = noise3(dx * 115.0, dy * 115.0, dz * 115.0) * 0.62 + noise3(dx * 215.0, dy * 215.0, dz * 215.0) * 0.38 - 0.5
    col = col + paper[..., None] * (0.0045 + (0.011 - 0.0045) * neb_a)
    deep_sub = smoothstep(-0.52, -0.24, dy)[..., None]
    col = srgb_to_lin((0.036, 0.062, 0.145)) * (1 - deep_sub) + col * deep_sub

    srgb = np.power(np.clip(col * 1.12, 0.0, 1.0), 1.0 / 2.2)

    # 1600 颗锐利凹弧星钻（45% 沿银河大圆富集 + 55% 全天球散布 + 7 颗银河主闪星）
    rng = np.random.default_rng(20261223)
    all_pal = [(1.0, 0.98, 0.94), (0.84, 0.93, 1.0), (0.99, 0.88, 0.68), (0.91, 0.85, 1.0)]
    mw_pal = [(1.0, 0.99, 0.96), (0.65, 0.95, 1.0), (1.0, 0.90, 0.72), (0.96, 0.83, 1.0)]
    for i in range(1600):
        is_mw = i < 720
        is_hero = (i < 18) or (720 <= i < 742)
        if is_mw:
            ang = rng.random() * math.tau
            spread = (rng.random() + rng.random() + rng.random() - 1.5) * 0.16
            vec = mw_u * math.cos(ang) + mw_v * math.sin(ang) + mw_n * spread
            vec /= np.linalg.norm(vec)
            sx, sy, sz_v = float(vec[0]), float(vec[1]), float(vec[2])
        else:
            th = rng.random() * math.tau
            yd = -0.34 + rng.random() * 1.32
            xz = math.sqrt(max(0.0, 1.0 - yd * yd))
            sx, sy, sz_v = xz * math.cos(th), yd, xz * math.sin(th)
        px, py = dir_to_uv_pixel(sx, sy, sz_v, w, h)
        c = mw_pal[i % 4] if is_mw else all_pal[i % 4]
        if is_hero:
            rad = 4.6 + rng.random() * 2.8
            stamp_star(srgb, px, py, rad, c, diamond=True, alpha=0.95)
        else:
            rad = 0.9 + (rng.random() ** 2.4) * 2.2
            stamp_star(srgb, px, py, rad, c, diamond=(rad > 2.2), alpha=0.82)

    for hx, hy, hz, hcol, hrad in [
        (-1.4, 1.5, -26.0, (0.64, 0.96, 1.0), 7.5),
        (0.4, 3.1, -26.5, (1.0, 0.97, 0.86), 8.2),
        (2.1, 4.9, -25.8, (0.62, 0.94, 1.0), 8.6),
        (1.5, 2.0, -26.2, (1.0, 0.89, 0.68), 6.8),
        (-3.2, -0.2, -26.4, (1.0, 0.91, 0.73), 6.6),
        (3.8, 6.4, -25.5, (0.71, 0.96, 1.0), 7.0),
        (-0.6, 5.3, -26.8, (1.0, 0.98, 0.90), 6.4),
    ]:
        px, py = dir_to_uv_pixel(hx, hy, hz, w, h)
        stamp_star(srgb, px, py, hrad, hcol, diamond=True, alpha=1.0)

    Image.fromarray((np.clip(srgb, 0.0, 1.0) * 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "zod_sky_equirect.png")
    )

    # 3B. 宝石级凹弧四芒菱形星钻（256x256 RGBA）
    sz = 256
    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    nx = (xx - sz * 0.5) / (sz * 0.48)
    ny = (yy - sz * 0.5) / (sz * 0.48)
    d2 = nx * nx + ny * ny
    halo = np.exp(-d2 * 4.5) * 0.42
    # 凹弧菱形距离场：(|x|^0.55 + |y|^0.55) 形成优雅纤尖内凹四芒
    star_d = np.power(np.abs(nx / 0.88) + 1e-5, 0.54) + np.power(np.abs(ny / 0.96) + 1e-5, 0.54)
    star_body = smoothstep(1.02, 0.58, star_d)
    core = np.exp(-d2 * 28.0)
    a = np.clip(halo + star_body * 0.95 + core, 0.0, 1.0)
    rgb = np.zeros((sz, sz, 4), dtype=np.uint8)
    rgb[..., 0] = (np.clip(1.0, 0, 1) * 255).astype(np.uint8)
    rgb[..., 1] = (np.clip(0.95 + 0.05 * core, 0, 1) * 255).astype(np.uint8)
    rgb[..., 2] = (np.clip(0.84 + 0.16 * core, 0, 1) * 255).astype(np.uint8)
    rgb[..., 3] = (a * 255).astype(np.uint8)
    Image.fromarray(rgb, "RGBA").save(os.path.join(OUT_DIR, "zod_diamond_star.png"))

    # 3C. 狮子座 ♌ / 天秤座 ♎ 发光烫金符号（256x256 RGBA）
    font_sym = load_symbol_font(128)
    for fname, glyph, gcol in [
        ("zod_glyph_leo.png", "\u264c", (247, 210, 130)),
        ("zod_glyph_libra.png", "\u264e", (245, 194, 142)),
    ]:
        glow_im = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
        gdr = ImageDraw.Draw(glow_im)
        gdr.text((128, 128), glyph, font=font_sym, fill=(*gcol, 235), anchor="mm")
        glow_blur = glow_im.filter(ImageFilter.GaussianBlur(9))
        core_im = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
        cdr = ImageDraw.Draw(core_im)
        cdr.text((128, 128), glyph, font=font_sym, fill=(255, 249, 238, 250), anchor="mm")
        res = Image.alpha_composite(glow_blur, core_im)
        res.save(os.path.join(OUT_DIR, fname))

    # 3D. 丝滑长锥流星（512x128 RGBA，彗头在左 x=0.04，尾尖渐隐向右 x=1.0）
    mw, mh = 512, 128
    yy, xx = np.mgrid[0:mh, 0:mw].astype(np.float32)
    u = xx / mw
    y = np.abs(yy / mh - 0.5) * 2.0
    tail = np.power(np.clip(1.0 - u, 0.0, 1.0), 2.15)
    half_t = 0.18 * (1 - np.power(u, 0.75)) + 0.018 * np.power(u, 0.75)
    b_core = np.exp(-(y * y) / (half_t * half_t * 0.32 + 1e-4))
    b_halo = np.exp(-(y * y) / (half_t * half_t * 2.4 + 1e-4))
    hpx = (u - 0.045) * 13.5
    hpy = (yy / mh - 0.5) * 2.3
    hd2 = hpx * hpx + hpy * hpy
    h_core = np.exp(-hd2 * 11.5)
    h_glint = (np.exp(-np.abs(hpx) * 9.0 - np.abs(hpy) * 2.0) + np.exp(-np.abs(hpy) * 9.0 - np.abs(hpx) * 2.0)) * 0.55 * np.exp(-hd2 * 2.2)
    head = np.clip(h_core * 1.6 + h_glint, 0.0, 1.6)
    alpha = np.clip(b_core * tail * 1.05 + b_halo * tail * 0.36 + head, 0.0, 1.0)
    white_mix = np.clip(head * 0.85 + b_core * tail * 0.45, 0.0, 1.0)
    for fname, base_c in [
        ("zod_meteor_cyan.png", (0.56, 0.95, 1.0)),
        ("zod_meteor_gold.png", (1.0, 0.88, 0.62)),
    ]:
        arr = np.zeros((mh, mw, 4), dtype=np.uint8)
        for ci in range(3):
            arr[..., ci] = (np.clip(base_c[ci] * (1 - white_mix) + 1.0 * white_mix, 0, 1) * 255).astype(np.uint8)
        arr[..., 3] = (alpha * 255).astype(np.uint8)
        Image.fromarray(arr, "RGBA").save(os.path.join(OUT_DIR, fname))

    print(f"[贴图] 星空星座 6 张贴图生成完成 ({time.time() - t0:.2f}s)")


# =====================================================================
# 4. 糖果姜饼仙境贴图组（candylandBackdrop.js + candyland_master_ref.jpg）
# =====================================================================

def build_candyland_textures():
    t0 = time.time()
    w, h = 2560, 1280
    dx, dy, dz = equirect_three_dirs(w, h)

    # 4A. 360° 暮色靛蓝 -> 薰衣草紫 -> 玫瑰桃金晚霞天球穹顶（夜幕权重 uNight=0.82，贴合参考图梦幻晚霞）
    d_top = srgb_to_lin((0.28, 0.34, 0.56)) * 1.04
    d_mid = srgb_to_lin((0.72, 0.54, 0.68)) * 1.04
    d_bot = srgb_to_lin((0.96, 0.78, 0.72)) * 1.04
    n_top = srgb_to_lin((0.11, 0.14, 0.28)) * 1.04
    n_mid = srgb_to_lin((0.42, 0.30, 0.48)) * 1.04
    n_bot = srgb_to_lin((0.86, 0.56, 0.54)) * 1.04

    u_night = 0.80
    c_top = d_top * (1.0 - u_night) + n_top * u_night
    c_mid = d_mid * (1.0 - u_night) + n_mid * u_night
    c_bot = d_bot * (1.0 - u_night) + n_bot * u_night

    t1 = smoothstep(-0.20, -0.02, dy)[..., None]
    t2 = smoothstep(-0.04, 0.24, dy)[..., None]
    col = c_bot * (1.0 - t1) + c_mid * t1
    col = col * (1.0 - t2) + c_top * t2
    # 下半球深处平滑沉入柔紫暮雾，令无边界圆桌底部反射温润不刺眼
    sub_f = smoothstep(-0.55, -0.18, dy)[..., None]
    col = srgb_to_lin((0.26, 0.18, 0.30)) * (1.0 - sub_f) + col * sub_f

    # 细腻晚霞柔和云彩起伏（不抢主体，让天空像绘本粉彩渐变）
    wash = fbm3(dx * 3.8 + 0.7, dy * 6.0 - 0.5, dz * 3.8 + 1.3, octaves=4)
    band = np.exp(-np.power((dy - 0.01) / 0.14, 2.0))[..., None]
    col = col + srgb_to_lin((0.98, 0.72, 0.68)) * band * (wash[..., None] - 0.42).clip(0.0, 1.0) * 0.24

    srgb = np.power(np.clip(col, 0.0, 1.0), 1.0 / 2.2)
    # 440 颗细腻繁星与暖金糖晶星芒
    rng = np.random.default_rng(404999)
    pal = [(1.0, 0.96, 0.84), (1.0, 0.86, 0.90), (0.92, 0.96, 1.0), (1.0, 0.90, 0.66)]
    for i in range(440):
        th = rng.random() * math.tau
        yd = -0.02 + (rng.random() ** 0.72) * 0.92
        rh = math.sqrt(max(1e-4, 1.0 - yd * yd))
        px, py = dir_to_uv_pixel(math.sin(th) * rh, yd, -math.cos(th) * rh, w, h)
        is_bright = rng.random() > 0.88
        r_star = (2.6 + rng.random() * 1.6) if is_bright else (0.9 + rng.random() * 1.2)
        fade = float(np.clip((yd + 0.04) / 0.16, 0.0, 1.0))
        stamp_star(srgb, px, py, r_star, pal[i % 4], diamond=is_bright, alpha=0.88 * fade)

    Image.fromarray((np.clip(srgb, 0.0, 1.0) * 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "cnd_sky_equirect.png")
    )

    # 4B. 蓬松暖桃粉霞光棉花糖云朵（512x256 RGBA）
    for variant in (0, 1):
        cw, ch = 512, 256
        puffs = (
            [(132, 160, 48), (202, 128, 66), (284, 122, 70), (356, 150, 52), (244, 162, 60)]
            if variant == 0
            else [(150, 156, 44), (220, 128, 60), (304, 134, 62), (368, 160, 44), (258, 164, 54)]
        )
        mask_im = Image.new("L", (cw, ch), 0)
        dr = ImageDraw.Draw(mask_im)
        for px, py, pr in puffs:
            dr.ellipse([px - pr, py - pr, px + pr, py + pr], fill=255)
        mask_soft = mask_im.filter(ImageFilter.GaussianBlur(7.5))
        m_arr = np.array(mask_soft, dtype=np.float32) / 255.0
        gt = np.clip((np.arange(ch, dtype=np.float32)[:, None] - 48.0) / (ch - 72.0), 0.0, 1.0)
        arr = np.zeros((ch, cw, 4), dtype=np.uint8)
        if variant == 0:
            c0, c1, c2 = (255, 224, 218), (232, 168, 178), (176, 118, 148)
        else:
            c0, c1, c2 = (255, 232, 212), (236, 178, 172), (182, 124, 146)
        t_lo = np.clip(gt / 0.55, 0.0, 1.0)
        t_hi = np.clip((gt - 0.55) / 0.45, 0.0, 1.0)
        for ci in range(3):
            v_mid = c0[ci] * (1 - t_lo) + c1[ci] * t_lo
            v_fin = v_mid * (1 - t_hi) + c2[ci] * t_hi
            arr[..., ci] = np.clip(v_fin, 0, 255).astype(np.uint8)
        a_grad = (0.92 * (1 - t_hi) + 0.52 * t_hi) * m_arr
        arr[..., 3] = np.clip(a_grad * 255.0, 0, 255).astype(np.uint8)
        Image.fromarray(arr, "RGBA").save(os.path.join(OUT_DIR, f"cnd_cloud_{variant}.png"))

    print(f"[贴图] 糖果姜饼 3 张贴图生成完成 ({time.time() - t0:.2f}s)")


# =====================================================================
# 5. 水墨雪韵冬景贴图组（inkwinterBackdrop.js + inkwinter_master_ref.jpg）
# =====================================================================

def build_inkwinter_textures():
    t0 = time.time()
    w, h = 2560, 1280
    dx, dy, dz = equirect_three_dirs(w, h)

    # 5A. 360° 宋代深松烟星夜 -> 青岚云海地平线 + 宣纸棉纤维 + 细腻星点
    d_top = srgb_to_lin((0.46, 0.58, 0.60)) * 1.04
    d_mid = srgb_to_lin((0.76, 0.80, 0.76)) * 1.04
    d_bot = srgb_to_lin((0.88, 0.88, 0.82)) * 1.04
    n_top = srgb_to_lin((0.05, 0.11, 0.16)) * 1.04
    n_mid = srgb_to_lin((0.14, 0.25, 0.29)) * 1.04
    n_bot = srgb_to_lin((0.42, 0.52, 0.50)) * 1.04

    u_night = 0.88
    c_top = d_top * (1.0 - u_night) + n_top * u_night
    c_mid = d_mid * (1.0 - u_night) + n_mid * u_night
    c_bot = d_bot * (1.0 - u_night) + n_bot * u_night

    t1 = smoothstep(-0.20, 0.00, dy)[..., None]
    t2 = smoothstep(-0.02, 0.30, dy)[..., None]
    col = c_bot * (1.0 - t1) + c_mid * t1
    col = col * (1.0 - t2) + c_top * t2
    sub_f = smoothstep(-0.55, -0.18, dy)[..., None]
    col = srgb_to_lin((0.12, 0.20, 0.23)) * (1.0 - sub_f) + col * sub_f

    fiber = noise3(dx * 26.0, dy * 26.0, dz * 26.0) * 0.6 + noise3(dx * 72.0, dy * 72.0, dz * 72.0) * 0.4
    col = col * (0.95 + 0.10 * fiber[..., None])

    srgb = np.power(np.clip(col, 0.0, 1.0), 1.0 / 2.2)
    rng = np.random.default_rng(505111)
    for _ in range(360):
        th = rng.random() * math.tau
        yd = 0.02 + (rng.random() ** 0.72) * 0.90
        rh = math.sqrt(max(1e-4, 1.0 - yd * yd))
        px, py = dir_to_uv_pixel(math.sin(th) * rh, yd, -math.cos(th) * rh, w, h)
        r_star = 0.9 + rng.random() * 1.25
        stamp_star(srgb, px, py, r_star, (0.95, 0.97, 1.0), diamond=False, alpha=0.80)

    Image.fromarray((np.clip(srgb, 0.0, 1.0) * 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "ink_sky_equirect.png")
    )

    # 5B. 温润暖金满月贴图（512x512 RGBA，对齐 inkwinter_master_ref.jpg 右上满月）
    sz = 512
    cx, cy = sz * 0.5, sz * 0.5
    yy, xx = np.mgrid[0:sz, 0:sz].astype(np.float32)
    dist_c = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    dist_off = np.sqrt((xx - (cx - 20.0)) ** 2 + (yy - (cy - 16.0)) ** 2)

    halo_t = np.clip((dist_c - 45.0) / (240.0 - 45.0), 0.0, 1.0)
    halo_a = np.where(halo_t < 0.45,
                      0.55 * (1.0 - halo_t / 0.45) + 0.20 * (halo_t / 0.45),
                      0.20 * (1.0 - (halo_t - 0.45) / 0.55))
    halo_a = np.clip(halo_a, 0.0, 1.0) * np.clip(1.0 - np.maximum(0.0, dist_c - 235.0) / 18.0, 0.0, 1.0)
    out = np.zeros((sz, sz, 4), dtype=np.float32)
    out[..., 0] = 1.0
    out[..., 1] = 0.88
    out[..., 2] = 0.64
    out[..., 3] = halo_a

    disc_m = np.clip((106.5 - dist_c) * 0.85, 0.0, 1.0)
    dt = np.clip((dist_off - 12.0) / 96.0, 0.0, 1.0)
    # #fff9e6 -> #fae0a8 -> #e6b872
    t_lo = np.clip(dt / 0.70, 0.0, 1.0)
    t_hi = np.clip((dt - 0.70) / 0.30, 0.0, 1.0)
    d_rgb = np.zeros((sz, sz, 3), dtype=np.float32)
    for ci, (a0, a1, a2) in enumerate([(1.0, 0.98, 0.90), (0.976, 0.878, 0.722), (0.902, 0.659, 0.447)]):
        v1 = a0 * (1.0 - t_lo) + a1 * t_lo
        d_rgb[..., ci] = v1 * (1.0 - t_hi) + a2 * t_hi
    out_im = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8), "RGBA")
    disc_im = np.zeros((sz, sz, 4), dtype=np.uint8)
    disc_im[..., :3] = (np.clip(d_rgb, 0, 1) * 255).astype(np.uint8)
    disc_im[..., 3] = (disc_m * 255).astype(np.uint8)
    Image.alpha_composite(out_im, Image.fromarray(disc_im, "RGBA")).save(
        os.path.join(OUT_DIR, "ink_moon.png")
    )

    # 5C. 横卷柔滑水墨岚雾云带（512x160 RGBA）
    mw, mh = 512, 160
    mask_im = Image.new("L", (mw, mh), 0)
    dr = ImageDraw.Draw(mask_im)
    dr.ellipse([256 - 225, 86 - 32, 256 + 225, 86 + 32], fill=255)
    dr.ellipse([185 - 125, 70 - 24, 185 + 125, 70 + 24], fill=255)
    dr.ellipse([328 - 130, 74 - 22, 328 + 130, 74 + 22], fill=255)
    mask_soft = np.array(mask_im.filter(ImageFilter.GaussianBlur(14)), dtype=np.float32) / 255.0
    u_x = np.linspace(0.0, 1.0, mw, dtype=np.float32)[None, :]
    env_x = np.maximum(0.0, np.sin(u_x * math.pi)) ** 1.25
    mist_arr = np.zeros((mh, mw, 4), dtype=np.uint8)
    mist_arr[..., 0] = 224
    mist_arr[..., 1] = 234
    mist_arr[..., 2] = 230
    mist_arr[..., 3] = np.clip(mask_soft * env_x * 0.56 * 255.0, 0, 255).astype(np.uint8)
    Image.fromarray(mist_arr, "RGBA").save(os.path.join(OUT_DIR, "ink_mist.png"))

    print(f"[贴图] 水墨雪韵 3 张贴图生成完成 ({time.time() - t0:.2f}s)")


# =====================================================================
# 6. 北欧极光水晶冰宫贴图组（auroraBackdrop.js + aurora_master_ref.jpg）
# =====================================================================

def build_aurora_textures():
    t0 = time.time()
    w, h = 3072, 1536
    dx, dy, dz = equirect_three_dirs(w, h)

    # 1:1 复刻 auroraBackdrop.js 动态三层垂直极光帘幕 GLSL（翡翠绿 / 冰青 / 紫罗兰 / 玫紫）
    elev = dy
    az = np.arctan2(dx, -dz)

    u_night = 0.94
    u_time = 2.4
    day_hor = np.array([0.28, 0.46, 0.66], dtype=np.float32)
    day_zen = np.array([0.055, 0.155, 0.32], dtype=np.float32)
    night_hor = np.array([0.016, 0.050, 0.105], dtype=np.float32)
    night_zen = np.array([0.003, 0.011, 0.032], dtype=np.float32)

    grad = smoothstep(-0.20, 0.18, elev)[..., None]
    sky_day = day_hor * (1.0 - grad) + day_zen * grad
    sky_night = night_hor * (1.0 - grad) + night_zen * grad
    col = sky_day * (1.0 - u_night) + sky_night * u_night
    sub_f = smoothstep(-0.50, -0.18, elev)[..., None]
    col = np.array([0.006, 0.018, 0.042], dtype=np.float32) * (1.0 - sub_f) + col * sub_f

    def aurora_curtain(freq, phase, base_y, height_span, t_val):
        wave = (
            np.sin(az * freq + t_val * 0.22 + phase) * 0.032
            + np.sin(az * (freq * 2.2) - t_val * 0.15 + phase * 1.4) * 0.016
            + np.cos(az * (freq * 0.5) + t_val * 0.10) * 0.020
        )
        y_rel = (elev - (base_y + wave)) / height_span
        vert = smoothstep(0.0, 0.15, y_rel) * np.exp(-np.maximum(y_rel - 0.12, 0.0) * 2.05)
        ray_coord = az * (freq * 11.0) + np.sin(az * 4.0 + t_val * 0.18) * 2.4
        rays = (
            0.54
            + 0.30 * np.sin(ray_coord + t_val * 0.62)
            + 0.18 * np.sin(ray_coord * 2.1 - t_val * 0.88 + phase)
        )
        cluster = 0.28 + 0.72 * smoothstep(0.14, 0.84, 0.5 + 0.5 * np.sin(az * (freq * 1.15) - t_val * 0.12 + phase))
        return vert * np.clip(rays, 0.16, 1.18) * cluster

    c1 = aurora_curtain(2.5, 0.45, -0.145, 0.195, u_time)[..., None]
    c2 = aurora_curtain(3.5, 2.35, -0.105, 0.225, u_time * 1.12)[..., None]
    c3 = aurora_curtain(2.0, 4.15, -0.065, 0.265, u_time * 0.86)[..., None]

    emerald = np.array([0.05, 0.98, 0.46], dtype=np.float32)
    arctic_cyan = np.array([0.08, 0.80, 0.98], dtype=np.float32)
    violet = np.array([0.48, 0.18, 0.92], dtype=np.float32)
    magenta_glow = np.array([0.72, 0.22, 0.80], dtype=np.float32)

    top_blend = smoothstep(-0.10, 0.06, elev)[..., None]
    aur_col = (
        c1 * (emerald * (1.0 - top_blend * 0.42) + arctic_cyan * (top_blend * 0.42)) * 1.15
        + c2 * (arctic_cyan * (1.0 - top_blend * 0.78) + violet * (top_blend * 0.78)) * 0.92
        + c3 * (emerald * 0.55 * (1.0 - top_blend * 0.88) + magenta_glow * (top_blend * 0.88)) * 0.76
    )
    aur_strength = ((0.42 * (1.0 - u_night) + 1.48 * u_night) * smoothstep(-0.22, -0.12, elev))[..., None]
    col = col + aur_col * aur_strength

    srgb = np.power(np.clip(col, 0.0, 1.0), 1.0 / 2.2)

    # 960 颗璀璨北极星野（清冽冰白 + 银蓝星钻）
    rng = np.random.default_rng(20261224)
    for i in range(960):
        th = rng.random() * math.tau
        yd = -0.10 + (rng.random() ** 0.78) * 1.06
        rh = math.sqrt(max(1e-4, 1.0 - yd * yd))
        fade = float(np.clip((yd + 0.12) / 0.14, 0.0, 1.0))
        if fade < 0.05:
            continue
        px, py = dir_to_uv_pixel(math.sin(th) * rh, yd, -math.cos(th) * rh, w, h)
        is_bright = rng.random() > 0.90
        r_star = (2.8 + rng.random() * 1.8) if is_bright else (0.9 + rng.random() * 1.15)
        c_s = (0.96, 0.99, 1.0) if i % 3 == 0 else (0.82, 0.94, 1.0)
        stamp_star(srgb, px, py, r_star, c_s, diamond=is_bright, alpha=0.90 * fade)

    Image.fromarray((np.clip(srgb, 0.0, 1.0) * 255).astype(np.uint8)).save(
        os.path.join(OUT_DIR, "aur_sky_equirect.png")
    )
    print(f"[贴图] 北欧极光 1 张 3K 极光穹顶贴图生成完成 ({time.time() - t0:.2f}s)")


def main():
    t_all = time.time()
    build_papercraft_textures()
    build_steampunk_textures()
    build_constellation_textures()
    build_candyland_textures()
    build_inkwinter_textures()
    build_aurora_textures()
    print(f"[完成] 全部 23 张六主题高精世界背景贴图已生成 -> {OUT_DIR} ({time.time() - t_all:.2f}s)")


if __name__ == "__main__":
    main()
