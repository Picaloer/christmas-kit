"""
模块职责：Blender 5.2.2 无头建模通用材质、numpy 程序化贴图打包库与几何/导出辅助函数。
设计说明（面向熟悉 Python/Go 的读者）：
  - glTF 导出器不会自动烘焙 Blender 的 Noise/Brick 等程序化着色器节点，
    因此这里直接用内置 numpy 生成 512x512 RGB 像素阵列，写入 bpy.data.images 并 pack()，
    确保导出 .glb 时全部高清材质贴图完整内嵌、离线可用。
  - 所有着色器节点一律按 node.type 查找（如 BSDF_PRINCIPLED），避免受 Blender 中文界面名称影响。
  - 坐标约定：Blender 为 Z-up、正面朝 -Y；使用 export_yup=True 导出后自动映射为 Three.js 的 Y-up、正面朝 +Z。
"""
import math
import os
import bpy
import bmesh
import numpy as np
from mathutils import Vector, Matrix, Euler


def _rng(seed: int) -> np.random.Generator:
    """返回固定种子的 numpy 随机数生成器，保证每次重跑资产完全一致。"""
    return np.random.default_rng(seed)


def _clamp_u8(arr: np.ndarray) -> np.ndarray:
    return np.clip(arr, 0, 255).astype(np.uint8)


def make_packed_image(name: str, rgb_u8: np.ndarray, colorspace: str = "sRGB") -> bpy.types.Image:
    """将 H×W×3 uint8 numpy 数组保存为真实 PNG 后重新 load + pack()，
    彻底规避 Blender 5.2 纯内存图片未落盘导致 Cycles / glTF 读取为全黑的问题。"""
    h, w, _ = rgb_u8.shape
    tex_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "textures")
    os.makedirs(tex_dir, exist_ok=True)
    png_path = os.path.join(tex_dir, f"{name}.png")

    old = bpy.data.images.get(name)
    if old is not None:
        bpy.data.images.remove(old)

    tmp = bpy.data.images.new(name=f"_tmp_{name}", width=w, height=h, alpha=False, float_buffer=False)
    # Blender 图片原点在左下角，需要垂直翻转以匹配直观绘制顺序
    flipped = np.flipud(rgb_u8).astype(np.float32) / 255.0
    rgba = np.ones((h, w, 4), dtype=np.float32)
    rgba[:, :, :3] = flipped
    tmp.pixels.foreach_set(rgba.ravel())
    tmp.filepath_raw = png_path
    tmp.file_format = "PNG"
    tmp.save()
    bpy.data.images.remove(tmp)

    img = bpy.data.images.load(png_path, check_existing=False)
    img.name = name
    try:
        img.colorspace_settings.name = colorspace
    except Exception:
        pass
    img.pack()
    return img


def get_principled(mat: bpy.types.Material):
    """按节点类型获取 Principled BSDF，绝不硬编码本地化名称。"""
    nt = mat.node_tree
    node = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if node is None:
        node = nt.nodes.new("ShaderNodeBsdfPrincipled")
    return node


def _set_input(node, name: str, val):
    sock = node.inputs.get(name)
    if sock is not None:
        sock.default_value = val


