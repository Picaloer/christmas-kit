"""
模块职责：在独立无头 Blender 5.2 进程中构建全部 4 组糖果姜饼仙境英雄资产，
执行 Cycles GPU/CPU 离线 ORM AO 烘焙、干净导出内嵌贴图 .glb 至 assets/models/cnd_*.glb，
并渲染 Cycles 棚拍总览图 blender/preview_candyland_grid.png。

运行方式：
  & "D:\Softwares\Blender\blender.exe" --background --python blender/build_candyland_assets.py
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
from candyland.materials import build_candyland_materials
from candyland.build_tree_candy import build_tree_candy
from candyland.build_train import build_candyland_train
from candyland.build_cottage_kit import build_candyland_cottage_kit
from candyland.build_carousel_windmill import build_candyland_carousel_windmill


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def render_previews(mats: dict):
    """在柔和草莓奶油摄影棚中渲染糖果姜饼全套资产总览图。"""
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

    world = bpy.data.worlds.new("CandylandStudio")
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.34, 0.22, 0.28, 1.0)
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

    add_area("Key", (-8, -10, 11), (0, 0, 1.4), 2200, 7.0, (1.0, 0.95, 0.90))
    add_area("Fill", (10, -7, 7), (0, 0, 1.4), 1100, 8.0, (1.0, 0.85, 0.92))
    add_area("Rim", (0, 11, 9), (0, 0, 1.6), 1200, 8.0, (0.85, 0.98, 0.94))

    studio_col = ensure_collection("_CND_Studio")
    add_beveled_box("CND_Studio_Floor", (32, 24, 0.2), (0, 0, -0.1), (0, 0, 0), mats["ginger_dark"], studio_col, bevel=0.01, segs=1)

    bpy.data.objects["CND_TreePlaza_Left"].location = (-4.4, 2.0, 0)
    bpy.data.objects["CND_TreePlaza_Right"].location = (-4.4, 2.0, 0)
    bpy.data.objects["CND_TreeSpiral_Root"].location = (-4.4, 2.0, 0)
    bpy.data.objects["CND_CandyTopper_Root"].location = (-4.4, 2.0, 4.0)

    bpy.data.objects["CND_Train_Engine"].location = (0.4, 1.6, 0)
    bpy.data.objects["CND_Train_Engine"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["CND_Train_Tender"].location = (0.94, 2.50, 0)
    bpy.data.objects["CND_Train_Tender"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["CND_Train_Coach_0"].location = (1.58, 3.58, 0)
    bpy.data.objects["CND_Train_Coach_0"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["CND_Train_Coach_1"].location = (2.28, 4.74, 0)
    bpy.data.objects["CND_Train_Coach_1"].rotation_euler = (0, 0, -0.58)

    bpy.data.objects["CND_Carousel_Kit"].location = (-3.6, -2.5, 0)
    bpy.data.objects["CND_Carousel_Kit"].scale = (0.78, 0.78, 0.78)
    bpy.data.objects["CND_Carousel_Canopy"].location = (-3.6, -2.5, 0.22)
    bpy.data.objects["CND_Carousel_Canopy"].scale = (0.78, 0.78, 0.78)
    bpy.data.objects["CND_Gingerbread_Root"].location = (-1.6, -2.6, 0)
    bpy.data.objects["CND_Gingerbread_Root"].scale = (1.8, 1.8, 1.8)
    bpy.data.objects["CND_Market_CandyPole"].location = (-0.2, -2.4, 0)
    bpy.data.objects["CND_Windmill_Root"].location = (1.6, -2.4, 0)
    bpy.data.objects["CND_Windmill_Root"].scale = (0.92, 0.92, 0.92)

    bpy.data.objects["CND_Balloon_Pink"].location = (4.2, 2.8, 2.4)
    bpy.data.objects["CND_Balloon_Mint"].location = (5.6, 2.4, 2.8)
    bpy.data.objects["CND_Balloon_Lemon"].location = (6.8, 2.9, 2.2)

    bpy.data.objects["CND_Cottage_Wall_A"].location = (4.0, -2.4, 0)
    bpy.data.objects["CND_Cottage_Roof_A"].location = (4.0, -1.72, 1.26)
    bpy.data.objects["CND_Cottage_Wall_B"].location = (6.0, -2.4, 0)
    bpy.data.objects["CND_Cottage_Roof_B"].location = (6.0, -1.72, 1.26)
    bpy.data.objects["CND_Cottage_Wall_C"].location = (8.0, -2.4, 0)
    bpy.data.objects["CND_Cottage_Roof_C"].location = (8.0, -1.72, 1.26)

    cam_data = bpy.data.cameras.new("CNDPreviewCam")
    cam_data.lens = 36
    cam_obj = bpy.data.objects.new("CNDPreviewCam", cam_data)
    cam_obj.location = (0.8, -15.2, 9.2)
    cam_obj.rotation_euler = (Vector((0.8, 0.2, 1.3)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    scene.render.filepath = os.path.join(SCRIPT_DIR, "preview_candyland_grid.png")
    bpy.ops.render.render(write_still=True)
    print(f"[Cycles预览] 已输出 {scene.render.filepath}")


def main():
    only_filter = None
    if "--" in sys.argv:
        extra = sys.argv[sys.argv.index("--") + 1:]
        if "--only" in extra and extra.index("--only") + 1 < len(extra):
            only_filter = extra[extra.index("--only") + 1].strip().lower()

    reset_scene()
    mats = build_candyland_materials()
    os.makedirs(MODELS_DIR, exist_ok=True)

    builders = {
        "tree": (build_tree_candy, "CND_TreeCandy", "cnd_tree_candy.glb", 512, 0.45),
        "train": (build_candyland_train, "CND_Train", "cnd_train.glb", 512, 0.50),
        "cottage": (build_candyland_cottage_kit, "CND_CottageKit", "cnd_cottage_kit.glb", 512, 0.40),
        "carousel": (build_candyland_carousel_windmill, "CND_CarouselWindmill", "cnd_carousel_windmill.glb", 512, 0.55),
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
    blend_path = os.path.join(SCRIPT_DIR, "candyland_assets.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"[Blender工程] 已保存 {blend_path}")


if __name__ == "__main__":
    main()
