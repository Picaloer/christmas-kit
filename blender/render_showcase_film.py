"""
模块职责：在 Blender 5.2 LTS + Cycles (OPTIX) 中构建《纸境六章》完整立体书六主题电影场景，
支持渲染高清关键帧预览图（--stills）、单帧基准测速（--bench）、540p24 快速预览（--preview-540p）
与 2K60 全量渲染并合成 MP4（--render）。
全片采用「单一连续不重复 360° 螺旋长镜头」一次走过六大主题变换：
  1. 童话纸艺 (papercraft) -> 2. 蒸汽朋克 (steampunk) -> 3. 星空星座 (constellation)
  -> 4. 糖果姜饼 (candyland) -> 5. 水墨雪韵 (inkwinter) -> 6. 北欧极光水晶冰宫 (aurora)

坐标系约定：
  - Three.js (Y-up) -> Blender (Z-up): (x, y, z) -> (x, -z, y)
  - 绕竖轴偏航角 rot_y_three -> rot_z_blender（符号一致）
"""
import math
import os
import random
import re
import subprocess
import sys
import time
import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
MODELS_DIR = os.path.join(PROJECT_ROOT, "assets", "models")
BACKDROP_TEX_DIR = os.path.join(SCRIPT_DIR, "textures", "backdrops")
RENDERS_DIR = os.path.join(SCRIPT_DIR, "renders")
STILLS_DIR = os.path.join(RENDERS_DIR, "key_shots_6themes")
FRAMES_DIR = os.path.join(RENDERS_DIR, "film_6themes_2k60")
BLEND_OUT = os.path.join(SCRIPT_DIR, "christmas_showcase_film.blend")

FPS = 60
TOTAL_SECONDS = 36.0
TOTAL_FRAMES = int(FPS * TOTAL_SECONDS)  # 2160 帧 (2K60) / 864 帧 (540p24)

BOOK_HALF_W = 7.6
BOOK_DEPTH = 10.2
PAGE_THICKNESS = 0.28
COVER_THICKNESS = 0.14
DESK_RADIUS = 13.8  # 圆形胡桃木手作桌外半径（对齐 bookAndDesk.js 方案三无护栏云海圆桌）

# 与 src/scene/dioramaWorld.js 完全一致的闭合铁轨样条控制点（Three.js Y-up）
TRACK_POINTS_THREE = [
    (-5.85, 0.08, 1.90),
    (-5.15, 0.08, 4.08),
    (-2.50, 0.08, 4.28),
    (0.00, 0.08, 4.28),
    (2.50, 0.08, 4.28),
    (5.15, 0.08, 4.08),
    (5.85, 0.08, 1.90),
    (5.75, 0.08, 0.25),
    (4.25, 0.08, -0.95),
    (2.72, 0.08, -2.25),
    (0.00, 0.08, -2.75),
    (-2.72, 0.08, -2.25),
    (-4.25, 0.08, -0.95),
    (-5.75, 0.08, 0.25),
]

# 狮子座（♌）与天秤座（♎）3D 坐标（适度外移至 z=±18.0，确保 360° 螺旋长镜头 r=13.9 零穿插且南北双面璀璨）
LEO_SPEC = {
    "center": (-6.8, 3.65, -18.0),
    "scale": 1.46,
    "line_color": (0.98, 0.80, 0.45),
    "star_color": (1.0, 0.96, 0.86),
    "pts": [
        (-1.62, -0.74, 1.28), (-0.98, 0.04, 1.06), (-0.66, -0.46, 0.90),
        (-0.78, -0.92, 0.74), (-0.46, -1.32, 0.78), (0.24, 0.42, 1.18),
        (0.68, 0.24, 0.80), (0.88, -0.20, 1.34), (0.14, 0.82, 0.84),
        (0.58, 1.26, 1.04), (1.36, 1.56, 0.76), (1.32, 1.12, 0.68),
        (0.94, 1.02, 0.72),
    ],
    "edges": [
        (0, 1), (1, 5), (5, 6), (6, 7), (7, 2), (2, 0),
        (2, 3), (3, 4), (5, 8), (8, 9), (9, 10), (10, 11), (11, 12), (12, 9),
    ],
}

LIBRA_SPEC = {
    "center": (7.2, 3.45, -18.0),
    "scale": 1.44,
    "line_color": (0.96, 0.72, 0.52),
    "star_color": (1.0, 0.95, 0.88),
    "pts": [
        (0.02, 1.20, 1.34), (1.06, 0.48, 1.18), (-0.54, 0.46, 0.84),
        (-1.12, 0.16, 1.06), (-1.40, 0.48, 0.72), (0.72, -0.48, 1.14),
        (-0.22, -0.84, 0.92), (-0.32, -1.20, 0.74),
    ],
    "edges": [
        (0, 1), (0, 2), (2, 3), (3, 4), (0, 5), (1, 5), (5, 6), (6, 7),
    ],
}

SIDE_CONSTELLATIONS = [
    {"center": (-14.2, 4.35, -15.5), "scale": 1.02, "line_color": (0.50, 0.72, 0.96), "star_color": (0.86, 0.95, 1.0),
     "pts": [(-1.35, 0.25, 0.92), (-0.45, 0.05, 1.18), (0.42, 0.35, 0.96), (1.15, -0.25, 0.84), (-0.85, -0.58, 0.88)],
     "edges": [(0, 1), (1, 2), (2, 3), (1, 4)]},
    {"center": (14.2, 4.40, -15.5), "scale": 1.00, "line_color": (0.50, 0.72, 0.96), "star_color": (0.86, 0.95, 1.0),
     "pts": [(-0.85, 0.55, 0.92), (-0.08, 0.12, 1.20), (0.82, 0.62, 1.06), (0.18, -0.68, 0.92), (0.95, -0.45, 0.84)],
     "edges": [(0, 1), (1, 2), (1, 3), (3, 4)]},
    {"center": (-18.5, 3.35, -1.0), "scale": 1.15, "line_color": (0.52, 0.74, 0.96), "star_color": (0.88, 0.96, 1.0),
     "pts": [(-1.05, -0.38, 0.96), (-0.15, 0.22, 1.24), (0.88, 0.62, 1.05), (0.35, -0.42, 0.94), (-0.22, -0.88, 0.85)],
     "edges": [(0, 1), (1, 2), (1, 3), (3, 4), (0, 3)]},
    {"center": (18.5, 3.35, -1.0), "scale": 1.15, "line_color": (0.52, 0.74, 0.96), "star_color": (0.88, 0.96, 1.0),
     "pts": [(-1.08, 0.32, 1.02), (-0.28, 0.58, 1.20), (0.42, 0.12, 0.98), (1.05, -0.35, 0.90), (0.22, -0.72, 0.92)],
     "edges": [(0, 1), (1, 2), (2, 3), (2, 4)]},
    # 南天主星座群（供第三幕从北向南回望机位饱览同样璀璨的烫金星连线）
    {"center": (-7.2, 3.40, 18.2), "scale": 1.42, "line_color": (0.98, 0.80, 0.46), "star_color": (1.0, 0.96, 0.88),
     "pts": [(-1.25, 0.92, 1.26), (-0.35, 0.18, 1.15), (0.12, 0.05, 1.28), (0.58, -0.08, 1.12),
             (1.18, 0.82, 1.20), (-0.92, -0.95, 1.18), (0.88, -1.05, 1.24)],
     "edges": [(0, 1), (1, 2), (2, 3), (3, 4), (0, 4), (1, 5), (3, 6), (5, 6)]},
    {"center": (7.4, 3.60, 18.2), "scale": 1.38, "line_color": (0.68, 0.86, 1.0), "star_color": (0.92, 0.97, 1.0),
     "pts": [(-1.45, 0.55, 1.16), (-0.68, -0.32, 1.28), (0.05, 0.35, 1.22), (0.78, -0.45, 1.30), (1.42, 0.62, 1.14)],
     "edges": [(0, 1), (1, 2), (2, 3), (3, 4)]},
]


# ---------- 基础数学工具 ----------

def clamp(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def lerp(a, b, t):
    return a + (b - a) * t


def smoothstep(e0, e1, x):
    t = clamp((x - e0) / max(1e-6, e1 - e0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def ease_out_mech(t):
    x = clamp(t, 0.0, 1.0)
    c1 = 0.85
    c3 = c1 + 1.0
    return 1.0 + c3 * ((x - 1.0) ** 3) + c1 * ((x - 1.0) ** 2)


def ease_out_cubic(t):
    x = clamp(t, 0.0, 1.0)
    return 1.0 - (1.0 - x) ** 3


def t2b(x, y, z):
    """Three.js (Y-up) -> Blender (Z-up)."""
    return Vector((x, -z, y))


def lerp_vec(a, b, t):
    return Vector((lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)))


def catmull_rom_point(pts, t, closed=True, alpha=0.45):
    """与 Three.js CatmullRomCurve3(centripetal-like) 对齐的样条采样函数。"""
    n = len(pts)
    if closed:
        u = (t % 1.0) * n
        i1 = int(u) % n
        f = u - int(u)
        p0 = Vector(pts[(i1 - 1) % n])
        p1 = Vector(pts[i1])
        p2 = Vector(pts[(i1 + 1) % n])
        p3 = Vector(pts[(i1 + 2) % n])
    else:
        u = clamp(t, 0.0, 1.0) * (n - 1)
        i1 = min(int(u), n - 2)
        f = u - i1
        p0 = Vector(pts[max(0, i1 - 1)])
        p1 = Vector(pts[i1])
        p2 = Vector(pts[i1 + 1])
        p3 = Vector(pts[min(n - 1, i1 + 2)])
    m1 = (p2 - p0) * (0.5 * (1.0 - alpha * 0.2))
    m2 = (p3 - p1) * (0.5 * (1.0 - alpha * 0.2))
    f2 = f * f
    f3 = f2 * f
    return (
        (2 * f3 - 3 * f2 + 1) * p1
        + (f3 - 2 * f2 + f) * m1
        + (-2 * f3 + 3 * f2) * p2
        + (f3 - f2) * m2
    )


def build_track_lut(samples=600):
    """构建按弧长均匀化的铁轨查找表（Three.js 坐标）。"""
    raw = [catmull_rom_point(TRACK_POINTS_THREE, i / samples, closed=True) for i in range(samples)]
    cum = [0.0]
    for i in range(1, samples + 1):
        cum.append(cum[-1] + (raw[i % samples] - raw[i - 1]).length)
    total = cum[-1]

    def sample_at(s_norm):
        target = (s_norm % 1.0) * total
        lo, hi = 0, samples
        while lo < hi - 1:
            mid = (lo + hi) // 2
            if cum[mid] <= target:
                lo = mid
            else:
                hi = mid
        seg_len = max(1e-6, cum[lo + 1] - cum[lo])
        f = (target - cum[lo]) / seg_len
        p0 = raw[lo]
        p1 = raw[(lo + 1) % samples]
        p = p0.lerp(p1, f)
        tan = (raw[(lo + 2) % samples] - raw[(lo - 1) % samples]).normalized()
        return p, tan

    return total, sample_at


def compute_sp_waves(p):
    p = clamp(p)
    return {
        "atmo": smoothstep(0.0, 0.45, p),
        "core": smoothstep(0.02, 0.36, p),
        "star_out": 1.0 - smoothstep(0.10, 0.30, p),
        "orrery": smoothstep(0.22, 0.56, p),
        "bridge": smoothstep(0.16, 0.56, p),
        "ground": smoothstep(0.20, 0.58, p),
        "buildings": smoothstep(0.26, 0.70, p),
        "market": smoothstep(0.28, 0.64, p),
        "train_paper": 1.0 - smoothstep(0.42, 0.62, p),
        "train_steam": smoothstep(0.46, 0.74, p),
        "aerial": smoothstep(0.55, 1.0, p),
        "sky": smoothstep(0.24, 0.86, p),
    }


def compute_zod_waves(p):
    p = clamp(p)
    return {
        "atmo": smoothstep(0.0, 0.45, p),
        "core": smoothstep(0.04, 0.38, p),
        "star_out": 1.0 - smoothstep(0.12, 0.32, p),
        "topper": smoothstep(0.22, 0.56, p),
        "pond": smoothstep(0.16, 0.54, p),
        "buildings": smoothstep(0.26, 0.70, p),
        "market": smoothstep(0.28, 0.64, p),
        "train_paper": 1.0 - smoothstep(0.42, 0.62, p),
        "train_zod": smoothstep(0.46, 0.74, p),
        "sky": smoothstep(0.40, 0.96, p),
    }


def compute_cnd_waves(p):
    p = clamp(p)
    return {
        "atmo": smoothstep(0.0, 0.42, p),
        "core": smoothstep(0.04, 0.36, p),
        "star_out": 1.0 - smoothstep(0.10, 0.30, p),
        "topper": smoothstep(0.20, 0.54, p),
        "pond": smoothstep(0.16, 0.52, p),
        "buildings": smoothstep(0.24, 0.68, p),
        "market": smoothstep(0.26, 0.62, p),
        "train_paper": 1.0 - smoothstep(0.40, 0.60, p),
        "train_cnd": smoothstep(0.44, 0.72, p),
        "aerial": smoothstep(0.52, 0.96, p),
        "sky": smoothstep(0.32, 0.92, p),
    }


def compute_ink_waves(p):
    p = clamp(p)
    return {
        "atmo": smoothstep(0.0, 0.44, p),
        "core": smoothstep(0.04, 0.38, p),
        "star_out": 1.0 - smoothstep(0.12, 0.32, p),
        "topper": smoothstep(0.22, 0.56, p),
        "pond": smoothstep(0.16, 0.54, p),
        "buildings": smoothstep(0.26, 0.70, p),
        "market": smoothstep(0.28, 0.64, p),
        "train_paper": 1.0 - smoothstep(0.42, 0.62, p),
        "train_ink": smoothstep(0.46, 0.74, p),
        "aerial": smoothstep(0.54, 0.98, p),
        "sky": smoothstep(0.34, 0.94, p),
    }


def compute_aur_waves(p):
    p = clamp(p)
    return {
        "atmo": smoothstep(0.0, 0.42, p),
        "core": smoothstep(0.04, 0.38, p),
        "star_out": 1.0 - smoothstep(0.10, 0.30, p),
        "topper": smoothstep(0.20, 0.54, p),
        "pond": smoothstep(0.16, 0.52, p),
        "buildings": smoothstep(0.24, 0.68, p),
        "market": smoothstep(0.26, 0.62, p),
        "train_paper": 1.0 - smoothstep(0.40, 0.60, p),
        "train_aur": smoothstep(0.44, 0.72, p),
        "sky": smoothstep(0.30, 0.92, p),
    }


def sample_skater_pose(phase, rx, rz):
    x = math.cos(phase) * rx
    z = math.sin(phase) * rz
    dx = -math.sin(phase) * rx
    dz = math.cos(phase) * rz
    heading = math.atan2(dx, dz)
    roll = -0.14 * math.sin(phase * 2.0)
    return x, z, heading, roll


# ---------- 场景/集合/材质工具 ----------

def ensure_col(name, parent=None):
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        if parent is None:
            bpy.context.scene.collection.children.link(col)
        else:
            parent.children.link(col)
    return col


def link_to(obj, col):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)


def set_bsdf(bsdf, name, value):
    if name in bsdf.inputs:
        bsdf.inputs[name].default_value = value


def make_mat(name, color=(0.8, 0.8, 0.8, 1.0), roughness=0.75, metallic=0.0,
             emission=None, emission_strength=0.0, sss=0.0, coat=0.0, coat_rough=0.1,
             transmission=0.0, ior=1.45, alpha=1.0):
    if len(color) == 3:
        color = (*color, 1.0)
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    set_bsdf(bsdf, "Base Color", color)
    set_bsdf(bsdf, "Roughness", roughness)
    set_bsdf(bsdf, "Metallic", metallic)
    set_bsdf(bsdf, "IOR", ior)
    set_bsdf(bsdf, "Subsurface Weight", sss)
    set_bsdf(bsdf, "Subsurface Scale", 0.06)
    set_bsdf(bsdf, "Coat Weight", coat)
    set_bsdf(bsdf, "Coat Roughness", coat_rough)
    set_bsdf(bsdf, "Transmission Weight", transmission)
    set_bsdf(bsdf, "Alpha", alpha)
    if emission is not None:
        em = (*emission[:3], 1.0) if len(emission) == 3 else emission
        set_bsdf(bsdf, "Emission Color", em)
        set_bsdf(bsdf, "Emission Strength", emission_strength)
    return mat


def make_emission_mat(name, color, strength=4.0, alpha=1.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color[:3], 1.0)
    em.inputs["Strength"].default_value = strength
    if alpha < 0.999:
        tr = nt.nodes.new("ShaderNodeBsdfTransparent")
        mix = nt.nodes.new("ShaderNodeMixShader")
        mix.inputs["Fac"].default_value = alpha
        nt.links.new(tr.outputs["BSDF"], mix.inputs[1])
        nt.links.new(em.outputs["Emission"], mix.inputs[2])
        nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    else:
        nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return mat


def make_oak_desk_mat():
    """方案三：圆形胡桃木手作桌材质（内圈 r<=12.55 实木 + 外圈 r=12.55..15.0 径向柔边羽化无缝融雾）。"""
    mat = bpy.data.materials.new("Film_OakDesk")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    out = next(n for n in nt.nodes if n.type == "OUTPUT_MATERIAL")
    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (0.14, 0.62, 0.2)
    nt.links.new(tex_coord.outputs["Object"], mapping.inputs["Vector"])

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 3.2
    noise.inputs["Detail"].default_value = 8.0
    noise.inputs["Roughness"].default_value = 0.62
    noise.inputs["Distortion"].default_value = 1.6
    nt.links.new(mapping.outputs["Vector"], noise.inputs["Vector"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.13, 0.074, 0.042, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (0.27, 0.165, 0.098, 1.0)
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    r_ramp = nt.nodes.new("ShaderNodeMapRange")
    r_ramp.inputs["To Min"].default_value = 0.34
    r_ramp.inputs["To Max"].default_value = 0.56
    nt.links.new(noise.outputs["Fac"], r_ramp.inputs["Value"])
    nt.links.new(r_ramp.outputs["Result"], bsdf.inputs["Roughness"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.09
    bump.inputs["Distance"].default_value = 0.02
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    set_bsdf(bsdf, "Coat Weight", 0.28)
    set_bsdf(bsdf, "Coat Roughness", 0.28)

    # 径向平滑羽化（r=12.45 -> 14.95m 从实木渐变透明融入云海，彻底消除 360° 硬切圆桌边缘）
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tex_coord.outputs["Object"], sep.inputs["Vector"])
    comb_xy = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(sep.outputs["X"], comb_xy.inputs["X"])
    nt.links.new(sep.outputs["Y"], comb_xy.inputs["Y"])
    vlen = nt.nodes.new("ShaderNodeVectorMath")
    vlen.operation = "LENGTH"
    nt.links.new(comb_xy.outputs["Vector"], vlen.inputs[0])

    mr_edge = nt.nodes.new("ShaderNodeMapRange")
    mr_edge.interpolation_type = "SMOOTHERSTEP"
    mr_edge.inputs["From Min"].default_value = DESK_RADIUS - 1.30
    mr_edge.inputs["From Max"].default_value = DESK_RADIUS + 1.15
    mr_edge.inputs["To Min"].default_value = 1.0
    mr_edge.inputs["To Max"].default_value = 0.0
    nt.links.new(vlen.outputs["Value"], mr_edge.inputs["Value"])

    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mix_sh = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(mr_edge.outputs["Result"], mix_sh.inputs["Fac"])
    nt.links.new(tr.outputs["BSDF"], mix_sh.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], mix_sh.inputs[2])
    nt.links.new(mix_sh.outputs["Shader"], out.inputs["Surface"])
    return mat


def make_cloud_sea_mat():
    """360° 无棱角发光云海薄雾环材质（与圆桌羽化边缘无缝衔接，颜色随六大主题地平线实时切换）。"""
    mat = bpy.data.materials.new("Film_CloudSeaMist")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 0.92

    c_in = nt.nodes.new("ShaderNodeRGB")
    c_in.name = "CloudSea_InnerColor"
    c_in.outputs["Color"].default_value = (0.30, 0.44, 0.62, 1.0)
    c_out = nt.nodes.new("ShaderNodeRGB")
    c_out.name = "CloudSea_OuterColor"
    c_out.outputs["Color"].default_value = (0.12, 0.21, 0.34, 1.0)

    geom = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geom.outputs["Position"], sep.inputs["Vector"])
    comb = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(sep.outputs["X"], comb.inputs["X"])
    nt.links.new(sep.outputs["Y"], comb.inputs["Y"])
    vlen = nt.nodes.new("ShaderNodeVectorMath")
    vlen.operation = "LENGTH"
    nt.links.new(comb.outputs["Vector"], vlen.inputs[0])

    # 内外五次平滑淡入淡出包络（r: 11.4 -> 14.8 淡入, 20.0 -> 29.8 淡出至零）
    fade_in = nt.nodes.new("ShaderNodeMapRange")
    fade_in.interpolation_type = "SMOOTHERSTEP"
    fade_in.inputs["From Min"].default_value = 11.4
    fade_in.inputs["From Max"].default_value = 14.8
    fade_in.inputs["To Min"].default_value = 0.0
    fade_in.inputs["To Max"].default_value = 1.0
    nt.links.new(vlen.outputs["Value"], fade_in.inputs["Value"])

    fade_out = nt.nodes.new("ShaderNodeMapRange")
    fade_out.interpolation_type = "SMOOTHERSTEP"
    fade_out.inputs["From Min"].default_value = 19.5
    fade_out.inputs["From Max"].default_value = 29.6
    fade_out.inputs["To Min"].default_value = 1.0
    fade_out.inputs["To Max"].default_value = 0.0
    nt.links.new(vlen.outputs["Value"], fade_out.inputs["Value"])

    mask_mul = nt.nodes.new("ShaderNodeMath")
    mask_mul.operation = "MULTIPLY"
    nt.links.new(fade_in.outputs["Result"], mask_mul.inputs[0])
    nt.links.new(fade_out.outputs["Result"], mask_mul.inputs[1])

    # 细腻丝滑卷云纹理调制透明度与明暗
    n_tex = nt.nodes.new("ShaderNodeTexNoise")
    n_tex.inputs["Scale"].default_value = 0.22
    n_tex.inputs["Detail"].default_value = 5.0
    n_tex.inputs["Roughness"].default_value = 0.55
    nt.links.new(geom.outputs["Position"], n_tex.inputs["Vector"])

    rad_grad = nt.nodes.new("ShaderNodeMapRange")
    rad_grad.interpolation_type = "SMOOTHERSTEP"
    rad_grad.inputs["From Min"].default_value = 12.8
    rad_grad.inputs["From Max"].default_value = 25.0
    nt.links.new(vlen.outputs["Value"], rad_grad.inputs["Value"])

    mix_col = nt.nodes.new("ShaderNodeMix")
    mix_col.data_type = "RGBA"
    nt.links.new(rad_grad.outputs["Result"], mix_col.inputs["Factor"])
    nt.links.new(c_in.outputs["Color"], mix_col.inputs["A"])
    nt.links.new(c_out.outputs["Color"], mix_col.inputs["B"])
    nt.links.new(mix_col.outputs["Result"], em.inputs["Color"])

    cloud_op = nt.nodes.new("ShaderNodeMapRange")
    cloud_op.inputs["From Min"].default_value = 0.25
    cloud_op.inputs["From Max"].default_value = 0.78
    cloud_op.inputs["To Min"].default_value = 0.42
    cloud_op.inputs["To Max"].default_value = 0.80
    nt.links.new(n_tex.outputs["Fac"], cloud_op.inputs["Value"])

    final_a = nt.nodes.new("ShaderNodeMath")
    final_a.operation = "MULTIPLY"
    nt.links.new(mask_mul.outputs["Value"], final_a.inputs[0])
    nt.links.new(cloud_op.outputs["Result"], final_a.inputs[1])

    mix_sh = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(final_a.outputs["Value"], mix_sh.inputs["Fac"])
    nt.links.new(tr.outputs["BSDF"], mix_sh.inputs[1])
    nt.links.new(em.outputs["Emission"], mix_sh.inputs[2])
    nt.links.new(mix_sh.outputs["Shader"], out.inputs["Surface"])
    return mat, c_in, c_out


def make_snow_paper_mat(name="Film_SnowPaper", color=(0.94, 0.93, 0.91, 1.0)):
    mat = make_mat(name, color=color, roughness=0.78, sss=0.22)
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 28.0
    noise.inputs["Detail"].default_value = 6.0
    noise.inputs["Roughness"].default_value = 0.55
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])

    # 微细纸纹 + 极浅闪粉雪晶反射
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.06
    bump.inputs["Distance"].default_value = 0.015
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    glint = nt.nodes.new("ShaderNodeTexVoronoi")
    glint.inputs["Scale"].default_value = 95.0
    nt.links.new(tc.outputs["Object"], glint.inputs["Vector"])
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 0.14
    mr.inputs["To Min"].default_value = 0.22
    mr.inputs["To Max"].default_value = 0.80
    nt.links.new(glint.outputs["Distance"], mr.inputs["Value"])
    nt.links.new(mr.outputs["Result"], bsdf.inputs["Roughness"])
    return mat