def make_textured_material(
    name: str,
    image: bpy.types.Image,
    roughness: float = 0.85,
    metallic: float = 0.0,
    bump_strength: float = 0.08,
    bump_image: bpy.types.Image | None = None,
    normal_image: bpy.types.Image | None = None,
    normal_strength: float = 0.35,
    uv_scale: tuple[float, float] = (1.0, 1.0),
    emission_strength: float = 0.0,
    emission_color: tuple[float, float, float, float] | None = None,
) -> bpy.types.Material:
    """构建带图片贴图、可选 UV 平铺缩放与微弱凹凸的 Principled BSDF 材质。"""
    old = bpy.data.materials.get(name)
    if old is not None:
        return old
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = get_principled(mat)
    _set_input(bsdf, "Roughness", roughness)
    _set_input(bsdf, "Metallic", metallic)

    tex_node = nt.nodes.new("ShaderNodeTexImage")
    tex_node.image = image
    tex_node.extension = "REPEAT"

    # 若 UV 缩放不为 1，插入 Mapping 节点（glTF 导出支持 KHR_texture_transform）
    if uv_scale != (1.0, 1.0):
        tc = nt.nodes.new("ShaderNodeTexCoord")
        mp = nt.nodes.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (uv_scale[0], uv_scale[1], 1.0)
        nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])
        nt.links.new(mp.outputs["Vector"], tex_node.inputs["Vector"])

    nt.links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])

    if normal_image is not None and normal_strength > 0:
        # 使用标准 glTF 切线空间 NormalMap，杜绝 Blender 把灰度 Bump 误导成坏法线
        ntex = nt.nodes.new("ShaderNodeTexImage")
        ntex.image = normal_image
        ntex.extension = "REPEAT"
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = normal_strength
        nt.links.new(ntex.outputs["Color"], nmap.inputs["Color"])
        nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    elif bump_image is not None and bump_strength > 0:
        btex = nt.nodes.new("ShaderNodeTexImage")
        btex.image = bump_image
        btex.extension = "REPEAT"
        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = bump_strength
        bump.inputs["Distance"].default_value = 0.02
        nt.links.new(btex.outputs["Color"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    if emission_strength > 0:
        if emission_color is not None:
            _set_input(bsdf, "Emission Color", emission_color)
        else:
            nt.links.new(tex_node.outputs["Color"], bsdf.inputs["Emission Color"])
        _set_input(bsdf, "Emission Strength", emission_strength)

    return mat


def make_solid_material(
    name: str,
    color: tuple[float, float, float],
    roughness: float = 0.85,
    metallic: float = 0.0,
    emission_strength: float = 0.0,
    emission_color: tuple[float, float, float] | None = None,
    alpha: float = 1.0,
) -> bpy.types.Material:
    """构建纯色高质感 Principled BSDF 材质（颜色均为线性/sRGB 换算友好值）。"""
    old = bpy.data.materials.get(name)
    if old is not None:
        return old
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = get_principled(mat)
    # 传入为直观 sRGB(0..1)，转为线性 RGB 写入 Base Color
    lin = tuple(_srgb_to_lin(c) for c in color)
    _set_input(bsdf, "Base Color", (lin[0], lin[1], lin[2], 1.0))
    _set_input(bsdf, "Roughness", roughness)
    _set_input(bsdf, "Metallic", metallic)
    if alpha < 1.0:
        _set_input(bsdf, "Alpha", alpha)
        if hasattr(mat, "blend_method"):
            try:
                mat.blend_method = "BLEND"
            except Exception:
                pass
    if emission_strength > 0:
        ec = emission_color if emission_color is not None else color
        elin = tuple(_srgb_to_lin(c) for c in ec)
        _set_input(bsdf, "Emission Color", (elin[0], elin[1], elin[2], 1.0))
        _set_input(bsdf, "Emission Strength", emission_strength)
    return mat


def _srgb_to_lin(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


# ==================== 10 套 numpy 程序化 512x512 高清纹理 ====================

def _gen_shingle_tex(size: int = 512) -> tuple[np.ndarray, np.ndarray]:
    """暖深棕鱼鳞木瓦漫反射 + 凹凸图。"""
    rng = _rng(1801)
    rgb = np.full((size, size, 3), [74, 48, 30], dtype=np.float32)
    bump = np.full((size, size, 3), 70, dtype=np.float32)
    rows, cols = 8, 8
    rh = size / rows
    cw = size / cols
    yy, xx = np.mgrid[0:size, 0:size]
    for r in range(rows):
        off = (r % 2) * (cw * 0.5)
        for c in range(-1, cols + 1):
            x0 = c * cw + off
            y0 = r * rh
            dx = (xx - (x0 + cw * 0.5)) / (cw * 0.5)
            dy = (yy - y0) / rh
            # 上方直边 + 下缘圆弧鱼鳞尾
            scallop_bottom = 0.72 + 0.34 * np.clip(1.0 - dx * dx, 0.0, 1.0)
            inside = (np.abs(dx) <= 0.96) & (dy >= 0.02) & (dy <= scallop_bottom)
            tone = rng.uniform(-16, 18)
            grain = np.sin(xx * 0.35 + tone) * 6.0
            base_c = np.array([124 + tone, 84 + tone * 0.72, 54 + tone * 0.55], dtype=np.float32)
            # 沿竖向加微弱叠瓦阴影渐变
            shade = np.clip(0.76 + 0.28 * (dy / np.maximum(scallop_bottom, 0.1)), 0.65, 1.08)
            for ch in range(3):
                val = (base_c[ch] + grain) * shade
                rgb[:, :, ch] = np.where(inside, val, rgb[:, :, ch])
            # 下边缘暗缝
            edge = inside & (dy >= scallop_bottom - 0.08)
            for ch in range(3):
                rgb[:, :, ch] = np.where(edge, rgb[:, :, ch] * 0.48, rgb[:, :, ch])
            bval = np.clip(110 + 115 * (dy / np.maximum(scallop_bottom, 0.1)), 0, 255)
            for ch in range(3):
                bump[:, :, ch] = np.where(inside, bval, bump[:, :, ch])
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_tudor_stucco_tex(size: int = 512) -> np.ndarray:
    """暖奶油灰泥墙面 + 底部木护墙板裙边。"""
    rng = _rng(1901)
    rgb = np.full((size, size, 3), [237, 224, 200], dtype=np.float32)
    noise = rng.normal(0.0, 7.5, (size, size, 1))
    rgb += noise
    # 轻微低频云斑质感
    yy, xx = np.mgrid[0:size, 0:size]
    mottle = np.sin(xx * 0.04) * np.cos(yy * 0.045) * 6.0
    rgb += mottle[:, :, None]
    # 底部 22% 护墙木板
    wy = int(size * 0.78)
    plank_w = size // 12
    for i in range(12):
        x0, x1 = i * plank_w, (i + 1) * plank_w
        tone = rng.uniform(-10, 10)
        rgb[wy:, x0:x1, 0] = 166 + tone
        rgb[wy:, x0:x1, 1] = 122 + tone * 0.75
        rgb[wy:, x0:x1, 2] = 80 + tone * 0.5
        rgb[wy:, x0:min(size, x0 + 3), :] *= 0.58
    rgb[wy - 6:wy + 4, :, :] = [104, 68, 40]
    return _clamp_u8(rgb)


def _gen_stone_masonry_tex(size: int = 512) -> tuple[np.ndarray, np.ndarray]:
    """暖灰褐不规则砌石地基 + 灰浆缝 + 凹凸图。"""
    rng = _rng(2001)
    rgb = np.full((size, size, 3), [204, 194, 178], dtype=np.float32)
    bump = np.full((size, size, 3), 55, dtype=np.float32)
    rows = 6
    rh = size // rows
    for r in range(rows):
        y0 = r * rh + 4
        y1 = (r + 1) * rh - 4
        x = int(-(r % 2) * 34)
        while x < size:
            w = int(rng.integers(58, 126))
            x0 = max(0, x + 4)
            x1 = min(size, x + w - 4)
            if x1 > x0 + 6:
                v = rng.uniform(-22, 22)
                warm = rng.uniform(-8, 10)
                col = np.array([148 + v + warm, 138 + v, 124 + v - warm * 0.4], dtype=np.float32)
                patch_noise = rng.normal(0, 6.0, (y1 - y0, x1 - x0, 1))
                rgb[y0:y1, x0:x1] = col + patch_noise
                bv = rng.uniform(170, 232)
                bump[y0:y1, x0:x1] = bv
            x += w
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_wood_plank_tex(size: int = 512, base=(184, 136, 90)) -> tuple[np.ndarray, np.ndarray]:
    """横向暖棕搭接木板纹理（风车/市集/门板/室内地板）。"""
    rng = _rng(2101)
    rgb = np.zeros((size, size, 3), dtype=np.float32)
    bump = np.zeros((size, size, 3), dtype=np.float32)
    rows = 10
    rh = size // rows
    xx = np.arange(size, dtype=np.float32)[None, :]
    for r in range(rows):
        y0 = r * rh
        y1 = size if r == rows - 1 else (r + 1) * rh
        tone = rng.uniform(-16, 16)
        local_h = y1 - y0
        yy = np.linspace(0, 1, local_h, dtype=np.float32)[:, None]
        grain = np.sin(xx * 0.08 + yy * 14.0 + r * 1.7) * 5.0 + rng.normal(0, 2.5, (local_h, size))
        shade = 1.04 - 0.16 * yy
        for ch in range(3):
            rgb[y0:y1, :, ch] = (base[ch] + tone + grain) * shade
        # 底部板缝暗线
        rgb[max(y0, y1 - 4):y1, :, :] *= 0.45
        bump[y0:y1, :, :] = (160 + 65 * (1.0 - yy))[:, :, None]
        bump[max(y0, y1 - 4):y1, :, :] = 35
        # 竖向拼接缝
        sx = int((r * 137 + 61) % (size - 60)) + 30
        rgb[y0:y1, sx:sx + 3, :] *= 0.56
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_brick_tex(size: int = 512) -> tuple[np.ndarray, np.ndarray]:
    """红砖烟囱与壁炉纹理。"""
    rng = _rng(1401)
    rgb = np.full((size, size, 3), [224, 212, 194], dtype=np.float32)
    bump = np.full((size, size, 3), 50, dtype=np.float32)
    rows, cols = 10, 5
    rh = size // rows
    bw = size // cols
    for r in range(rows):
        off = (r % 2) * (bw // 2)
        y0, y1 = r * rh + 4, (r + 1) * rh - 4
        for c in range(-1, cols + 1):
            x0, x1 = max(0, c * bw + off + 4), min(size, (c + 1) * bw + off - 4)
            if x1 > x0 + 4:
                s = rng.uniform(-22, 22)
                noise = rng.normal(0, 6.0, (y1 - y0, x1 - x0, 1))
                rgb[y0:y1, x0:x1] = np.array([162 + s, 80 + s * 0.55, 62 + s * 0.42]) + noise
                bump[y0:y1, x0:x1] = rng.uniform(180, 230)
    return _clamp_u8(rgb), _clamp_u8(bump)


def _gen_stripe_tex(size: int = 1024, palette=None) -> np.ndarray:
    """高清锐利织物条纹贴图（无脏噪点，避免斜视角模糊）。"""
    if palette is None:
        palette = [(158, 62, 50), (246, 240, 232), (56, 108, 80), (246, 240, 232)]
    rgb = np.zeros((size, size, 3), dtype=np.float32)
    stripes = len(palette) * 2
    sw = size / stripes
    for i in range(stripes):
        x0 = int(round(i * sw))
        x1 = int(round((i + 1) * sw)) if i < stripes - 1 else size
        col = palette[i % len(palette)]
        rgb[:, x0:x1] = col
    return _clamp_u8(rgb)


def _gen_carousel_frieze_tex(w: int = 1024, h: int = 256) -> np.ndarray:
    """旋转木马八角烫金边框 Frieze 高清装饰画板（1024×256，8 格无拉伸）。"""
    rgb = np.full((h, w, 3), [212, 162, 74], dtype=np.float32)
    panels = 8
    pw = w // panels
    yy, xx = np.mgrid[0:h, 0:w]
    for i in range(panels):
        x0, x1 = i * pw, (i + 1) * pw
        cx = (x0 + x1) * 0.5
        cy = h * 0.5
        # 外金框高光
        rgb[10:h - 10, x0 + 4:x1 - 4] = [238, 194, 104]
        # 深金内线压槽
        rgb[24:h - 24, x0 + 10:x1 - 10] = [166, 120, 48]
        # 内奶油画板
        rgb[32:h - 32, x0 + 14:x1 - 14] = [249, 243, 231]
        # 红绿交替内细框
        border = (158, 64, 50) if i % 2 == 0 else (52, 106, 78)
        rgb[42:50, x0 + 20:x1 - 20] = border
        rgb[h - 50:h - 42, x0 + 20:x1 - 20] = border
        rgb[42:h - 42, x0 + 20:x0 + 28] = border
        rgb[42:h - 42, x1 - 28:x1 - 20] = border
        # 中心烫金菱形徽纹 + 内亮金点
        diamond = (np.abs(xx - cx) / (pw * 0.24) + np.abs(yy - cy) / (h * 0.26)) <= 1.0
        rgb[diamond] = [218, 166, 76]
        inner_d = (np.abs(xx - cx) / (pw * 0.12) + np.abs(yy - cy) / (h * 0.13)) <= 1.0
        rgb[inner_d] = [248, 224, 152]
    return _clamp_u8(rgb)


def _gen_coach_side_tex(size: int = 512, base=(158, 62, 50), trim=(227, 174, 84)) -> np.ndarray:
    """复古蒸汽火车客车厢/煤水车金线护板。"""
    rgb = np.full((size, size, 3), base, dtype=np.float32)
    # 细木板纵缝
    for x in range(0, size, 18):
        rgb[:, x:x + 2] *= 0.82
    # 双层金色细框腰线
    m1, t1 = 18, 14
    rgb[m1:m1 + t1, m1:size - m1] = trim
    rgb[size - m1 - t1:size - m1, m1:size - m1] = trim
    rgb[m1:size - m1, m1:m1 + t1] = trim
    rgb[m1:size - m1, size - m1 - t1:size - m1] = trim
    m2, t2 = 44, 6
    rgb[m2:m2 + t2, m2:size - m2] = trim
    rgb[size - m2 - t2:size - m2, m2:size - m2] = trim
    rgb[m2:size - m2, m2:m2 + t2] = trim
    rgb[m2:size - m2, size - m2 - t2:size - m2] = trim
    return _clamp_u8(rgb)


def _gen_ice_pond_tex(size: int = 1024) -> tuple[np.ndarray, np.ndarray]:
    """高清晶莹分层冬日冰湖贴图（1024×1024：深邃冰川蓝湖心 + 霜白湖岸 + 细腻抗锯齿冰刀弧痕）。"""
    rng = _rng(701)
    yy, xx = np.mgrid[0:size, 0:size]
    nx = (xx - size * 0.5) / (size * 0.5)
    ny = (yy - size * 0.5) / (size * 0.5)
    rad = np.clip(np.sqrt(nx * nx + ny * ny), 0.0, 1.0)

    # 低频柔和冻层暗斑（营造真实冰层通透水深感）
    depth_wave = (
        np.sin(nx * 5.2 + np.cos(ny * 4.4)) * 0.5
        + np.cos(ny * 6.8 - nx * 3.1) * 0.5
    ) * 0.5 + 0.5
    depth_t = np.clip(rad * 0.78 + depth_wave * 0.14, 0.0, 1.0)

    c_center = np.array([152, 206, 228], dtype=np.float32)  # 清透浅冰川蓝
    c_mid = np.array([104, 166, 198], dtype=np.float32)     # 稍深冰青
    c_edge = np.array([218, 236, 245], dtype=np.float32)    # 岸边结霜浅冰白

    rgb = np.zeros((size, size, 3), dtype=np.float32)
    mid_w = np.clip((depth_t - 0.15) / 0.55, 0.0, 1.0)
    rim_w = np.clip((rad - 0.68) / 0.3, 0.0, 1.0) ** 1.6
    for ch in range(3):
        base = c_center[ch] * (1.0 - mid_w) + c_mid[ch] * mid_w
        rgb[:, :, ch] = base * (1.0 - rim_w) + c_edge[ch] * rim_w

    # 湖心柔和光斑折射感
    hl = np.exp(-((nx + 0.18) ** 2 + (ny + 0.16) ** 2) / 0.24) * 34.0
    rgb += hl[:, :, None]

    # 柔和抗锯齿微细冰刀弧线（拒绝生硬锯齿粗白圈）
    for _ in range(52):
        cx = rng.uniform(size * 0.18, size * 0.82)
        cy = rng.uniform(size * 0.18, size * 0.82)
        r = rng.uniform(size * 0.08, size * 0.28)
        a0 = rng.uniform(0, math.pi * 2)
        span = rng.uniform(0.55, 1.55)
        lw = rng.uniform(1.0, 2.2)
        dist = np.abs(np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) - r)
        ang = np.arctan2(yy - cy, xx - cx)
        da = np.mod(ang - a0 + math.pi * 2, math.pi * 2)
        arc_fade = np.sin(np.clip(da / span, 0.0, 1.0) * math.pi)
        alpha = np.clip(1.0 - dist / lw, 0.0, 1.0) * arc_fade * rng.uniform(0.18, 0.36)
        rgb = rgb * (1.0 - alpha[:, :, None]) + 250.0 * alpha[:, :, None]

    # 细腻霜冻气泡点（增加微距层次感）
    for _ in range(90):
        bx = int(rng.integers(int(size * 0.14), int(size * 0.86)))
        by = int(rng.integers(int(size * 0.14), int(size * 0.86)))
        br = rng.uniform(1.4, 3.8)
        y0, y1 = max(0, by - 5), min(size, by + 6)
        x0, x1 = max(0, bx - 5), min(size, bx + 6)
        sub_y, sub_x = np.mgrid[y0:y1, x0:x1]
        ba = np.clip(1.0 - np.sqrt((sub_x - bx) ** 2 + (sub_y - by) ** 2) / br, 0.0, 1.0) * 0.28
        rgb[y0:y1, x0:x1] = rgb[y0:y1, x0:x1] * (1.0 - ba[:, :, None]) + 245.0 * ba[:, :, None]

    # 冰面粗糙度图：中心光滑镜面（低值），岸边霜雪略哑光（高值）
    rough = np.full((size, size, 3), 26.0, dtype=np.float32) + rim_w[:, :, None] * 145.0
    rough += rng.normal(0.0, 4.0, (size, size, 1))
    return _clamp_u8(rgb), _clamp_u8(rough)


def _gen_window_glow_tex(size: int = 256) -> np.ndarray:
    """木屋温暖十字格透光窗。"""
    yy, xx = np.mgrid[0:size, 0:size]
    nx = (xx - size * 0.5) / (size * 0.5)
    ny = (yy - size * 0.5) / (size * 0.5)
    rad = np.clip(np.sqrt(nx * nx + ny * ny), 0.0, 1.2)
    rgb = np.zeros((size, size, 3), dtype=np.float32)
    rgb[:, :, 0] = 255 - rad * 42
    rgb[:, :, 1] = 236 - rad * 92
    rgb[:, :, 2] = 172 - rad * 112
    # 暗木窗框与十字格
    rgb[:18, :] = [102, 66, 38]
    rgb[-18:, :] = [102, 66, 38]
    rgb[:, :18] = [102, 66, 38]
    rgb[:, -18:] = [102, 66, 38]
    c = size // 2
    rgb[c - 7:c + 7, :] = [102, 66, 38]
    rgb[:, c - 7:c + 7] = [102, 66, 38]
    return _clamp_u8(rgb)


def _gen_sign_tex(w: int = 512, h: int = 256) -> np.ndarray:
    """冬日市集高清雕花木牌纹理（512×256：暖橡木横纹 + 烫金细框 + 圣诞花环星徽）。"""
    rng = _rng(1701)
    yy, xx = np.mgrid[0:h, 0:w]
    rgb = np.full((h, w, 3), [224, 196, 152], dtype=np.float32)
    grain = np.sin(yy * 0.14 + np.cos(xx * 0.025) * 1.4) * 7.0
    rgb += grain[:, :, None] + rng.normal(0.0, 2.5, (h, w, 1))
    # 深胡桃木外框 + 烫金内线
    rgb[:20, :] = [98, 62, 36]
    rgb[-20:, :] = [98, 62, 36]
    rgb[:, :20] = [98, 62, 36]
    rgb[:, -20:] = [98, 62, 36]
    rgb[26:32, 26:w - 26] = [216, 168, 78]
    rgb[h - 32:h - 26, 26:w - 26] = [216, 168, 78]
    rgb[26:h - 26, 26:32] = [216, 168, 78]
    rgb[26:h - 26, w - 32:w - 26] = [216, 168, 78]
    # 中心节日松枝花环 + 红色丝带点缀 + 金色八芒星
    cx, cy = w * 0.5, h * 0.5
    d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    wreath = (d >= 46) & (d <= 72)
    rgb[wreath] = [56, 108, 76]
    for ang_deg in range(0, 360, 45):
        ar = math.radians(ang_deg)
        bx = cx + math.cos(ar) * 59
        by = cy + math.sin(ar) * 59
        bd = np.sqrt((xx - bx) ** 2 + (yy - by) ** 2)
        rgb[bd < 9] = [172, 62, 48] if ang_deg % 90 == 0 else [224, 174, 80]
    # 中心金色四角星
    dx = np.abs(xx - cx)
    dy = np.abs(yy - cy)
    star = ((dx / 30.0) ** 0.55 + (dy / 30.0) ** 0.55) <= 1.0
    rgb[star] = [222, 170, 74]
    # 两侧对称冬青横饰线
    for sx in [-1, 1]:
        lx0 = int(cx + sx * 108)
        lx1 = int(cx + sx * 194)
        lo, hi = min(lx0, lx1), max(lx0, lx1)
        rgb[int(cy) - 4:int(cy) + 4, lo:hi] = [98, 62, 36]
        bd = np.sqrt((xx - (cx + sx * 150)) ** 2 + (yy - cy) ** 2)
        rgb[bd < 10] = [172, 62, 48]
    return _clamp_u8(rgb)


def build_material_library() -> dict[str, bpy.types.Material]:
    """构建并返回完整 Blender PBR 材质字典（全部贴图已 pack）。"""
    shingle_c, shingle_b = _gen_shingle_tex(512)
    tudor_c = _gen_tudor_stucco_tex(512)
    stone_c, stone_b = _gen_stone_masonry_tex(512)
    wood_c, wood_b = _gen_wood_plank_tex(512, (186, 138, 92))
    wood_dark_c, _ = _gen_wood_plank_tex(512, (118, 78, 48))
    brick_c, brick_b = _gen_brick_tex(512)
    stripe_tri_c = _gen_stripe_tex(1024, [(158, 62, 50), (246, 240, 232), (56, 108, 80), (246, 240, 232)])
    stripe_green_c = _gen_stripe_tex(1024, [(56, 108, 80), (246, 240, 232)])
    frieze_c = _gen_carousel_frieze_tex(1024, 256)
    coach_red_c = _gen_coach_side_tex(512, (158, 56, 44), (230, 176, 84))
    coach_green_c = _gen_coach_side_tex(512, (46, 88, 66), (230, 176, 84))
    ice_c, ice_r = _gen_ice_pond_tex(1024)
    win_c = _gen_window_glow_tex(256)
    sign_c = _gen_sign_tex(512, 256)

    mats = {
        "shingle": make_textured_material("Mat_ShingleRoof", make_packed_image("Tex_Shingle", shingle_c), roughness=0.88, bump_image=make_packed_image("Tex_ShingleBump", shingle_b, "Non-Color"), bump_strength=0.18),
        "tudor": make_textured_material("Mat_TudorWall", make_packed_image("Tex_Tudor", tudor_c), roughness=0.9),
        "stone": make_textured_material("Mat_StonePlinth", make_packed_image("Tex_Stone", stone_c), roughness=0.92, bump_image=make_packed_image("Tex_StoneBump", stone_b, "Non-Color"), bump_strength=0.16),
        "wood_plank": make_textured_material("Mat_WoodPlank", make_packed_image("Tex_WoodPlank", wood_c), roughness=0.82, bump_image=make_packed_image("Tex_WoodPlankBump", wood_b, "Non-Color"), bump_strength=0.1),
        "wood_dark_tex": make_textured_material("Mat_WoodDarkTex", make_packed_image("Tex_WoodDark", wood_dark_c), roughness=0.84),
        "brick": make_textured_material("Mat_Brick", make_packed_image("Tex_Brick", brick_c), roughness=0.9, bump_image=make_packed_image("Tex_BrickBump", brick_b, "Non-Color"), bump_strength=0.2),
        "stripe_tri": make_textured_material("Mat_StripeTri", make_packed_image("Tex_StripeTri", stripe_tri_c), roughness=0.9),
        "stripe_green": make_textured_material("Mat_StripeGreen", make_packed_image("Tex_StripeGreen", stripe_green_c), roughness=0.9),
        "frieze": make_textured_material("Mat_CarouselFrieze", make_packed_image("Tex_CarouselFrieze", frieze_c), roughness=0.42, metallic=0.32),
        "coach_red": make_textured_material("Mat_CoachRed", make_packed_image("Tex_CoachRed", coach_red_c), roughness=0.62, metallic=0.12),
        "coach_green": make_textured_material("Mat_CoachGreen", make_packed_image("Tex_CoachGreen", coach_green_c), roughness=0.62, metallic=0.12),
        "ice": make_textured_material("Mat_IcePond", make_packed_image("Tex_IcePond", ice_c), roughness=0.12, metallic=0.06, bump_image=make_packed_image("Tex_IceRoughBump", ice_r, "Non-Color"), bump_strength=0.03),
        "window_glow": make_textured_material("Mat_WindowGlow", make_packed_image("Tex_WindowGlow", win_c), roughness=0.35, emission_strength=1.4),
        "sign": make_textured_material("Mat_MarketSign", make_packed_image("Tex_MarketSign", sign_c), roughness=0.85),

        "felt_green": make_solid_material("Mat_FeltGreen", (0.20, 0.42, 0.28), roughness=0.93),
        "felt_green_light": make_solid_material("Mat_FeltGreenLight", (0.27, 0.50, 0.34), roughness=0.92),
        "felt_green_dark": make_solid_material("Mat_FeltGreenDark", (0.14, 0.30, 0.22), roughness=0.9),
        "snow": make_solid_material("Mat_SnowIvory", (0.95, 0.93, 0.90), roughness=0.95),
        "crimson": make_solid_material("Mat_CrimsonFelt", (0.64, 0.22, 0.18), roughness=0.84),
        "gold": make_solid_material("Mat_GoldBrass", (0.88, 0.68, 0.30), roughness=0.28, metallic=0.86),
        "brass": make_solid_material("Mat_Brass", (0.78, 0.58, 0.24), roughness=0.32, metallic=0.82),
        "copper": make_solid_material("Mat_CopperWarm", (0.80, 0.44, 0.24), roughness=0.24, metallic=0.88),
        "glass_dome": make_solid_material("Mat_GlassDome", (0.94, 0.97, 1.0), roughness=0.08, metallic=0.04, alpha=0.36),
        "ginger": make_solid_material("Mat_Gingerbread", (0.66, 0.42, 0.22), roughness=0.86),
        "chocolate": make_solid_material("Mat_Chocolate", (0.26, 0.14, 0.08), roughness=0.72),
        "wood_dark": make_solid_material("Mat_WoodDark", (0.34, 0.22, 0.14), roughness=0.86),
        "wood_warm": make_solid_material("Mat_WoodWarm", (0.64, 0.45, 0.28), roughness=0.84),
        "kraft": make_solid_material("Mat_Kraft", (0.82, 0.72, 0.56), roughness=0.9),
        "iron": make_solid_material("Mat_IronDark", (0.20, 0.22, 0.25), roughness=0.45, metallic=0.72),
        "silver": make_solid_material("Mat_Silver", (0.86, 0.88, 0.90), roughness=0.25, metallic=0.88),
        "coal": make_solid_material("Mat_Coal", (0.11, 0.12, 0.14), roughness=0.9),
        "terracotta": make_solid_material("Mat_Terracotta", (0.68, 0.34, 0.22), roughness=0.88),
        "navy": make_solid_material("Mat_Navy", (0.14, 0.21, 0.30), roughness=0.88),
        "mustard": make_solid_material("Mat_Mustard", (0.82, 0.60, 0.22), roughness=0.88),
        "bulb_warm": make_solid_material("Mat_BulbWarm", (1.0, 0.89, 0.62), roughness=0.2, emission_strength=2.6, emission_color=(1.0, 0.78, 0.38)),
        "bulb_red": make_solid_material("Mat_BulbRed", (0.98, 0.36, 0.30), roughness=0.22, emission_strength=2.0, emission_color=(1.0, 0.35, 0.28)),
        "bulb_ice": make_solid_material("Mat_BulbIce", (0.62, 0.88, 1.0), roughness=0.22, emission_strength=1.8, emission_color=(0.56, 0.86, 1.0)),
        "flame_outer": make_solid_material("Mat_FlameOuter", (1.0, 0.48, 0.12), roughness=0.3, emission_strength=3.2, emission_color=(1.0, 0.48, 0.12)),
        "flame_inner": make_solid_material("Mat_FlameInner", (1.0, 0.88, 0.42), roughness=0.25, emission_strength=4.0, emission_color=(1.0, 0.88, 0.42)),
        "firebox": make_solid_material("Mat_Firebox", (0.12, 0.06, 0.04), roughness=0.95),
        "skin_felt": make_solid_material("Mat_SkinFelt", (0.88, 0.74, 0.60), roughness=0.92),
        "sail_cloth": make_solid_material("Mat_SailCloth", (0.95, 0.92, 0.86), roughness=0.92, alpha=0.52),
        "art_blue": make_solid_material("Mat_ArtBlue", (0.58, 0.74, 0.82), roughness=0.8),
        "art_green": make_solid_material("Mat_ArtGreen", (0.44, 0.62, 0.48), roughness=0.8),
        "art_red": make_solid_material("Mat_ArtRed", (0.72, 0.38, 0.32), roughness=0.8),
    }
    return mats


# ==================== 集合、几何体与 glTF 导出辅助 ====================

def ensure_collection(name: str, parent=None) -> bpy.types.Collection:
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        if parent is None:
            bpy.context.scene.collection.children.link(col)
        else:
            parent.children.link(col)
    return col


def link_to(obj: bpy.types.Object, col: bpy.types.Collection, parent: bpy.types.Object | None = None):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def make_empty(name: str, loc=(0, 0, 0), col=None, parent=None) -> bpy.types.Object:
    emp = bpy.data.objects.new(name, None)
    emp.location = loc
    link_to(emp, col, parent)
    return emp


def _box_project_uv(bm: bmesh.types.BMesh, scale: float = 1.0):
    """对 bmesh 自动进行简洁稳定的三轴盒式 UV 投影，确保所有纹理正确铺展无拉伸。"""
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x * scale, co.y * scale
            elif ax >= ay:
                u, v = co.y * scale, co.z * scale
            else:
                u, v = co.x * scale, co.z * scale
            loop[uv_layer].uv = (u + 0.5, v + 0.5)


def apply_unit_box_uv(bm: bmesh.types.BMesh, size: tuple[float, float, float]):
    """按物体自身尺寸归一化盒式 UV（0..1），适合画板/墙面/车厢护板/窗户。"""
    sx, sy, sz = [max(v, 1e-4) for v in size]
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x / sx + 0.5, co.y / sy + 0.5
            elif ax >= ay:
                u, v = co.y / sy + 0.5, co.z / sz + 0.5
            else:
                u, v = co.x / sx + 0.5, co.z / sz + 0.5
            loop[uv_layer].uv = (u, v)


def _finish_mesh(name: str, bm: bmesh.types.BMesh, loc, rot, mat, col, parent=None, smooth=True) -> bpy.types.Object:
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for p in mesh.polygons:
            p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat is not None:
        obj.data.materials.append(mat)
    link_to(obj, col, parent)
    return obj


def add_beveled_box(
    name: str,
    size: tuple[float, float, float],
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    mat=None,
    col=None,
    parent=None,
    bevel: float = 0.018,
    segs: int = 2,
    uv_unit: bool = True,
    uv_scale: float = 1.0,
    smooth: bool = True,
) -> bpy.types.Object:
    """用 bmesh 创建带柔和倒角的长方体，直接生成稳定 UV。"""
    bm = bmesh.new()
    sx, sy, sz = size
    bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Diagonal((sx, sy, sz, 1.0)))
    max_b = min(sx, sy, sz) * 0.36
    b_amt = min(bevel, max_b)
    if b_amt > 1e-4 and segs > 0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=b_amt,
            segments=segs,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
        )
    if uv_unit:
        apply_unit_box_uv(bm, size)
    else:
        _box_project_uv(bm, uv_scale)
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=smooth)


