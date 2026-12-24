"""
模块职责：在独立无头 Blender 5.2 进程中构建全部 4 组水墨雪韵冬景英雄资产，
执行 Cycles GPU/CPU 离线 ORM AO 烘焙、干净导出内嵌贴图 .glb 至 assets/models/ink_*.glb，
并渲染 Cycles 棚拍总览图 blender/preview_inkwinter_grid.png。

运行方式：
  & "D:\Softwares\Blender\blender.exe" --background --python blender/build_inkwinter_assets.py
"""
import os
import sys
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(SCRIPT_DIR)
MODELS_DIR = os.path.join(PROJECT_ROOT, "assets", "models")
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from common_materials import ensure_collection, add_beveled_box, export_collection_glb
from bake_ao import bake_collection_orm
from inkwinter.materials import build_inkwinter_materials
from inkwinter.build_tree_inkwinter import build_tree_inkwinter
from inkwinter.build_train import build_inkwinter_train
from inkwinter.build_cottage_kit import build_inkwinter_cottage_kit
from inkwinter.build_carousel_windmill import build_inkwinter_carousel_windmill


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def render_previews(mats: dict):
    """在雅致水墨青黛摄影棚中渲染水墨雪韵全套资产总览图。"""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 20
    try:
        scene.cycles.use_denoising = True
    except Exception:
        pass
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("InkWinterStudio")
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.14, 0.19, 0.21, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    def add_area(name, loc, target, power, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = power
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lo)

    add_area("Key", (-8, -10, 11), (0, 0, 1.4), 2200, 7.0, (1.0, 0.95, 0.86))
    add_area("Fill", (10, -7, 7), (0, 0, 1.4), 1000, 8.0, (0.78, 0.92, 0.88))
    add_area("Rim", (0, 11, 9), (0, 0, 1.6), 1200, 8.0, (0.96, 0.86, 0.72))

    studio_col = ensure_collection("_INK_Studio")
    add_beveled_box("INK_Studio_Floor", (32, 24, 0.2), (0, 0, -0.1), (0, 0, 0), mats["ink_slate"], studio_col, bevel=0.01, segs=1)

    bpy.data.objects["INK_TreePlaza_Left"].location = (-4.4, 2.0, 0)
    bpy.data.objects["INK_TreePlaza_Right"].location = (-4.4, 2.0, 0)
    bpy.data.objects["INK_TreeSpiral_Root"].location = (-4.4, 2.0, 0)
    bpy.data.objects["INK_LanternTopper_Root"].location = (-4.4, 2.0, 4.0)

    bpy.data.objects["INK_Train_Engine"].location = (0.4, 1.6, 0)
    bpy.data.objects["INK_Train_Engine"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["INK_Train_Tender"].location = (0.94, 2.50, 0)
    bpy.data.objects["INK_Train_Tender"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["INK_Train_Coach_0"].location = (1.58, 3.58, 0)
    bpy.data.objects["INK_Train_Coach_0"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["INK_Train_Coach_1"].location = (2.28, 4.74, 0)
    bpy.data.objects["INK_Train_Coach_1"].rotation_euler = (0, 0, -0.58)

    bpy.data.objects["INK_Carousel_Kit"].location = (-3.6, -2.5, 0)
    bpy.data.objects["INK_Carousel_Kit"].scale = (0.78, 0.78, 0.78)
    bpy.data.objects["INK_Carousel_Canopy"].location = (-3.6, -2.5, 0.22)
    bpy.data.objects["INK_Carousel_Canopy"].scale = (0.78, 0.78, 0.78)
    bpy.data.objects["INK_Crane_Root"].location = (-1.6, -2.6, 0)
    bpy.data.objects["INK_Crane_Root"].scale = (1.8, 1.8, 1.8)
    bpy.data.objects["INK_Market_LanternPole"].location = (-0.2, -2.4, 0)
    bpy.data.objects["INK_Windmill_Root"].location = (1.6, -2.4, 0)
    bpy.data.objects["INK_Windmill_Root"].scale = (0.92, 0.92, 0.92)

    bpy.data.objects["INK_SkyLantern_0"].location = (4.2, 2.8, 2.4)
    bpy.data.objects["INK_SkyLantern_1"].location = (5.4, 2.4, 2.9)
    bpy.data.objects["INK_SkyLantern_2"].location = (6.5, 2.9, 2.3)

    bpy.data.objects["INK_Cottage_Wall_A"].location = (4.0, -2.4, 0)
    bpy.data.objects["INK_Cottage_Roof_A"].location = (4.0, -1.72, 1.26)
    bpy.data.objects["INK_Cottage_Wall_B"].location = (6.0, -2.4, 0)
    bpy.data.objects["INK_Cottage_Roof_B"].location = (6.0, -1.72, 1.26)
    bpy.data.objects["INK_Cottage_Wall_C"].location = (8.0, -2.4, 0)
    bpy.data.objects["INK_Cottage_Roof_C"].location = (8.0, -1.72, 1.26)

    cam_data = bpy.data.cameras.new("INKPreviewCam")
    cam_data.lens = 36
    cam_obj = bpy.data.objects.new("INKPreviewCam", cam_data)
    cam_obj.location = (0.8, -15.2, 9.2)
    cam_obj.rotation_euler = (Vector((0.8, 0.2, 1.3)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    scene.render.filepath = os.path.join(SCRIPT_DIR, "preview_inkwinter_grid.png")
    bpy.ops.render.render(write_still=True)
    print(f"[Cycles预览] 已输出 {scene.render.filepath}")


def main():
    only_filter = None
    if "--" in sys.argv:
        extra = sys.argv[sys.argv.index("--") + 1:]
        if "--only" in extra and extra.index("--only") + 1 < len(extra):
            only_filter = extra[extra.index("--only") + 1].strip().lower()

    reset_scene()
    mats = build_inkwinter_materials()
    os.makedirs(MODELS_DIR, exist_ok=True)

    builders = {
        "tree": (build_tree_inkwinter, "INK_TreeInkWinter", "ink_tree_inkwinter.glb", 512, 0.45),
        "train": (build_inkwinter_train, "INK_Train", "ink_train.glb", 512, 0.50),
        "cottage": (build_inkwinter_cottage_kit, "INK_CottageKit", "ink_cottage_kit.glb", 512, 0.40),
        "carousel": (build_inkwinter_carousel_windmill, "INK_CarouselWindmill", "ink_carousel_windmill.glb", 512, 0.55),
    }

    if only_filter in builders:
        fn, col_name, fname, ao_res, ao_dist = builders[only_filter]
        fn(mats)
        bake_collection_orm(col_name, resolution=ao_res, ao_distance=ao_dist)
        export_collection_glb(col_name, os.path.join(MODELS_DIR, fname), image_format="PNG")
        return

    for fn, col_name, fname, ao_res, ao_dist in builders.values():
        fn(mats)
        bake_collection_orm(col_name, resolution=ao_res, ao_distance=ao_dist)
        export_collection_glb(col_name, os.path.join(MODELS_DIR, fname), image_format="PNG")

    render_previews(mats)
    blend_path = os.path.join(SCRIPT_DIR, "inkwinter_assets.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"[Blender工程] 已保存 {blend_path}")


if __name__ == "__main__":
    main()