def make_page_edge_mat():
    mat = make_mat("Film_PageEdge", color=(0.86, 0.81, 0.72, 1.0), roughness=0.86)
    nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "Z"
    wave.inputs["Scale"].default_value = 55.0
    wave.inputs["Distortion"].default_value = 0.6
    nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.72, 0.65, 0.56, 1.0)
    ramp.color_ramp.elements[1].color = (0.93, 0.89, 0.82, 1.0)
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.16
    nt.links.new(wave.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def upgrade_appended_materials():
    """为 Blender 原有资产材质做 Cycles 电影级物理升级（SSS/清漆/冰面反射/自发光）。"""
    emissive_mats = []
    for mat in bpy.data.materials:
        if not mat.use_nodes or mat.name.startswith("Film_"):
            continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if bsdf is None:
            continue
        mn = mat.name
        if "WindowGlow" in mn:
            set_bsdf(bsdf, "Emission Color", (1.0, 0.68, 0.28, 1.0))
            set_bsdf(bsdf, "Emission Strength", 4.5)
            emissive_mats.append((mat, bsdf, 4.5, mn))
        elif "Bulb" in mn or "FilamentGlow" in mn or "BurnerGlow" in mn:
            set_bsdf(bsdf, "Emission Color", (1.0, 0.78, 0.36, 1.0))
            set_bsdf(bsdf, "Emission Strength", 7.5)
            emissive_mats.append((mat, bsdf, 7.5, mn))
        elif "MoonGlow" in mn or "SunGlow" in mn:
            col = (1.0, 0.90, 0.62, 1.0) if "Moon" in mn else (1.0, 0.66, 0.22, 1.0)
            set_bsdf(bsdf, "Emission Color", col)
            set_bsdf(bsdf, "Emission Strength", 6.5)
            emissive_mats.append((mat, bsdf, 6.5, mn))
        elif "StarGlow" in mn or "SugarGlow" in mn:
            set_bsdf(bsdf, "Emission Color", (1.0, 0.88, 0.56, 1.0))
            set_bsdf(bsdf, "Emission Strength", 8.0)
            emissive_mats.append((mat, bsdf, 8.0, mn))
        elif "LanternGlow" in mn or "SkyLanternGlow" in mn:
            set_bsdf(bsdf, "Emission Color", (1.0, 0.64, 0.24, 1.0))
            set_bsdf(bsdf, "Emission Strength", 7.8)
            emissive_mats.append((mat, bsdf, 7.8, mn))
        elif "CyanGlow" in mn:
            set_bsdf(bsdf, "Emission Color", (0.45, 0.88, 1.0, 1.0))
            set_bsdf(bsdf, "Emission Strength", 5.8)
            emissive_mats.append((mat, bsdf, 5.8, mn))
        elif "RibbonGlow" in mn or "CND_Ribbon" in mn or "INK_Ribbon" in mn:
            if "CND_" in mn:
                set_bsdf(bsdf, "Emission Color", (1.0, 0.84, 0.88, 1.0))
                set_bsdf(bsdf, "Emission Strength", 0.45)
                emissive_mats.append((mat, bsdf, 0.45, mn))
            elif "INK_" in mn:
                set_bsdf(bsdf, "Emission Color", (0.96, 0.36, 0.20, 1.0))
                set_bsdf(bsdf, "Emission Strength", 0.65)
                emissive_mats.append((mat, bsdf, 0.65, mn))
            else:
                set_bsdf(bsdf, "Emission Color", (0.28, 0.72, 0.82, 1.0))
                set_bsdf(bsdf, "Emission Strength", 0.95)
                emissive_mats.append((mat, bsdf, 0.95, mn))
        elif "AUR_Crystal" in mn or "AUR_Ice" in mn or "AUR_Facet" in mn or "Crystal" in mn:
            set_bsdf(bsdf, "Roughness", 0.06)
            set_bsdf(bsdf, "Transmission Weight", 0.65)
            set_bsdf(bsdf, "IOR", 1.33)
            set_bsdf(bsdf, "Coat Weight", 0.90)
            set_bsdf(bsdf, "Coat Roughness", 0.03)
        elif "IcePond" in mn or "Ice" in mn:
            set_bsdf(bsdf, "Roughness", 0.08)
            set_bsdf(bsdf, "Coat Weight", 0.85)
            set_bsdf(bsdf, "Coat Roughness", 0.04)
            set_bsdf(bsdf, "Specular IOR Level", 0.75)
        elif "Icing" in mn or "Frost" in mn or "Cream" in mn or "Strawberry" in mn or "Mint" in mn:
            set_bsdf(bsdf, "Subsurface Weight", 0.24)
            set_bsdf(bsdf, "Subsurface Scale", 0.05)
            set_bsdf(bsdf, "Coat Weight", 0.32)
            set_bsdf(bsdf, "Coat Roughness", 0.18)
        elif "Snow" in mn or "Felt" in mn or "Cotton" in mn or "Paper" in mn:
            set_bsdf(bsdf, "Subsurface Weight", 0.16)
            set_bsdf(bsdf, "Subsurface Scale", 0.05)
        elif "Brass" in mn or "Copper" in mn or "Bronze" in mn or "Gold" in mn or "Silver" in mn or "Platinum" in mn:
            set_bsdf(bsdf, "Coat Weight", 0.28)
            set_bsdf(bsdf, "Coat Roughness", 0.10)
        elif "Midnight" in mn or "Enamel" in mn or "ZOD_" in mn or "Lacquer" in mn or "Porcelain" in mn or "Jade" in mn:
            set_bsdf(bsdf, "Coat Weight", 0.65)
            set_bsdf(bsdf, "Coat Roughness", 0.08)
    return emissive_mats


# ---------- 几何创建工具 ----------

def add_box(name, size, loc, mat, col, rot=(0, 0, 0), bevel=0.0, segs=2, parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=segs, affect="EDGES", clamp_overlap=True)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def add_cyl(name, r_top, r_bot, height, segs, loc, mat, col, rot=(0, 0, 0), parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r_bot, radius2=r_top, depth=height)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = segs >= 10
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def add_sphere(name, radius, loc, mat, col, scale=(1, 1, 1), segs=14, rings=10, parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.scale = scale
    if mat:
        obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def add_torus(name, major_r, minor_r, maj_seg, min_seg, loc, mat, col, rot=(0, 0, 0), parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    verts_grid = []
    for i in range(maj_seg):
        a = (i / maj_seg) * math.tau
        ca, sa = math.cos(a), math.sin(a)
        row = []
        for j in range(min_seg):
            b = (j / min_seg) * math.tau
            r = major_r + minor_r * math.cos(b)
            z = minor_r * math.sin(b)
            row.append(bm.verts.new((r * ca, r * sa, z)))
        verts_grid.append(row)
    for i in range(maj_seg):
        ni = (i + 1) % maj_seg
        for j in range(min_seg):
            nj = (j + 1) % min_seg
            bm.faces.new((verts_grid[i][j], verts_grid[ni][j], verts_grid[ni][nj], verts_grid[i][nj]))
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def make_accordion_cone(name, radius, height, pleats, depth_ratio, mat, col, loc, rot=(0, 0, 0), parent=None):
    """手风琴折纸锥体（匹配 architecturalAssets.js createAccordionConeGeo）。"""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    n = pleats * 2
    apex = bm.verts.new((0, 0, height * 0.5))
    ring = []
    for i in range(n):
        a = (i / n) * math.tau
        r = radius if i % 2 == 0 else radius * depth_ratio
        ring.append(bm.verts.new((math.cos(a) * r, math.sin(a) * r, -height * 0.5)))
    center_bot = bm.verts.new((0, 0, -height * 0.5))
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((ring[i], ring[ni], apex))
        bm.faces.new((ring[ni], ring[i], center_bot))
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def make_five_point_star(name, outer_r, inner_r, depth, mat, col, loc, rot=(0, 0, 0), parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    front = bm.verts.new((0, -depth * 0.5, 0))
    back = bm.verts.new((0, depth * 0.5, 0))
    pts = []
    for i in range(10):
        a = (i / 10.0) * math.tau + math.pi * 0.5
        r = outer_r if i % 2 == 0 else inner_r
        pts.append(bm.verts.new((math.cos(a) * r, 0, math.sin(a) * r)))
    for i in range(10):
        ni = (i + 1) % 10
        bm.faces.new((pts[i], pts[ni], front))
        bm.faces.new((pts[ni], pts[i], back))
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def add_tube_line(name, pts_blender, radius, mat, col, segs=6, closed=False, parent=None):
    curve_data = bpy.data.curves.new(name, type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.bevel_depth = radius
    curve_data.bevel_resolution = 2
    spline = curve_data.splines.new("POLY")
    spline.points.add(len(pts_blender) - 1)
    for i, p in enumerate(pts_blender):
        spline.points[i].co = (p[0], p[1], p[2], 1.0)
    spline.use_cyclic_u = closed
    obj = bpy.data.objects.new(name, curve_data)
    obj.data.materials.append(mat)
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def clone_hierarchy(src_root, new_prefix, target_col, parent=None):
    """递归深拷贝对象层级（共享 Mesh 数据节省内存），并重置可见性避免继承模板隐藏状态。"""
    mapping = {}

    def _rec(src, par):
        dst = src.copy()
        dst.name = f"{new_prefix}_{src.name}"
        if dst.data is not None:
            dst.data = src.data  # 共享几何
        dst.hide_render = False
        dst.hide_viewport = False
        target_col.objects.link(dst)
        if par is not None:
            dst.parent = par
        mapping[src.name] = dst
        for ch in src.children:
            _rec(ch, dst)
        return dst

    root_copy = _rec(src_root, parent)
    return root_copy, mapping


def set_vis_recursive(obj, visible):
    """带脏标记短路的递归显隐控制：状态未变化时直接跳过，避免 6000+ 物体逐帧触发 depsgraph 重建！"""
    if obj is None:
        return
    want_hide = not visible
    if obj.hide_render == want_hide and obj.hide_viewport == want_hide:
        return
    obj.hide_render = want_hide
    obj.hide_viewport = want_hide
    for ch in obj.children:
        set_vis_recursive(ch, visible)


# ---------- 资产导入 ----------

def append_roots_from_blend(blend_path, prefix_col_name, exclude_names=()):
    target_col = ensure_col(prefix_col_name)
    with bpy.data.libraries.load(blend_path, link=False) as (data_from, data_to):
        data_to.objects = list(data_from.objects)
    # 递归收集被排除根节点及其全部子孙对象，彻底防止孤立子节点（如 Tree_SpinGroup）残留！
    excluded_set = set(exclude_names)
    changed = True
    while changed:
        changed = False
        for obj in data_to.objects:
            if obj is None or obj.name in excluded_set:
                continue
            if obj.parent is not None and obj.parent.name in excluded_set:
                excluded_set.add(obj.name)
                changed = True

    roots = {}
    for obj in list(data_to.objects):
        if obj is None:
            continue
        if obj.type in ("LIGHT", "CAMERA") or obj.name in excluded_set:
            bpy.data.objects.remove(obj, do_unlink=True)
            continue
        target_col.objects.link(obj)
        if obj.parent is None:
            roots[obj.name] = obj
            obj.location = (0, 0, 0)
            obj.rotation_euler = (0, 0, 0)
            obj.scale = (1, 1, 1)
    return roots, target_col


def import_garlands_from_glb():
    """直接调用星座树模块构建全主题共享的 7 层垂坠金线灯带 + 微 LED + 24 颗珍珠主灯（规避 Blender 5.2 glTF 导入 bug）。"""
    try:
        if SCRIPT_DIR not in sys.path:
            sys.path.insert(0, SCRIPT_DIR)
        from constellation.build_tree_celestial import _build_tree_garlands
        g_col = ensure_col("Shared_Garlands")
        g_mats = {
            "gold": make_mat("Film_GarlandGold", (0.92, 0.72, 0.30), roughness=0.22, metallic=0.96, coat=0.35),
            "brass": make_mat("Film_GarlandBrass", (0.80, 0.60, 0.25), roughness=0.28, metallic=0.92),
            "bulb_warm": make_emission_mat("Film_GarlandBulbWarm", (1.0, 0.88, 0.56), 9.5),
        }
        g_root = _build_tree_garlands(g_mats, g_col)
        g_root.location = (0, 0, 0)
        g_root.rotation_euler = (0, 0, 0)
        g_root.scale = (1, 1, 1)
        return g_root
    except Exception as exc:
        print(f"[警告] 构建全主题金线灯带失败: {exc}")
        return None


# ---------- 工作台、精装立体书与桌面手工道具 ----------

def build_desk_and_book(mats):
    col = ensure_col("Layer_DeskAndBook")

    # 1. 方案三：无护栏圆形胡桃木手作桌（r=15.0m，材质自带 12.5..14.95m 径向五次羽化融雾，360° 无切边穿帮）
    desk_mesh = bpy.data.meshes.new("Craft_CircularDesk")
    dbm = bmesh.new()
    segs_d = 96
    outer_r = DESK_RADIUS + 1.2
    center_v = dbm.verts.new((0.0, 0.0, 0.0))
    ring_v = [dbm.verts.new((math.cos(i / segs_d * math.tau) * outer_r,
                             math.sin(i / segs_d * math.tau) * outer_r, 0.0)) for i in range(segs_d)]
    for i in range(segs_d):
        dbm.faces.new((center_v, ring_v[i], ring_v[(i + 1) % segs_d]))
    dbm.to_mesh(desk_mesh)
    dbm.free()
    desk_obj = bpy.data.objects.new("Craft_CircularDesk", desk_mesh)
    desk_obj.location = (0.0, 0.0, -0.42)
    desk_obj.data.materials.append(mats["oak"])
    col.objects.link(desk_obj)

    # 2. 360° 柔和下沉发光云海薄雾环（r=11.4 -> 30.2m, z=-0.45 -> -1.35m，无缝承托圆桌融通远景）
    cloud_mat, cloud_in_node, cloud_out_node = make_cloud_sea_mat()
    cm_mesh = bpy.data.meshes.new("Desk_CloudSeaRing")
    cbm = bmesh.new()
    r_in, r_out = 11.4, 30.2
    seg_t, seg_r = 96, 12
    grid = []
    for ir in range(seg_r + 1):
        tr = ir / seg_r
        rad = lerp(r_in, r_out, tr)
        zz = -0.45 - tr * tr * 0.92
        row = [cbm.verts.new((math.cos(it / seg_t * math.tau) * rad,
                              math.sin(it / seg_t * math.tau) * rad, zz)) for it in range(seg_t)]
        grid.append(row)
    for ir in range(seg_r):
        for it in range(seg_t):
            nit = (it + 1) % seg_t
            cbm.faces.new((grid[ir][it], grid[ir + 1][it], grid[ir + 1][nit], grid[ir][nit]))
    cbm.to_mesh(cm_mesh)
    cbm.free()
    for p in cm_mesh.polygons:
        p.use_smooth = True
    cm_obj = bpy.data.objects.new("Desk_CloudSeaRing", cm_mesh)
    cm_obj.data.materials.append(cloud_mat)
    try:
        cm_obj.visible_shadow = False
        cm_obj.visible_diffuse = False
    except Exception:
        pass
    col.objects.link(cm_obj)

    cover_mat = mats["book_cover"]
    gold_mat = mats["gold"]
    page_top_mat = mats["snow_page"]
    page_edge_mat = mats["page_edge"]
    kraft_mat = mats["kraft"]
    crimson_mat = mats["crimson"]

    # 双页精装封面 + 烫金边框 + 四角护角
    cover_w = BOOK_HALF_W + 0.36
    cover_d = BOOK_DEPTH + 0.60
    page_w = BOOK_HALF_W - 0.08
    for side in (-1, 1):
        cx = side * (cover_w * 0.5 + 0.04)
        add_box(f"Book_Cover_{side}", (cover_w, cover_d, COVER_THICKNESS),
                (cx, 0.0, -PAGE_THICKNESS - COVER_THICKNESS * 0.5), cover_mat, col, bevel=0.05, segs=2)
        add_box(f"Book_Trim_{side}", (cover_w + 0.03, cover_d + 0.03, 0.032),
                (cx, 0.0, -PAGE_THICKNESS - 0.014), gold_mat, col, bevel=0.014, segs=2)
        for cz in (-1, 1):
            add_box(f"Book_Corner_{side}_{cz}", (0.68, 0.68, COVER_THICKNESS + 0.025),
                    (side * (cover_w - 0.24), -cz * (cover_d * 0.5 - 0.26), -PAGE_THICKNESS - COVER_THICKNESS * 0.5),
                    gold_mat, col, bevel=0.04, segs=2)
        pb = add_box(f"Book_Page_{side}", (page_w, BOOK_DEPTH, PAGE_THICKNESS),
                     (side * (page_w * 0.5 + 0.08), 0.0, -PAGE_THICKNESS * 0.5), page_edge_mat, col, bevel=0.015, segs=1)
        pb.data.materials.append(page_top_mat)
        for poly in pb.data.polygons:
            if poly.normal.z > 0.7:
                poly.material_index = 1
        for step in (0.05, 0.11):
            add_box(f"Book_Sheet_{side}_{step}", (page_w - step * 0.9, BOOK_DEPTH - step * 0.5, 0.028),
                    (side * (page_w * 0.5 + 0.08), 0.0, -step * 1.4), page_top_mat, col)

    # 书脊与烫金脊筋 + 中缝压痕 + 绯红丝带书签
    add_box("Book_Spine", (0.52, BOOK_DEPTH + 0.62, 0.14), (0, 0, -PAGE_THICKNESS - COVER_THICKNESS * 0.5), cover_mat, col)
    for z_off in (-3.4, -1.1, 1.1, 3.4):
        add_box(f"Book_SpineBand_{z_off}", (0.54, 0.15, 0.15), (0, -z_off, -PAGE_THICKNESS - COVER_THICKNESS * 0.5), gold_mat, col)
    add_box("Book_Crease", (0.18, BOOK_DEPTH - 0.12, 0.004), (0, 0, 0.002), kraft_mat, col)
    add_box("Book_Ribbon", (0.24, 1.38, 0.016), t2b(0.02, -0.26, BOOK_DEPTH * 0.5 + 0.56), crimson_mat, col, rot=(-0.16, 0, 0))

    # 左侧手作区（对齐新版 bookAndDesk.js 圆形圆桌安全坐标）
    sc_root = bpy.data.objects.new("Desk_Scissors", None)
    sc_root.location = t2b(-9.65, -0.4, 2.55)
    sc_root.rotation_euler = (0, 0, 0.62)
    col.objects.link(sc_root)
    add_box("Scissor_B1", (0.15, 2.35, 0.036), t2b(0.075, 0.02, 0.62), mats["iron"], col, rot=(0, 0, -0.13), parent=sc_root)
    add_box("Scissor_B2", (0.15, 2.35, 0.036), t2b(-0.075, 0.052, 0.62), mats["iron"], col, rot=(0, 0, 0.13), parent=sc_root)
    h1 = add_torus("Scissor_H1", 0.36, 0.075, 22, 10, t2b(-0.34, 0.072, -0.78), mats["brass"], col, parent=sc_root)
    h1.scale = (1.0, 1.18, 1.0)
    h2 = add_torus("Scissor_H2", 0.36, 0.075, 22, 10, t2b(0.34, 0.072, -0.78), mats["brass"], col, parent=sc_root)
    h2.scale = (1.0, 1.18, 1.0)
    add_cyl("Scissor_Pivot", 0.08, 0.08, 0.10, 12, t2b(0, 0.048, 0.12), mats["brass"], col, parent=sc_root)

    for idx, (x, z, col_rgb, ry) in enumerate([
        (-9.35, -1.45, (0.85, 0.63, 0.29), 0.34),
        (-9.65, -2.25, (0.24, 0.42, 0.33), 0.16),
        (-9.20, -0.68, (0.62, 0.29, 0.23), 0.48),
    ]):
        cm = make_mat(f"Film_Crayon_{idx}", col_rgb, roughness=0.68)
        cr = bpy.data.objects.new(f"Desk_Crayon_{idx}", None)
        cr.location = t2b(x, -0.27, z)
        cr.rotation_euler = (0, math.pi * 0.5, ry)
        col.objects.link(cr)
        add_cyl(f"Crayon_Body_{idx}", 0.14, 0.14, 1.98, 14, (0, 0, 0), cm, col, parent=cr)
        add_cyl(f"Crayon_Tip_{idx}", 0.01, 0.14, 0.36, 14, (0, 0, 1.17), cm, col, parent=cr)
        add_cyl(f"Crayon_Wrap_{idx}", 0.148, 0.148, 1.20, 14, (0, 0, 0), kraft_mat, col, parent=cr)

    # 3 颗立体折纸小星星
    for idx, (sx, sz, rad, ry) in enumerate([
        (-10.15, 0.25, 0.48, 0.22), (-10.65, 1.38, 0.38, -0.45), (-9.25, 0.92, 0.32, 0.85),
    ]):
        make_five_point_star(f"Desk_OrigamiStar_{idx}", rad, rad * 0.42, 0.16, kraft_mat, col,
                             t2b(sx, -0.34, sz), rot=(math.pi * 0.5, 0, ry))

    # 剪纸雪花模版
    sf = bpy.data.objects.new("Desk_SnowflakeCutout", None)
    sf.location = t2b(-9.05, -0.396, 1.65)
    sf.rotation_euler = (0, 0, 0.42)
    col.objects.link(sf)
    for i in range(3):
        add_box(f"SnowCut_Bar_{i}", (0.92, 0.10, 0.024), (0, 0, 0), page_top_mat, col, rot=(0, 0, i * math.pi / 3.0), parent=sf)
    add_cyl("SnowCut_Core", 0.16, 0.16, 0.026, 6, (0, 0, 0), page_top_mat, col, parent=sf)

    # 右侧手作区：毛线球 + 窑变热可可陶杯 + 暖光玻璃小蜡烛 + 木直尺 + 木铅笔 + 卡纸碎页
    yb = bpy.data.objects.new("Desk_YarnBall", None)
    yb.location = t2b(9.25, 0.34, -1.95)
    col.objects.link(yb)
    add_sphere("Yarn_Core", 0.74, (0, 0, 0), mats["cotton"], col, segs=22, rings=16, parent=yb)
    for i in range(6):
        add_torus(f"Yarn_Wrap_{i}", 0.75, 0.046, 28, 8, (0, 0, 0),
                  page_top_mat if i % 2 == 0 else mats["cotton"], col,
                  rot=(i * 0.72, i * 0.58, 0.35 + i * 0.18), parent=yb)
    tail_pts = [t2b(0.4, -0.5, 0.45), t2b(0.95, -0.68, 0.85), t2b(1.3, -0.72, 1.28), t2b(1.05, -0.72, 1.82)]
    add_tube_line("Yarn_Tail", tail_pts, 0.036, page_top_mat, col, parent=yb)

    # 手工窑变陶杯热可可
    ceramic_mat = make_mat("Film_CeramicMug", (0.76, 0.68, 0.58), roughness=0.48, coat=0.35)
    cocoa_mat = make_mat("Film_CocoaLiquid", (0.14, 0.065, 0.032), roughness=0.14, coat=0.75)
    mug = bpy.data.objects.new("Desk_CocoaMug", None)
    mug.location = t2b(10.12, -0.42, 0.18)
    col.objects.link(mug)
    add_cyl("Mug_Body", 0.56, 0.50, 0.92, 24, (0, 0, 0.46), ceramic_mat, col, parent=mug)
    add_torus("Mug_Rim", 0.54, 0.04, 24, 8, (0, 0, 0.91), ceramic_mat, col, parent=mug)
    add_cyl("Mug_Cocoa", 0.50, 0.50, 0.03, 20, (0, 0, 0.86), cocoa_mat, col, parent=mug)
    add_torus("Mug_Handle", 0.26, 0.065, 18, 8, (0.52, 0, 0.48), ceramic_mat, col, rot=(math.pi * 0.5, 0, 0), parent=mug)

    # 暖光玻璃小蜡烛
    glass_mat = make_mat("Film_CandleGlass", (1.0, 0.80, 0.52), roughness=0.12, transmission=0.62, ior=1.48)
    wax_mat = make_mat("Film_CandleWax", (0.98, 0.91, 0.78), roughness=0.78, sss=0.45)
    flame_mat = make_emission_mat("Film_CandleFlame", (1.0, 0.68, 0.24), 14.0)
    cdl = bpy.data.objects.new("Desk_VotiveCandle", None)
    cdl.location = t2b(10.02, -0.42, 1.92)
    col.objects.link(cdl)
    add_cyl("Candle_Glass", 0.36, 0.31, 0.56, 20, (0, 0, 0.28), glass_mat, col, parent=cdl)
    add_cyl("Candle_Wax", 0.30, 0.28, 0.36, 18, (0, 0, 0.20), wax_mat, col, parent=cdl)
    add_sphere("Candle_Flame", 0.095, (0, 0, 0.51), flame_mat, col, scale=(0.62, 0.62, 1.55), segs=10, rings=8, parent=cdl)

    # 六角木铅笔与手工木直尺
    pen = bpy.data.objects.new("Desk_Pencil", None)
    pen.location = t2b(9.45, -0.31, 2.68)
    pen.rotation_euler = (0, math.pi * 0.5, -0.42)
    col.objects.link(pen)
    add_cyl("Pen_Body", 0.11, 0.11, 2.85, 6, (0, 0, 0), kraft_mat, col, parent=pen)
    add_cyl("Pen_Wood", 0.01, 0.11, 0.36, 12, (0, 0, 1.60), mats["wood_light"], col, parent=pen)
    add_cyl("Pen_Lead", 0.005, 0.036, 0.13, 10, (0, 0, 1.73), mats["iron"], col, parent=pen)
    add_cyl("Pen_Ferrule", 0.115, 0.115, 0.20, 14, (0, 0, -1.44), mats["brass"], col, parent=pen)
    add_cyl("Pen_Eraser", 0.11, 0.11, 0.20, 14, (0, 0, -1.62), crimson_mat, col, parent=pen)

    ruler = bpy.data.objects.new("Desk_Ruler", None)
    ruler.location = t2b(9.30, -0.402, 3.58)
    ruler.rotation_euler = (0, 0, -0.54)
    col.objects.link(ruler)
    add_box("Ruler_Bar", (2.85, 0.42, 0.045), (0, 0, 0), mats["wood_light"], col, bevel=0.01, segs=1, parent=ruler)
    for i in range(-5, 6):
        add_box(f"Ruler_Tick_{i}", (0.022, 0.14 if i % 2 == 0 else 0.08, 0.048),
                (i * 0.24, 0.14, 0.002), mats["bark"], col, parent=ruler)

    # 牛皮碎纸片
    for i, (x, z, w, d, r, use_k) in enumerate([
        (9.35, -0.78, 1.85, 1.35, 0.25, True),
        (10.1, 1.15, 1.32, 0.95, -0.38, False),
        (-9.65, 1.25, 1.48, 1.05, -0.26, True),
        (-10.1, -0.45, 1.08, 0.78, 0.48, False),
        (2.1, 6.2, 1.45, 0.88, 0.18, True),
    ]):
        add_box(f"Desk_Scrap_{i}", (w, d, 0.032), t2b(x, -0.40, z),
                kraft_mat if use_k else page_top_mat, col, rot=(0, 0, r))

    return {"cloud_in": cloud_in_node, "cloud_out": cloud_out_node}


# ---------- 闭合铁轨、石径、松林与场景叙事道具 ----------

def build_track(track_sample_fn, mats):
    col = ensure_col("Layer_Track")
    left_pts, right_pts = [], []
    n_rail = 220
    up = Vector((0, 1, 0))
    for i in range(n_rail):
        p, tan = track_sample_fn(i / n_rail)
        right = tan.cross(up).normalized()
        left_pts.append(t2b(*(p - right * 0.19 + Vector((0, 0.05, 0)))))
        right_pts.append(t2b(*(p + right * 0.19 + Vector((0, 0.05, 0)))))
    add_tube_line("Track_Rail_L", left_pts, 0.026, mats["iron"], col, closed=True)
    add_tube_line("Track_Rail_R", right_pts, 0.026, mats["iron"], col, closed=True)

    sleeper_n = 86
    for i in range(sleeper_n):
        p, tan = track_sample_fn(i / sleeper_n)
        ry = math.atan2(tan.x, tan.z)
        add_box(f"Track_Ballast_{i}", (0.76, 0.24, 0.025), t2b(p.x, 0.015, p.z), mats["kraft"], col, rot=(0, 0, ry))
        add_box(f"Track_Sleeper_{i}", (0.62, 0.11, 0.055), t2b(p.x, 0.036, p.z), mats["bark"], col, rot=(0, 0, ry))


def build_plaza_and_tree(mats, hero_roots, garland_root):
    col = ensure_col("Layer_TreeAndPlaza")
    # 双半圆广场
    plaza_root = bpy.data.objects.new("Plaza_Root", None)
    plaza_root.location = t2b(0, 0, -0.35)
    col.objects.link(plaza_root)

    add_cyl("Plaza_Outer", 1.70, 1.80, 0.12, 36, (0, 0, 0.06), mats["plaza_stone"], col, parent=plaza_root)
    add_cyl("Plaza_Inner", 1.16, 1.24, 0.15, 36, (0, 0, 0.075), mats["snow"], col, parent=plaza_root)

    for ang in (math.pi * 0.25, math.pi * 0.75, math.pi * 1.25, math.pi * 1.75):
        sx, sz = math.cos(ang) * 1.76, math.sin(ang) * 1.76
        add_box(f"Plaza_Step_{ang:.2f}", (0.46, 0.16, 0.065), t2b(sx, 0.035, sz),
                mats["stone_plinth"], col, rot=(0, 0, -ang + math.pi * 0.5), parent=plaza_root)

    bench_src = hero_roots.get("Prop_Bench")
    lamp_src = hero_roots.get("Prop_Lamp")
    for side in (-1, 1):
        if bench_src:
            b, _ = clone_hierarchy(bench_src, f"PlazaBench_{side}", col, parent=plaza_root)
            b.location = t2b(side * 1.42, 0.12, 0.42)
            b.rotation_euler = (0, 0, -math.pi * 0.6 if side > 0 else math.pi * 0.6)
        if lamp_src:
            lp, _ = clone_hierarchy(lamp_src, f"PlazaLamp_{side}", col, parent=plaza_root)
            lp.location = t2b(side * 1.38, 0.12, -0.78)
    for i in range(12):
        gs = hero_roots.get(f"Prop_Gift_{i % 3}")
        if not gs:
            continue
        ang = (i / 12.0) * math.tau + 0.18
        gx = math.cos(ang) * (0.78 + (i % 2) * 0.18)
        gz = math.sin(ang) * (0.78 + (i % 2) * 0.18)
        safe_x = (0.26 if gx >= 0 else -0.26) if abs(gx) < 0.22 else gx
        gc, _ = clone_hierarchy(gs, f"PlazaGift_{i}", col, parent=plaza_root)
        gc.location = t2b(safe_x, 0.14, gz)
        gc.rotation_euler = (0, 0, ang * 0.65)
        sc = 0.95 + (i % 2) * 0.22
        gc.scale = (sc, sc, sc)

    # 7 层手风琴圣诞树（精确对齐 architecturalAssets.js，确保三主题配件零穿模）
    tree_wrap = bpy.data.objects.new("Film_Tree_Wrap", None)
    tree_wrap.location = t2b(0, 0.16, -0.35)
    col.objects.link(tree_wrap)
    tree_spin = bpy.data.objects.new("Film_Tree_Spin", None)
    col.objects.link(tree_spin)
    tree_spin.parent = tree_wrap

    add_cyl("Tree_Trunk", 0.24, 0.36, 0.68, 12, (0, 0, 0.34), mats["bark"], col, parent=tree_spin)

    tiers = [
        (1.48, 0.96, 1.02, mats["tree_dark"]),
        (1.30, 0.90, 1.54, mats["tree_light"]),
        (1.12, 0.85, 2.04, mats["tree_dark"]),
        (0.94, 0.80, 2.52, mats["tree_light"]),
        (0.76, 0.74, 2.98, mats["tree_dark"]),
        (0.58, 0.68, 3.40, mats["tree_light"]),
        (0.39, 0.60, 3.78, mats["tree_dark"]),
    ]
    waist_objs = []
    for idx, (r, h, y, mat) in enumerate(tiers):
        cone = make_accordion_cone(f"Tree_Tier_{idx}", r, h, 14, 0.74, mat, col, (0, 0, y),
                                   rot=(0, 0, idx * 0.22), parent=tree_spin)
        edge = make_accordion_cone(f"Tree_Edge_{idx}", r + 0.032, 0.155, 14, 0.77, mats["tree_trim"], col,
                                   (0, 0, y - h * 0.45), rot=(0, 0, idx * 0.22), parent=tree_spin)
        if idx in (1, 2):
            waist_objs.extend([cone, edge])

    # 220 颗螺旋金珠串（分外/腰两组，供蒸汽朋克态收起腰部）
    waist_orn = bpy.data.objects.new("Tree_WaistOrnaments", None)
    col.objects.link(waist_orn)
    waist_orn.parent = tree_spin
    outer_orn = bpy.data.objects.new("Tree_OuterOrnaments", None)
    col.objects.link(outer_orn)
    outer_orn.parent = tree_spin

    WAIST_MIN, WAIST_MAX = 0.96, 2.08
    for i in range(180):
        t = i / 179.0
        a = t * math.pi * 13.0
        y = 0.68 + t * 3.16 + math.sin(a * 3.2) * 0.05
        r = lerp(1.48, 0.28, t) + 0.048
        par = waist_orn if (WAIST_MIN <= y <= WAIST_MAX) else outer_orn
        sc = lerp(1.12, 0.72, t)
        add_sphere(f"Tree_Bead_{i}", 0.033 * sc, t2b(math.cos(a) * r, y, math.sin(a) * r),
                   mats["gold"], col, segs=8, rings=6, parent=par)

    fairy_mats = [
        make_emission_mat("Film_Fairy_0", (1.0, 0.84, 0.43), 8.0),
        make_emission_mat("Film_Fairy_1", (1.0, 0.95, 0.78), 7.5),
        make_emission_mat("Film_Fairy_2", (1.0, 0.74, 0.32), 8.5),
        make_emission_mat("Film_Fairy_3", (1.0, 0.49, 0.38), 7.0),
    ]
    for i in range(96):
        t = i / 95.0
        strand = 0.0 if i % 2 == 0 else math.pi
        a = t * math.pi * 13.5 + strand + 0.35
        y = 0.66 + t * 3.22 + math.sin(t * math.pi * 14.0) * 0.04
        r = lerp(1.48, 0.25, t) + 0.038
        par = waist_orn if (WAIST_MIN <= y <= WAIST_MAX) else outer_orn
        add_sphere(f"Tree_Fairy_{i}", 0.046, t2b(math.cos(a) * r, y, math.sin(a) * r),
                   fairy_mats[i % 4], col, segs=8, rings=6, parent=par)

    pearl_mat = make_mat("Film_PearlBall", (0.90, 0.95, 1.0), roughness=0.18, metallic=0.38, coat=0.7)
    for i in range(30):
        t = (i + 0.35) / 30.0
        a = i * 2.39996
        y = 0.78 + t * 2.86
        r = lerp(1.42, 0.38, t)
        mod = i % 5
        bm = mats["crimson_gloss"] if mod in (0, 2) else (mats["gold"] if mod in (1, 3) else pearl_mat)
        sc = lerp(1.06, 0.78, t)
        par = waist_orn if (WAIST_MIN <= y <= WAIST_MAX) else outer_orn
        pos = t2b(math.cos(a) * r, y, math.sin(a) * r)
        add_sphere(f"Tree_Ball_{i}", 0.092 * sc, pos, bm, col, segs=12, rings=10, parent=par)
        add_cyl(f"Tree_BallCap_{i}", 0.03 * sc, 0.03 * sc, 0.036 * sc, 8,
                (pos.x, pos.y, pos.z + 0.092 * sc), mats["brass"], col, parent=par)

    top_cap = add_cyl("Tree_TopSnowCap", 0.01, 0.26, 0.28, 12, (0, 0, 4.02), mats["snow"], col, parent=tree_spin)
    star_group = bpy.data.objects.new("Tree_PaperStar", None)
    star_group.location = (0, 0, 4.38)
    col.objects.link(star_group)
    star_group.parent = tree_spin
    make_five_point_star("Star_Outer", 0.44, 0.18, 0.14, mats["gold"], col, (0, 0, 0), parent=star_group)
    make_five_point_star("Star_Inner", 0.30, 0.12, 0.19, mats["gold_glow"], col, (0, 0, 0),
                         rot=(0, math.pi / 5.0, 0), parent=star_group)

    garland_waist = None
    if garland_root is not None:
        garland_root.parent = tree_spin
        garland_root.location = (0, 0, 0)
        garland_root.rotation_euler = (0, 0, 0)
        garland_waist = bpy.data.objects.get("ZOD_Garlands_Waist")

    return {
        "tree_wrap": tree_wrap,
        "tree_spin": tree_spin,
        "waist_objs": waist_objs,
        "waist_orn": waist_orn,
        "top_cap": top_cap,
        "star_group": star_group,
        "garland_root": garland_root,
        "garland_waist": garland_waist,
    }


def build_scene_details(mats):
    col = ensure_col("Layer_Details")
    rng = random.Random(20261225)

    # 松树林（避开所有建筑与铁轨）
    pines = [
        (-6.95, -4.40), (-6.90, 1.55), (-6.80, 3.65), (-6.70, 4.45),
        (-0.48, -4.45), (6.95, -1.75), (6.85, 1.55), (6.80, 3.65),
        (6.70, 4.45), (0.48, -4.45),
        (-6.96, -0.92), (-5.85, -4.42), (6.96, -0.92),
    ]
    for i, (px, pz) in enumerate(pines):
        pg = bpy.data.objects.new(f"Pine_{i}", None)
        pg.location = t2b(px, 0.02 if i >= 10 else 0.08, pz)
        sc = (0.56 if i >= 10 else (0.62 + rng.random() * 0.28))
        pg.scale = (sc, sc, sc)
        col.objects.link(pg)
        add_cyl(f"Pine_Trunk_{i}", 0.06, 0.095, 0.36, 8, (0, 0, 0.18), mats["bark"], col, parent=pg)
        pm = mats["felt_green"] if i % 2 == 0 else mats["felt_green_light"]
        for t in range(3):
            make_accordion_cone(f"Pine_C_{i}_{t}", 0.54 - t * 0.12, 0.66 - t * 0.06, 8, 0.76, pm, col,
                                (0, 0, 0.58 + t * 0.36), parent=pg)
            make_accordion_cone(f"Pine_S_{i}_{t}", 0.55 - t * 0.12, 0.12, 8, 0.80, mats["snow"], col,
                                (0, 0, 0.30 + t * 0.36), parent=pg)
        add_cyl(f"Pine_Tip_{i}", 0.01, 0.15, 0.20, 8, (0, 0, 1.62), mats["snow"], col, parent=pg)

    # 暖灰石砖步道
    def add_path(name, pts_2d, width, rows):
        for i in range(rows):
            t = 0.5 if rows == 1 else i / (rows - 1)
            p = catmull_rom_point([(x, 0.0, z) for x, z in pts_2d], t, closed=False)
            p2 = catmull_rom_point([(x, 0.0, z) for x, z in pts_2d], min(1.0, t + 0.03), closed=False)
            tan = (p2 - p)
            if tan.length < 1e-5:
                tan = Vector((0, 0, 1))
            tan.normalize()
            right = Vector((-tan.z, 0, tan.x))
            cols = 3 if i % 2 == 0 else 2
            bw = (width * 0.92) / (3.0 if cols == 3 else 2.15)
            for c in range(cols):
                off = (c - (cols - 1) * 0.5) * (bw + 0.025)
                add_box(f"{name}_{i}_{c}", (bw, 0.165, 0.022),
                        t2b(p.x + right.x * off, 0.013, p.z + right.z * off),
                        mats["path_a"] if (i + c) % 2 == 0 else mats["path_b"], col,
                        rot=(0, 0, math.atan2(tan.x, tan.z)), bevel=0.008, segs=1)

    add_path("Path_MainL", [(-0.2, 1.56), (-0.2, 2.58), (-0.2, 3.62)], 0.42, 11)
    add_path("Path_MainR", [(0.2, 1.56), (0.2, 2.58), (0.2, 3.62)], 0.42, 11)
    add_path("Path_Pond", [(-1.92, -0.18), (-2.35, -0.12), (-2.80, 0.22), (-3.04, 0.82)], 0.38, 10)
    add_path("Path_Market", [(1.92, -0.18), (2.46, 0.02), (2.98, 0.36), (3.38, 0.86), (3.43, 1.44)], 0.38, 13)

    # 两只小雪人
    def add_snowman(name, x, z, ry, hat_mat):
        g = bpy.data.objects.new(name, None)
        g.location = t2b(x, 0.02, z)
        g.rotation_euler = (0, 0, ry)
        col.objects.link(g)
        add_sphere(f"{name}_Body", 0.18, (0, 0, 0.14), mats["snow"], col, scale=(1.06, 1.06, 0.88), parent=g)
        add_sphere(f"{name}_Head", 0.125, (0, 0, 0.35), mats["snow"], col, parent=g)
        add_torus(f"{name}_Scarf", 0.105, 0.028, 16, 8, (0, 0, 0.268), mats["crimson"], col, parent=g)
        add_sphere(f"{name}_Hat", 0.116, (0, 0.01, 0.43), hat_mat, col, scale=(1.02, 1.02, 0.86), parent=g)
        add_sphere(f"{name}_Pom", 0.036, (0, 0.032, 0.525), mats["snow"], col, parent=g)
        add_cyl(f"{name}_Nose", 0.004, 0.022, 0.11, 8, t2b(0, 0.345, 0.142), mats["carrot"], col,
                rot=(math.pi * 0.5, 0, 0), parent=g)

    add_snowman("Snowman_L", -2.08, 0.44, 0.65, mats["crimson"])
    add_snowman("Snowman_R", 2.14, 0.76, -0.35, mats["felt_green"])

    # 边缘蓬松棉花雪团
    for idx, (x, z) in enumerate([
        (-6.95, 0.9), (-6.85, 2.7), (-6.6, 4.35), (-4.55, 4.82), (-1.35, 4.8),
        (6.95, 0.9), (6.85, 2.7), (6.6, 4.35), (4.55, 4.82), (1.35, 4.8),
    ]):
        for j in range(3):
            r = 0.17 + rng.random() * 0.10
            add_sphere(f"Cotton_{idx}_{j}", r, t2b(x + (rng.random() - 0.5) * 0.34, r * 0.48 + 0.01, z + (rng.random() - 0.5) * 0.2),
                       mats["cotton"], col, scale=(1.12, 0.96, 0.48), segs=12, rings=8)


# ---------- 通用透明贴图材质与朝向卡片工具（用于 1:1 复刻 Three.js 360° 世界背景） ----------

def load_tex_cached(filename, colorspace="sRGB"):
    path = os.path.join(BACKDROP_TEX_DIR, filename)
    img = bpy.data.images.get(filename)
    if img is None:
        img = bpy.data.images.load(path, check_existing=True)
        img.name = filename
    try:
        img.colorspace_settings.name = colorspace
    except Exception:
        pass
    return img


def make_alpha_card_mat(name, tex_filename, emission_strength=1.2, opacity=1.0,
                        tint=(1.0, 1.0, 1.0), fade_z_range=None):
    """创建零黑边透明贴图发光材质，可选按世界 Z 高度柔和溶入地平雾（用于蒸汽朋克钟盘）。"""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = emission_strength

    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = load_tex_cached(tex_filename)
    tex.extension = "CLIP"

    if tint != (1.0, 1.0, 1.0):
        mul_c = nt.nodes.new("ShaderNodeMix")
        mul_c.data_type = "RGBA"
        mul_c.blend_type = "MULTIPLY"
        mul_c.inputs["Factor"].default_value = 1.0
        mul_c.inputs["B"].default_value = (*tint[:3], 1.0)
        nt.links.new(tex.outputs["Color"], mul_c.inputs["A"])
        nt.links.new(mul_c.outputs["Result"], em.inputs["Color"])
    else:
        nt.links.new(tex.outputs["Color"], em.inputs["Color"])

    alpha_out = tex.outputs["Alpha"]
    if opacity < 0.999:
        m_op = nt.nodes.new("ShaderNodeMath")
        m_op.operation = "MULTIPLY"
        m_op.inputs[1].default_value = opacity
        nt.links.new(alpha_out, m_op.inputs[0])
        alpha_out = m_op.outputs["Value"]

    if fade_z_range is not None:
        # Blender Z 高度（对应 Three.js Y）底部平滑淡出融入暖雾
        geom = nt.nodes.new("ShaderNodeNewGeometry")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        nt.links.new(geom.outputs["Position"], sep.inputs["Vector"])
        mr = nt.nodes.new("ShaderNodeMapRange")
        mr.inputs["From Min"].default_value = fade_z_range[0]
        mr.inputs["From Max"].default_value = fade_z_range[1]
        mr.inputs["To Min"].default_value = 0.15
        mr.inputs["To Max"].default_value = 1.0
        nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
        m_f = nt.nodes.new("ShaderNodeMath")
        m_f.operation = "MULTIPLY"
        nt.links.new(alpha_out, m_f.inputs[0])
        nt.links.new(mr.outputs["Result"], m_f.inputs[1])
        alpha_out = m_f.outputs["Value"]

    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(alpha_out, mix.inputs["Fac"])
    nt.links.new(tr.outputs["BSDF"], mix.inputs[1])
    nt.links.new(em.outputs["Emission"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


def add_uv_plane(name, width, height, loc_b, mat, col, rot_b=(0, 0, 0), parent=None, pivot_left=False):
    """创建带标准 [0,1] UV 的透明展示面片（面法线朝向 -Y，匹配相机观察方向）。"""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    x0, x1 = (0.0, width) if pivot_left else (-width * 0.5, width * 0.5)
    z0, z1 = -height * 0.5, height * 0.5
    v0 = bm.verts.new((x0, 0.0, z0))
    v1 = bm.verts.new((x1, 0.0, z0))
    v2 = bm.verts.new((x1, 0.0, z1))
    v3 = bm.verts.new((x0, 0.0, z1))
    face = bm.faces.new((v0, v1, v2, v3))
    uv_layer = bm.loops.layers.uv.new("UVMap")
    for loop, uv in zip(face.loops, [(0, 0), (1, 0), (1, 1), (0, 1)]):
        loop[uv_layer].uv = uv
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc_b
    obj.rotation_euler = rot_b
    obj.data.materials.append(mat)
    # 透明背景卡片不投射阴影、不干扰漫反射 GI
    try:
        obj.visible_shadow = False
        obj.visible_diffuse = False
    except Exception:
        pass
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


# ---------- 360° 童话纸艺雪山灯箱背景（1:1 复刻 v50 papercraftBackdrop.js + A_layered_papercraft_alps_ref.jpg） ----------

def _cyl_pt_three(theta, radius, lx, y, l_in=0.0):
    """柱面局部坐标 -> Three.js 世界坐标（theta=0 为 -Z 正后方）。"""
    s = math.sin(theta)
    c = math.cos(theta)
    return (s * (radius - l_in) + c * lx, y, -c * (radius - l_in) + s * lx)


def _add_tris_obj(name, tri_list, mat, col, parent=None):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    for p0, p1, p2 in tri_list:
        v0 = bm.verts.new(p0)
        v1 = bm.verts.new(p1)
        v2 = bm.verts.new(p2)
        try:
            bm.faces.new((v0, v1, v2))
        except ValueError:
            pass
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    try:
        obj.visible_shadow = False
    except Exception:
        pass
    col.objects.link(obj)
    if parent:
        obj.parent = parent
    return obj


def make_paper_lit_mat(name, base_rgb, valley_y=-2.6):
    """复刻 papercraftBackdrop.js 的纸雕灯箱材质：保留折纸受光分面 + 山谷底暖奶油灯箱透光。"""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.0

    # 用几何法向模拟清柔纸雕灯箱定向受光（0.82 + 0.18 * dot(N, key)）+ 山谷柔和暖灯箱辉光
    geom = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geom.outputs["Position"], sep.inputs["Vector"])

    sub = nt.nodes.new("ShaderNodeMath")
    sub.operation = "SUBTRACT"
    sub.inputs[1].default_value = valley_y
    nt.links.new(sep.outputs["Z"], sub.inputs[0])
    ab = nt.nodes.new("ShaderNodeMath")
    ab.operation = "ABSOLUTE"
    nt.links.new(sub.outputs["Value"], ab.inputs[0])
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 3.2
    mr.inputs["To Min"].default_value = 0.24
    mr.inputs["To Max"].default_value = 0.0
    nt.links.new(ab.outputs["Value"], mr.inputs["Value"])

    # 混合基础折纸色与山谷微暖灯箱辉光
    mix_g = nt.nodes.new("ShaderNodeMix")
    mix_g.data_type = "RGBA"
    mix_g.blend_type = "ADD"
    nt.links.new(mr.outputs["Result"], mix_g.inputs["Factor"])
    mix_g.inputs["A"].default_value = (*base_rgb, 1.0)
    mix_g.inputs["B"].default_value = (0.76, 0.54, 0.30, 1.0)
    nt.links.new(mix_g.outputs["Result"], em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return mat


def build_papercraft_backdrop():
    """1:1 复刻童话纸艺 360° 折纸阿尔卑斯雪山灯箱世界（严格对齐 A_layered_papercraft_alps_ref.jpg）。"""
    col = ensure_col("Backdrop_Papercraft")
    root = bpy.data.objects.new("PAPER_Backdrop_Root", None)
    col.objects.link(root)

    # 抬升偏移 Y_SHIFT 使中/近景雪坡、暖窗小木屋、双色松林与宽幅雪峰精准浮现于电影机位橡木桌缘之上！
    Y_SHIFT = 2.05

    # 严格采样 papercraftBackdrop.js 的夜色纸雕调色板（经线性转换后柔和通透）
    mtn_l_mat = make_paper_lit_mat("Film_Paper_MtnL", (0.31, 0.44, 0.60), -3.0 + Y_SHIFT)
    mtn_r_mat = make_paper_lit_mat("Film_Paper_MtnR", (0.16, 0.27, 0.43), -3.0 + Y_SHIFT)
    snow_l_mat = make_paper_lit_mat("Film_Paper_SnowL", (0.76, 0.82, 0.88), -3.0 + Y_SHIFT)
    snow_r_mat = make_paper_lit_mat("Film_Paper_SnowR", (0.54, 0.63, 0.74), -3.0 + Y_SHIFT)
    pine_dl_mat = make_paper_lit_mat("Film_Paper_PineDL", (0.09, 0.24, 0.24), -3.6 + Y_SHIFT)
    pine_dr_mat = make_paper_lit_mat("Film_Paper_PineDR", (0.045, 0.14, 0.16), -3.6 + Y_SHIFT)
    chalet_wall_mat = make_paper_lit_mat("Film_Paper_Chalet", (0.20, 0.11, 0.07), -3.8 + Y_SHIFT)
    chalet_win_mat = make_emission_mat("Film_Paper_ChaletWin", (1.0, 0.84, 0.48), 5.5)
    ribbon_mid_mat = make_paper_lit_mat("Film_Paper_RibbonMid", (0.60, 0.70, 0.80), -3.4 + Y_SHIFT)
    ribbon_near_mat = make_paper_lit_mat("Film_Paper_RibbonNear", (0.74, 0.79, 0.86), -4.2 + Y_SHIFT)

    mtn_l_tris, mtn_r_tris, snow_l_tris, snow_r_tris = [], [], [], []
    pine_l_tris, pine_r_tris = [], []
    base_y = -12.4 + Y_SHIFT

    def add_mountain(theta, radius, peak_y, half_w, snow_frac=0.44, ridge_pop=1.45):
        py = peak_y + Y_SHIFT
        p_peak = t2b(*_cyl_pt_three(theta, radius, 0, py, ridge_pop))
        p_l = t2b(*_cyl_pt_three(theta, radius, -half_w, base_y, 0))
        p_r = t2b(*_cyl_pt_three(theta, radius, half_w, base_y, 0))
        p_mb = t2b(*_cyl_pt_three(theta, radius, 0, base_y, ridge_pop * 0.45))
        mtn_l_tris.append((p_l, p_mb, p_peak))
        mtn_r_tris.append((p_mb, p_r, p_peak))

        y_snow = py - (py - (-6.8 + Y_SHIFT)) * snow_frac
        t_snow = (py - y_snow) / (py - base_y)
        w_snow = half_w * t_snow
        ps_peak = t2b(*_cyl_pt_three(theta, radius, 0, py + 0.04, ridge_pop + 0.18))
        ps_l = t2b(*_cyl_pt_three(theta, radius, -w_snow, y_snow, 0.16))
        ps_r = t2b(*_cyl_pt_three(theta, radius, w_snow, y_snow, 0.16))
        ps_m = t2b(*_cyl_pt_three(theta, radius, 0, y_snow - 0.72, ridge_pop * 0.78 + 0.20))
        ps_lj = t2b(*_cyl_pt_three(theta, radius, -w_snow * 0.46, y_snow + 0.42, ridge_pop * 0.44 + 0.19))
        ps_rj = t2b(*_cyl_pt_three(theta, radius, w_snow * 0.46, y_snow + 0.38, ridge_pop * 0.44 + 0.19))
        snow_l_tris.extend([(ps_l, ps_lj, ps_peak), (ps_lj, ps_m, ps_peak)])
        snow_r_tris.extend([(ps_m, ps_rj, ps_peak), (ps_rj, ps_r, ps_peak)])

    def add_pine(theta, radius, by, height, max_w, is_white=False):
        for y0, y1, wf in [(0.0, 0.44, 1.0), (0.28, 0.74, 0.76), (0.56, 1.0, 0.52)]:
            w = max_w * wf
            yb = by + y0 * height
            yt = by + y1 * height
            pop = w * 0.28
            pt = t2b(*_cyl_pt_three(theta, radius, 0, yt, pop))
            pl = t2b(*_cyl_pt_three(theta, radius, -w, yb, 0))
            pr = t2b(*_cyl_pt_three(theta, radius, w, yb, 0))
            pm = t2b(*_cyl_pt_three(theta, radius, 0, yb - 0.08, pop))
            if is_white:
                snow_l_tris.append((pl, pm, pt))
                snow_r_tris.append((pm, pr, pt))
            else:
                pine_l_tris.append((pl, pm, pt))
                pine_r_tris.append((pm, pr, pt))
                ys = yt - (yt - yb) * 0.38
                ws = w * 0.38
                pst = t2b(*_cyl_pt_three(theta, radius, 0, yt + 0.02, pop + 0.08))
                psl = t2b(*_cyl_pt_three(theta, radius, -ws, ys, 0.06))
                psr = t2b(*_cyl_pt_three(theta, radius, ws, ys, 0.06))
                psm = t2b(*_cyl_pt_three(theta, radius, 0, ys - 0.06, pop + 0.09))
                snow_l_tris.append((psl, psm, pst))
                snow_r_tris.append((psm, psr, pst))

    def add_snow_ribbon(name, radius, mean_y, wave_fn, mat):
        segs = 144
        skirt_y = -24.0
        tris = []
        for i in range(segs):
            a0 = (i / segs) * math.tau
            a1 = ((i + 1) / segs) * math.tau
            y0 = mean_y + Y_SHIFT + wave_fn(a0)
            y1 = mean_y + Y_SHIFT + wave_fn(a1)
            p0t = t2b(*_cyl_pt_three(a0, radius, 0, y0, 0))
            p1t = t2b(*_cyl_pt_three(a1, radius, 0, y1, 0))
            p0b = t2b(*_cyl_pt_three(a0, radius, 0, skirt_y, 0))
            p1b = t2b(*_cyl_pt_three(a1, radius, 0, skirt_y, 0))
            tris.extend([(p0b, p1b, p1t), (p0b, p1t, p0t)])
        _add_tris_obj(name, tris, mat, col, parent=root)

    # 1. 远景宽幅交叠折纸雪山主环（r = 33.2m）
    mtn_specs = [
        (-36, 2.25, 12.6, 0.48), (-22, 0.35, 11.2, 0.42), (-9, -1.25, 10.6, 0.36),
        (6, -1.35, 10.8, 0.36), (21, 0.30, 11.2, 0.42), (35, 2.20, 12.6, 0.48),
        (56, 1.15, 11.6, 0.42), (76, 2.10, 12.0, 0.46), (96, 0.10, 10.8, 0.38),
        (118, 1.80, 11.8, 0.44), (140, -0.10, 10.6, 0.38), (162, 1.95, 12.0, 0.46),
        (182, -0.20, 10.6, 0.36), (-156, 1.85, 11.8, 0.45), (-134, 0.0, 10.6, 0.38),
        (-110, 2.05, 12.0, 0.46), (-88, 0.05, 10.6, 0.38), (-66, 1.75, 11.6, 0.44),
        (-50, 0.25, 10.4, 0.40),
    ]
    for i, (ad, py, hw, sf) in enumerate(mtn_specs):
        add_mountain(math.radians(ad), 33.2 + (i % 2) * 0.55, py, hw, sf)

    # 2. 中景起伏雪坡带 + 9 座暖窗剪纸小木屋 + 双色折纸松林（r = 30.2m）
    mid_wave = lambda a: math.sin(a * 4.0 + 0.5) * 0.52 + math.cos(a * 7.0 - 0.8) * 0.28
    add_snow_ribbon("Paper_SnowRibbon_Mid", 30.2, -4.65, mid_wave, ribbon_mid_mat)

    chalet_specs = [(-31.5, 1.02), (28.5, 0.90), (33.5, 1.04), (72, 0.94), (108, 0.90),
                    (148, 0.96), (-164, 0.92), (-126, 0.96), (-82, 0.92)]
    chalet_rads = [math.radians(a) for a, _ in chalet_specs]
    for ci, (ad, sc) in enumerate(chalet_specs):
        th = math.radians(ad)
        by = -4.65 + Y_SHIFT + mid_wave(th) - 0.14
        w, h, d = 1.85 * sc, 1.25 * sc, 1.05 * sc
        ch_g = bpy.data.objects.new(f"Paper_Chalet_{ci}", None)
        ch_g.location = t2b(*_cyl_pt_three(th, 29.85, 0, by, 0.25))
        ch_g.rotation_euler = (0, 0, -th)
        col.objects.link(ch_g)
        ch_g.parent = root
        add_box(f"PC_Wall_{ci}", (w, d, h), (0, 0, h * 0.5), chalet_wall_mat, col, parent=ch_g)
        add_box(f"PC_RoofL_{ci}", (w * 0.78, d * 1.15, 0.22 * sc), (-w * 0.30, 0, h + 0.42 * sc),
                snow_l_mat, col, rot=(0, -0.68, 0), parent=ch_g)
        add_box(f"PC_RoofR_{ci}", (w * 0.78, d * 1.15, 0.22 * sc), (w * 0.30, 0, h + 0.42 * sc),
                snow_r_mat, col, rot=(0, 0.68, 0), parent=ch_g)
        add_box(f"PC_Chim_{ci}", (0.22 * sc, 0.22 * sc, 0.62 * sc), (-w * 0.28, 0, h + 0.65 * sc),
                chalet_wall_mat, col, parent=ch_g)
        for wx in (-0.52 * sc, 0.0, 0.52 * sc):
            add_box(f"PC_Win_{ci}_{wx:.2f}", (0.26 * sc, 0.08, 0.32 * sc), (wx, -d * 0.52, h * 0.46),
                    chalet_win_mat, col, parent=ch_g)
        add_box(f"PC_GWin_{ci}", (0.22 * sc, 0.08, 0.24 * sc), (0, -d * 0.54, h + 0.28 * sc),
                chalet_win_mat, col, parent=ch_g)

    rng = random.Random(20261225)
    for i in range(82):
        a = (i / 82.0) * math.tau + (rng.random() - 0.5) * 0.04
        if any(abs(math.atan2(math.sin(a - ca), math.cos(a - ca))) < math.radians(3.6) for ca in chalet_rads):
            continue
        by = -4.65 + Y_SHIFT + mid_wave(a) - 0.26
        near_center = abs(math.atan2(math.sin(a), math.cos(a))) < math.radians(14)
        hh = (1.85 + rng.random() * 0.85) if near_center else (2.45 + rng.random() * 1.55)
        add_pine(a, 29.6 + (rng.random() - 0.5) * 0.5, by, hh, hh * (0.37 + rng.random() * 0.08), rng.random() > 0.72)

    # 3. 近景厚卡纸雪坡带 + 左右两侧密集压边折纸松簇（r = 27.6m）
    near_wave = lambda a: math.cos(a * 5.0 - 0.4) * 0.46 + math.sin(a * 9.0 + 1.1) * 0.22
    add_snow_ribbon("Paper_SnowRibbon_Near", 27.6, -6.15, near_wave, ribbon_near_mat)
    near_pines = [(-43.5, 3.8, False), (-40.5, 3.3, False), (-37.8, 2.7, True), (-35.2, 3.1, False),
                  (36.2, 3.0, False), (39.0, 3.5, False), (41.8, 2.9, True), (44.6, 3.7, False)]
    for d in range(54, 314, 11):
        if rng.random() <= 0.70:
            near_pines.append((d, 2.5 + rng.random() * 1.4, rng.random() > 0.72))
    for ad, hh, is_w in near_pines:
        a = math.radians(ad)
        add_pine(a, 27.35, -6.15 + Y_SHIFT + near_wave(a) - 0.22, hh, hh * 0.37, is_w)

    _add_tris_obj("Paper_Mtns_L", mtn_l_tris, mtn_l_mat, col, parent=root)
    _add_tris_obj("Paper_Mtns_R", mtn_r_tris, mtn_r_mat, col, parent=root)
    _add_tris_obj("Paper_SnowCaps_L", snow_l_tris, snow_l_mat, col, parent=root)
    _add_tris_obj("Paper_SnowCaps_R", snow_r_tris, snow_r_mat, col, parent=root)
    _add_tris_obj("Paper_Pines_L", pine_l_tris, pine_dl_mat, col, parent=root)
    _add_tris_obj("Paper_Pines_R", pine_r_tris, pine_dr_mat, col, parent=root)

    # 4. 高精 RGBA 贴图天空纸艺装饰（零拼接缝、柔和纸影）：弦月 / 双层白云 / 六瓣雪花 / 折纸金星
    moon_mat = make_alpha_card_mat("Film_Paper_MoonCard", "paper_moon.png", emission_strength=1.45, opacity=0.98)
    cloud0_mat = make_alpha_card_mat("Film_Paper_Cloud0", "paper_cloud_0.png", emission_strength=0.92, opacity=0.96)
    cloud1_mat = make_alpha_card_mat("Film_Paper_Cloud1", "paper_cloud_1.png", emission_strength=0.92, opacity=0.96)
    flake_mat = make_alpha_card_mat("Film_Paper_FlakeCard", "paper_snowflake.png", emission_strength=1.12, opacity=0.92)
    star_mat = make_alpha_card_mat("Film_Paper_StarCard", "paper_star.png", emission_strength=1.35, opacity=0.95)

    # 唯一发光剪纸弦月（正面左上 θ=-11.5°）
    m_th = math.radians(-11.5)
    moon_obj = add_uv_plane("Paper_Moon", 5.2, 5.2,
                            t2b(*_cyl_pt_three(m_th, 35.8, 0, 1.95 + Y_SHIFT, 0)),
                            moon_mat, col, rot_b=(0, 0, -m_th), parent=root)

    # 14 朵双层浮雕剪纸白云
    clouds = []
    cloud_specs = [
        (-22.5, 2.35, 6.4, 3.2, 0), (12.5, 1.05, 5.2, 2.6, 1), (24.5, 2.45, 6.8, 3.4, 0),
        (50, 1.65, 5.8, 2.9, 1), (76, 2.55, 6.6, 3.3, 0), (104, 1.25, 5.4, 2.7, 1),
        (132, 2.35, 6.4, 3.2, 0), (160, 1.45, 5.6, 2.8, 1), (-172, 2.45, 6.6, 3.3, 0),
        (-144, 1.35, 5.4, 2.7, 1), (-116, 2.50, 6.4, 3.2, 0), (-88, 1.40, 5.6, 2.8, 1),
        (-60, 2.30, 6.2, 3.1, 0), (-40, 1.15, 4.8, 2.4, 1),
    ]
    for ci, (ad, y, w, h, v) in enumerate(cloud_specs):
        th = math.radians(ad)
        rad = 35.0 + (ci % 3) * 0.45
        cl = add_uv_plane(f"Paper_Cloud_{ci}", w, h,
                          t2b(*_cyl_pt_three(th, rad, 0, y + Y_SHIFT, 0)),
                          cloud0_mat if v == 0 else cloud1_mat, col, rot_b=(0, 0, -th), parent=root)
        clouds.append((cl, th, rad, y + Y_SHIFT, ci * 1.3))

    # 24 枚六瓣对称北欧剪纸雪花
    flakes_bg = []
    flake_specs = [(-29.5, 3.10, 1.55), (-19.5, 0.75, 1.10), (7.0, 2.75, 1.85), (21.5, 0.78, 1.05), (38.0, 2.70, 1.50)]
    f_rng = random.Random(202699)
    for d in range(52, 322, 14):
        flake_specs.append((d + (f_rng.random() - 0.5) * 6, 0.65 + f_rng.random() * 2.85, 1.05 + f_rng.random() * 0.85))
    for fi, (ad, y, sc) in enumerate(flake_specs):
        th = math.radians(ad)
        fl = add_uv_plane(f"Paper_SkyFlake_{fi}", sc, sc,
                          t2b(*_cyl_pt_three(th, 34.6, 0, y + Y_SHIFT, 0)),
                          flake_mat, col, rot_b=(0, 0, -th), parent=root)
        flakes_bg.append((fl, th, (1 if fi % 2 == 0 else -1) * 0.08))

    # 26 颗立体折纸金色五角星
    star_specs = [(-38.0, 1.90, 0.86), (-17.5, 2.40, 0.82), (-7.5, 2.18, 0.88), (16.5, 2.42, 0.84), (32.5, 1.85, 0.78)]
    s_rng = random.Random(202677)
    for d in range(48, 320, 13):
        star_specs.append((d + (s_rng.random() - 0.5) * 5, 1.15 + s_rng.random() * 2.35, 0.68 + s_rng.random() * 0.34))
    for si, (ad, y, sc) in enumerate(star_specs):
        th = math.radians(ad)
        add_uv_plane(f"Paper_SkyStar_{si}", sc, sc,
                     t2b(*_cyl_pt_three(th, 35.4, 0, y + Y_SHIFT, 0)),
                     star_mat, col, rot_b=(0, 0, -th), parent=root)

    return {"root": root, "moon": moon_obj, "clouds": clouds, "flakes_bg": flakes_bg}


# ---------- 360° 蒸汽朋克背景（1:1 复刻 v49 steampunkBackdrop.js + A_clockwork_horizon_ref.jpg） ----------

def make_skyline_mist_mat(name, dark_rgb, mist_rgb, mist_amt=0.76, z_low=-6.8, z_high=-2.2):
    """复刻 steampunkBackdrop.js 剪影大气材质：底部融入暖琥珀铜雾，上部保持精致暗褐靛紫剪影。"""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.0
    geom = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geom.outputs["Position"], sep.inputs["Vector"])
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = z_low
    mr.inputs["From Max"].default_value = z_high
    mr.inputs["To Min"].default_value = mist_amt
    mr.inputs["To Max"].default_value = 0.08
    nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    nt.links.new(mr.outputs["Result"], mix.inputs["Factor"])
    mix.inputs["A"].default_value = (*dark_rgb, 1.0)
    mix.inputs["B"].default_value = (*mist_rgb, 1.0)
    nt.links.new(mix.outputs["Result"], em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return mat


def build_steampunk_backdrop(mats):
    col = ensure_col("Backdrop_Steampunk")
    root = bpy.data.objects.new("SP_Backdrop_Root", None)
    col.objects.link(root)

    Y_SHIFT = 2.05

    # 1. 16 组 360° 半透明旋转黄铜星盘、罗马数字钟轮与镂空大齿轮（底部柔和溶入暖雾）
    dial_specs = [
        ("astrolabe",   0.0, 35.4, -1.65, 17.8,  0.015, 0.56, (0.98, 0.84, 0.54)),
        ("roman",     -26.5, 34.4, -1.15, 11.8, -0.024, 0.48, (0.93, 0.75, 0.46)),
        ("gear",      -45.0, 35.8,  1.65,  8.6,  0.036, 0.36, (0.87, 0.65, 0.36)),
        ("gear",       21.5, 34.8,  2.45,  9.2, -0.032, 0.42, (0.90, 0.70, 0.40)),
        ("gear",       27.5, 33.8, -3.05,  7.0,  0.044, 0.38, (0.88, 0.66, 0.36)),
        ("roman",      41.5, 34.3, -0.35, 12.6, -0.020, 0.48, (0.94, 0.76, 0.47)),
        ("gear",       65.0, 35.5,  1.95,  8.4,  0.035, 0.36, (0.89, 0.67, 0.38)),
        ("astrolabe",  90.0, 35.2, -1.55, 15.8,  0.016, 0.50, (0.96, 0.81, 0.52)),
        ("roman",     118.0, 34.5, -0.95, 11.4, -0.024, 0.44, (0.92, 0.74, 0.45)),
        ("gear",      144.0, 35.6,  1.85,  8.8,  0.034, 0.38, (0.88, 0.66, 0.37)),
        ("astrolabe", 178.0, 35.4, -1.65, 16.8, -0.016, 0.52, (0.98, 0.84, 0.54)),
        ("roman",    -152.0, 34.4, -1.05, 11.8,  0.022, 0.44, (0.93, 0.75, 0.46)),
        ("gear",     -128.0, 35.2,  1.95,  8.6, -0.035, 0.36, (0.89, 0.67, 0.38)),
        ("astrolabe", -92.0, 35.2, -1.45, 15.6,  0.017, 0.50, (0.96, 0.81, 0.52)),
        ("roman",     -67.0, 34.5, -1.15, 10.8, -0.026, 0.42, (0.92, 0.74, 0.45)),
        ("gear",      -14.0, 36.2,  3.05,  6.4,  0.042, 0.32, (0.88, 0.66, 0.36)),
    ]
    tex_map = {
        "astrolabe": "sp_dial_astrolabe.png",
        "roman": "sp_dial_roman.png",
        "gear": "sp_dial_gear.png",
    }
    rings = []
    for idx, (kind, ad, rad, y, sz, spd, op, tint) in enumerate(dial_specs):
        th = math.radians(ad)
        mat = make_alpha_card_mat(f"Film_SP_Dial_{idx}", tex_map[kind], emission_strength=1.35,
                                  opacity=op, tint=tint, fade_z_range=(-7.8 + Y_SHIFT, -1.6 + Y_SHIFT))
        holder = bpy.data.objects.new(f"SP_DialHold_{idx}", None)
        holder.location = t2b(*_cyl_pt_three(th, rad, 0, y + Y_SHIFT, 0))
        holder.rotation_euler = (0, 0, -th)
        col.objects.link(holder)
        holder.parent = root
        plane = add_uv_plane(f"SP_Dial_{idx}", sz, sz, (0, 0, 0), mat, col, parent=holder)
        rings.append((plane, spd, th * 1.7))

    # 2. 双层精致维多利亚城市天际线（严格复刻 steampunkBackdrop.js：大本钟 + 水晶宫温室 + 天文台 + 细密屋脊烟囱）
    near_mat = make_skyline_mist_mat("Film_SP_NearCity", (0.045, 0.032, 0.048), (0.34, 0.19, 0.11), 0.78, -6.5 + Y_SHIFT, -3.2 + Y_SHIFT)
    far_mat = make_skyline_mist_mat("Film_SP_FarCity", (0.095, 0.070, 0.088), (0.42, 0.24, 0.14), 0.86, -6.2 + Y_SHIFT, -2.8 + Y_SHIFT)
    win_mat = make_emission_mat("Film_SP_CityWin", (1.0, 0.80, 0.44), 4.2)
    glass_mat = make_emission_mat("Film_SP_CityGlass", (0.88, 0.62, 0.34), 1.4, alpha=0.34)

    base_y = -12.4 + Y_SHIFT
    near_bm, far_bm, win_bm, glass_bm = bmesh.new(), bmesh.new(), bmesh.new(), bmesh.new()

    def add_bm_prim(bm, kind, theta, radius, lx, cy, lz, sx, sy, sz, rot_y=0.0, rot_x=0.0):
        # Three.js 局部偏移 -> Blender 矩阵
        st, ct = math.sin(theta), math.cos(theta)
        wx = st * radius + ct * lx - st * lz
        wz = -ct * radius + st * lx + ct * lz
        loc_b = t2b(wx, cy, wz)
        rot_b = Euler((rot_x, 0.0, -theta + rot_y), "XYZ").to_matrix().to_4x4()
        scl_b = Matrix.Diagonal((sx, sz, sy, 1.0))
        m = Matrix.Translation(loc_b) @ rot_b @ scl_b
        if kind == "box":
            bmesh.ops.create_cube(bm, size=1.0, matrix=m)
        elif kind == "cyl":
            bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=10, radius1=1.0, radius2=1.0, depth=1.0, matrix=m)
        elif kind == "cone4":
            bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=4, radius1=1.0, radius2=0.02, depth=1.0, matrix=m)
        elif kind == "dome":
            bmesh.ops.create_uvsphere(bm, u_segments=12, v_segments=7, radius=1.0, matrix=m)

    def add_clock_tower(bm, th, r, top_y, w=1.02):
        ty = top_y + Y_SHIFT
        st_top = ty - 1.65
        sh = st_top - base_y
        add_bm_prim(bm, "box", th, r, 0, base_y + sh * 0.5, 0, w, sh, w)
        add_bm_prim(bm, "box", th, r, 0, st_top - 0.36, 0, w * 1.18, 0.78, w * 1.18)
        add_bm_prim(bm, "box", th, r, 0, st_top + 0.06, 0, w * 1.28, 0.12, w * 1.28)
        add_bm_prim(bm, "cone4", th, r, 0, st_top + 0.78, 0, w * 0.78, 1.45, w * 0.78, math.pi * 0.25)
        add_bm_prim(bm, "cyl", th, r, 0, st_top + 1.65, 0, 0.036, 0.52, 0.036)
        add_bm_prim(win_bm, "cyl", th, r, 0, st_top - 0.36, w * 0.62, w * 0.34, 0.12, w * 0.34, 0, math.pi * 0.5)
        for row in range(4):
            wy = st_top - 1.15 - row * 0.52
            for sx in (-0.20, 0.20):
                add_bm_prim(win_bm, "box", th, r, sx, wy, w * 0.52, 0.09, 0.22, 0.06)

    def add_conservatory(bm, th, r, roof_y, span_w=3.2):
        ry = roof_y + Y_SHIFT
        bt = ry - 1.05
        bh = bt - base_y
        add_bm_prim(bm, "box", th, r, 0, base_y + bh * 0.5, 0, span_w, bh, 1.5)
        add_bm_prim(glass_bm, "dome", th, r, 0, bt, 0, span_w * 0.32, 1.05, 0.92)
        add_bm_prim(glass_bm, "box", th, r, -span_w * 0.33, bt + 0.32, 0, span_w * 0.28, 0.64, 0.98)
        add_bm_prim(glass_bm, "box", th, r, span_w * 0.33, bt + 0.32, 0, span_w * 0.28, 0.64, 0.98)
        for i in range(-5, 6):
            add_bm_prim(bm, "box", th, r, (i / 5.0) * span_w * 0.46, bt + 0.36, 0.52, 0.055, 0.74, 0.09)
        add_bm_prim(bm, "box", th, r, 0, bt + 0.68, 0.52, span_w * 0.94, 0.055, 0.10)
        add_bm_prim(bm, "cyl", th, r, 0, bt + 1.25, 0, 0.04, 0.34, 0.04)
        for i in range(-4, 5):
            add_bm_prim(win_bm, "box", th, r, i * span_w * 0.10, bt - 0.34, 0.78, 0.16, 0.28, 0.06)

    def add_observatory(bm, th, r, roof_y, rd=1.02):
        ry = roof_y + Y_SHIFT
        dt = ry - rd * 0.88
        dh = dt - base_y
        add_bm_prim(bm, "cyl", th, r, 0, base_y + dh * 0.5, 0, rd * 1.04, dh, rd * 1.04)
        add_bm_prim(bm, "dome", th, r, 0, dt, 0, rd, rd * 0.95, rd)
        add_bm_prim(bm, "cyl", th, r, 0, dt + rd * 1.04, 0, 0.045, 0.32, 0.045)
        for sx in (-0.36, 0.0, 0.36):
            add_bm_prim(win_bm, "box", th, r, sx, dt - 0.42, rd * 1.02, 0.11, 0.22, 0.06)

    rng = random.Random(188907)

    def add_town_block(bm, th, r, roof_y, w, has_spire, has_chim, with_win):
        ry = roof_y + Y_SHIFT
        wt = ry - 0.62
        wh = wt - base_y
        add_bm_prim(bm, "box", th, r, 0, base_y + wh * 0.5, 0, w, wh, 1.35)
        add_bm_prim(bm, "cone4", th, r, 0, wt + 0.42, 0, w * 0.66, 0.86, 1.05, math.pi * 0.25)
        if has_spire:
            add_bm_prim(bm, "cone4", th, r, -w * 0.24, wt + 0.96, 0, 0.26, 1.18, 0.26, math.pi * 0.25)
        if has_chim:
            add_bm_prim(bm, "cyl", th, r, w * 0.28, wt + 0.82, -0.18, 0.095, 1.48, 0.095)
            add_bm_prim(bm, "cyl", th, r, w * 0.28, wt + 1.56, -0.18, 0.14, 0.10, 0.14)
        if with_win:
            cols = max(2, int(w / 0.56))
            for c in range(cols):
                lx = ((c + 0.5) / cols - 0.5) * (w * 0.70)
                for row in range(4):
                    if rng.random() > 0.46:
                        continue
                    add_bm_prim(win_bm, "box", th, r, lx, wt - 0.38 - row * 0.46, 0.70, 0.11, 0.19, 0.06)

    hero_lms = [
        ("clock", -14.5, -1.75, 1.02), ("conservatory", -32.0, -4.45, 3.1), ("observatory", -45.0, -4.15, 0.96),
        ("observatory", 28.5, -4.05, 1.04), ("conservatory", 38.5, -4.40, 3.3),
        ("clock", 76.0, -1.95, 1.00), ("conservatory", 112.0, -4.45, 3.2), ("observatory", 138.0, -4.10, 1.00),
        ("clock", 168.0, -1.85, 1.02), ("conservatory", -156.0, -4.42, 3.1), ("observatory", -124.0, -4.12, 0.98),
        ("clock", -96.0, -1.90, 1.00), ("conservatory", -68.0, -4.50, 3.1),
    ]
    for kind, ad, ty, wv in hero_lms:
        th = math.radians(ad)
        if kind == "clock":
            add_clock_tower(near_bm, th, 27.6, ty, wv)
        elif kind == "conservatory":
            add_conservatory(near_bm, th, 27.6, ty, wv)
        else:
            add_observatory(near_bm, th, 27.6, ty, wv)

    for i in range(86):
        a = (i / 86.0) * math.tau
        an = math.atan2(math.sin(a), math.cos(a))
        nc = abs(an - math.radians(3)) < math.radians(14)
        ry = (-6.15 + rng.random() * 0.72) if nc else (-5.65 + rng.random() * 1.05)
        add_town_block(near_bm, a, 27.6 + (rng.random() - 0.5) * 0.75, ry, 1.35 + rng.random() * 0.95,
                       (not nc and rng.random() > 0.76), rng.random() > 0.58, True)

    for i in range(68):
        a = ((i + 0.5) / 68.0) * math.tau
        an = math.atan2(math.sin(a), math.cos(a))
        nc = abs(an - math.radians(3)) < math.radians(15)
        ry = (-5.65 + rng.random() * 0.65) if nc else (-5.05 + rng.random() * 1.15)
        add_town_block(far_bm, a, 30.8 + (rng.random() - 0.5) * 0.85, ry, 1.85 + rng.random() * 1.15,
                       rng.random() > 0.78, rng.random() > 0.66, False)

    for b_name, bm_obj, b_mat in [
        ("SP_CityNear", near_bm, near_mat),
        ("SP_CityFar", far_bm, far_mat),
        ("SP_CityWins", win_bm, win_mat),
        ("SP_CityGlass", glass_bm, glass_mat),
    ]:
        mesh = bpy.data.meshes.new(b_name)
        bm_obj.to_mesh(mesh)
        bm_obj.free()
        obj = bpy.data.objects.new(b_name, mesh)
        obj.data.materials.append(b_mat)
        try:
            obj.visible_shadow = False
        except Exception:
            pass
        col.objects.link(obj)
        obj.parent = root

    # 3. 360° 地平线柔和暖铜蒸汽雾带（包裹城市底座，柔和发光融入天幕）
    mist_mat = bpy.data.materials.new("Film_SP_HorizonMist")
    mist_mat.use_nodes = True
    mnt = mist_mat.node_tree
    mnt.nodes.clear()
    mout = mnt.nodes.new("ShaderNodeOutputMaterial")
    mtr = mnt.nodes.new("ShaderNodeBsdfTransparent")
    mem = mnt.nodes.new("ShaderNodeEmission")
    mem.inputs["Color"].default_value = (0.85, 0.56, 0.30, 1.0)
    mem.inputs["Strength"].default_value = 0.85
    mgeom = mnt.nodes.new("ShaderNodeNewGeometry")
    msep = mnt.nodes.new("ShaderNodeSeparateXYZ")
    mnt.links.new(mgeom.outputs["Position"], msep.inputs["Vector"])
    mmr = mnt.nodes.new("ShaderNodeMapRange")
    mmr.inputs["From Min"].default_value = -5.6 + Y_SHIFT
    mmr.inputs["From Max"].default_value = -2.2 + Y_SHIFT
    mmr.inputs["To Min"].default_value = 0.38
    mmr.inputs["To Max"].default_value = 0.0
    mnt.links.new(msep.outputs["Z"], mmr.inputs["Value"])
    mmix = mnt.nodes.new("ShaderNodeMixShader")
    mnt.links.new(mmr.outputs["Result"], mmix.inputs["Fac"])
    mnt.links.new(mtr.outputs["BSDF"], mmix.inputs[1])
    mnt.links.new(mem.outputs["Emission"], mmix.inputs[2])
    mnt.links.new(mmix.outputs["Shader"], mout.inputs["Surface"])

    # 无顶底盖的雾带柱面
    m_mesh = bpy.data.meshes.new("SP_HorizonMist")
    mbm = bmesh.new()
    bmesh.ops.create_cone(mbm, cap_ends=False, segments=64, radius1=26.6, radius2=26.6, depth=6.2)
    mbm.to_mesh(m_mesh)
    mbm.free()
    m_obj = bpy.data.objects.new("SP_HorizonMist", m_mesh)
    m_obj.location = (0, 0, -4.4 + Y_SHIFT)
    m_obj.data.materials.append(mist_mat)
    try:
        m_obj.visible_shadow = False
        m_obj.visible_diffuse = False
    except Exception:
        pass
    col.objects.link(m_obj)
    m_obj.parent = root

    return {"root": root, "rings": rings}


# ---------- 360° 星空星座背景（1:1 复刻 v45 celestialBackdrop.js + B_storybook_watercolor.jpg） ----------

def build_constellation_backdrop():
    col = ensure_col("Backdrop_Constellation")
    root = bpy.data.objects.new("ZOD_Backdrop_Root", None)
    col.objects.link(root)

    # 1. 冰下发光星图（贴合肾形冰湖 y=0.165）
    pond_web = bpy.data.objects.new("ZOD_PondConstellation", None)
    pond_web.location = t2b(-3.05, 0.165, 2.05)
    col.objects.link(pond_web)
    stars_p = [
        (-0.78, -0.22), (-0.42, 0.08), (-0.14, -0.18), (0.18, 0.14), (0.58, -0.05), (0.84, 0.24),
        (-0.52, 0.38), (0.02, 0.42), (0.46, 0.36),
    ]
    edges_p = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (1, 6), (6, 7), (7, 3), (7, 8), (8, 4)]
    cyan_line = make_emission_mat("Film_PondStarLine", (0.72, 0.92, 1.0), 4.8)
    gold_star = make_emission_mat("Film_PondStarDot", (1.0, 0.94, 0.72), 10.5)
    for idx, (a, b) in enumerate(edges_p):
        pa = t2b(stars_p[a][0], 0.0, stars_p[a][1])
        pb = t2b(stars_p[b][0], 0.0, stars_p[b][1])
        add_tube_line(f"PondWeb_E_{idx}", [pa, pb], 0.008, cyan_line, col, parent=pond_web)
    for idx, (sx, sz) in enumerate(stars_p):
        add_sphere(f"PondWeb_S_{idx}", 0.028, t2b(sx, 0.006, sz), gold_star, col, segs=8, rings=6, parent=pond_web)

    # 2. 360° 星座群：发丝级发光星丝 + 凹弧四芒星钻贴图 + 烫金 ♌/♎ 符号
    star_hero_mat = make_alpha_card_mat("Film_Zod_StarHero", "zod_diamond_star.png", emission_strength=3.6, opacity=0.98)
    star_side_mat = make_alpha_card_mat("Film_Zod_StarSide", "zod_diamond_star.png", emission_strength=2.1, opacity=0.72, tint=(0.82, 0.93, 1.0))
    glyph_leo_mat = make_alpha_card_mat("Film_Zod_GlyphLeo", "zod_glyph_leo.png", emission_strength=2.2, opacity=0.95)
    glyph_libra_mat = make_alpha_card_mat("Film_Zod_GlyphLibra", "zod_glyph_libra.png", emission_strength=2.2, opacity=0.95)

    def add_constellation(name, spec, glyph_mat=None, glyph_pos=None):
        cg = bpy.data.objects.new(name, None)
        loc_b = t2b(*spec["center"])
        cg.location = loc_b
        # 朝向原点（面法线 -Y 对准 look_dir，保持左右不镜像）
        look_dir = Vector((0, 0, spec["center"][1] * 0.45)) - loc_b
        yaw_ang = math.atan2(look_dir.x, -look_dir.y)
        cg.rotation_euler = (0, 0, yaw_ang)
        col.objects.link(cg)
        cg.parent = root

        is_hero = "Hero" in name
        l_mat = make_emission_mat(f"Mat_{name}_Line", spec["line_color"], 3.0 if is_hero else 1.7, alpha=0.82 if is_hero else 0.46)
        sc = spec["scale"]
        pts_local = [Vector((px * sc, 0.0, py * sc)) for px, py, _ in spec["pts"]]
        for ei, (a, b) in enumerate(spec["edges"]):
            add_tube_line(f"{name}_E_{ei}", [pts_local[a], pts_local[b]], 0.011 if is_hero else 0.006, l_mat, col, parent=cg)
        for pi, (px, py, mag) in enumerate(spec["pts"]):
            card_sz = (0.52 if is_hero else 0.30) * mag * sc
            pos = Vector((px * sc, -0.02, py * sc))
            add_uv_plane(f"{name}_S_{pi}", card_sz, card_sz, pos,
                         star_hero_mat if is_hero else star_side_mat, col, parent=cg)
        if glyph_mat is not None and glyph_pos is not None:
            add_uv_plane(f"{name}_Glyph", 1.25, 1.25, Vector((glyph_pos[0] * sc, -0.04, glyph_pos[1] * sc)),
                         glyph_mat, col, parent=cg)

    add_constellation("Const_Hero_Leo", LEO_SPEC, glyph_leo_mat, (-0.56, 0.66))
    add_constellation("Const_Hero_Libra", LIBRA_SPEC, glyph_libra_mat, (-0.08, -0.02))
    for idx, sc_spec in enumerate(SIDE_CONSTELLATIONS):
        add_constellation(f"Const_Side_{idx}", sc_spec)

    # 3. 3 道丝滑渐隐彗尾流星（对齐方案 B 冰青 + 香槟金手绘流星）
    meteors = []
    m_cyan = make_alpha_card_mat("Film_Zod_MeteorCyan", "zod_meteor_cyan.png", emission_strength=3.0, opacity=0.95)
    m_gold = make_alpha_card_mat("Film_Zod_MeteorGold", "zod_meteor_gold.png", emission_strength=3.0, opacity=0.95)
    for i, (start_t, vel_t, length, width, is_cyan, phase) in enumerate([
        ((-7.6, 3.45, -13.8), (-3.2, -1.55, 0.0), 3.4, 0.42, True,  0.18),
        (( 2.4, 5.15, -13.8), (-3.4, -1.60, 0.0), 3.6, 0.42, False, 0.46),
        ((10.6, 3.35, -13.6), (-3.1, -1.45, 0.0), 3.3, 0.40, False, 0.72),
    ]):
        mg = bpy.data.objects.new(f"ZOD_Meteor_{i}", None)
        col.objects.link(mg)
        mg.parent = root
        dv = Vector(vel_t).normalized()
        # 贴图彗头在左 (x=0)，彗尾向右 (+X)；绕 Y 轴倾斜让尾尖沿 -dv 方向拖尾
        pitch = math.atan2(-dv.y, -dv.x)
        add_uv_plane(f"MeteorCard_{i}", length, width, (0, 0, 0), m_cyan if is_cyan else m_gold,
                     col, rot_b=(0.0, -pitch, 0.0), parent=mg, pivot_left=True)
        meteors.append({"obj": mg, "start": Vector(start_t), "vel": Vector(vel_t), "phase": phase})

    return {"root": root, "pond_web": pond_web, "meteors": meteors}


# ---------- 360° 糖果姜饼仙境背景（1:1 复刻 candylandBackdrop.js + candyland_master_ref.jpg） ----------

def _make_vcol_horizon_mat(name, mist_rgb, z_low=-2.4, z_high=0.2, emission_str=1.02):
    """使用顶点色属性 Col + 底部柔和地平薄雾的 Cycles 自发光远景材质（零阴影干扰）。"""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = emission_str

    vcol = nt.nodes.new("ShaderNodeVertexColor")
    vcol.layer_name = "Col"

    geom = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geom.outputs["Position"], sep.inputs["Vector"])
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.interpolation_type = "SMOOTHSTEP"
    mr.inputs["From Min"].default_value = z_low
    mr.inputs["From Max"].default_value = z_high
    mr.inputs["To Min"].default_value = 0.0
    mr.inputs["To Max"].default_value = 1.0
    nt.links.new(sep.outputs["Z"], mr.inputs["Value"])

    mix_c = nt.nodes.new("ShaderNodeMix")
    mix_c.data_type = "RGBA"
    nt.links.new(mr.outputs["Result"], mix_c.inputs["Factor"])
    mix_c.inputs["A"].default_value = (*mist_rgb, 1.0)
    nt.links.new(vcol.outputs["Color"], mix_c.inputs["B"])
    nt.links.new(mix_c.outputs["Result"], em.inputs["Color"])
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return mat


def _finish_vcol_mesh(name, bm, mat, col, parent):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    try:
        obj.visible_shadow = False
        obj.visible_diffuse = False
    except Exception:
        pass
    col.objects.link(obj)
    obj.parent = parent
    return obj


def _bm_add_colored_tri(bm, col_layer, p0, p1, p2, c0, c1=None, c2=None):
    c1 = c0 if c1 is None else c1
    c2 = c0 if c2 is None else c2
    v0 = bm.verts.new(p0)
    v1 = bm.verts.new(p1)
    v2 = bm.verts.new(p2)
    try:
        f = bm.faces.new((v0, v1, v2))
        for lp, c in zip(f.loops, (c0, c1, c2)):
            lp[col_layer] = (c[0], c[1], c[2], 1.0)
    except ValueError:
        pass


def build_candyland_backdrop():
    """1:1 复刻糖果姜饼 360° 焦糖雪山、4 座亮窗多塔尖姜饼城堡、5 栋姜饼木屋、44 棵霜松与桃粉棉花糖云。"""
    col = ensure_col("Backdrop_Candyland")
    root = bpy.data.objects.new("CND_Backdrop_Root", None)
    col.objects.link(root)

    Y_SHIFT = 1.65
    rng = random.Random(4042026)

    bm = bmesh.new()
    cl = bm.loops.layers.color.new("Col")
    win_bm = bmesh.new()

    def srgb_lin3(rgb):
        # 温润烘焙焦糖暮色线性空间调色（避免暗部发黑、保留姜饼与城堡糖果色泽）
        return (
            (rgb[0] ** 1.75) * 0.88 + 0.055,
            (rgb[1] ** 1.75) * 0.78 + 0.038,
            (rgb[2] ** 1.75) * 0.86 + 0.052,
        )

    def add_peak(a, r, base_y, half_span, height, lit_rgb, shade_rgb, snow_rgb):
        by = base_y + Y_SHIFT
        r_pk = r - 0.85
        p_pk = t2b(math.sin(a) * r_pk, by + height, -math.cos(a) * r_pk)
        p_mb = t2b(math.sin(a) * (r_pk - 0.35), by, -math.cos(a) * (r_pk - 0.35))
        p_l = t2b(math.sin(a - half_span) * r, by, -math.cos(a - half_span) * r)
        p_r = t2b(math.sin(a + half_span) * r, by, -math.cos(a + half_span) * r)
        _bm_add_colored_tri(bm, cl, p_l, p_pk, p_mb, srgb_lin3(lit_rgb))
        _bm_add_colored_tri(bm, cl, p_mb, p_pk, p_r, srgb_lin3(shade_rgb))

        sk = 0.38
        s_l = p_pk.lerp(p_l, sk) * 0.996
        s_m = p_pk.lerp(p_mb, sk * 1.15) * 0.996
        s_r = p_pk.lerp(p_r, sk) * 0.996
        p_pk_n = p_pk * 0.996
        _bm_add_colored_tri(bm, cl, s_l, p_pk_n, s_m, srgb_lin3(snow_rgb))
        _bm_add_colored_tri(bm, cl, s_m, p_pk_n, s_r, srgb_lin3((snow_rgb[0] * 0.90, snow_rgb[1] * 0.89, snow_rgb[2] * 0.94)))

    # 30 座环绕 360° 焦糖姜饼折面雪峰
    for i in range(14):
        a = (i / 14.0) * math.tau + 0.14
        h = 4.6 + (i % 3) * 1.1 + rng.random() * 0.8
        add_peak(a, 33.8, -3.8, 0.24, h, (0.58, 0.40, 0.38), (0.42, 0.28, 0.32), (0.97, 0.92, 0.91))
    for i in range(16):
        a = (i / 16.0) * math.tau - 0.08
        h = 2.9 + (i % 4) * 0.65
        add_peak(a, 31.0, -3.8, 0.19, h, (0.68, 0.44, 0.36), (0.50, 0.32, 0.30), (0.99, 0.95, 0.93))

    def add_prim(target_bm, kind, loc_t, rot_y_t, scale_t, rgb=None):
        loc_b = t2b(*loc_t)
        rot_b = Euler((0.0, 0.0, rot_y_t), "XYZ").to_matrix().to_4x4()
        scl_b = Matrix.Diagonal((scale_t[0], scale_t[2], scale_t[1], 1.0))
        m = Matrix.Translation(loc_b) @ rot_b @ scl_b
        old_n = len(target_bm.faces)
        if kind == "box":
            bmesh.ops.create_cube(target_bm, size=1.0, matrix=m)
        elif kind == "cyl":
            bmesh.ops.create_cone(target_bm, cap_ends=True, segments=10, radius1=1.0, radius2=1.0, depth=1.0, matrix=m)
        elif kind == "cone":
            bmesh.ops.create_cone(target_bm, cap_ends=True, segments=10, radius1=1.0, radius2=0.02, depth=1.0, matrix=m)
        if rgb is not None and target_bm is bm:
            c4 = (*srgb_lin3(rgb), 1.0)
            target_bm.faces.ensure_lookup_table()
            for fi in range(old_n, len(target_bm.faces)):
                for lp in target_bm.faces[fi].loops:
                    lp[cl] = c4

    # 4 座标志性童话多塔尖姜饼城堡（21°, 112°, 205°, 292°）
    y0 = -2.55 + Y_SHIFT
    for deg in (21, 112, 205, 292):
        ca = math.radians(deg)
        r = 30.0
        bx, bz = math.sin(ca) * r, -math.cos(ca) * r
        add_prim(bm, "box", (bx, y0 + 1.0, bz), -ca, (1.8, 2.0, 1.1), (0.76, 0.48, 0.36))
        add_prim(bm, "cyl", (bx, y0 + 2.4, bz), ca, (0.46, 2.4, 0.46), (0.82, 0.54, 0.40))
        add_prim(bm, "cone", (bx, y0 + 4.35, bz), ca, (0.64, 1.55, 0.64), (0.92, 0.56, 0.66))
        for sgn in (-1, 1):
            sa = ca + sgn * 0.036
            sx, sz = math.sin(sa) * (r - 0.15), -math.cos(sa) * (r - 0.15)
            add_prim(bm, "cyl", (sx, y0 + 1.65, sz), sa, (0.34, 1.9, 0.34), (0.74, 0.46, 0.36))
            add_prim(bm, "cone", (sx, y0 + 3.10, sz), sa, (0.48, 1.15, 0.48), (0.96, 0.72, 0.76))
            wx, wz = math.sin(sa) * (r - 0.54), -math.cos(sa) * (r - 0.54)
            add_prim(win_bm, "box", (wx, y0 + 1.85, wz), -sa, (0.18, 0.28, 0.08))
        mwx, mwz = math.sin(ca) * (r - 0.64), -math.cos(ca) * (r - 0.64)
        add_prim(win_bm, "box", (mwx, y0 + 1.15, mwz), -ca, (0.28, 0.42, 0.08))
        add_prim(win_bm, "box", (mwx, y0 + 2.55, mwz), -ca, (0.20, 0.32, 0.08))

    # 5 栋阿尔卑斯姜饼小木屋
    for deg in (-22, 65, 148, 240, 322):
        ha = math.radians(deg)
        r = 29.4
        hx, hz = math.sin(ha) * r, -math.cos(ha) * r
        add_prim(bm, "box", (hx, y0 + 0.55, hz), -ha, (1.35, 1.1, 0.95), (0.68, 0.42, 0.30))
        add_prim(bm, "cone", (hx, y0 + 1.52, hz), ha + math.pi * 0.25, (1.15, 1.0, 1.15), (0.98, 0.95, 0.93))
        wx, wz = math.sin(ha) * (r - 0.54), -math.cos(ha) * (r - 0.54)
        add_prim(win_bm, "box", (wx, y0 + 0.56, wz), -ha, (0.22, 0.28, 0.08))

    # 44 棵迷你霜白薄荷/草莓马卡龙小松树
    for i in range(44):
        a = (i / 44.0) * math.tau + (rng.random() - 0.5) * 0.05
        r = 28.6 + (i % 3) * 0.55
        px, pz = math.sin(a) * r, -math.cos(a) * r
        s = 0.65 + rng.random() * 0.45
        c_tree = (0.56, 0.78, 0.72) if i % 3 == 0 else ((0.88, 0.74, 0.78) if i % 3 == 1 else (0.96, 0.93, 0.92))
        add_prim(bm, "cone", (px, y0 + 0.72 * s, pz), a, (0.52 * s, 1.45 * s, 0.52 * s), c_tree)
        add_prim(bm, "cone", (px, y0 + 1.18 * s, pz), a, (0.34 * s, 0.85 * s, 0.34 * s), (0.99, 0.96, 0.95))

    alps_mat = _make_vcol_horizon_mat("Film_CND_Alps360", (0.44, 0.28, 0.36), z_low=-3.9 + Y_SHIFT, z_high=-2.2 + Y_SHIFT)
    _finish_vcol_mesh("CND_Alps360", bm, alps_mat, col, root)

    win_mat = make_emission_mat("Film_CND_CastleWins", (1.0, 0.86, 0.46), 4.6)
    _finish_vcol_mesh("CND_CastleWins", win_bm, win_mat, col, root)

    # 12 朵漂浮桃粉棉花糖云朵
    cl0_mat = make_alpha_card_mat("Film_CND_Cloud0", "cnd_cloud_0.png", emission_strength=0.95, opacity=0.88)
    cl1_mat = make_alpha_card_mat("Film_CND_Cloud1", "cnd_cloud_1.png", emission_strength=0.95, opacity=0.88)
    clouds = []
    for i in range(12):
        a = (i / 12.0) * math.tau + 0.24
        rad = 35.6 + (i % 3) * 0.5
        yy = 3.2 + (i % 3) * 1.05 + Y_SHIFT
        cl_obj = add_uv_plane(f"CND_Cloud_{i}", 5.8, 2.9,
                              t2b(*_cyl_pt_three(a, rad, 0, yy, 0)),
                              cl0_mat if i % 2 == 0 else cl1_mat, col, rot_b=(0, 0, -a), parent=root)
        clouds.append((cl_obj, a, rad, yy, i * 1.2))

    return {"root": root, "clouds": clouds}


# ---------- 360° 水墨雪韵冬景背景（1:1 复刻 inkwinterBackdrop.js + inkwinter_master_ref.jpg） ----------

def build_inkwinter_backdrop():
    """1:1 复刻水墨雪韵 360° 三层宋画千里江山峻峰长卷、暖金满月、低谷流云与上升祈福孔明灯海。"""
    col = ensure_col("Backdrop_Inkwinter")
    root = bpy.data.objects.new("INK_Backdrop_Root", None)
    col.objects.link(root)

    Y_SHIFT = 1.65
    ridge = lambda x: 1.0 - abs(math.sin(x))
    far_peak = lambda a: (0.68 + 0.32 * min(1.0, abs(math.sin(a * 1.5)) * 1.4)) * (
        2.8 + 3.4 * (ridge(a * 3.0 + 0.65) ** 1.6) + 1.8 * (ridge(a * 7.0 - 0.9) ** 1.8) + 0.85 * math.sin(a * 13.0)
    )
    mid_peak = lambda a: 2.1 + 2.2 * (ridge(a * 4.0 + 1.8) ** 1.7) + 1.25 * (ridge(a * 9.0 + 0.3) ** 1.9) + 0.45 * math.cos(a * 15.0)
    near_peak = lambda a: 1.15 + 1.35 * (ridge(a * 5.0 - 0.5) ** 1.8) + 0.65 * (ridge(a * 11.0 + 1.2) ** 1.9)

    bm = bmesh.new()
    cl = bm.loops.layers.color.new("Col")

    def add_scroll(radius, segs, base_y, h_fn, mist_c, mid_c, peak_c):
        rows = 6
        grid = []
        for i in range(segs + 1):
            a = (i / segs) * math.tau
            h = h_fn(a)
            sx, cz = math.sin(a), -math.cos(a)
            row = []
            for r in range(rows + 1):
                v = r / rows
                yy = base_y + Y_SHIFT + h * v
                rad = radius + (1.0 - v) * 0.50
                if v < 0.5:
                    s = smoothstep(0.0, 1.0, v / 0.5)
                    c = tuple(lerp(mist_c[k], mid_c[k], s) for k in range(3))
                else:
                    s = smoothstep(0.0, 1.0, (v - 0.5) / 0.5)
                    c = tuple(lerp(mid_c[k], peak_c[k], s) for k in range(3))
                # 宋画三层青黛远中近水墨透视（线性空间保留清晰的淡青岚/石青/浓松烟三层层次，告别死黑）
                c_lin = ((c[0] * 0.92) ** 1.65, (c[1] * 0.98) ** 1.65, (c[2] * 1.00) ** 1.65)
                row.append((t2b(sx * rad, yy, cz * rad), c_lin))
            grid.append(row)
        for i in range(segs):
            for r in range(rows):
                p00, c00 = grid[i][r]
                p10, c10 = grid[i + 1][r]
                p01, c01 = grid[i][r + 1]
                p11, c11 = grid[i + 1][r + 1]
                _bm_add_colored_tri(bm, cl, p00, p11, p01, c00, c11, c01)
                _bm_add_colored_tri(bm, cl, p00, p10, p11, c00, c10, c11)

    add_scroll(34.6, 160, -3.6, far_peak, (0.64, 0.74, 0.72), (0.34, 0.47, 0.50), (0.24, 0.36, 0.40))
    add_scroll(31.4, 148, -3.6, mid_peak, (0.56, 0.67, 0.65), (0.22, 0.36, 0.38), (0.14, 0.25, 0.28))
    add_scroll(28.6, 132, -3.6, near_peak, (0.48, 0.59, 0.57), (0.15, 0.27, 0.29), (0.09, 0.17, 0.19))

    ink_mt_mat = _make_vcol_horizon_mat("Film_INK_Shanshui360", (0.24, 0.33, 0.34), z_low=-3.6 + Y_SHIFT, z_high=-1.5 + Y_SHIFT)
    _finish_vcol_mesh("INK_Shanshui360", bm, ink_mt_mat, col, root)

    # 温润暖金满月（位于 θ=+16° 处，既对齐参考图正面右上，又在西南掠水视角完美高悬于圣诞宫灯树右上方）
    moon_mat = make_alpha_card_mat("Film_INK_MoonCard", "ink_moon.png", emission_strength=1.75, opacity=0.98)
    m_th = math.radians(16.0)
    add_uv_plane("INK_FullMoon", 5.2, 5.2,
                 t2b(*_cyl_pt_three(m_th, 35.8, 0, 4.4 + Y_SHIFT, 0)),
                 moon_mat, col, rot_b=(0, 0, -m_th), parent=root)

    # 12 道山脚青岚流云带
    mist_mat = make_alpha_card_mat("Film_INK_MistBand", "ink_mist.png", emission_strength=0.82, opacity=0.68)
    mists = []
    for i in range(12):
        a = (i / 12.0) * math.tau
        rad = 30.2 + (i % 2) * 1.4
        yy = -1.45 + (i % 3) * 0.42 + Y_SHIFT
        mc = add_uv_plane(f"INK_Mist_{i}", 12.5, 2.6,
                          t2b(*_cyl_pt_three(a, rad, 0, yy, 0)),
                          mist_mat, col, rot_b=(0, 0, -a), parent=root)
        mists.append((mc, a, rad, yy, (1 if i % 2 == 0 else -1) * 0.008))

    # 28 盏远景缓缓升腾的暖金祈福孔明灯海 + 32 片飘零红梅花瓣（避开满月区域 ±11°）
    rng = random.Random(505888)
    lan_mat = make_emission_mat("Film_INK_FarLantern", (1.0, 0.64, 0.22), 5.8)
    far_lanterns = []
    for i in range(28):
        a = (i / 28.0) * math.tau + (rng.random() - 0.5) * 0.14
        if abs(math.atan2(math.sin(a - m_th), math.cos(a - m_th))) < math.radians(11.0):
            a += math.radians(14.0)
        rad = 22.0 + rng.random() * 9.5
        y0 = 0.8 + rng.random() * 8.2
        sc = 0.14 + rng.random() * 0.10
        lo = add_cyl(f"INK_FarLan_{i}", sc * 0.82, sc * 0.62, sc * 1.45, 8,
                     t2b(math.sin(a) * rad, y0, -math.cos(a) * rad), lan_mat, col, parent=root)
        try:
            lo.visible_shadow = False
        except Exception:
            pass
        far_lanterns.append((lo, a, rad, y0, 0.18 + rng.random() * 0.18, rng.random() * math.tau))

    petal_mat = make_emission_mat("Film_INK_PlumPetal", (0.94, 0.34, 0.42), 2.2)
    petals = []
    for i in range(32):
        px = (rng.random() - 0.5) * 18.0
        py = 0.6 + rng.random() * 7.8
        pz = (rng.random() - 0.5) * 14.0
        po = add_sphere(f"INK_Petal_{i}", 0.042, t2b(px, py, pz), petal_mat, col,
                        scale=(1.4, 0.35, 0.9), segs=6, rings=4, parent=root)
        try:
            po.visible_shadow = False
        except Exception:
            pass
        petals.append((po, px, py, pz, 0.28 + rng.random() * 0.25, rng.random() * math.tau))

    return {"root": root, "mists": mists, "far_lanterns": far_lanterns, "petals": petals}


# ---------- 360° 北欧极光水晶冰宫背景（1:1 复刻 auroraBackdrop.js + aurora_master_ref.jpg） ----------

def build_aurora_backdrop():
    """1:1 复刻北欧极光 360° 三层锐利切面峡湾雪峰（阳面霜白/阴面北极蓝岩 + 极光翡翠脊辉）与银白冰晶星尘。"""
    col = ensure_col("Backdrop_Aurora")
    root = bpy.data.objects.new("AUR_Backdrop_Root", None)
    col.objects.link(root)

    Y_SHIFT = 2.65
    ridge = lambda x: 1.0 - abs(math.sin(x))
    # 雄伟锐利北欧峡湾高耸雪峰（左右峰峦挺拔托起极光帘幕，中央留出优雅冰谷衬托水晶树）
    far_peak = lambda a: (0.44 + 0.56 * min(1.0, (abs(math.sin(a)) ** 0.78) * 1.35)) * (
        3.6 + 4.4 * (ridge(a * 3.0 + 0.55) ** 1.85) + 2.4 * (ridge(a * 7.0 - 0.7) ** 2.0) + 1.05 * (ridge(a * 13.0 + 1.0) ** 2.1)
    )
    mid_peak = lambda a: (0.46 + 0.54 * min(1.0, abs(math.sin(a)) * 1.25)) * (
        2.6 + 3.0 * (ridge(a * 4.0 + 1.5) ** 1.9) + 1.55 * (ridge(a * 9.0 + 0.35) ** 2.0) + 0.55 * math.cos(a * 17.0)
    )
    near_peak = lambda a: 1.75 + 1.95 * (ridge(a * 5.0 - 0.35) ** 1.95) + 0.85 * (ridge(a * 11.0 + 0.85) ** 2.0)

    sun_dir = Vector((-0.68, 0.52, 0.52)).normalized()
    bm = bmesh.new()
    cl = bm.loops.layers.color.new("Col")

    def add_fjord_ring(radius, segs, base_y, h_fn, snow_bias):
        bots, tops = [], []
        for i in range(segs + 1):
            a = (i / segs) * math.tau
            h = h_fn(a)
            sx, cz = math.sin(a), -math.cos(a)
            r_dep = (0.72 if i % 2 == 0 else -0.72) + math.sin(a * 11.0) * 0.45
            bots.append((t2b(sx * (radius + 2.0), base_y + Y_SHIFT, cz * (radius + 2.0)), a))
            tops.append((t2b(sx * (radius + r_dep), base_y + Y_SHIFT + h, cz * (radius + r_dep)), a))

        def shade_v(pt_b, nrm_t, h_norm, ang, jitter):
            lit = clamp(nrm_t.dot(sun_dir) * 0.5 + 0.5, 0.0, 1.0)
            snow_m = smoothstep(snow_bias - 0.20, snow_bias + 0.12, h_norm + (lit - 0.48) * 0.62 + (jitter - 0.5) * 0.12)
            rock = (0.012 * (0.45 + 0.72 * lit), 0.032 * (0.45 + 0.72 * lit), 0.068 * (0.45 + 0.72 * lit))
            snow = (0.42 * (0.64 + 0.48 * lit), 0.60 * (0.64 + 0.48 * lit), 0.78 * (0.64 + 0.48 * lit))
            c = [lerp(rock[k], snow[k], snow_m) for k in range(3)]
            aw = 0.5 + 0.5 * math.sin(ang * 3.0 + 0.8)
            aur_t = (lerp(0.06, 0.12, aw), lerp(0.76, 0.58, aw), lerp(0.46, 0.88, aw))
            boost = smoothstep(0.35, 1.0, h_norm) * snow_m * 0.28
            return (c[0] + aur_t[0] * boost, c[1] + aur_t[1] * boost, c[2] + aur_t[2] * boost)

        for i in range(segs):
            a0, ang0 = bots[i]
            a1, ang1 = bots[i + 1]
            b0, _ = tops[i]
            b1, _ = tops[i + 1]
            jitter = 0.5 + 0.5 * math.sin(i * 2.1)
            n_b = (b1 - a0).cross(b0 - a0)
            n_b = n_b.normalized() if n_b.length > 1e-6 else Vector((0, 1, 0))
            n_t = Vector((n_b.x, n_b.z, -n_b.y))
            ca0 = shade_v(a0, n_t, 0.0, ang0, jitter)
            ca1 = shade_v(a1, n_t, 0.0, ang1, jitter)
            cb0 = shade_v(b0, n_t, 1.0, ang0, jitter)
            cb1 = shade_v(b1, n_t, 1.0, ang1, jitter)
            _bm_add_colored_tri(bm, cl, a0, b1, b0, ca0, cb1, cb0)
            _bm_add_colored_tri(bm, cl, a0, a1, b1, ca0, ca1, cb1)

    add_fjord_ring(34.8, 156, -5.8, far_peak, 0.48)
    add_fjord_ring(31.6, 144, -5.8, mid_peak, 0.55)
    add_fjord_ring(28.8, 132, -5.8, near_peak, 0.62)

    fjord_mat = _make_vcol_horizon_mat("Film_AUR_Fjord360", (0.018, 0.048, 0.095), z_low=-5.6 + Y_SHIFT, z_high=-2.4 + Y_SHIFT)
    _finish_vcol_mesh("AUR_Fjord360", bm, fjord_mat, col, root)

    # 48 颗极光冰晶浮游星尘
    rng = random.Random(20261224)
    spark_mat = make_emission_mat("Film_AUR_Sparkle", (0.72, 0.96, 1.0), 4.5)
    sparkles = []
    for i in range(48):
        a = rng.random() * math.tau
        rad = 10.5 + rng.random() * 14.0
        y0 = 0.8 + rng.random() * 7.5
        so = add_sphere(f"AUR_Spark_{i}", 0.024 + rng.random() * 0.016,
                        t2b(math.cos(a) * rad, y0, math.sin(a) * rad), spark_mat, col, segs=6, rings=4, parent=root)
        try:
            so.visible_shadow = False
        except Exception:
            pass
        sparkles.append((so, math.cos(a) * rad, y0, math.sin(a) * rad, rng.random() * math.tau))

    return {"root": root, "sparkles": sparkles}


# ---------- 主题 4~6 冰湖专属特效（糖霜雪花 / 3D 游动锦鲤与涟漪 / 极光冰晶六角刻纹） ----------

def build_pond_fx_themes456():
    col = ensure_col("FX_PondThemes456")

    # 1. 糖果姜饼：冰下发光白/粉糖霜雪花与拉花漩涡
    cnd_grp = bpy.data.objects.new("CND_PondSwirl", None)
    cnd_grp.location = t2b(-3.05, 0.161, 2.05)
    col.objects.link(cnd_grp)
    cnd_w = make_emission_mat("Film_CND_PondSnow", (1.0, 0.97, 0.92), 4.2)
    cnd_p = make_emission_mat("Film_CND_PondPink", (1.0, 0.78, 0.88), 3.6)
    for fi, (cx, cz, rad) in enumerate([(0.28, 0.24, 0.26), (-0.56, -0.14, 0.22), (-0.12, -0.44, 0.18)]):
        for k in range(6):
            a = (k / 6.0) * math.tau
            ca, sa = math.cos(a), math.sin(a)
            add_tube_line(f"CND_Flake_{fi}_{k}", [t2b(cx, 0, cz), t2b(cx + ca * rad, 0, cz + sa * rad)],
                          0.008, cnd_w, col, parent=cnd_grp)
    sw_pts = [t2b(math.cos(t * math.pi * 2.4) * (0.14 + t * 0.72), 0.002,
                  math.sin(t * math.pi * 2.4) * (0.14 + t * 0.72) * 0.60) for t in [i / 28.0 for i in range(29)]]
    add_tube_line("CND_PondSpiral", sw_pts, 0.008, cnd_p, col, parent=cnd_grp)

    # 2. 水墨雪韵：青白同心水墨涟漪 + 三尾冰下灵动绕游 3D 发光朱金锦鲤
    ink_grp = bpy.data.objects.new("INK_PondKoiRipple", None)
    ink_grp.location = t2b(-3.05, 0.162, 2.05)
    col.objects.link(ink_grp)
    ink_ring_mat = make_emission_mat("Film_INK_Ripple", (0.76, 0.94, 0.90), 2.8)
    for ri, sc in enumerate([0.30, 0.54, 0.78, 0.96]):
        pts = [t2b(math.cos(i / 36.0 * math.tau) * sc, 0.0, math.sin(i / 36.0 * math.tau) * sc * 0.62) for i in range(36)]
        add_tube_line(f"INK_PondRing_{ri}", pts, 0.006, ink_ring_mat, col, closed=True, parent=ink_grp)

    koi_body_mat = make_emission_mat("Film_INK_KoiBody", (1.0, 0.44, 0.16), 3.6)
    koi_fin_mat = make_emission_mat("Film_INK_KoiFin", (1.0, 0.78, 0.36), 3.2)
    koi_list = []
    for ki, (rx, rz, spd, ph, sc) in enumerate([
        (0.72, 0.44, 0.48, 0.0, 1.15),
        (0.58, 0.34, -0.42, 2.2, 1.00),
        (0.80, 0.48, 0.36, 4.1, 0.95),
    ]):
        fg = bpy.data.objects.new(f"INK_Koi_{ki}", None)
        fg.scale = (sc, sc, sc)
        col.objects.link(fg)
        fg.parent = ink_grp
        # 鱼头朝向 Three.js +Z（即 Blender -Y）
        add_sphere(f"INK_KoiBody_{ki}", 0.058, (0, 0, 0), koi_body_mat, col, scale=(0.62, 2.25, 0.16), segs=10, rings=6, parent=fg)
        tail = add_cyl(f"INK_KoiTail_{ki}", 0.005, 0.055, 0.14, 4, (0, 0.14, 0), koi_fin_mat, col,
                       rot=(math.pi * 0.5, 0, 0), parent=fg)
        tail.scale = (1.0, 0.18, 1.0)
        koi_list.append({"obj": fg, "tail": tail, "rx": rx, "rz": rz, "speed": spd, "phase": ph})

    # 3. 北欧极光：六角冰晶雪花几何冰刻线
    aur_grp = bpy.data.objects.new("AUR_PondShimmer", None)
    aur_grp.location = t2b(-3.05, 0.162, 2.05)
    col.objects.link(aur_grp)
    aur_line_mat = make_emission_mat("Film_AUR_PondLine", (0.50, 0.94, 1.0), 4.6)
    for ri, sc in enumerate([0.34, 0.62, 0.88]):
        pts = [t2b(math.cos(i / 36.0 * math.tau) * sc, 0.0, math.sin(i / 36.0 * math.tau) * sc * 0.64) for i in range(36)]
        add_tube_line(f"AUR_PondRing_{ri}", pts, 0.007, aur_line_mat, col, closed=True, parent=aur_grp)
    for k in range(6):
        a = (k / 6.0) * math.tau
        add_tube_line(f"AUR_PondSpoke_{k}", [t2b(0, 0, 0), t2b(math.cos(a) * 0.78, 0, math.sin(a) * 0.78 * 0.64)],
                      0.007, aur_line_mat, col, parent=aur_grp)

    return {"cnd": cnd_grp, "ink": ink_grp, "koi": koi_list, "aur": aur_grp}


# ---------- 北欧极光全村建筑 Cycles 物理透明冰雕化控制器（1:1 复刻 aurora_master_ref.jpg） ----------

def create_aurora_ice_controller(base_objects, shared_mats):
    """
    在极光主题展开时，将基础纸艺建筑/木马/市集/滑冰小人/外围小松树/冰湖/书角金属平滑晶化为
    Cycles 物理半透明冰雕玻璃与拉丝铂银（完整保留暖光窗户与灯珠不透明高亮透射），退出时 100% 无损复原。
    """
    entries = []
    seen = set()
    skip_pat = re.compile(r"(WindowGlow|Bulb|Flame|Filament|Glow|AUR_|SP_|ZOD_|CND_|INK_|OakDesk|CloudSea|BookCover|TreeDark|TreeLight|TreeTrim)", re.I)

    def snap(mat, kind):
        if mat is None or not mat.use_nodes or mat.name in seen:
            return
        if skip_pat.search(mat.name):
            return
        bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
        if bsdf is None:
            return
        # 跳过本身带强自发光的暖光材质
        if "Emission Strength" in bsdf.inputs and bsdf.inputs["Emission Strength"].default_value > 0.6:
            return
        bc_in = bsdf.inputs.get("Base Color")
        if bc_in is None or bc_in.is_linked:
            return
        seen.add(mat.name)
        entries.append({
            "bsdf": bsdf,
            "kind": kind,
            "orig": {
                "color": tuple(bc_in.default_value[:3]),
                "rough": bsdf.inputs["Roughness"].default_value if "Roughness" in bsdf.inputs else 0.75,
                "metal": bsdf.inputs["Metallic"].default_value if "Metallic" in bsdf.inputs else 0.0,
                "trans": bsdf.inputs["Transmission Weight"].default_value if "Transmission Weight" in bsdf.inputs else 0.0,
                "coat": bsdf.inputs["Coat Weight"].default_value if "Coat Weight" in bsdf.inputs else 0.0,
                "em_col": tuple(bsdf.inputs["Emission Color"].default_value[:3]) if "Emission Color" in bsdf.inputs else (0.0, 0.0, 0.0),
                "em_str": bsdf.inputs["Emission Strength"].default_value if "Emission Strength" in bsdf.inputs else 0.0,
            },
        })

    def walk(obj, default_kind):
        if obj is None:
            return
        if obj.type == "MESH" and obj.data:
            for mat in obj.data.materials:
                if mat is None:
                    continue
                mn = mat.name
                if re.search(r"IcePond", mn, re.I):
                    snap(mat, "pondIce")
                elif re.search(r"Snow|Cotton", mn, re.I):
                    snap(mat, "frostSnow")
                elif re.search(r"Gold|Brass|Copper|Metal|Iron", mn, re.I):
                    snap(mat, "silverMetal")
                else:
                    snap(mat, default_kind)
        for ch in obj.children:
            walk(ch, default_kind)

    for obj, kind in base_objects:
        walk(obj, kind)
    for mat, kind in shared_mats:
        snap(mat, kind)

    last_p = [-1.0]

    def update(p_raw):
        p = clamp(p_raw, 0.0, 1.0)
        if abs(p - last_p[0]) < 1e-4:
            return
        last_p[0] = p
        for e in entries:
            bsdf = e["bsdf"]
            o = e["orig"]
            k = e["kind"]
            if p <= 0.005:
                set_bsdf(bsdf, "Base Color", (*o["color"], 1.0))
                set_bsdf(bsdf, "Roughness", o["rough"])
                set_bsdf(bsdf, "Metallic", o["metal"])
                set_bsdf(bsdf, "Transmission Weight", o["trans"])
                set_bsdf(bsdf, "Coat Weight", o["coat"])
                set_bsdf(bsdf, "Emission Color", (*o["em_col"], 1.0))
                set_bsdf(bsdf, "Emission Strength", o["em_str"])
                continue
            if k in ("iceBuilding", "icePine", "iceFigure"):
                tgt_c = (0.72, 0.90, 1.0) if k == "icePine" else (0.78, 0.92, 1.0)
                tgt_tr = 0.56 if k == "iceBuilding" else (0.50 if k == "icePine" else 0.44)
                c = lerp_vec(o["color"], tgt_c, p)
                set_bsdf(bsdf, "Base Color", (*c, 1.0))
                set_bsdf(bsdf, "Roughness", lerp(o["rough"], 0.07, p))
                set_bsdf(bsdf, "Metallic", lerp(o["metal"], 0.14, p))
                set_bsdf(bsdf, "Transmission Weight", lerp(o["trans"], tgt_tr, p))
                set_bsdf(bsdf, "Coat Weight", lerp(o["coat"], 0.88, p))
                set_bsdf(bsdf, "Emission Color", (*lerp_vec(o["em_col"], (0.34, 0.76, 0.98), p), 1.0))
                set_bsdf(bsdf, "Emission Strength", lerp(o["em_str"], 0.22, p))
            elif k == "frostSnow":
                c = lerp_vec(o["color"], (0.90, 0.96, 1.0), p)
                set_bsdf(bsdf, "Base Color", (*c, 1.0))
                set_bsdf(bsdf, "Roughness", lerp(o["rough"], 0.28, p))
                set_bsdf(bsdf, "Coat Weight", lerp(o["coat"], 0.45, p))
                set_bsdf(bsdf, "Emission Color", (*lerp_vec(o["em_col"], (0.38, 0.78, 1.0), p), 1.0))
                set_bsdf(bsdf, "Emission Strength", lerp(o["em_str"], 0.08, p))
            elif k == "pondIce":
                c = lerp_vec(o["color"], (0.48, 0.88, 1.0), p)
                set_bsdf(bsdf, "Base Color", (*c, 1.0))
                set_bsdf(bsdf, "Roughness", lerp(o["rough"], 0.06, p))
                set_bsdf(bsdf, "Emission Color", (*lerp_vec(o["em_col"], (0.24, 0.74, 0.96), p), 1.0))
                set_bsdf(bsdf, "Emission Strength", lerp(o["em_str"], 0.55, p))
            elif k == "silverMetal":
                c = lerp_vec(o["color"], (0.84, 0.90, 0.97), p)
                set_bsdf(bsdf, "Base Color", (*c, 1.0))
                set_bsdf(bsdf, "Roughness", lerp(o["rough"], 0.18, p))
                set_bsdf(bsdf, "Metallic", lerp(o["metal"], 0.92, p))
            elif k == "silverTimber":
                c = lerp_vec(o["color"], (0.48, 0.62, 0.76), p)
                set_bsdf(bsdf, "Base Color", (*c, 1.0))
                set_bsdf(bsdf, "Roughness", lerp(o["rough"], 0.26, p))
                set_bsdf(bsdf, "Metallic", lerp(o["metal"], 0.74, p))

    print(f"[极光冰雕化] 已注册 {len(entries)} 组基础材质参与物理冰晶玻璃变形")
    return update


def make_soft_smoke_mat(name="Film_Smoke"):
    """柔和半透明边缘羽化的蒸汽纸烟材质（Fresnel 渐隐避免硬球感）。"""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Base Color", (0.97, 0.94, 0.90, 1.0))
    set_bsdf(bsdf, "Roughness", 0.98)
    set_bsdf(bsdf, "Subsurface Weight", 0.5)
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.52
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs["From Min"].default_value = 0.0
    mr.inputs["From Max"].default_value = 0.85
    mr.inputs["To Min"].default_value = 0.42
    mr.inputs["To Max"].default_value = 0.0
    nt.links.new(lw.outputs["Facing"], mr.inputs["Value"])
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(mr.outputs["Result"], mix.inputs["Fac"])
    nt.links.new(tr.outputs["BSDF"], mix.inputs[1])
    nt.links.new(bsdf.outputs["BSDF"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


# ---------- 飘雪 & 柔雾烟囱纸烟 ----------

def build_snow_and_smoke():
    col = ensure_col("FX_SnowAndSmoke")
    rng = random.Random(2026)
    snow_mat = make_emission_mat("Film_Snowflake", (0.94, 0.97, 1.0), 1.45, alpha=0.68)
    flakes = []
    for i in range(160):
        x = (rng.random() - 0.5) * 22.0
        y = 0.5 + rng.random() * 10.5
        z = (rng.random() - 0.5) * 15.0
        r = 0.011 + rng.random() * 0.014
        f = add_sphere(f"Snow_{i}", r, t2b(x, y, z), snow_mat, col, segs=6, rings=5)
        flakes.append({"obj": f, "x": x, "y": y, "z": z, "sp": 0.42 + rng.random() * 0.50, "ph": rng.random() * math.tau})

    smoke_mat = make_soft_smoke_mat("Film_Smoke")
    puffs = []
    for i in range(12):
        p = add_sphere(f"TrainSmoke_{i}", 0.12, (0, 0, -50), smoke_mat, col, segs=12, rings=10)
        puffs.append({"obj": p, "phase": i / 12.0})
    return flakes, puffs


# ---------- 世界环境着色器（6 套 1:1 复刻的 360° 等距柱状贴图 + 无闪回顺序交叠 + Camera/GI 光路分离） ----------

def build_world():
    scene = bpy.context.scene
    world = bpy.data.worlds.new("ChristmasFilmWorld")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputWorld")
    tc = nt.nodes.new("ShaderNodeTexCoord")

    sky_files = [
        ("paper", "paper_sky_equirect.png"),
        ("sp",    "sp_sky_equirect.png"),
        ("zod",   "zod_sky_equirect.png"),
        ("cnd",   "cnd_sky_equirect.png"),
        ("ink",   "ink_sky_equirect.png"),
        ("aur",   "aur_sky_equirect.png"),
    ]
    envs = {}
    for key, fname in sky_files:
        env = nt.nodes.new("ShaderNodeTexEnvironment")
        env.image = load_tex_cached(fname)
        nt.links.new(tc.outputs["Generated"], env.inputs["Vector"])
        envs[key] = env

    # 顺序阶梯混合节点（v_steps[k] 表示已从主题 k 过渡至主题 k+1 及之后的累积进度，确保任意相邻 A->B 直切零闪回！）
    v_steps = {}
    cur_out = envs["paper"].outputs["Color"]
    for key in ("sp", "zod", "cnd", "ink", "aur"):
        vn = nt.nodes.new("ShaderNodeValue")
        vn.name = f"World_Step_{key}"
        v_steps[key] = vn
        mx = nt.nodes.new("ShaderNodeMix")
        mx.data_type = "RGBA"
        nt.links.new(vn.outputs["Value"], mx.inputs["Factor"])
        nt.links.new(cur_out, mx.inputs["A"])
        nt.links.new(envs[key].outputs["Color"], mx.inputs["B"])
        cur_out = mx.outputs["Result"]

    bg_cam = nt.nodes.new("ShaderNodeBackground")
    bg_cam.inputs["Strength"].default_value = 1.25
    nt.links.new(cur_out, bg_cam.inputs["Color"])

    bg_gi = nt.nodes.new("ShaderNodeBackground")
    bg_gi.inputs["Strength"].default_value = 0.50
    nt.links.new(cur_out, bg_gi.inputs["Color"])

    lp = nt.nodes.new("ShaderNodeLightPath")
    mix_sh = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(lp.outputs["Is Camera Ray"], mix_sh.inputs["Fac"])
    nt.links.new(bg_gi.outputs["Background"], mix_sh.inputs[1])
    nt.links.new(bg_cam.outputs["Background"], mix_sh.inputs[2])
    nt.links.new(mix_sh.outputs["Shader"], out.inputs["Surface"])

    return {"steps": v_steps, "bg_cam": bg_cam, "bg_gi": bg_gi}


# ---------- 电影级灯光组与合成器泛光 ----------

def build_lights():
    col = ensure_col("Layer_Lights")

    def add_area(name, loc_t, target_t, energy, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = t2b(*loc_t)
        lo.rotation_euler = (t2b(*target_t) - lo.location).to_track_quat("-Z", "Y").to_euler()
        col.objects.link(lo)
        return ld, lo

    def add_point(name, loc_t, energy, radius, color):
        ld = bpy.data.lights.new(name, type="POINT")
        ld.energy = energy
        ld.shadow_soft_size = radius
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = t2b(*loc_t)
        col.objects.link(lo)
        return ld, lo

    key_l, key_o = add_area("KeyLight", (11.5, 11.2, 10.5), (0, 1.2, 0), 1650.0, 7.5, (1.0, 0.84, 0.64))
    rim_l, rim_o = add_area("RimLight", (-11.0, 8.2, -9.5), (0, 1.6, 0), 920.0, 8.0, (0.62, 0.78, 1.0))
    fill_l, fill_o = add_area("FillLight", (-9.5, 6.8, 10.5), (0, 1.2, 0), 420.0, 9.0, (0.76, 0.86, 1.0))
    tree_top_l, _ = add_point("TreeStarLight", (0, 4.45, -0.35), 220.0, 0.55, (1.0, 0.80, 0.42))
    tree_mid_l, _ = add_point("TreeBodyLight", (0, 2.35, 1.25), 140.0, 0.85, (1.0, 0.72, 0.34))
    market_l, _ = add_point("MarketGlow", (3.42, 1.55, 2.24), 120.0, 0.65, (1.0, 0.74, 0.36))
    cottage_l, _ = add_point("CottagePorchGlow", (4.48, 1.05, -2.85), 95.0, 0.45, (1.0, 0.68, 0.28))
    pond_l, _ = add_point("PondRimGlow", (-3.05, 1.25, 2.05), 55.0, 0.85, (0.68, 0.86, 1.0))

    # 随火车运动的真实前照聚光灯
    sp_d = bpy.data.lights.new("TrainHeadSpot", type="SPOT")
    sp_d.energy = 260.0
    sp_d.color = (1.0, 0.85, 0.52)
    sp_d.spot_size = math.radians(52)
    sp_d.spot_blend = 0.62
    sp_d.shadow_soft_size = 0.14
    sp_o = bpy.data.objects.new("TrainHeadSpot", sp_d)
    col.objects.link(sp_o)

    return {
        "key": key_l, "rim": rim_l, "fill": fill_l,
        "tree_top": tree_top_l, "tree_mid": tree_mid_l,
        "market": market_l, "cottage": cottage_l, "pond": pond_l,
        "head_spot": sp_d, "head_spot_obj": sp_o,
    }


def setup_compositor(scene):
    """兼容 Blender 5.2 新版 compositing_node_group 与旧版 node_tree 的电影级轻微 Glare 泛光。"""
    try:
        if hasattr(scene, "compositing_node_group"):
            ng = bpy.data.node_groups.new("FilmCompositor", "CompositorNodeTree")
            scene.compositing_node_group = ng
            ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
            rl = ng.nodes.new("CompositorNodeRLayers")
            glare = ng.nodes.new("CompositorNodeGlare")
            try:
                glare.glare_type = "FOG_GLOW"
                glare.quality = "HIGH"
                glare.threshold = 1.65
                glare.mix = -0.35
                glare.size = 7
            except Exception:
                for inp_name, val in [("Type", "Fog Glow"), ("Threshold", 1.65), ("Strength", 0.35), ("Size", 0.65)]:
                    if inp_name in glare.inputs:
                        try:
                            glare.inputs[inp_name].default_value = val
                        except Exception:
                            pass
            out = ng.nodes.new("NodeGroupOutput")
            ng.links.new(rl.outputs["Image"], glare.inputs["Image"])
            ng.links.new(glare.outputs["Image"], out.inputs["Image"])
        else:
            scene.use_nodes = True
            nt = scene.node_tree
            nt.nodes.clear()
            rl = nt.nodes.new("CompositorNodeRLayers")
            glare = nt.nodes.new("CompositorNodeGlare")
            glare.glare_type = "FOG_GLOW"
            glare.quality = "HIGH"
            glare.threshold = 1.65
            glare.mix = -0.35
            glare.size = 7
            comp = nt.nodes.new("CompositorNodeComposite")
            nt.links.new(rl.outputs["Image"], glare.inputs["Image"])
            nt.links.new(glare.outputs["Image"], comp.inputs["Image"])
        print("[合成器] 已启用轻微 Fog Glow 电影泛光")
    except Exception as exc:
        print(f"[合成器] 跳过泛光节点（保持直出 AgX）: {exc}")


def configure_cycles(scene, res_x=2560, res_y=1440, samples=32):
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.refresh_devices()
    used_gpu = False
    for dev_type in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = dev_type
            devs = [d for d in prefs.devices if d.type == dev_type]
            if devs:
                for d in prefs.devices:
                    d.use = (d.type == dev_type)
                scene.cycles.device = "GPU"
                used_gpu = True
                print(f"[Cycles] 已启用 {dev_type}: {[d.name for d in devs]}")
                break
        except Exception:
            continue
    if not used_gpu:
        scene.cycles.device = "CPU"
        print("[Cycles] 回退 CPU 渲染")

    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.024
    scene.cycles.use_denoising = True
    try:
        scene.cycles.denoiser = "OPTIX" if used_gpu else "OPENIMAGEDENOISE"
    except Exception:
        pass
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 6
    scene.cycles.transparent_max_bounces = 16
    scene.cycles.sample_clamp_indirect = 8.0
    # 持久化显存数据：静态几何与 4K 贴图常驻 RTX 5070 Ti 16GB 显存，大幅缩短逐帧 BVH 重建耗时
    scene.render.use_persistent_data = True

    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    scene.render.resolution_percentage = 100
    scene.render.fps = FPS
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.compression = 0  # 零 CPU 压缩开销，加速逐帧落盘
    try:
        scene.render.compositor_device = "GPU"
    except Exception:
        pass

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scene.view_settings.exposure = 0.15


# ---------- 完整六主题装配 ----------

def _clone_macaron_balloon_recolored(src_pink, name, shell_rgb, target_col):
    """基于正宗扁圆马卡龙气球 CND_Balloon_Pink 克隆并替换上下饼壳/裙边为指定马卡龙配色。"""
    root_copy, _ = clone_hierarchy(src_pink, name, target_col)
    shell_mat = make_mat(f"Film_Macaron_{name}", shell_rgb, roughness=0.42, sss=0.26, coat=0.28, coat_rough=0.20)
    def walk_recolor(obj):
        if obj.type == "MESH" and obj.data and any(k in obj.name for k in ("Shell", "Ruffle")):
            obj.data = obj.data.copy()
            obj.data.materials.clear()
            obj.data.materials.append(shell_mat)
        for ch in obj.children:
            walk_recolor(ch)
    walk_recolor(root_copy)
    return root_copy


def assemble_full_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0

    mats = {
        "oak": make_oak_desk_mat(),
        "book_cover": make_mat("Film_BookCover", (0.09, 0.24, 0.17), roughness=0.68, coat=0.14),
        "gold": make_mat("Film_GoldFoil", (0.88, 0.68, 0.28), roughness=0.22, metallic=0.96, coat=0.35),
        "gold_glow": make_mat("Film_GoldGlow", (0.98, 0.80, 0.36), roughness=0.18, metallic=0.92,
                              emission=(1.0, 0.78, 0.32), emission_strength=3.2),
        "brass": make_mat("Film_Brass", (0.76, 0.56, 0.24), roughness=0.28, metallic=0.92),
        "iron": make_mat("Film_Iron", (0.14, 0.14, 0.16), roughness=0.42, metallic=0.84),
        "scissor_blue": make_mat("Film_ScissorBlue", (0.18, 0.42, 0.68), roughness=0.38, coat=0.45),
        "kraft": make_mat("Film_Kraft", (0.64, 0.48, 0.32), roughness=0.86, sss=0.06),
        "crimson": make_mat("Film_Crimson", (0.58, 0.14, 0.12), roughness=0.78, sss=0.12),
        "crimson_gloss": make_mat("Film_CrimsonGloss", (0.66, 0.11, 0.10), roughness=0.20, metallic=0.28, coat=0.78),
        "wood_light": make_mat("Film_WoodLight", (0.72, 0.56, 0.38), roughness=0.76),
        "bark": make_mat("Film_Bark", (0.24, 0.15, 0.095), roughness=0.88),
        "snow": make_snow_paper_mat("Film_Snow"),
        "snow_page": make_snow_paper_mat("Film_SnowPage", (0.93, 0.92, 0.90, 1.0)),
        "page_edge": make_page_edge_mat(),
        "cotton": make_mat("Film_Cotton", (0.95, 0.93, 0.89), roughness=0.95, sss=0.38),
        "plaza_stone": make_mat("Film_PlazaStone", (0.72, 0.68, 0.62), roughness=0.82),
        "stone_plinth": make_mat("Film_StonePlinth", (0.54, 0.51, 0.48), roughness=0.86),
        "courtyard": make_mat("Film_Courtyard", (0.58, 0.55, 0.51), roughness=0.84),
        "path_a": make_mat("Film_PathA", (0.62, 0.56, 0.48), roughness=0.88),
        "path_b": make_mat("Film_PathB", (0.52, 0.46, 0.39), roughness=0.90),
        "felt_green": make_mat("Film_FeltGreen", (0.075, 0.25, 0.145), roughness=0.88, sss=0.14),
        "felt_green_light": make_mat("Film_FeltGreenLight", (0.125, 0.34, 0.195), roughness=0.86, sss=0.14),
        "tree_dark": make_mat("Film_TreeDark", (0.065, 0.24, 0.135), roughness=0.86, sss=0.14),
        "tree_light": make_mat("Film_TreeLight", (0.115, 0.33, 0.185), roughness=0.86, sss=0.14),
        "tree_trim": make_mat("Film_TreeTrim", (0.95, 0.93, 0.89), roughness=0.84, metallic=0.0, sss=0.18),
        "carrot": make_mat("Film_Carrot", (0.85, 0.38, 0.12), roughness=0.72),
    }

    total_track_len, track_sample = build_track_lut()
    desk_refs = build_desk_and_book(mats)
    build_track(track_sample, mats)

    # 导入全部六套 .blend 资产与全主题金线灯带
    hero_roots, hero_col = append_roots_from_blend(
        os.path.join(SCRIPT_DIR, "christmas_hero_assets.blend"), "Hero_Assets",
        exclude_names=("Studio_Floor", "Tree_Root", "Key", "Fill", "Rim"),
    )
    sp_roots, sp_col = append_roots_from_blend(
        os.path.join(SCRIPT_DIR, "steampunk_assets.blend"), "SP_Assets",
        exclude_names=("SP_Studio_Floor", "SPPreviewCam", "Key", "Fill", "Rim"),
    )
    zod_roots, zod_col = append_roots_from_blend(
        os.path.join(SCRIPT_DIR, "constellation_assets.blend"), "ZOD_Assets",
        exclude_names=("ZOD_Studio_Floor", "ZODPreviewCam", "Key", "Fill", "Rim"),
    )
    cnd_roots, cnd_col = append_roots_from_blend(
        os.path.join(SCRIPT_DIR, "candyland_assets.blend"), "CND_Assets",
        exclude_names=("CND_Studio_Floor", "CNDPreviewCam", "Key", "Fill", "Rim",
                       "CND_Balloon_Mint", "CND_Balloon_Lemon"),
    )
    ink_roots, ink_col = append_roots_from_blend(
        os.path.join(SCRIPT_DIR, "inkwinter_assets.blend"), "INK_Assets",
        exclude_names=("INK_Studio_Floor", "INKPreviewCam", "Key", "Fill", "Rim"),
    )
    aur_roots, aur_col = append_roots_from_blend(
        os.path.join(SCRIPT_DIR, "aurora_assets.blend"), "AUR_Assets",
        exclude_names=("AUR_Studio_Floor", "AURPreviewCam", "Key", "Fill", "Rim"),
    )
    garland_root = import_garlands_from_glb()
    emissive_mats = upgrade_appended_materials()

    # 隐藏未直接摆放的原件模板
    for src_name in (
        "Prop_Bench", "Prop_Lamp", "Prop_Gift_0", "Prop_Gift_1", "Prop_Gift_2",
        "Cottage_Root", "Market_Villager_0", "Market_Villager_1", "Market_Villager_2",
        "SP_Cottage_Wall_A", "SP_Cottage_Wall_B", "SP_Cottage_Wall_C",
        "SP_Cottage_Roof_A", "SP_Cottage_Roof_B", "SP_Cottage_Roof_C",
        "SP_Market_GearPole", "SP_GroundGear_M", "SP_GroundGear_S",
        "ZOD_Cottage_Wall_A", "ZOD_Cottage_Wall_B", "ZOD_Cottage_Wall_C",
        "ZOD_Cottage_Roof_A", "ZOD_Cottage_Roof_B", "ZOD_Cottage_Roof_C",
        "ZOD_Market_StarPole",
        "CND_Cottage_Wall_A", "CND_Cottage_Wall_B", "CND_Cottage_Wall_C",
        "CND_Cottage_Roof_A", "CND_Cottage_Roof_B", "CND_Cottage_Roof_C",
        "CND_Market_CandyPole",
        "INK_Cottage_Wall_A", "INK_Cottage_Wall_B", "INK_Cottage_Wall_C",
        "INK_Cottage_Roof_A", "INK_Cottage_Roof_B", "INK_Cottage_Roof_C",
        "INK_Market_LanternPole",
        "AUR_Cottage_Wall_A", "AUR_Cottage_Wall_B", "AUR_Cottage_Wall_C",
        "AUR_Cottage_Roof_A", "AUR_Cottage_Roof_B", "AUR_Cottage_Roof_C",
        "AUR_Market_CrystalPole",
    ):
        for d in (hero_roots, sp_roots, zod_roots, cnd_roots, ink_roots, aur_roots):
            if src_name in d:
                set_vis_recursive(d[src_name], False)

    # 1. 冰湖与滑冰小人
    pond = hero_roots["Pond_Base"]
    pond.location = t2b(-3.05, 0.02, 2.05)
    p_bench, _ = clone_hierarchy(hero_roots["Prop_Bench"], "PondBench", hero_col, parent=pond)
    p_bench.location = t2b(-0.35, 0.14, 1.48)
    p_bench.rotation_euler = (0, 0, math.pi)
    for idx, (lx, lz) in enumerate([(1.92, -0.58), (-1.95, -0.45)]):
        lp, _ = clone_hierarchy(hero_roots["Prop_Lamp"], f"PondLamp_{idx}", hero_col, parent=pond)
        lp.location = t2b(lx, 0.12, lz)

    skaters = []
    for idx, (off, rx, rz) in enumerate([(0.0, 1.18, 0.74), (math.tau / 3.0, 1.12, 0.70), (2.0 * math.tau / 3.0, 1.06, 0.66)]):
        sk = hero_roots[f"Skater_{idx}"]
        skaters.append({"obj": sk, "off": off, "rx": rx, "rz": rz})

    # 2. 4 栋暖心小屋 + 五大扩展主题差分化套件 + 收集纸艺屋顶外壳（供水墨飞檐零穿模收隐）
    cottage_specs = [
        (-1.85, -4.08, 0.16, 0.78, "A"),
        (-6.35, -2.35, 0.90, 0.72, "B"),
        (1.85, -4.08, -0.16, 0.78, "C"),
        (4.48, -3.85, -0.32, 0.82, "A"),
    ]
    roof_shell_pat = re.compile(r"Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$")
    cottage_roots, paper_roof_shells = [], []
    sp_cottage_kits, zod_cottage_kits = [], []
    cnd_cottage_kits, ink_cottage_kits, aur_cottage_kits = [], [], []
    cnd_pinwheels, ink_vanes = [], []

    for idx, (cx, cz, ry, sc, var) in enumerate(cottage_specs):
        cg, cmap = clone_hierarchy(hero_roots["Cottage_Root"], f"Cottage_{idx}", hero_col)
        cg.location = t2b(cx, 0.02, cz)
        cg.rotation_euler = (0, 0, ry)
        cg.scale = (sc, sc, sc)
        cottage_roots.append(cg)

        roof_pivot = cmap.get("Cottage_RoofPivot")
        if roof_pivot is not None:
            roof_pivot.rotation_euler = (0.0, 0.0, 0.0)
        roof_par = cmap.get("Cottage_RoofLocal") or roof_pivot or cg

        for orig_name, cloned_obj in cmap.items():
            if roof_shell_pat.search(orig_name):
                paper_roof_shells.append(cloned_obj)

        sw, _ = clone_hierarchy(sp_roots[f"SP_Cottage_Wall_{var}"], f"SP_CW_{idx}", sp_col, parent=cg)
        sr, _ = clone_hierarchy(sp_roots[f"SP_Cottage_Roof_{var}"], f"SP_CR_{idx}", sp_col, parent=roof_par)
        sp_cottage_kits.extend([sw, sr])

        zw, _ = clone_hierarchy(zod_roots[f"ZOD_Cottage_Wall_{var}"], f"ZOD_CW_{idx}", zod_col, parent=cg)
        zr, _ = clone_hierarchy(zod_roots[f"ZOD_Cottage_Roof_{var}"], f"ZOD_CR_{idx}", zod_col, parent=roof_par)
        zod_cottage_kits.extend([zw, zr])

        cw, _ = clone_hierarchy(cnd_roots[f"CND_Cottage_Wall_{var}"], f"CND_CW_{idx}", cnd_col, parent=cg)
        cr, cr_map = clone_hierarchy(cnd_roots[f"CND_Cottage_Roof_{var}"], f"CND_CR_{idx}", cnd_col, parent=roof_par)
        cnd_cottage_kits.extend([cw, cr])
        if "CND_CotB_Pinwheel" in cr_map:
            cnd_pinwheels.append(cr_map["CND_CotB_Pinwheel"])

        iw, _ = clone_hierarchy(ink_roots[f"INK_Cottage_Wall_{var}"], f"INK_CW_{idx}", ink_col, parent=cg)
        ir, ir_map = clone_hierarchy(ink_roots[f"INK_Cottage_Roof_{var}"], f"INK_CR_{idx}", ink_col, parent=roof_par)
        ink_cottage_kits.extend([iw, ir])
        if "INK_CotB_CloudVane" in ir_map:
            ink_vanes.append(ir_map["INK_CotB_CloudVane"])

        aw, _ = clone_hierarchy(aur_roots[f"AUR_Cottage_Wall_{var}"], f"AUR_CW_{idx}", aur_col, parent=cg)
        ar, _ = clone_hierarchy(aur_roots[f"AUR_Cottage_Roof_{var}"], f"AUR_CR_{idx}", aur_col, parent=roof_par)
        aur_cottage_kits.extend([aw, ar])

    # 3. 冬日市集 U 型庭院 + 灯串 + 5 村民 + 六套灯柱
    market_col = ensure_col("Layer_Market")
    market_root = bpy.data.objects.new("Market_Root", None)
    market_root.location = t2b(3.42, 0.02, 2.24)
    market_col.objects.link(market_root)
    add_box("Market_Courtyard", (3.48, 2.70, 0.012), t2b(0, 0.006, 0.04), mats["courtyard"], market_col, parent=market_root)
    market_stalls = []
    for node, sx, sz, ry in [
        ("Market_Stall_Cocoa", -0.82, -0.78, 0.16),
        ("Market_Stall_Bakery", 0.84, -0.78, -0.16),
        ("Market_Stall_Gifts", -1.04, 0.34, 0.52),
        ("Market_Stall_Florist", 1.06, 0.34, -0.52),
    ]:
        st = hero_roots[node]
        st.parent = market_root
        st.location = t2b(sx, 0, sz)
        st.rotation_euler = (0, 0, ry)
        st.scale = (0.65, 0.65, 0.65)
        market_stalls.append(st)

    pole_coords = [(-1.56, 0.56), (-1.30, -1.08), (1.32, -1.08), (1.56, 0.56)]
    wood_poles, sp_poles, zod_poles = [], [], []
    cnd_poles, ink_poles, aur_poles = [], [], []
    bulb_mat = make_emission_mat("Film_MarketBulb", (1.0, 0.78, 0.38), 9.0)
    bunting_mats = [mats["crimson"], mats["gold"], mats["felt_green"], mats["snow"]]
    for idx, (px, pz) in enumerate(pole_coords):
        wp = add_cyl(f"Market_WoodPole_{idx}", 0.024, 0.028, 1.05, 8, t2b(px, 0.525, pz), mats["bark"], market_col, parent=market_root)
        wood_poles.append(wp)

        sp_p, _ = clone_hierarchy(sp_roots["SP_Market_GearPole"], f"SP_MP_{idx}", sp_col, parent=market_root)
        sp_p.location = t2b(px, 0, pz)
        sp_p.rotation_euler = (0, 0, 0.25 if px < 0 else -0.25)
        sp_poles.append(sp_p)

        z_p, _ = clone_hierarchy(zod_roots["ZOD_Market_StarPole"], f"ZOD_MP_{idx}", zod_col, parent=market_root)
        z_p.location = t2b(px, 0, pz)
        z_p.rotation_euler = (0, 0, 0.25 if px < 0 else -0.25)
        zod_poles.append(z_p)

        c_p, _ = clone_hierarchy(cnd_roots["CND_Market_CandyPole"], f"CND_MP_{idx}", cnd_col, parent=market_root)
        c_p.location = t2b(px, 0, pz)
        c_p.rotation_euler = (0, 0, 0.35 if px < 0 else math.pi - 0.35)
        cnd_poles.append(c_p)

        i_p, _ = clone_hierarchy(ink_roots["INK_Market_LanternPole"], f"INK_MP_{idx}", ink_col, parent=market_root)
        i_p.location = t2b(px, 0, pz)
        i_p.rotation_euler = (0, 0, 0.32 if px < 0 else math.pi - 0.32)
        ink_poles.append(i_p)

        a_p, _ = clone_hierarchy(aur_roots["AUR_Market_CrystalPole"], f"AUR_MP_{idx}", aur_col, parent=market_root)
        a_p.location = t2b(px, 0, pz)
        a_p.rotation_euler = (0, 0, 0.25 if px < 0 else -0.25)
        aur_poles.append(a_p)

    for s in range(3):
        p0 = Vector((pole_coords[s][0], 1.02, pole_coords[s][1]))
        p2 = Vector((pole_coords[s + 1][0], 1.02, pole_coords[s + 1][1]))
        p1 = Vector(((p0.x + p2.x) * 0.5, 0.84, (p0.z + p2.z) * 0.5))
        pts = [t2b(*((1 - t) ** 2 * p0 + 2 * (1 - t) * t * p1 + t ** 2 * p2)) for t in [k / 14.0 for k in range(15)]]
        add_tube_line(f"Market_Cord_{s}", pts, 0.008, mats["bark"], market_col, parent=market_root)
        for i in range(1, 6):
            t = i / 6.0
            pm = (1 - t) ** 2 * p0 + 2 * (1 - t) * t * p1 + t ** 2 * p2
            add_cyl(f"Market_Flag_{s}_{i}", 0.005, 0.052, 0.11, 3, t2b(pm.x, pm.y - 0.05, pm.z),
                    bunting_mats[(i + s) % 4], market_col, rot=(math.pi, 0, 0), parent=market_root)
            if i % 2 == 1:
                add_sphere(f"Market_Bulb_{s}_{i}", 0.028, t2b(pm.x, pm.y - 0.015, pm.z), bulb_mat, market_col,
                           segs=8, rings=6, parent=market_root)

    villagers = []
    for idx, (vx, vz, ry) in enumerate([
        (-0.56, -0.24, math.pi + 0.2), (0.54, -0.26, math.pi - 0.25),
        (-0.58, 0.64, -1.1), (0.62, 0.60, 1.1), (0.02, 0.26, 2.9),
    ]):
        v, _ = clone_hierarchy(hero_roots[f"Market_Villager_{idx % 3}"], f"Villager_{idx}", market_col, parent=market_root)
        v.location = t2b(vx, 0.01, vz)
        v.rotation_euler = (0, 0, ry)
        villagers.append(v)

    # 4. 旋转木马（收集原纸艺伞顶节点以便四大定制华盖零穿模替换）& 六套风车
    carousel = hero_roots["Carousel_Root"]
    carousel.location = t2b(-4.15, 0.02, -4.08)
    carousel.scale = (0.65, 0.65, 0.65)
    carousel_deck = bpy.data.objects.get("Carousel_Deck")
    canopy_pat = re.compile(r"^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$")
    paper_canopy_nodes = [ch for ch in (carousel_deck.children if carousel_deck else []) if canopy_pat.match(ch.name)]

    sp_car_kit = sp_roots["SP_Carousel_GearKit"]
    sp_car_kit.parent = carousel
    sp_car_kit.location = (0, 0, 0)

    def _mount_carousel_kit(roots_d, prefix):
        kit = roots_d[f"{prefix}_Carousel_Kit"]
        kit.parent = carousel
        kit.location = (0, 0, 0)
        canopy = roots_d[f"{prefix}_Carousel_Canopy"]
        canopy.parent = carousel_deck if carousel_deck else carousel
        canopy.location = (0, 0, 0)
        return kit, canopy

    zod_car_kit, zod_car_canopy = _mount_carousel_kit(zod_roots, "ZOD")
    cnd_car_kit, cnd_car_canopy = _mount_carousel_kit(cnd_roots, "CND")
    ink_car_kit, ink_car_canopy = _mount_carousel_kit(ink_roots, "INK")
    aur_car_kit, aur_car_canopy = _mount_carousel_kit(aur_roots, "AUR")

    windmills = {}
    for wkey, wobj in [
        ("paper", hero_roots["Windmill_Root"]),
        ("sp", sp_roots["SP_Windmill_Root"]),
        ("zod", zod_roots["ZOD_Windmill_Root"]),
        ("cnd", cnd_roots["CND_Windmill_Root"]),
        ("ink", ink_roots["INK_Windmill_Root"]),
        ("aur", aur_roots["AUR_Windmill_Root"]),
    ]:
        wobj.location = t2b(6.55, 0.02, -3.95)
        wobj.rotation_euler = (0, 0, -0.65)
        wobj.scale = (0.76, 0.76, 0.76)
        windmills[wkey] = wobj

    # 5. 中央广场 & 7 层手风琴树 + 五大扩展主题树座/树身/树顶
    tree_refs = build_plaza_and_tree(mats, hero_roots, garland_root)
    sp_plaza_l = sp_roots["SP_TreePlaza_Left"]
    sp_plaza_r = sp_roots["SP_TreePlaza_Right"]
    sp_plaza_l.location = t2b(0, 0, -0.35)
    sp_plaza_r.location = t2b(0, 0, -0.35)
    sp_collar = sp_roots["SP_TreeCollar_Root"]
    sp_collar.parent = tree_refs["tree_spin"]
    sp_collar.location = (0, 0, 0)
    sp_orrery = sp_roots["SP_Orrery_Root"]
    sp_orrery.parent = tree_refs["tree_spin"]
    sp_orrery.location = (0, 0, 3.98)
    sp_orrery.scale = (1.12, 1.12, 1.12)

    def _mount_tree_suite(roots_d, prefix, top_name, top_scale):
        pl = roots_d[f"{prefix}_TreePlaza_Left"]
        pr = roots_d[f"{prefix}_TreePlaza_Right"]
        pl.location = t2b(0, 0, -0.35)
        pr.location = t2b(0, 0, -0.35)
        sp_r = roots_d[f"{prefix}_TreeSpiral_Root"]
        sp_r.parent = tree_refs["tree_spin"]
        sp_r.location = (0, 0, 0)
        tp = roots_d[top_name]
        tp.parent = tree_refs["tree_spin"]
        tp.location = (0, 0, 4.02)
        tp.scale = (top_scale, top_scale, top_scale)
        return pl, pr, sp_r, tp

    zod_plaza_l, zod_plaza_r, zod_spiral, zod_topper = _mount_tree_suite(zod_roots, "ZOD", "ZOD_StarTopper_Root", 1.08)
    cnd_plaza_l, cnd_plaza_r, cnd_spiral, cnd_topper = _mount_tree_suite(cnd_roots, "CND", "CND_CandyTopper_Root", 1.06)
    ink_plaza_l, ink_plaza_r, ink_spiral, ink_topper = _mount_tree_suite(ink_roots, "INK", "INK_LanternTopper_Root", 1.06)
    aur_plaza_l, aur_plaza_r, aur_spiral, aur_topper = _mount_tree_suite(aur_roots, "AUR", "AUR_CrystalTopper_Root", 1.06)

    # 6. 各主题专属地标（朋克拱桥/地齿轮、星辰飞马、姜饼胡桃夹子守卫、丹顶仙鹤、极光冰湖水晶拱门）
    sp_bridge = sp_roots["SP_PondBridge_Root"]
    sp_bridge.location = t2b(-4.08, 0.04, 0.88)
    sp_bridge.rotation_euler = (0, 0, 0.52)
    sp_bridge.scale = (0.92, 0.92, 0.92)

    sp_ground_gears = []
    for idx, (gx, gz, gn, sc, speed) in enumerate([
        (-1.42, 0.96, "SP_GroundGear_M", 0.72, 0.42),
        (-1.08, 1.18, "SP_GroundGear_S", 0.70, -0.66),
        (1.46, 1.12, "SP_GroundGear_M", 0.72, -0.44),
        (1.80, 0.86, "SP_GroundGear_S", 0.68, 0.68),
    ]):
        gg, _ = clone_hierarchy(sp_roots[gn], f"SP_GG_{idx}", sp_col)
        gg.location = t2b(gx, 0.014, gz)
        gg.scale = (sc, sc, sc)
        sp_ground_gears.append((gg, sc, speed))

    pegasus = zod_roots["ZOD_Pegasus_Root"]
    pegasus.location = t2b(-4.8, 0.02, -2.3)
    pegasus.rotation_euler = (0, 0, 0.72)
    pegasus.scale = (1.32, 1.32, 1.32)

    gingy = cnd_roots["CND_Gingerbread_Root"]
    gingy.location = t2b(-4.8, 0.02, -2.3)
    gingy.rotation_euler = (0, 0, 0.68)
    gingy.scale = (1.36, 1.36, 1.36)

    crane = ink_roots["INK_Crane_Root"]
    crane.location = t2b(-4.8, 0.02, -2.3)
    crane.rotation_euler = (0, 0, 0.72)
    crane.scale = (1.36, 1.36, 1.36)

    # 极光冰湖雕花水晶拱门（严格贴合弧形石砖小路样条 t=0.86，与道路切线 100% 垂直对齐！）
    aur_pond_arch = aur_roots["AUR_PondArch_Root"]
    pond_path_pts = [(-1.92, 0.014, -0.18), (-2.35, 0.014, -0.12), (-2.80, 0.014, 0.22), (-3.04, 0.014, 0.82)]
    arch_p0 = catmull_rom_point(pond_path_pts, 0.86, closed=False)
    arch_p1 = catmull_rom_point(pond_path_pts, 0.90, closed=False)
    arch_tan = (arch_p1 - arch_p0).normalized()
    aur_pond_arch.location = t2b(arch_p0.x, 0.02, arch_p0.z)
    aur_pond_arch.rotation_euler = (0, 0, math.atan2(arch_tan.x, arch_tan.z))
    aur_pond_arch.scale = (0.56, 0.56, 0.56)

    # 7. 空中编队（朋克飞艇/热气球/机械鸟 + 糖果 5 只正宗扁圆马卡龙热气球 + 水墨 3 盏立体孔明灯）
    airship = sp_roots["SP_Airship_Root"]
    airship.location = t2b(3.2, 6.25, -3.55)
    airship.rotation_euler = (0, 0, -0.58)
    airship.scale = (1.06, 1.06, 1.06)

    balloons = [
        (sp_roots["SP_Balloon_Teal"], Vector((-7.35, 4.75, -4.35)), 0.96, 0.0),
        (sp_roots["SP_Balloon_Red"], Vector((-5.35, 5.85, -4.65)), 1.22, 1.9),
        (sp_roots["SP_Balloon_Purple"], Vector((7.15, 5.00, -3.45)), 1.10, 3.4),
    ]
    for b_obj, b_pos, b_s, _ in balloons:
        b_obj.location = t2b(*b_pos)
        b_obj.scale = (b_s, b_s, b_s)

    bird_0 = sp_roots["SP_MechBird_Root"]
    bird_1, b1_map = clone_hierarchy(bird_0, "SP_Bird2", sp_col)
    birds = [
        {"obj": bird_0, "pos": Vector((-2.85, 6.05, -2.55)), "ry": 0.68, "s": 1.02, "ph": 0.2,
         "wL": bpy.data.objects.get("SP_Bird_WingL"), "wR": bpy.data.objects.get("SP_Bird_WingR")},
        {"obj": bird_1, "pos": Vector((5.45, 5.85, -3.20)), "ry": -0.78, "s": 0.86, "ph": 2.4,
         "wL": b1_map.get("SP_Bird_WingL"), "wR": b1_map.get("SP_Bird_WingR")},
    ]

    # 五只扁圆法式马卡龙热气球（基于 CND_Balloon_Pink 克隆调色，五色粉彩齐聚）
    cnd_pink = cnd_roots["CND_Balloon_Pink"]
    cnd_balloons = [
        (cnd_pink, Vector((-3.9, 5.2, -3.4)), 0.86, 0.20, 1.00, 0.4),
        (_clone_macaron_balloon_recolored(cnd_pink, "Mint", (0.42, 0.82, 0.70), cnd_col), Vector((-6.0, 5.8, -4.3)), 0.74, 0.18, 0.92, 1.8),
        (_clone_macaron_balloon_recolored(cnd_pink, "Lemon", (0.96, 0.84, 0.36), cnd_col), Vector((4.0, 5.4, -3.2)), 0.88, 0.22, 1.08, 3.1),
        (_clone_macaron_balloon_recolored(cnd_pink, "Lavender", (0.68, 0.56, 0.88), cnd_col), Vector((6.2, 5.9, -4.2)), 0.76, 0.19, 0.96, 4.5),
        (_clone_macaron_balloon_recolored(cnd_pink, "Peach", (0.96, 0.64, 0.48), cnd_col), Vector((-1.8, 6.2, -4.9)), 0.72, 0.17, 1.04, 5.4),
    ]
    for b_obj, b_pos, b_s, _, _, _ in cnd_balloons:
        b_obj.location = t2b(*b_pos)
        b_obj.scale = (b_s, b_s, b_s)

    ink_sky_lanterns = [
        (ink_roots["INK_SkyLantern_0"], Vector((-4.9, 5.2, -3.6)), 0.72, 0.24, 0.82, 0.6),
        (ink_roots["INK_SkyLantern_1"], Vector((-2.6, 5.9, -4.1)), 0.80, 0.22, 0.90, 2.4),
        (ink_roots["INK_SkyLantern_2"], Vector((4.0, 5.8, -3.4)), 0.68, 0.20, 0.78, 4.1),
    ]
    for sl_obj, sl_pos, sl_s, _, _, _ in ink_sky_lanterns:
        sl_obj.location = t2b(*sl_pos)
        sl_obj.scale = (sl_s, sl_s, sl_s)

    # 8. 六套列车
    trains = {
        "paper": [(hero_roots["Train_Engine"], 0.0), (hero_roots["Train_Tender"], 0.96),
                  (hero_roots["Train_Coach_Red"], 2.02), (hero_roots["Train_Coach_Green"], 3.30)],
        "sp":    [(sp_roots["SP_Train_Engine"], 0.0), (sp_roots["SP_Train_Tender"], 0.96),
                  (sp_roots["SP_Train_Coach_0"], 2.02), (sp_roots["SP_Train_Coach_1"], 3.30)],
        "zod":   [(zod_roots["ZOD_Train_Engine"], 0.0), (zod_roots["ZOD_Train_Tender"], 0.96),
                  (zod_roots["ZOD_Train_Coach_0"], 2.02), (zod_roots["ZOD_Train_Coach_1"], 3.30)],
        "cnd":   [(cnd_roots["CND_Train_Engine"], 0.0), (cnd_roots["CND_Train_Tender"], 0.96),
                  (cnd_roots["CND_Train_Coach_0"], 2.02), (cnd_roots["CND_Train_Coach_1"], 3.30)],
        "ink":   [(ink_roots["INK_Train_Engine"], 0.0), (ink_roots["INK_Train_Tender"], 0.96),
                  (ink_roots["INK_Train_Coach_0"], 2.02), (ink_roots["INK_Train_Coach_1"], 3.30)],
        "aur":   [(aur_roots["AUR_Train_Engine"], 0.0), (aur_roots["AUR_Train_Tender"], 0.96),
                  (aur_roots["AUR_Train_Coach_0"], 2.02), (aur_roots["AUR_Train_Coach_1"], 3.30)],
    }

    # 9. 六套 360° 世界背景、冰湖特效、叙事细节、极光全村冰雕化控制器、飘雪、灯光、世界、相机
    build_scene_details(mats)
    paper_bg = build_papercraft_backdrop()
    sp_bg = build_steampunk_backdrop(mats)
    zod_bg = build_constellation_backdrop()
    cnd_bg = build_candyland_backdrop()
    ink_bg = build_inkwinter_backdrop()
    aur_bg = build_aurora_backdrop()
    pond_fx456 = build_pond_fx_themes456()

    # 注册北欧极光全村半透明冰晶化目标（小屋/木马/市集/村民/冰湖/滑冰小人/外围小松树/金属件）
    ice_base_objs = (
        [(cg, "iceBuilding") for cg in cottage_roots]
        + [(carousel, "iceBuilding"), (pond, "iceBuilding")]
        + [(st, "iceBuilding") for st in market_stalls]
        + [(v, "iceFigure") for v in villagers]
        + [(sk["obj"], "iceFigure") for sk in skaters]
    )
    ice_shared_mats = [
        (mats["felt_green"], "icePine"), (mats["felt_green_light"], "icePine"),
        (mats["bark"], "silverTimber"), (mats["gold"], "silverMetal"),
        (mats["brass"], "silverMetal"), (mats["iron"], "silverMetal"),
        (mats["plaza_stone"], "iceBuilding"), (mats["stone_plinth"], "iceBuilding"),
    ]
    aurora_ice_update = create_aurora_ice_controller(ice_base_objs, ice_shared_mats)

    flakes, puffs = build_snow_and_smoke()
    world_refs = build_world()
    lights = build_lights()

    # 电影摄影机（带物理景深）
    cam_data = bpy.data.cameras.new("CinemaCam")
    cam_data.lens = 35.0
    cam_data.clip_start = 0.1
    cam_data.clip_end = 150.0
    cam_data.dof.use_dof = True
    cam_data.dof.aperture_fstop = 4.0
    cam_obj = bpy.data.objects.new("CinemaCam", cam_data)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    # 旋转零件引用
    spin_refs = {
        "carousel_deck": carousel_deck,
        "wm_rotors": [bpy.data.objects.get(n) for n in (
            "Windmill_Rotor", "SP_Windmill_Rotor", "ZOD_Windmill_Rotor",
            "CND_Windmill_Rotor", "INK_Windmill_Rotor", "AUR_Windmill_Rotor",
        )],
        "collar_gears": [(bpy.data.objects.get(f"SP_Collar_Gear_{i}"), s)
                         for i, s in enumerate([0.44, -0.58, 0.72])],
        "orrery_rings": [(bpy.data.objects.get(f"SP_Orrery_Ring_{i}"), s)
                         for i, s in enumerate([0.72, -0.48, 0.30])],
        "z_spinners": [
            (bpy.data.objects.get("ZOD_Top_Star"), 0.68),
            (bpy.data.objects.get("ZOD_OrbitRing_Top0"), -0.82),
            (bpy.data.objects.get("ZOD_OrbitRing_Top1"), 0.52),
            (bpy.data.objects.get("ZOD_OrbitRing_0"), 0.42),
            (bpy.data.objects.get("ZOD_OrbitRing_1"), -0.58),
            (bpy.data.objects.get("ZOD_Carousel_RingGear"), 0.25),
            (bpy.data.objects.get("ZOD_Carousel_Crown"), 0.70),
            (bpy.data.objects.get("SP_Carousel_RingGear"), 0.36),
            (bpy.data.objects.get("CND_Top_Lollipop"), 0.72),
            (bpy.data.objects.get("CND_CandyOrbit_0"), -0.84),
            (bpy.data.objects.get("CND_CandyOrbit_1"), 0.54),
            (bpy.data.objects.get("CND_Carousel_RingGear"), 0.28),
            (bpy.data.objects.get("CND_Carousel_Crown"), 0.80),
            (bpy.data.objects.get("INK_Top_Lantern"), 0.45),
            (bpy.data.objects.get("INK_CloudOrbit_0"), -0.68),
            (bpy.data.objects.get("INK_CloudOrbit_1"), 0.46),
            (bpy.data.objects.get("INK_Carousel_RingGear"), 0.24),
            (bpy.data.objects.get("INK_Carousel_Crown"), 0.55),
            (bpy.data.objects.get("AUR_Top_Snowflake"), 0.36),
            (bpy.data.objects.get("AUR_AuroraOrbit_0"), -0.62),
            (bpy.data.objects.get("AUR_Carousel_RingGear"), 0.22),
            (bpy.data.objects.get("AUR_Carousel_Crown"), 0.50),
        ] + [(v, 0.72) for v in ink_vanes],
        "cnd_pinwheels": cnd_pinwheels,
        "airship_props": [bpy.data.objects.get(n) for n in ("SP_Airship_PropRear", "SP_Airship_PropL", "SP_Airship_PropR")],
        "peg_wL": bpy.data.objects.get("ZOD_Peg_WingL"),
        "peg_wR": bpy.data.objects.get("ZOD_Peg_WingR"),
        "gingy_aL": bpy.data.objects.get("CND_Gingy_ArmL"),
        "gingy_aR": bpy.data.objects.get("CND_Gingy_ArmR"),
        "crane_wL": bpy.data.objects.get("INK_Crane_WingL"),
        "crane_wR": bpy.data.objects.get("INK_Crane_WingR"),
    }

    setup_compositor(scene)

    return {
        "scene": scene, "mats": mats, "desk": desk_refs, "emissive_mats": emissive_mats,
        "total_track_len": total_track_len, "track_sample": track_sample,
        "skaters": skaters, "trains": trains, "tree": tree_refs,
        "paper_roof_shells": paper_roof_shells, "paper_canopy_nodes": paper_canopy_nodes,
        "wood_poles": wood_poles,
        "poles": {"sp": sp_poles, "zod": zod_poles, "cnd": cnd_poles, "ink": ink_poles, "aur": aur_poles},
        "cottage_kits": {"sp": sp_cottage_kits, "zod": zod_cottage_kits, "cnd": cnd_cottage_kits, "ink": ink_cottage_kits, "aur": aur_cottage_kits},
        "sp_car_kit": sp_car_kit,
        "car_suites": {
            "zod": (zod_car_kit, zod_car_canopy),
            "cnd": (cnd_car_kit, cnd_car_canopy),
            "ink": (ink_car_kit, ink_car_canopy),
            "aur": (aur_car_kit, aur_car_canopy),
        },
        "windmills": windmills,
        "sp_plaza_l": sp_plaza_l, "sp_plaza_r": sp_plaza_r, "sp_collar": sp_collar, "sp_orrery": sp_orrery,
        "tree_suites": {
            "zod": (zod_plaza_l, zod_plaza_r, zod_spiral, zod_topper, 1.08),
            "cnd": (cnd_plaza_l, cnd_plaza_r, cnd_spiral, cnd_topper, 1.06),
            "ink": (ink_plaza_l, ink_plaza_r, ink_spiral, ink_topper, 1.06),
            "aur": (aur_plaza_l, aur_plaza_r, aur_spiral, aur_topper, 1.06),
        },
        "sp_bridge": sp_bridge, "sp_ground_gears": sp_ground_gears,
        "pegasus": pegasus, "gingy": gingy, "crane": crane, "aur_pond_arch": aur_pond_arch,
        "airship": airship, "balloons": balloons, "birds": birds,
        "cnd_balloons": cnd_balloons, "ink_sky_lanterns": ink_sky_lanterns,
        "paper_bg": paper_bg, "sp_bg": sp_bg, "zod_bg": zod_bg,
        "cnd_bg": cnd_bg, "ink_bg": ink_bg, "aur_bg": aur_bg,
        "pond_fx456": pond_fx456, "aurora_ice_update": aurora_ice_update,
        "flakes": flakes, "puffs": puffs,
        "world": world_refs, "lights": lights, "cam": cam_obj, "spin": spin_refs,
    }


# ---------- 六主题单长镜头时间线（36.0s，相邻主题直切零闪回）与不重复 360° 螺旋运镜 ----------

# 5 次主题平滑交接时间窗口（每幕 ~6.0s，每次变形 ~1.6s）
MORPH_WINDOWS = [
    ("sp",  5.2,  6.8),   # 1. 童话纸艺 -> 2. 蒸汽朋克
    ("zod", 11.2, 12.8),  # 2. 蒸汽朋克 -> 3. 星空星座
    ("cnd", 17.2, 18.8),  # 3. 星空星座 -> 4. 糖果姜饼
    ("ink", 23.2, 24.8),  # 4. 糖果姜饼 -> 5. 水墨雪韵
    ("aur", 29.2, 30.8),  # 5. 水墨雪韵 -> 6. 北欧极光水晶冰宫
]
THEME_ORDER = ("papercraft", "steampunk", "constellation", "candyland", "inkwinter", "aurora")


def theme_schedule_at(t_sec, force_theme=None):
    """
    返回：
      - weights: 6 主题归一化连续天空/配色权重（严格和为 1.0，A->B 直切零闪回）
      - steps:   世界节点阶梯进度（sp, zod, cnd, ink, aur），严格单调
      - prog:    各扩展主题的建筑展开进度 [0, 1]（交接处旧主题快速收隐、新主题紧接着展开，零双建筑穿模）
    """
    if force_theme in THEME_ORDER:
        idx = THEME_ORDER.index(force_theme)
        weights = {k: (1.0 if k == force_theme else 0.0) for k in THEME_ORDER}
        steps = {k: (1.0 if idx >= i + 1 else 0.0) for i, (k, _, _) in enumerate(MORPH_WINDOWS)}
        prog = {
            "sp": 1.0 if force_theme == "steampunk" else 0.0,
            "zod": 1.0 if force_theme == "constellation" else 0.0,
            "cnd": 1.0 if force_theme == "candyland" else 0.0,
            "ink": 1.0 if force_theme == "inkwinter" else 0.0,
            "aur": 1.0 if force_theme == "aurora" else 0.0,
        }
        return weights, steps, prog

    steps = {k: smoothstep(t0, t1, t_sec) for k, t0, t1 in MORPH_WINDOWS}
    s1, s2, s3, s4, s5 = steps["sp"], steps["zod"], steps["cnd"], steps["ink"], steps["aur"]
    weights = {
        "papercraft":    1.0 - s1,
        "steampunk":     s1 * (1.0 - s2),
        "constellation": s2 * (1.0 - s3),
        "candyland":     s3 * (1.0 - s4),
        "inkwinter":     s4 * (1.0 - s5),
        "aurora":        s5,
    }
    # 建筑层使用错半拍收放：旧主题在窗口前 60% 迅速收隐，新主题在窗口后 65% 优雅生长，彻底消除双套建筑互穿！
    def _bld_prog(in_win, out_win):
        p_in = 1.0 if in_win is None else smoothstep(in_win[0] + (in_win[1] - in_win[0]) * 0.30, in_win[1], t_sec)
        p_out = 1.0 if out_win is None else (1.0 - smoothstep(out_win[0], out_win[0] + (out_win[1] - out_win[0]) * 0.65, t_sec))
        return p_in * p_out

    prog = {
        "sp":  _bld_prog((5.2, 6.8),   (11.2, 12.8)),
        "zod": _bld_prog((11.2, 12.8), (17.2, 18.8)),
        "cnd": _bld_prog((17.2, 18.8), (23.2, 24.8)),
        "ink": _bld_prog((23.2, 24.8), (29.2, 30.8)),
        "aur": _bld_prog((29.2, 30.8), None),
    }
    return weights, steps, prog


# 单一连续不重复 360° 螺旋长镜头（方位角严格单调逆时针走完一整圈：-24° -> +18° -> +40° -> +71° -> +118° -> +168° -> -138° -> -98° -> -58° -> -34° -> -15° -> -3° -> +1°）
CAMERA_KEYS = [
    # (time, cam_pos_three, target_three, lens_mm, fstop)
    # Act I: 童话纸艺（低机位列车起幅 -> 前右暖村雪山弯月）
    (0.0,  (-4.8, 2.7, 10.6),   (-0.4, 1.3, 2.2),   36.0, 3.6),
    (2.6,  (3.8,  4.1, 11.6),   (0.4,  1.9, -0.4),  32.0, 4.2),
    # Morph I -> II & Act II: 蒸汽朋克（东南爬升 -> 东偏北高机位掠过风车、飞艇与大本钟天际线）
    (5.2,  (8.6,  5.2, 10.2),   (0.2,  2.3, -0.8),  30.0, 4.6),
    (8.4,  (12.2, 6.2, 4.2),    (0.2,  2.6, -1.2),  30.0, 4.5),
    # Morph II -> III & Act III: 星空星座（绕至东北 -> 正北俯瞰五色水彩银河与南天星图）
    (11.4, (11.6, 5.5, -6.4),   (0.0,  2.4, -0.8),  29.0, 4.8),
    (14.8, (2.6,  5.2, -13.6),  (0.0,  2.3, -0.4),  29.0, 4.8),
    # Morph III -> IV & Act IV: 糖果姜饼（西北滑向正西，完整收入五只马卡龙热气球、姜饼木马与城堡雪峰）
    (17.8, (-9.8, 5.6, -10.8),  (-0.4, 2.4, -0.6),  29.0, 5.0),
    (21.0, (-13.8, 5.2, -2.2),  (-0.4, 2.3, -0.8),  29.0, 5.0),
    # Morph IV -> V & Act V: 水墨雪韵（西南轻盈俯冲掠过冰湖锦鲤与丹顶鹤，仰望宫灯树、孔明灯与宋画圆月）
    (24.0, (-10.8, 3.8, 6.6),   (-1.6, 1.6, 0.4),   32.0, 4.4),
    (27.2, (-7.2,  3.4, 10.6),  (-0.8, 1.9, -0.6),  31.0, 4.6),
    # Morph V -> VI & Act VI: 北欧极光水晶冰宫（穿过水晶拱门视角 -> 居中宏大拉远收尾，大景深清晰呈现极光峡湾）
    (30.4, (-3.8,  4.3, 13.8),  (-0.2, 2.2, -0.8),  30.0, 5.6),
    (33.2, (-1.0,  5.0, 15.6),  (0.0,  2.3, -1.2),  28.0, 6.8),
    (36.0, (0.2,   5.7, 16.6),  (0.0,  2.5, -1.4),  28.0, 7.6),
]


def _catmull_1d(p0, p1, p2, p3, u):
    u2 = u * u
    u3 = u2 * u
    return 0.5 * (
        (2.0 * p1)
        + (-p0 + p2) * u
        + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * u2
        + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * u3
    )


def eval_camera(t_sec):
    """C1 连续 Catmull-Rom 电影运镜样条，全程一镜到底零顿挫，首尾柔和起停。"""
    keys = CAMERA_KEYS
    if t_sec <= keys[0][0]:
        return Vector(keys[0][1]), Vector(keys[0][2]), keys[0][3], keys[0][4]
    if t_sec >= keys[-1][0]:
        return Vector(keys[-1][1]), Vector(keys[-1][2]), keys[-1][3], keys[-1][4]
    idx = 0
    for i in range(len(keys) - 1):
        if keys[i][0] <= t_sec <= keys[i + 1][0]:
            idx = i
            break
    t0, t1 = keys[idx][0], keys[idx + 1][0]
    u = clamp((t_sec - t0) / max(1e-6, t1 - t0))
    if idx == 0:
        u = u * u * (2.0 - u)
    elif idx == len(keys) - 2:
        u = 1.0 - (1.0 - u) ** 2.4

    i0 = max(0, idx - 1)
    i1 = idx
    i2 = min(len(keys) - 1, idx + 1)
    i3 = min(len(keys) - 1, idx + 2)

    pos = Vector([_catmull_1d(keys[i0][1][k], keys[i1][1][k], keys[i2][1][k], keys[i3][1][k], u) for k in range(3)])
    tgt = Vector([_catmull_1d(keys[i0][2][k], keys[i1][2][k], keys[i2][2][k], keys[i3][2][k], u) for k in range(3)])
    lens = _catmull_1d(keys[i0][3], keys[i1][3], keys[i2][3], keys[i3][3], u)
    fstop = _catmull_1d(keys[i0][4], keys[i1][4], keys[i2][4], keys[i3][4], u)
    return pos, tgt, clamp(lens, 24.0, 50.0), clamp(fstop, 2.4, 8.0)


def set_camera_pose(cam_obj, pos_t, tgt_t, lens_mm=34.0, fstop=4.0):
    pb = t2b(*pos_t)
    tb = t2b(*tgt_t)
    cam_obj.location = pb
    direction = tb - pb
    cam_obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.lens = lens_mm
    cam_obj.data.dof.use_dof = True
    cam_obj.data.dof.focus_distance = direction.length
    cam_obj.data.dof.aperture_fstop = fstop


def _blend_palette(palette, weights):
    r = g = b = 0.0
    for k, w in weights.items():
        if w > 1e-5:
            c = palette[k]
            r += c[0] * w
            g += c[1] * w
            b += c[2] * w
    return (r, g, b)


def _blend_scalar(table, weights):
    return sum(table[k] * w for k, w in weights.items())


# 六大主题核心配色表（与 src/scene/dioramaWorld.js & lightingAndTime.js 1:1 对齐）
PAL_COVER = {
    "papercraft": (0.09, 0.24, 0.17), "steampunk": (0.09, 0.24, 0.17),
    "constellation": (0.035, 0.082, 0.22), "candyland": (0.36, 0.085, 0.15),
    "inkwinter": (0.055, 0.115, 0.165), "aurora": (0.24, 0.42, 0.58),
}
PAL_TRIM = {
    "papercraft": (0.95, 0.93, 0.89), "steampunk": (0.85, 0.66, 0.28),
    "constellation": (0.86, 0.72, 0.42), "candyland": (1.0, 0.94, 0.96),
    "inkwinter": (0.88, 0.70, 0.33), "aurora": (0.94, 0.97, 1.0),
}
PAL_TREE_DARK = {
    "papercraft": (0.065, 0.24, 0.135), "steampunk": (0.065, 0.24, 0.135),
    "constellation": (0.032, 0.18, 0.13), "candyland": (0.085, 0.34, 0.24),
    "inkwinter": (0.042, 0.155, 0.140), "aurora": (0.68, 0.88, 1.0),
}
PAL_TREE_LIGHT = {
    "papercraft": (0.115, 0.33, 0.185), "steampunk": (0.115, 0.33, 0.185),
    "constellation": (0.055, 0.27, 0.20), "candyland": (0.18, 0.52, 0.38),
    "inkwinter": (0.095, 0.26, 0.235), "aurora": (0.86, 0.96, 1.0),
}
PAL_KEY_COL = {
    "papercraft": (1.0, 0.84, 0.64), "steampunk": (1.0, 0.72, 0.40),
    "constellation": (0.76, 0.86, 1.0), "candyland": (1.0, 0.86, 0.80),
    "inkwinter": (1.0, 0.92, 0.78), "aurora": (0.84, 0.94, 1.0),
}
PAL_KEY_ENG = {
    "papercraft": 1320.0, "steampunk": 1220.0, "constellation": 960.0,
    "candyland": 1480.0, "inkwinter": 1240.0, "aurora": 1320.0,
}
PAL_RIM_COL = {
    "papercraft": (0.62, 0.78, 1.0), "steampunk": (0.98, 0.66, 0.34),
    "constellation": (0.54, 0.74, 1.0), "candyland": (0.96, 0.72, 0.84),
    "inkwinter": (0.62, 0.82, 0.80), "aurora": (0.36, 0.95, 0.82),
}
PAL_RIM_ENG = {
    "papercraft": 880.0, "steampunk": 1180.0, "constellation": 1360.0,
    "candyland": 1060.0, "inkwinter": 1040.0, "aurora": 1460.0,
}
PAL_CLOUD_IN = {
    "papercraft": (0.28, 0.42, 0.60), "steampunk": (0.44, 0.28, 0.18),
    "constellation": (0.14, 0.20, 0.38), "candyland": (0.42, 0.25, 0.34),
    "inkwinter": (0.26, 0.35, 0.36), "aurora": (0.10, 0.28, 0.42),
}
PAL_CLOUD_OUT = {
    "papercraft": (0.11, 0.20, 0.34), "steampunk": (0.16, 0.11, 0.10),
    "constellation": (0.04, 0.07, 0.16), "candyland": (0.24, 0.14, 0.22),
    "inkwinter": (0.10, 0.17, 0.20), "aurora": (0.02, 0.07, 0.14),
}


def apply_scene_state(rig, t_sec, force_theme=None, train_prog_override=None):
    """按给定秒数 t_sec 精确设置完整六主题世界的全部几何、材质、背景与动态状态。"""
    sw, steps, prog = theme_schedule_at(t_sec, force_theme)
    sp_w = compute_sp_waves(prog["sp"])
    zod_w = compute_zod_waves(prog["zod"])
    cnd_w = compute_cnd_waves(prog["cnd"])
    ink_w = compute_ink_waves(prog["ink"])
    aur_w = compute_aur_waves(prog["aur"])
    paper_gate = smoothstep(0.02, 0.28, sw["papercraft"])
    any_style = clamp(1.0 - sw["papercraft"])

    # 1. 6 主题世界天穹阶梯混合 + 360° 云海柔雾颜色 + 电影主光/轮廓光色温
    for k, val in steps.items():
        rig["world"]["steps"][k].outputs["Value"].default_value = clamp(val)
    rig["desk"]["cloud_in"].outputs["Color"].default_value = (*_blend_palette(PAL_CLOUD_IN, sw), 1.0)
    rig["desk"]["cloud_out"].outputs["Color"].default_value = (*_blend_palette(PAL_CLOUD_OUT, sw), 1.0)

    lights = rig["lights"]
    lights["key"].color = _blend_palette(PAL_KEY_COL, sw)
    lights["key"].energy = _blend_scalar(PAL_KEY_ENG, sw)
    lights["rim"].color = _blend_palette(PAL_RIM_COL, sw)
    lights["rim"].energy = _blend_scalar(PAL_RIM_ENG, sw)
    lights["fill"].energy = lerp(380.0, 520.0, max(sw["candyland"], sw["aurora"]))
    lights["tree_top"].energy = lerp(220.0, 340.0, max(any_style, sw["aurora"]))
    lights["tree_mid"].energy = lerp(140.0, 260.0, max(sp_w["core"], sw["aurora"]))
    lights["market"].energy = lerp(125.0, 175.0, any_style)
    lights["cottage"].energy = lerp(100.0, 145.0, any_style)
    lights["pond"].energy = lerp(55.0, 145.0, max(zod_w["pond"], ink_w["pond"], aur_w["pond"]))

    # 2. 书封色、树冠折边、树冠色（极光态平滑变为物理透明水晶玻璃树！）与全村冰雕化
    cover_bsdf = next(n for n in rig["mats"]["book_cover"].node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    set_bsdf(cover_bsdf, "Base Color", (*_blend_palette(PAL_COVER, sw), 1.0))

    trim_bsdf = next(n for n in rig["mats"]["tree_trim"].node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    set_bsdf(trim_bsdf, "Base Color", (*_blend_palette(PAL_TRIM, sw), 1.0))
    metal_mix = clamp(sw["steampunk"] + sw["constellation"] + sw["inkwinter"] + sw["aurora"])
    set_bsdf(trim_bsdf, "Metallic", lerp(0.0, 0.78, metal_mix))
    set_bsdf(trim_bsdf, "Roughness", lerp(0.84, 0.22, clamp(metal_mix + sw["candyland"] * 0.55)))

    aur_ice = clamp(max(aur_w["core"], sw["aurora"] * 0.92))
    td_bsdf = next(n for n in rig["mats"]["tree_dark"].node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    tl_bsdf = next(n for n in rig["mats"]["tree_light"].node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    set_bsdf(td_bsdf, "Base Color", (*_blend_palette(PAL_TREE_DARK, sw), 1.0))
    set_bsdf(tl_bsdf, "Base Color", (*_blend_palette(PAL_TREE_LIGHT, sw), 1.0))
    for tbsdf, tr_w in ((td_bsdf, 0.66), (tl_bsdf, 0.60)):
        set_bsdf(tbsdf, "Roughness", lerp(0.84, 0.06, aur_ice))
        set_bsdf(tbsdf, "Metallic", lerp(0.0, 0.14, aur_ice))
        set_bsdf(tbsdf, "Transmission Weight", lerp(0.0, tr_w, aur_ice))
        set_bsdf(tbsdf, "Coat Weight", lerp(0.0, 0.92, aur_ice))
        set_bsdf(tbsdf, "Emission Color", (0.38, 0.80, 1.0, 1.0))
        set_bsdf(tbsdf, "Emission Strength", 0.26 * aur_ice)

    rig["aurora_ice_update"](aur_ice)

    # 3. 树体与六主题树顶/树座/灯带仲裁
    tr = rig["tree"]
    tr["tree_spin"].rotation_euler = (0, 0, math.sin(t_sec * 0.35) * 0.06)
    s_out = min(sp_w["star_out"], zod_w["star_out"], cnd_w["star_out"], ink_w["star_out"], aur_w["star_out"], paper_gate)
    set_vis_recursive(tr["star_group"], s_out > 0.02)
    tr["star_group"].scale = (max(0.01, s_out),) * 3
    tr["star_group"].rotation_euler = (0, 0, t_sec * 0.75)

    # 全主题金线灯带仅在 1/2/3 主题显示，4/5/6 自带全树垂饰故平滑收隐避免双层叠穿
    if tr["garland_root"]:
        g_keep = clamp(min(1.0 - max(cnd_w["core"], ink_w["core"], aur_w["core"]) * 1.25,
                           smoothstep(0.02, 0.35, sw["papercraft"] + sw["steampunk"] + sw["constellation"])))
        set_vis_recursive(tr["garland_root"], g_keep > 0.02)
        tr["garland_root"].scale = (max(0.01, g_keep),) * 3

    w_shrink = clamp(1.0 - sp_w["core"] * 0.72)
    for idx_w, wo in enumerate(tr["waist_objs"]):
        if idx_w < 2:
            want_h = sp_w["core"] >= 0.75
            if wo.hide_render != want_h:
                wo.hide_render = want_h
                wo.hide_viewport = want_h
            sc = lerp(0.45, 1.0, clamp(1.0 - sp_w["core"] * 1.15))
            wo.scale = (sc, sc, lerp(0.65, 1.0, clamp(1.0 - sp_w["core"] * 1.15)))
        else:
            if wo.hide_render:
                wo.hide_render = False
                wo.hide_viewport = False
            wo.scale = (lerp(1.05, 1.0, w_shrink), lerp(1.05, 1.0, w_shrink), 1.0)
    set_vis_recursive(tr["waist_orn"], sp_w["core"] < 0.80)
    tr["waist_orn"].scale = (max(0.01, clamp(1.0 - sp_w["core"] * 1.15)),) * 3
    if tr["garland_waist"]:
        set_vis_recursive(tr["garland_waist"], sp_w["core"] < 0.80 and (sw["papercraft"] + sw["steampunk"] + sw["constellation"]) > 0.05)
        tr["garland_waist"].scale = (max(0.01, clamp(1.0 - sp_w["core"] * 1.15)),) * 3

    # 蒸汽朋克核心
    sp_core_on = sp_w["core"] > 0.02
    for obj in (rig["sp_plaza_l"], rig["sp_plaza_r"], rig["sp_collar"]):
        set_vis_recursive(obj, sp_core_on)
        if sp_core_on:
            ce = ease_out_mech(sp_w["core"])
            obj.scale = (lerp(0.9, 1.0, ce), lerp(0.9, 1.0, ce), max(0.01, ce))
    sp_or_on = sp_w["orrery"] > 0.02
    set_vis_recursive(rig["sp_orrery"], sp_or_on)
    if sp_or_on:
        oe = ease_out_mech(sp_w["orrery"])
        rig["sp_orrery"].scale = (max(0.01, oe * 1.12),) * 3
        rig["sp_orrery"].location = (0, 0, lerp(3.58, 3.98, clamp(oe, 0.0, 1.06)))

    # 星座/糖果/水墨/极光 四大树座+螺旋+树顶套件
    for tkey, wdict in (("zod", zod_w), ("cnd", cnd_w), ("ink", ink_w), ("aur", aur_w)):
        pl, pr, spr, tp, tp_sc = rig["tree_suites"][tkey]
        c_on = wdict["core"] > 0.02
        for obj in (pl, pr, spr):
            set_vis_recursive(obj, c_on)
            if c_on:
                ce = ease_out_cubic(wdict["core"])
                obj.scale = (lerp(0.9, 1.0, ce), lerp(0.9, 1.0, ce), max(0.01, ce))
        tp_on = wdict["topper"] > 0.02
        set_vis_recursive(tp, tp_on)
        if tp_on:
            te = ease_out_cubic(wdict["topper"])
            tp.scale = (max(0.01, te * tp_sc),) * 3
            tp.location = (0, 0, lerp(3.75, 4.02, te))

    # 4. 专属地标（朋克拱桥/地齿轮、星辰飞马、姜饼守卫、丹顶仙鹤、极光水晶拱门）
    set_vis_recursive(rig["sp_bridge"], sp_w["bridge"] > 0.02)
    if sp_w["bridge"] > 0.02:
        rig["sp_bridge"].scale = (0.92 * max(0.01, ease_out_mech(sp_w["bridge"])),) * 3
    for gg, base_sc, speed in rig["sp_ground_gears"]:
        set_vis_recursive(gg, sp_w["ground"] > 0.02)
        if sp_w["ground"] > 0.02:
            gg.scale = (base_sc * max(0.01, ease_out_mech(sp_w["ground"])),) * 3
            gg.rotation_euler = (0, 0, t_sec * speed)

    for obj, wv, base_sc in (
        (rig["pegasus"], zod_w["buildings"], 1.32),
        (rig["gingy"], cnd_w["buildings"], 1.36),
        (rig["crane"], ink_w["buildings"], 1.36),
        (rig["aur_pond_arch"], aur_w["pond"], 0.56),
    ):
        set_vis_recursive(obj, wv > 0.02)
        if wv > 0.02:
            obj.scale = (base_sc * max(0.01, ease_out_cubic(wv)),) * 3

    # 5. 小屋套件 + 水墨屋顶替换仲裁 + 木马华盖替换仲裁 + 市集灯柱 + 六套风车
    for k, wv, ease_fn in (
        ("sp", sp_w["buildings"], ease_out_mech),
        ("zod", zod_w["buildings"], ease_out_cubic),
        ("cnd", cnd_w["buildings"], ease_out_cubic),
        ("ink", ink_w["buildings"], ease_out_cubic),
        ("aur", aur_w["buildings"], ease_out_cubic),
    ):
        on = wv > 0.02
        sc_v = max(0.01, ease_fn(wv))
        for obj in rig["cottage_kits"][k]:
            set_vis_recursive(obj, on)
            if on:
                obj.scale = (sc_v,) * 3

    # 水墨态收隐原纸艺屋顶瓦片/积雪/老虎窗，消除双屋顶穿模
    paper_roof_keep = clamp(1.0 - ink_w["buildings"] * 1.5)
    for sh in rig["paper_roof_shells"]:
        want_h = paper_roof_keep <= 0.04
        if sh.hide_render != want_h:
            sh.hide_render = want_h
            sh.hide_viewport = want_h

    # 旋转木马套件与四大定制华盖仲裁
    set_vis_recursive(rig["sp_car_kit"], sp_w["buildings"] > 0.02)
    for k, wv in (("zod", zod_w["buildings"]), ("cnd", cnd_w["buildings"]), ("ink", ink_w["buildings"]), ("aur", aur_w["buildings"])):
        ck, cc = rig["car_suites"][k]
        set_vis_recursive(ck, wv > 0.02)
        set_vis_recursive(cc, wv > 0.02)
    canopy_keep = min(clamp(1.0 - max(zod_w["buildings"], cnd_w["buildings"], ink_w["buildings"], aur_w["buildings"]) * 1.45),
                      smoothstep(0.02, 0.35, sw["papercraft"] + sw["steampunk"]))
    for cn in rig["paper_canopy_nodes"]:
        want_h = canopy_keep <= 0.04
        if cn.hide_render != want_h:
            cn.hide_render = want_h
            cn.hide_viewport = want_h

    m_out = max(sp_w["market"], zod_w["market"], cnd_w["market"], ink_w["market"], aur_w["market"], 1.0 - paper_gate)
    for wp in rig["wood_poles"]:
        want_h = m_out > 0.50
        if wp.hide_render != want_h:
            wp.hide_render = want_h
            wp.hide_viewport = want_h
    for k, wv in (("sp", sp_w["market"]), ("zod", zod_w["market"]), ("cnd", cnd_w["market"]),
                  ("ink", ink_w["market"]), ("aur", aur_w["market"])):
        for p in rig["poles"][k]:
            set_vis_recursive(p, wv > 0.02)

    wm_p_out = min(clamp(1.0 - max(sp_w["buildings"], zod_w["buildings"], cnd_w["buildings"], ink_w["buildings"], aur_w["buildings"]) * 1.25), paper_gate)
    set_vis_recursive(rig["windmills"]["paper"], wm_p_out > 0.02)
    rig["windmills"]["paper"].scale = (0.76 * max(0.01, wm_p_out),) * 3
    for k, wv, efn in (("sp", sp_w["buildings"], ease_out_mech), ("zod", zod_w["buildings"], ease_out_cubic),
                       ("cnd", cnd_w["buildings"], ease_out_cubic), ("ink", ink_w["buildings"], ease_out_cubic),
                       ("aur", aur_w["buildings"], ease_out_cubic)):
        set_vis_recursive(rig["windmills"][k], wv > 0.05)
        if wv > 0.05:
            rig["windmills"][k].scale = (0.76 * max(0.01, efn(wv)),) * 3

    # 6. 空中编队（朋克飞艇热气球鸟 + 糖果五只扁圆马卡龙热气球 + 水墨三盏立体孔明灯）
    set_vis_recursive(rig["airship"], sp_w["aerial"] > 0.02)
    if sp_w["aerial"] > 0.02:
        ae = ease_out_mech(sp_w["aerial"])
        rig["airship"].scale = (1.06 * max(0.01, ae),) * 3
        rig["airship"].location = t2b(3.2 + math.sin(t_sec * 0.35) * 0.25,
                                       lerp(7.1, 6.25, clamp(sp_w["aerial"])) + math.sin(t_sec * 0.65) * 0.22, -3.55)
    for idx, (b_obj, b_pos, b_s, ph) in enumerate(rig["balloons"]):
        set_vis_recursive(b_obj, sp_w["aerial"] > 0.02)
        if sp_w["aerial"] > 0.02:
            ae = ease_out_mech(sp_w["aerial"])
            b_obj.scale = (b_s * max(0.01, ae),) * 3
            b_obj.location = t2b(b_pos.x + math.sin(t_sec * 0.35 + idx * 1.7) * 0.2,
                                 lerp(b_pos.y + 0.9, b_pos.y, clamp(sp_w["aerial"])) + math.sin(t_sec * 0.58 + ph) * 0.25, b_pos.z)
    for bd in rig["birds"]:
        set_vis_recursive(bd["obj"], sp_w["aerial"] > 0.02)
        if sp_w["aerial"] > 0.02:
            ae = ease_out_mech(sp_w["aerial"])
            bd["obj"].scale = (bd["s"] * max(0.01, ae),) * 3
            bd["obj"].location = t2b(bd["pos"].x + math.cos(t_sec * 0.45 + bd["ph"]) * 0.36,
                                     bd["pos"].y + math.sin(t_sec * 1.4 + bd["ph"]) * 0.18, bd["pos"].z)
            bd["obj"].rotation_euler = (0, 0, bd["ry"] + math.sin(t_sec * 0.45 + bd["ph"]) * 0.14)
            flap = math.sin(t_sec * 5.8 + bd["ph"]) * 0.48
            if bd["wL"]:
                bd["wL"].rotation_euler = (0, flap, 0)
            if bd["wR"]:
                bd["wR"].rotation_euler = (0, -flap, 0)

    for b_obj, b_pos, b_s, amp, freq, ph in rig["cnd_balloons"]:
        set_vis_recursive(b_obj, cnd_w["aerial"] > 0.02)
        if cnd_w["aerial"] > 0.02:
            ce = ease_out_cubic(cnd_w["aerial"])
            b_obj.scale = (b_s * max(0.01, ce),) * 3
            b_obj.location = t2b(b_pos.x + math.sin(t_sec * 0.42 + ph) * 0.22,
                                 lerp(b_pos.y + 1.1, b_pos.y, ce) + math.sin(t_sec * freq + ph) * amp, b_pos.z)
            b_obj.rotation_euler = (0, 0, math.sin(t_sec * 0.35 + ph) * 0.25)

    for sl_obj, sl_pos, sl_s, amp, freq, ph in rig["ink_sky_lanterns"]:
        set_vis_recursive(sl_obj, ink_w["aerial"] > 0.02)
        if ink_w["aerial"] > 0.02:
            ie = ease_out_cubic(ink_w["aerial"])
            sl_obj.scale = (sl_s * max(0.01, ie),) * 3
            sl_obj.location = t2b(sl_pos.x + math.cos(t_sec * 0.38 + ph) * 0.18,
                                  lerp(sl_pos.y - 0.8, sl_pos.y, ie) + math.sin(t_sec * freq + ph) * amp, sl_pos.z)

    # 7. 六套 360° 舞台背景平滑升降切换（完全由无闪回连续权重 sw 驱动）
    def _stage_bg(bg_root, w_val, drop_z=-14.0):
        on = w_val > 0.01
        set_vis_recursive(bg_root, on)
        if on:
            bg_root.location = (0.0, 0.0, drop_z * (1.0 - ease_out_cubic(w_val)))
        return on

    if _stage_bg(rig["paper_bg"]["root"], sw["papercraft"], -14.0):
        for cl, th0, rad, y0, ph in rig["paper_bg"]["clouds"]:
            th = th0 + math.sin(t_sec * 0.08 + ph) * 0.015
            cl.location = t2b(*_cyl_pt_three(th, rad, 0, y0 + math.sin(t_sec * 0.4 + ph) * 0.08, 0))
        for fl, th0, sp_f in rig["paper_bg"]["flakes_bg"]:
            fl.rotation_euler = (0, t_sec * sp_f, -th0)

    if _stage_bg(rig["sp_bg"]["root"], sw["steampunk"], -14.0):
        for plane, spd, ph0 in rig["sp_bg"]["rings"]:
            plane.rotation_euler = (0.0, ph0 + t_sec * spd, 0.0)

    if _stage_bg(rig["zod_bg"]["root"], sw["constellation"], 6.0):
        for mt in rig["zod_bg"]["meteors"]:
            cy = (t_sec * 0.22 + mt["phase"]) % 1.0
            mt["obj"].location = t2b(*(mt["start"] + mt["vel"] * (cy * 1.6)))
    set_vis_recursive(rig["zod_bg"]["pond_web"], zod_w["pond"] > 0.02)

    if _stage_bg(rig["cnd_bg"]["root"], sw["candyland"], -14.0):
        for cl, a0, rad, y0, ph in rig["cnd_bg"]["clouds"]:
            a = a0 + math.sin(t_sec * 0.06 + ph) * 0.015
            cl.location = t2b(*_cyl_pt_three(a, rad, 0, y0 + math.sin(t_sec * 0.45 + ph) * 0.09, 0))

    if _stage_bg(rig["ink_bg"]["root"], sw["inkwinter"], -14.0):
        for mc, a0, rad, y0, spd in rig["ink_bg"]["mists"]:
            a = a0 + t_sec * spd
            mc.location = t2b(*_cyl_pt_three(a, rad, 0, y0, 0))
            mc.rotation_euler = (0, 0, -a)
        for lo, a0, rad, y0, spd, ph in rig["ink_bg"]["far_lanterns"]:
            yy = ((y0 + t_sec * spd) % 8.8) + 0.8
            lo.location = t2b(math.sin(a0) * rad + math.sin(t_sec * 0.8 + ph) * 0.3, yy, -math.cos(a0) * rad)
        for po, px, py, pz, spd, ph in rig["ink_bg"]["petals"]:
            yy = ((py - t_sec * spd) % 7.8) + 0.6
            po.location = t2b(px + math.sin(t_sec * 1.2 + ph) * 0.55, yy, pz + math.cos(t_sec * 0.9 + ph) * 0.35)
            po.rotation_euler = (t_sec * 1.4 + ph, t_sec * 0.9, ph)

    if _stage_bg(rig["aur_bg"]["root"], sw["aurora"], -14.0):
        for so, sx, sy, sz, ph in rig["aur_bg"]["sparkles"]:
            so.location = t2b(sx, sy + math.sin(t_sec * 0.75 + ph) * 0.38, sz)

    # 主题 4~6 冰湖专属特效（含三尾 3D 游动锦鲤）
    pfx = rig["pond_fx456"]
    set_vis_recursive(pfx["cnd"], cnd_w["pond"] > 0.02)
    if cnd_w["pond"] > 0.02:
        pfx["cnd"].rotation_euler = (0, 0, t_sec * 0.14)
    set_vis_recursive(pfx["ink"], ink_w["pond"] > 0.02)
    if ink_w["pond"] > 0.02:
        for koi in pfx["koi"]:
            a = t_sec * koi["speed"] + koi["phase"]
            kx = math.cos(a) * koi["rx"]
            kz = math.sin(a) * koi["rz"]
            vx = -math.sin(a) * koi["rx"] * koi["speed"]
            vz = math.cos(a) * koi["rz"] * koi["speed"]
            koi["obj"].location = t2b(kx, 0.006, kz)
            koi["obj"].rotation_euler = (0, 0, math.atan2(vx, vz))
            koi["tail"].rotation_euler = (math.pi * 0.5, 0, math.sin(t_sec * 6.5 + koi["phase"]) * 0.32)
    set_vis_recursive(pfx["aur"], aur_w["pond"] > 0.02)
    if aur_w["pond"] > 0.02:
        pfx["aur"].rotation_euler = (0, 0, t_sec * 0.08)

    # 8. 六套列车与共享前照聚光灯
    t_prog = train_prog_override if train_prog_override is not None else ((0.14 + t_sec * 0.044) % 1.0)
    t_len = rig["total_track_len"]
    t_sample = rig["track_sample"]
    eng_pos_b = None
    train_scales = [
        ("paper", min(sp_w["train_paper"], zod_w["train_paper"], cnd_w["train_paper"], ink_w["train_paper"], aur_w["train_paper"], paper_gate)),
        ("sp", sp_w["train_steam"]),
        ("zod", zod_w["train_zod"]),
        ("cnd", cnd_w["train_cnd"]),
        ("ink", ink_w["train_ink"]),
        ("aur", aur_w["train_aur"]),
    ]
    for key, s_val in train_scales:
        show = s_val > 0.02
        for obj, off in rig["trains"][key]:
            set_vis_recursive(obj, show)
            if not show:
                continue
            p_t, tan_t = t_sample(t_prog - off / t_len)
            obj.location = t2b(p_t.x, p_t.y + 0.02, p_t.z)
            obj.rotation_euler = (0, 0, math.atan2(tan_t.x, tan_t.z))
            obj.scale = (1.22 * max(0.01, s_val),) * 3
            if off == 0.0 and eng_pos_b is None:
                eng_pos_b = (p_t, tan_t)

    if eng_pos_b is not None:
        pt, tt = eng_pos_b
        spot_pos = t2b(*(pt + tt * 0.78 + Vector((0, 0.72, 0))))
        spot_tgt = t2b(*(pt + tt * 4.5 + Vector((0, 0.05, 0))))
        lights["head_spot_obj"].location = spot_pos
        lights["head_spot_obj"].rotation_euler = (spot_tgt - spot_pos).to_track_quat("-Z", "Y").to_euler()
        for idx_p, pf in enumerate(rig["puffs"]):
            u = (t_sec * 0.55 + pf["phase"]) % 1.0
            sp_pt, _ = t_sample(t_prog - u * 0.055)
            pf["obj"].location = t2b(sp_pt.x + math.sin(u * 5.0 + idx_p * 1.7) * (0.08 + u * 0.28),
                                     sp_pt.y + 1.18 + u * 1.35,
                                     sp_pt.z + math.cos(u * 4.0 + idx_p * 1.3) * (0.06 + u * 0.20))
            sc_s = (0.28 + u * 0.62) * (1.0 - 0.35 * max(0.0, u - 0.65) / 0.35)
            pf["obj"].scale = (sc_s * 1.15, sc_s * 0.92, sc_s * 0.85)

    # 9. 滑冰小人 / 旋转木马 / 六风车 / 机械环 / 飞马仙鹤姜饼人动作
    sk_phase = t_sec * 0.78
    for sk in rig["skaters"]:
        x, z, heading, roll = sample_skater_pose(sk_phase + sk["off"], sk["rx"], sk["rz"])
        sk["obj"].location = t2b(-3.05 + x, 0.145, 2.05 + z)
        sk["obj"].rotation_euler = (0, roll, heading)

    sp = rig["spin"]
    if sp["carousel_deck"]:
        sp["carousel_deck"].rotation_euler = (0, 0, -t_sec * 0.85)
    for rot_obj in sp["wm_rotors"]:
        if rot_obj:
            rot_obj.rotation_euler = (0, -t_sec * 0.95, 0)
    for obj, spd in sp["collar_gears"] + sp["orrery_rings"] + sp["z_spinners"]:
        if obj:
            obj.rotation_euler = (0, 0, t_sec * spd)
    for pw in sp["cnd_pinwheels"]:
        if pw:
            pw.rotation_euler = (0, t_sec * 1.6, 0)
    for i, prop in enumerate(sp["airship_props"]):
        if prop:
            prop.rotation_euler = (0, t_sec * (9.5 if i == 0 else 13.0), 0)
    flap_p = math.sin(t_sec * 2.4) * 0.16
    if sp["peg_wL"]:
        sp["peg_wL"].rotation_euler = (0, flap_p, 0)
    if sp["peg_wR"]:
        sp["peg_wR"].rotation_euler = (0, -flap_p, 0)
    wave_g = math.sin(t_sec * 3.0) * 0.22
    if sp["gingy_aL"]:
        sp["gingy_aL"].rotation_euler = (0, wave_g, 0)
    if sp["gingy_aR"]:
        sp["gingy_aR"].rotation_euler = (0, -wave_g, 0)
    flap_c = math.sin(t_sec * 2.1) * 0.14
    if sp["crane_wL"]:
        sp["crane_wL"].rotation_euler = (0, flap_c, 0)
    if sp["crane_wR"]:
        sp["crane_wR"].rotation_euler = (0, -flap_c, 0)

    # 10. 3D 飘雪
    for fl in rig["flakes"]:
        yy = ((fl["y"] - t_sec * fl["sp"]) % 10.5) + 0.4
        xx = fl["x"] + math.sin(t_sec * 0.9 + fl["ph"]) * 0.45
        fl["obj"].location = t2b(xx, yy, fl["z"])


# ---------- 六主题高清关键帧（全片单长镜头实拍路径 6 幕 + 2 张经典正面全景校验，1920x1080 @ 32spp） ----------

KEY_SHOTS = [
    # (filename, theme_override, t_sec, train_prog_override, custom_cam_or_None)
    ("01_papercraft_longtake.png",    "papercraft",    2.6,  0.16, None),
    ("02_steampunk_longtake.png",     "steampunk",     8.4,  0.34, None),
    ("03_constellation_longtake.png", "constellation", 14.8, 0.56, None),
    ("04_candyland_longtake.png",     "candyland",     21.0, 0.72, None),
    ("05_inkwinter_longtake.png",     "inkwinter",     27.2, 0.88, None),
    ("06_aurora_longtake.png",        "aurora",        35.4, 0.14, None),
    # 额外 2 张正面全景定妆校验（检查糖果城堡 & 水墨山水正面完整度）
    ("07_candyland_front_hero.png",   "candyland",     21.0, 0.15, ((0.2, 5.4, 15.8), (0.0, 2.2, -1.2), 28.0, 5.2)),
    ("08_inkwinter_front_hero.png",   "inkwinter",     27.2, 0.15, ((0.2, 5.4, 15.8), (0.0, 2.2, -1.2), 28.0, 5.2)),
]


KEY_SHOTS_2K = [
    # 六大主题统一正面经典全景 2K (2560x1440 @ 64spp) + 2 张高质感特写/反向星穹视角
    ("01_papercraft_hero_2k.png",     "papercraft",    2.6,  0.15, ((0.2,  5.2, 15.2),   (0.0,  2.0, -1.0), 29.0, 6.3)),
    ("02_steampunk_hero_2k.png",      "steampunk",     8.4,  0.15, ((0.2,  5.5, 15.8),   (0.0,  2.4, -1.2), 28.0, 6.8)),
    ("03_constellation_hero_2k.png",  "constellation", 14.8, 0.15, ((0.0,  5.5, 16.0),   (0.0,  2.5, -1.4), 28.0, 6.8)),
    ("04_candyland_hero_2k.png",      "candyland",     21.0, 0.15, ((0.2,  5.3, 15.8),   (0.0,  2.2, -1.2), 28.0, 6.3)),
    ("05_inkwinter_hero_2k.png",      "inkwinter",     27.2, 0.15, ((0.2,  5.4, 15.8),   (0.0,  2.2, -1.2), 28.0, 6.8)),
    ("06_aurora_hero_2k.png",         "aurora",        35.4, 0.14, ((0.2,  5.6, 16.4),   (0.0,  2.5, -1.4), 28.0, 7.6)),
    ("07_constellation_cosmos_2k.png","constellation", 14.8, 0.56, ((2.6,  5.2, -13.6),  (0.0,  2.3, -0.4), 29.0, 5.6)),
    ("08_aurora_crystal_macro_2k.png","aurora",        34.0, 0.14, ((-5.8, 3.2,  9.2),   (-1.2, 1.8,  0.2), 36.0, 4.2)),
]


def render_stills_2k(rig, samples=64, only_prefixes=None):
    out_dir = os.path.join(RENDERS_DIR, "stills_2k")
    os.makedirs(out_dir, exist_ok=True)
    scene = rig["scene"]
    configure_cycles(scene, res_x=2560, res_y=1440, samples=samples)
    scene.cycles.adaptive_threshold = 0.015
    scene.render.image_settings.compression = 15  # 静帧适度无损压缩减小体积
    t_all = time.time()
    for fname, theme, t_sec, tr_p, (cpos, ctgt, lens, fstop) in KEY_SHOTS_2K:
        if only_prefixes and not any(fname.startswith(p) for p in only_prefixes):
            continue
        apply_scene_state(rig, t_sec, force_theme=theme, train_prog_override=tr_p)
        set_camera_pose(rig["cam"], cpos, ctgt, lens, fstop)
        out_path = os.path.join(out_dir, fname)
        scene.render.filepath = out_path
        t0 = time.time()
        bpy.ops.render.render(write_still=True)
        print(f"[2K 静帧 {samples}spp] {fname} 完成，耗时 {time.time() - t0:.2f}s", flush=True)
    print(f"[2K 静帧] 渲染完成，总耗时 {time.time() - t_all:.1f}s -> {out_dir}", flush=True)


def render_stills(rig):
    os.makedirs(STILLS_DIR, exist_ok=True)
    scene = rig["scene"]
    configure_cycles(scene, res_x=1920, res_y=1080, samples=32)
    t_all = time.time()
    for fname, theme, t_sec, tr_p, custom_cam in KEY_SHOTS:
        apply_scene_state(rig, t_sec, force_theme=theme, train_prog_override=tr_p)
        if custom_cam is None:
            cpos, ctgt, lens, fstop = eval_camera(t_sec)
        else:
            cpos, ctgt, lens, fstop = custom_cam
        set_camera_pose(rig["cam"], cpos, ctgt, lens, fstop)
        out_path = os.path.join(STILLS_DIR, fname)
        scene.render.filepath = out_path
        t0 = time.time()
        bpy.ops.render.render(write_still=True)
        print(f"[静帧 1080p] {fname} 完成，耗时 {time.time() - t0:.2f}s", flush=True)
    print(f"[静帧] 全部 {len(KEY_SHOTS)} 张高清关键帧完成，总耗时 {time.time() - t_all:.1f}s -> {STILLS_DIR}", flush=True)


def render_bench(rig):
    os.makedirs(RENDERS_DIR, exist_ok=True)
    scene = rig["scene"]
    configure_cycles(scene, res_x=2560, res_y=1440, samples=28)
    for theme, t_s, fname in [
        ("papercraft", 2.6, "bench_paper.png"),
        ("candyland", 21.0, "bench_cnd.png"),
        ("aurora", 35.4, "bench_aur.png"),
    ]:
        apply_scene_state(rig, t_s, force_theme=theme)
        cpos, ctgt, lens, fstop = eval_camera(t_s)
        set_camera_pose(rig["cam"], cpos, ctgt, lens, fstop)
        scene.render.filepath = os.path.join(RENDERS_DIR, fname)
        t0 = time.time()
        bpy.ops.render.render(write_still=True)
        print(f"[测速 2560x1440 @ 28spp] {fname}: {time.time() - t0:.2f}s", flush=True)


def encode_mp4(frames_subdir, fps, res_y, mp4_name):
    out_dir = os.path.join(RENDERS_DIR, frames_subdir)
    mp4_out = os.path.join(RENDERS_DIR, mp4_name)
    cmd = [
        "ffmpeg", "-y", "-framerate", str(fps),
        "-i", os.path.join(out_dir, "frame_%04d.png"),
        "-c:v", "libx264", "-preset", "medium" if res_y < 1000 else "slow",
        "-crf", "18" if res_y < 1000 else "16",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart",
        mp4_out,
    ]
    subprocess.run(cmd, check=True)
    print(f"[合成完成] {mp4_out}", flush=True)


def render_video_preset(rig, res_x, res_y, fps, samples, frames_subdir, mp4_name, shard_idx=0, shard_total=1):
    out_dir = os.path.join(RENDERS_DIR, frames_subdir)
    os.makedirs(out_dir, exist_ok=True)
    scene = rig["scene"]
    configure_cycles(scene, res_x=res_x, res_y=res_y, samples=samples)
    scene.render.fps = fps
    total_f = int(round(TOTAL_SECONDS * fps))
    scene.frame_start = 1
    scene.frame_end = total_f
    t_start = time.time()
    rendered = 0
    for frame in range(1, total_f + 1):
        if (frame - 1) % shard_total != shard_idx:
            continue
        out_path = os.path.join(out_dir, f"frame_{frame:04d}.png")
        if os.path.exists(out_path) and os.path.getsize(out_path) > 4000:
            continue
        t_sec = (frame - 1) / float(fps)
        apply_scene_state(rig, t_sec)
        cpos, ctgt, lens, fstop = eval_camera(t_sec)
        set_camera_pose(rig["cam"], cpos, ctgt, lens, fstop)
        scene.render.filepath = out_path
        f0 = time.time()
        bpy.ops.render.render(write_still=True)
        rendered += 1
        if rendered <= 5 or rendered % 25 == 0 or frame == total_f:
            dt = time.time() - f0
            print(f"[W{shard_idx}/{shard_total} {res_y}p{fps}] 帧 {frame}/{total_f} ({t_sec:.2f}s) 单帧 {dt:.2f}s 累计 {(time.time()-t_start)/60:.1f}m", flush=True)

    if shard_total == 1:
        encode_mp4(frames_subdir, fps, res_y, mp4_name)


def render_full_video(rig, samples=28, shard_idx=0, shard_total=1):
    render_video_preset(rig, 2560, 1440, FPS, samples, "film_6themes_2k60", "christmas_six_themes_2k60.mp4", shard_idx, shard_total)


def main():
    extra = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    mode = extra[0] if extra else "--stills"
    samples = 28
    if "--samples" in extra and extra.index("--samples") + 1 < len(extra):
        samples = int(extra[extra.index("--samples") + 1])
    shard_idx, shard_total = 0, 1
    if "--shard" in extra and extra.index("--shard") + 1 < len(extra):
        si, st = extra[extra.index("--shard") + 1].split("/")
        shard_idx, shard_total = int(si), int(st)

    if mode == "--encode-540p":
        encode_mp4("preview_6themes_540p24", 24, 540, "christmas_preview_6themes_540p24.mp4")
        return
    if mode == "--encode-2k60":
        encode_mp4("film_6themes_2k60", FPS, 1440, "christmas_six_themes_2k60.mp4")
        return

    rig = assemble_full_scene()
    if shard_idx == 0:
        apply_scene_state(rig, 35.4, force_theme="aurora", train_prog_override=0.14)
        cpos, ctgt, lens, fstop = eval_camera(35.4)
        set_camera_pose(rig["cam"], cpos, ctgt, lens, fstop)
        bpy.ops.wm.save_as_mainfile(filepath=BLEND_OUT)
        print(f"[工程已保存] {BLEND_OUT}", flush=True)

    if mode == "--build-only":
        return
    elif mode == "--stills":
        render_stills(rig)
    elif mode == "--stills-2k":
        only = None
        if "--only" in extra and extra.index("--only") + 1 < len(extra):
            only = [x.strip() for x in extra[extra.index("--only") + 1].split(",") if x.strip()]
        render_stills_2k(rig, samples=samples if "--samples" in extra else 64, only_prefixes=only)
    elif mode == "--bench":
        render_bench(rig)
    elif mode == "--preview-540p":
        render_video_preset(rig, 960, 540, 24, 16, "preview_6themes_540p24", "christmas_preview_6themes_540p24.mp4", shard_idx, shard_total)
    elif mode == "--render":
        render_full_video(rig, samples=samples, shard_idx=shard_idx, shard_total=shard_total)
    else:
        print(f"未知模式: {mode}")


if __name__ == "__main__":
    main()