def add_cyl(
    name: str,
    r_bottom: float,
    r_top: float,
    height: float,
    segs: int = 16,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    mat=None,
    col=None,
    parent=None,
    cap: bool = True,
    uv_cyl: bool = True,
    smooth: bool = True,
) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=cap,
        cap_tris=False,
        segments=segs,
        radius1=r_bottom,
        radius2=r_top,
        depth=height,
    )
    if uv_cyl:
        uv_layer = bm.loops.layers.uv.verify()
        for face in bm.faces:
            if abs(face.normal.z) > 0.7:
                for loop in face.loops:
                    co = loop.vert.co
                    loop[uv_layer].uv = (co.x / max(r_bottom * 2, 0.01) + 0.5, co.y / max(r_bottom * 2, 0.01) + 0.5)
            else:
                for loop in face.loops:
                    co = loop.vert.co
                    ang = math.atan2(co.y, co.x)
                    u = (ang + math.pi) / (2 * math.pi)
                    v = co.z / max(height, 0.01) + 0.5
                    loop[uv_layer].uv = (u, v)
    else:
        _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=smooth)


def add_sphere(
    name: str,
    radius: float,
    loc=(0, 0, 0),
    scale=(1, 1, 1),
    rot=(0, 0, 0),
    mat=None,
    col=None,
    parent=None,
    u_segs: int = 12,
    v_segs: int = 8,
) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=u_segs, v_segments=v_segs, radius=radius)
    if scale != (1, 1, 1):
        bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=True)


