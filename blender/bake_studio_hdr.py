"""
模块职责：使用 Blender 5.2 Cycles 离线渲染 360° 等距柱状维多利亚暖冷双色摄影棚 HDRI。
输出路径：assets/env/victorian_studio.hdr（512×256 RGB HDR，供 Three.js RGBELoader + PMREMGenerator 作为金属反射环境 IBL）。

运行方式：
  & "D:\\Softwares\\Blender\\blender.exe" --background --python blender/bake_studio_hdr.py
"""
import math
import os
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
OUT_HDR = os.path.join(PROJECT_ROOT, "assets", "env", "victorian_studio.hdr")


def _configure_cycles(samples: int = 32):
    """优先启用 RTX CUDA/OPTIX GPU 加速渲染，无 GPU 时自动回退 CPU。"""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    try:
        scene.cycles.use_denoising = True
    except Exception:
        pass
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for backend in ("CUDA", "OPTIX"):
            prefs.compute_device_type = backend
            prefs.refresh_devices()
            gpu_devices = [d for d in prefs.devices if d.type == backend]
            if gpu_devices:
                for d in prefs.devices:
                    d.use = d.type == backend
                scene.cycles.device = "GPU"
                print(f"[HDRI渲染] 启用 Cycles GPU backend={backend} devices={len(gpu_devices)}")
                return
    except Exception as exc:
        print(f"[HDRI渲染] GPU 初始化失败，回退 CPU reason={exc}")
    scene.cycles.device = "CPU"
    print("[HDRI渲染] 使用 Cycles CPU 渲染")


def _add_emissive_panel(name: str, loc: tuple[float, float, float], size: tuple[float, float], color: tuple[float, float, float], strength: float):
    """创建朝向原点的自发光摄影棚柔光板（在 HDR 中形成平滑且高对比度的金属高光反射条带）。"""
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = (size[0], size[1], 1.0)
    # 平面默认法线朝 +Z，使其正面（+Z）指向世界原点 (0, 0, 0)
    direction = Vector((0.0, 0.0, 0.0)) - Vector(loc)
    if direction.length > 1e-4:
        obj.rotation_euler = direction.to_track_quat("Z", "Y").to_euler()

    mat = bpy.data.materials.new(name=f"Mat_{name}")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (color[0], color[1], color[2], 1.0)
    em.inputs["Strength"].default_value = strength
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    obj.data.materials.append(mat)
    return obj


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    _configure_cycles(samples=32)

    # 360° 等距柱状 HDR 导出参数
    scene.render.resolution_x = 512
    scene.render.resolution_y = 256
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "HDR"
    scene.render.image_settings.color_mode = "RGB"
    scene.view_settings.view_transform = "Raw"
    scene.view_settings.exposure = 0.0

    # 深午夜胡桃木底穹顶（保留暗部金属轮廓反差，避免高光发灰）
    world = bpy.data.worlds.new("VictorianStudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.05, 0.08, 0.14, 1.0)
    bg.inputs["Strength"].default_value = 0.24

    # 4 块摄影棚柔光反射板：顶柔光 + 右前暖金主光条 + 左后冷靛蓝轮廓光 + 底部红木暖反弹
    _add_emissive_panel("OverheadSoftbox", (0.0, 0.0, 7.5), (8.5, 6.0), (1.0, 0.87, 0.65), 5.2)
    _add_emissive_panel("WarmKeyStrip", (6.5, -5.5, 3.8), (5.5, 4.5), (1.0, 0.72, 0.34), 4.6)
    _add_emissive_panel("CoolRimPanel", (-6.5, 5.0, 4.2), (6.0, 4.8), (0.32, 0.56, 0.96), 2.8)
    _add_emissive_panel("MahoganyFloorBounce", (0.0, 0.0, -4.5), (24.0, 24.0), (0.26, 0.15, 0.08), 0.95)

    # 全景等距柱状相机位于原点
    cam_data = bpy.data.cameras.new("StudioEnvCam")
    cam_data.type = "PANO"
    if hasattr(cam_data, "panorama_type"):
        cam_data.panorama_type = "EQUIRECTANGULAR"
    elif hasattr(cam_data, "cycles") and hasattr(cam_data.cycles, "panorama_type"):
        cam_data.cycles.panorama_type = "EQUIRECTANGULAR"
    cam_obj = bpy.data.objects.new("StudioEnvCam", cam_data)
    cam_obj.location = (0.0, 0.0, 0.0)
    cam_obj.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    os.makedirs(os.path.dirname(OUT_HDR), exist_ok=True)
    scene.render.filepath = OUT_HDR
    bpy.ops.render.render(write_still=True)

    size_kb = os.path.getsize(OUT_HDR) / 1024.0
    print(f"[HDRI渲染] 已输出 path={OUT_HDR} sizeKB={size_kb:.1f}")


if __name__ == "__main__":
    main()
