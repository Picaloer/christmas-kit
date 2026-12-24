"""
模块职责：在独立无头 Blender 5.2.2 进程中构建全部 6 组蒸汽朋克机械英雄资产，
干净导出 6 个内嵌贴图 .glb 至 assets/models/sp_*.glb，并渲染 Cycles 棚拍总览图与细节特写图。

运行方式：
  & "D:\Softwares\Blender\blender.exe" --background --python blender/build_steampunk_assets.py
"""
import math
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
from steampunk.materials import build_steampunk_materials
from steampunk.build_tree_clockwork import build_tree_clockwork
from steampunk.build_train import build_steampunk_train
from steampunk.build_bridge_gears import build_bridge_and_gears
from steampunk.build_cottage_kit import build_cottage_kit
from steampunk.build_carousel_windmill import build_carousel_and_windmill
from steampunk.build_aerial_fleet import build_aerial_fleet


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def render_previews(mats: dict):
    """临时摆出 3×2 暖米色摄影棚阵与关键机械特写，使用 Cycles CPU 渲染验收图（不污染已导出 GLB）。"""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    try:
        scene.cycles.use_denoising = True
    except Exception:
        pass
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.image_settings.file_format = "PNG"

    world = bpy.data.worlds.new("SteampunkStudio")
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
    bg.inputs["Color"].default_value = (0.72, 0.65, 0.54, 1.0)
    bg.inputs["Strength"].default_value = 0.78

    def add_area(name, loc, target, power, size, color):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = power
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lo)

    add_area("Key", (-8, -10, 11), (0, 0, 1.2), 2200, 7.0, (1.0, 0.94, 0.82))
    add_area("Fill", (10, -7, 7), (0, 0, 1.2), 950, 8.0, (0.88, 0.93, 1.0))
    add_area("Rim", (0, 11, 9), (0, 0, 1.6), 1400, 8.0, (1.0, 0.95, 0.86))

    studio_col = ensure_collection("_SP_Studio")
    add_beveled_box("SP_Studio_Floor", (30, 24, 0.2), (0, 0, -0.1), (0, 0, 0), mats["stone_base"], studio_col, bevel=0.01, segs=1)

    # 排布 3×2 总览陈列
    bpy.data.objects["SP_TreePlaza_Left"].location = (-4.8, 2.2, 0)
    bpy.data.objects["SP_TreePlaza_Right"].location = (-4.8, 2.2, 0)
    bpy.data.objects["SP_TreeCollar_Root"].location = (-4.8, 2.2, 0)
    bpy.data.objects["SP_Orrery_Root"].location = (-4.8, 2.2, 2.4)

    bpy.data.objects["SP_Train_Engine"].location = (0.0, 1.6, 0)
    bpy.data.objects["SP_Train_Engine"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["SP_Train_Tender"].location = (0.54, 2.50, 0)
    bpy.data.objects["SP_Train_Tender"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["SP_Train_Coach_0"].location = (1.18, 3.58, 0)
    bpy.data.objects["SP_Train_Coach_0"].rotation_euler = (0, 0, -0.58)
    bpy.data.objects["SP_Train_Coach_1"].location = (1.88, 4.74, 0)
    bpy.data.objects["SP_Train_Coach_1"].rotation_euler = (0, 0, -0.58)

    # 注意：预览前已导出 GLB；此处将 SP_Carousel_Plinth 中央木马底座的实心圆盘问题已根治，同时把空中编队错开方便审阅
    bpy.data.objects["SP_Airship_Root"].location = (3.4, 2.8, 2.15)
    bpy.data.objects["SP_Airship_Root"].rotation_euler = (0, 0, -0.42)

    bpy.data.objects["SP_PondBridge_Root"].location = (-4.8, -2.5, 0)
    bpy.data.objects["SP_GroundGear_M"].location = (-2.8, -3.2, 0.019)
    bpy.data.objects["SP_GroundGear_S"].location = (-3.1, -2.7, 0.016)
    bpy.data.objects["SP_Market_GearPole"].location = (-3.8, -2.0, 0)

    bpy.data.objects["SP_Carousel_GearKit"].location = (0.0, -2.4, 0)
    bpy.data.objects["SP_Carousel_GearKit"].scale = (0.8, 0.8, 0.8)
    bpy.data.objects["SP_Carousel_Crown"].hide_render = True
    bpy.data.objects["SP_Windmill_Root"].location = (2.6, -2.4, 0)
    bpy.data.objects["SP_Windmill_Root"].scale = (0.95, 0.95, 0.95)

    bpy.data.objects["SP_Cottage_Wall_A"].location = (4.4, -2.6, 0)
    bpy.data.objects["SP_Cottage_Roof_A"].location = (4.4, -1.92, 1.26)
    bpy.data.objects["SP_Cottage_Wall_B"].location = (6.3, -2.6, 0)
    bpy.data.objects["SP_Cottage_Roof_B"].location = (6.3, -1.92, 1.26)
    bpy.data.objects["SP_Cottage_Wall_C"].location = (8.2, -2.6, 0)
    bpy.data.objects["SP_Cottage_Roof_C"].location = (8.2, -1.92, 1.26)
    bpy.data.objects["SP_Balloon_Teal"].location = (5.0, 2.0, 1.0)
    bpy.data.objects["SP_Balloon_Red"].location = (6.3, 2.2, 1.4)
    bpy.data.objects["SP_Balloon_Purple"].location = (7.5, 2.0, 1.0)
    bpy.data.objects["SP_MechBird_Root"].location = (-1.6, 2.8, 2.4)
    bpy.data.objects["SP_MechBird_Root"].rotation_euler = (0, 0, -0.4)

    cam_data = bpy.data.cameras.new("SPPreviewCam")
    cam_data.lens = 38
    cam_obj = bpy.data.objects.new("SPPreviewCam", cam_data)
    cam_obj.location = (0.2, -14.8, 9.6)
    cam_obj.rotation_euler = (Vector((0.2, 0.2, 1.2)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam_obj)
    scene.camera = cam_obj
    scene.render.filepath = os.path.join(SCRIPT_DIR, "preview_steampunk_grid.png")
    bpy.ops.render.render(write_still=True)
    print(f"[Cycles预览] 已输出 {scene.render.filepath}")

    # 细节特写：树腰齿轮灯笼环 + 天体仪 + 火车齿轮煤水车
    cam_data.lens = 50
    cam_obj.location = (-1.6, -5.8, 3.6)
    cam_obj.rotation_euler = (Vector((-2.6, 2.0, 1.7)) - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
    scene.render.resolution_x = 1024
    scene.render.resolution_y = 720
    scene.render.filepath = os.path.join(SCRIPT_DIR, "preview_steampunk_detail.png")
    bpy.ops.render.render(write_still=True)
    print(f"[Cycles预览] 已输出 {scene.render.filepath}")


def main():
    # 支持命令行附加 `-- --only tree` 仅重烘导出指定套件，快速迭代不重跑其余资产
    only_filter = None
    if "--" in sys.argv:
        extra = sys.argv[sys.argv.index("--") + 1:]
        if "--only" in extra and extra.index("--only") + 1 < len(extra):
            only_filter = extra[extra.index("--only") + 1].strip().lower()

    reset_scene()
    mats = build_steampunk_materials()

    os.makedirs(MODELS_DIR, exist_ok=True)
    if only_filter == "tree":
        build_tree_clockwork(mats)
        bake_collection_orm("SP_TreeClockwork", resolution=1024, ao_distance=0.45)
        export_collection_glb("SP_TreeClockwork", os.path.join(MODELS_DIR, "sp_tree_clockwork.glb"))
        return
    if only_filter == "carousel":
        build_carousel_and_windmill(mats)
        bake_collection_orm("SP_CarouselWindmill", resolution=512, ao_distance=0.55)
        export_collection_glb("SP_CarouselWindmill", os.path.join(MODELS_DIR, "sp_carousel_windmill.glb"))
        return
    if only_filter == "cottage":
        build_cottage_kit(mats)
        bake_collection_orm("SP_CottageKit", resolution=512, ao_distance=0.40)
        export_collection_glb("SP_CottageKit", os.path.join(MODELS_DIR, "sp_cottage_kit.glb"))
        return

    build_tree_clockwork(mats)
    build_steampunk_train(mats)
    build_bridge_and_gears(mats)
    build_cottage_kit(mats)
    build_carousel_and_windmill(mats)
    build_aerial_fleet(mats)

    exports = [
        ("SP_TreeClockwork", "sp_tree_clockwork.glb", 1024, 0.45),
        ("SP_Train", "sp_train.glb", 1024, 0.50),
        ("SP_BridgeGears", "sp_bridge_gears.glb", 512, 0.45),
        ("SP_CottageKit", "sp_cottage_kit.glb", 512, 0.40),
        ("SP_CarouselWindmill", "sp_carousel_windmill.glb", 512, 0.55),
        ("SP_AerialFleet", "sp_aerial_fleet.glb", 512, 0.55),
    ]
    for col_name, fname, ao_res, ao_dist in exports:
        bake_collection_orm(col_name, resolution=ao_res, ao_distance=ao_dist)
        export_collection_glb(col_name, os.path.join(MODELS_DIR, fname))

    render_previews(mats)
    blend_path = os.path.join(SCRIPT_DIR, "steampunk_assets.blend")
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
    print(f"[Blender工程] 已保存 {blend_path}")


if __name__ == "__main__":
    main()