def add_torus(
    name: str,
    major_r: float,
    minor_r: float,
    major_segs: int = 18,
    minor_segs: int = 8,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    mat=None,
    col=None,
    parent=None,
) -> bpy.types.Object:
    """用 bmesh 参数化生成圆环，避免依赖 bpy.ops 上下文切换开销。"""
    bm = bmesh.new()
    rings = []
    for i in range(major_segs):
        theta = (i / major_segs) * math.pi * 2.0
        ct, st = math.cos(theta), math.sin(theta)
        ring = []
        for j in range(minor_segs):
            phi = (j / minor_segs) * math.pi * 2.0
            cp, sp = math.cos(phi), math.sin(phi)
            r = major_r + minor_r * cp
            ring.append(bm.verts.new((r * ct, r * st, minor_r * sp)))
        rings.append(ring)
    for i in range(major_segs):
        ni = (i + 1) % major_segs
        for j in range(minor_segs):
            nj = (j + 1) % minor_segs
            bm.faces.new((rings[i][j], rings[ni][j], rings[ni][nj], rings[i][nj]))
    _box_project_uv(bm, 1.0)
    return _finish_mesh(name, bm, loc, rot, mat, col, parent, smooth=True)


def export_collection_glb(col_name: str, filepath: str, image_format: str = "JPEG"):
    """仅选中指定 Collection 中的所有对象并导出为二进制 .glb（Y-up + 内嵌贴图；高清文字/星盘建议用 PNG 防压缩糊边）。"""
    col = bpy.data.collections.get(col_name)
    if col is None:
        raise ValueError(f"Collection not found: {col_name}")
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in col.all_objects:
        obj.select_set(True)
    export_kwargs = dict(
        filepath=filepath,
        use_selection=True,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_materials="EXPORT",
        export_image_format="NONE" if image_format.upper() == "PNG" else "JPEG",
        export_texcoords=True,
        export_draco_mesh_compression_enable=False,
        export_cameras=False,
        export_lights=False,
    )
    if image_format.upper() == "PNG":
        # Blender glTF 导出器中 "AUTO" 会对无损源图（PNG）原样无损嵌入
        export_kwargs["export_image_format"] = "AUTO"
    else:
        export_kwargs["export_image_quality"] = 88
    bpy.ops.export_scene.gltf(**export_kwargs)
    size_kb = os.path.getsize(filepath) / 1024.0
    print(f"[GLB导出] {col_name} -> {os.path.basename(filepath)} ({size_kb:.1f} KB, fmt={image_format})")
