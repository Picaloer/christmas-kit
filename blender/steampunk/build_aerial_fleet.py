"""
模块职责：构建蒸汽朋克空中编队（Collection: SP_AerialFleet -> sp_aerial_fleet.glb）。
严格参照 sources/steampunk_aerial_buildings_assembly.jpg，全零件独立拆分建模：
  - SP_Airship_Root：16 瓣帆布气囊 + 5 道铆钉铜箍 + 上下龙骨 + 避雷针尖锥 + 十字尾翼
                    + 后置 4 叶螺旋桨（SP_Airship_PropRear） + 悬索 + 船形红木吊舱 + 左右侧桨（SP_Airship_PropL/R）
  - SP_Balloon_Teal / SP_Balloon_Red / SP_Balloon_Purple：3 只菱格纹热气球 + 燃烧器 + 吊索 + 沙袋编织篮
  - SP_MechBird_Root：雕花黄铜发条飞鸟 + 背部旋转齿轮 + 独立左/右扑翼（SP_Bird_WingL/R，每侧 5 层羽片）
"""
import math
import bmesh
from mathutils import Vector
from common_materials import (
    ensure_collection,
    make_empty,
    add_beveled_box,
    add_cyl,
    add_sphere,
    add_torus,
    _finish_mesh,
    _box_project_uv,
)
from steampunk.primitives import add_spur_gear, add_rivet_ring


def _create_airship_envelope(name, length, max_r, mat, col, parent):
    """创建带 16 瓣纵棱起伏的纺锤形飞艇气囊（沿 Y 轴延伸，车头朝 -Y）。"""
    bm = bmesh.new()
    rings = 18
    segs = 24
    ring_verts = []
    for ri in range(rings):
        t = ri / (rings - 1)  # 0=船头(-Y), 1=船尾(+Y)
        y = (t - 0.5) * length
        # 优雅微胖前圆后收纺锤剖面
        s = math.sin(t * math.pi)
        taper = 1.08 - 0.24 * t
        r_base = max(0.015, max_r * (s ** 0.72) * taper)
        verts = []
        for si in range(segs):
            a = (si / segs) * math.pi * 2.0
            # 12 瓣轻微鼓囊起伏营造帆布绑缚张力
            gore = 1.0 + 0.03 * abs(math.sin(a * 6.0))
            r = r_base * gore
            verts.append(bm.verts.new((math.cos(a) * r, y, math.sin(a) * r)))
        ring_verts.append(verts)

    for ri in range(rings - 1):
        for si in range(segs):
            ns = (si + 1) % segs
            bm.faces.new((ring_verts[ri][si], ring_verts[ri][ns], ring_verts[ri + 1][ns], ring_verts[ri + 1][si]))

    nose = bm.verts.new((0, -length * 0.5 - 0.02, 0))
    tail = bm.verts.new((0, length * 0.5 + 0.02, 0))
    for si in range(segs):
        ns = (si + 1) % segs
        bm.faces.new((nose, ring_verts[0][ns], ring_verts[0][si]))
        bm.faces.new((tail, ring_verts[-1][si], ring_verts[-1][ns]))

    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            u = (math.atan2(co.z, co.x) + math.pi) / (2.0 * math.pi)
            v = co.y / length + 0.5
            loop[uv_layer].uv = (u, v)
    return _finish_mesh(name, bm, (0, 0, 0), (0, 0, 0), mat, col, parent, smooth=True)


def _create_propeller(name, blade_r, loc, rot, mats, col, parent):
    """创建独立可旋转的 4 叶黄铜镶边红铜螺旋桨。"""
    hub = make_empty(name, loc, col, parent)
    hub.rotation_euler = rot
    add_cyl(f"{name}_Hub", blade_r * 0.22, blade_r * 0.14, blade_r * 0.42, 10, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, hub)
    for i in range(4):
        a = (i / 4.0) * math.pi * 2.0
        add_beveled_box(
            f"{name}_Blade_{i}",
            (blade_r * 0.28, blade_r * 0.04, blade_r * 0.88),
            (math.cos(a) * blade_r * 0.52, 0, math.sin(a) * blade_r * 0.52),
            (0.28, -a + math.pi * 0.5, 0),
            mats["copper"],
            col,
            hub,
            bevel=0.008,
            segs=1,
        )
    return hub


def _build_airship(mats: dict, col):
    root = make_empty("SP_Airship_Root", (0, 0, 0), col)
    length = 2.65
    max_r = 0.62
    env_z = 0.62

    env_grp = make_empty("SP_Airship_EnvelopeGrp", (0, 0, env_z), col, root)
    _create_airship_envelope("SP_Airship_Envelope", length, max_r, mats["airship_canvas"], col, env_grp)

    # 5 道铆钉黄铜箍环 + 沿纵轴分布
    for idx, t in enumerate([0.16, 0.32, 0.50, 0.68, 0.84]):
        y = (t - 0.5) * length
        s = math.sin(t * math.pi)
        r = max_r * (s ** 0.72) * (1.08 - 0.24 * t) + 0.015
        add_torus(f"SP_Airship_Band_{idx}", r, 0.022, 24, 6, (0, y, 0), (math.pi * 0.5, 0, 0), mats["brass"], col, env_grp)
        add_rivet_ring(f"SP_Airship_Riv_{idx}", r + 0.016, 12, 0.012, (0, y, 0), (0, 0, 0), mats["brass_bright"], col, env_grp, axis="Y")

    # 顶部/底部弧形黄铜龙骨脊条
    for sz in [-1, 1]:
        add_beveled_box(
            f"SP_Airship_Keel_{sz}",
            (0.036, 1.52, 0.042),
            (0, -0.02, sz * (max_r + 0.04)),
            (0, 0, 0),
            mats["brass"],
            col,
            env_grp,
            bevel=0.008,
            segs=1,
        )

    # 船头黄铜帽罩 + 避雷针尖锥
    add_cyl("SP_Airship_NoseCap", 0.20, 0.06, 0.18, 14, (0, -length * 0.5 - 0.05, 0), (math.pi * 0.5, 0, 0), mats["brass"], col, env_grp)
    add_cyl("SP_Airship_NoseSpike", 0.026, 0.005, 0.34, 8, (0, -length * 0.5 - 0.26, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, env_grp)
    add_torus("SP_Airship_NoseRing", 0.095, 0.012, 12, 6, (0, -length * 0.5 - 0.16, 0), (math.pi * 0.5, 0, 0), mats["brass_bright"], col, env_grp)

    # 十字形黄铜框帆布尾翼（4 片）
    tail_y = length * 0.34
    for i in range(4):
        ang = i * math.pi * 0.5
        fg = make_empty(f"SP_Airship_Fin_{i}", (0, tail_y, 0), col, env_grp)
        fg.rotation_euler = (0, ang, 0)
        add_beveled_box(f"SP_Airship_FinCloth_{i}", (0.018, 0.62, 0.42), (0, 0.08, 0.48), (-0.28, 0, 0), mats["airship_canvas"], col, fg, bevel=0.004, segs=1)
        add_beveled_box(f"SP_Airship_FinFrame_{i}", (0.030, 0.66, 0.04), (0, 0.06, 0.68), (-0.24, 0, 0), mats["brass"], col, fg, bevel=0.006, segs=1)
        add_beveled_box(f"SP_Airship_FinRear_{i}", (0.030, 0.04, 0.44), (0, 0.36, 0.44), (0.0, 0, 0), mats["brass"], col, fg, bevel=0.006, segs=1)

    # 尾锥 + 后置独立旋转 4 叶螺旋桨
    add_cyl("SP_Airship_TailCap", 0.16, 0.05, 0.18, 12, (0, length * 0.5 + 0.05, 0), (-math.pi * 0.5, 0, 0), mats["copper"], col, env_grp)
    _create_propeller("SP_Airship_PropRear", 0.28, (0, length * 0.5 + 0.18, 0), (0, 0, 0), mats, col, env_grp)

    # 船形红木黄铜吊舱（位于气囊下方）
    gon = make_empty("SP_Airship_Gondola", (0, -0.08, -0.18), col, root)
    add_beveled_box("SP_Gon_Hull", (0.48, 1.18, 0.28), (0, 0, 0), (0, 0, 0), mats["mahogany"], col, gon, bevel=0.07, segs=2)
    add_beveled_box("SP_Gon_DeckRim", (0.52, 1.24, 0.045), (0, 0, 0.14), (0, 0, 0), mats["brass"], col, gon, bevel=0.012, segs=1)
    add_beveled_box("SP_Gon_Keel", (0.09, 1.06, 0.065), (0, 0, -0.16), (0, 0, 0), mats["bronze"], col, gon, bevel=0.014, segs=1)
    # 船首斜桅
    add_cyl("SP_Gon_Bowsprit", 0.022, 0.012, 0.36, 8, (0, -0.72, 0.16), (math.pi * 0.42, 0, 0), mats["brass"], col, gon)
    # 吊舱客舱与两侧 3 扇暖光拱形舷窗
    add_beveled_box("SP_Gon_Cabin", (0.40, 0.72, 0.22), (0, 0.04, 0.24), (0, 0, 0), mats["mahogany"], col, gon, bevel=0.03, segs=1)
    add_beveled_box("SP_Gon_CabinRoof", (0.44, 0.76, 0.042), (0, 0.04, 0.36), (0, 0, 0), mats["copper"], col, gon, bevel=0.012, segs=1)
    for sx in [-1, 1]:
        for wy in [-0.20, 0.04, 0.28]:
            add_sphere(f"SP_Gon_Win_{sx}_{wy}", 0.056, (sx * 0.205, wy, 0.24), (0.35, 0.9, 1.05), (0, 0, 0), mats["window_glow"], col, gon, 8, 6)
            add_torus(f"SP_Gon_WinRing_{sx}_{wy}", 0.058, 0.011, 10, 5, (sx * 0.212, wy, 0.24), (0, math.pi * 0.5, 0), mats["brass_bright"], col, gon)
        # 两侧外伸推进器短舱 + 独立小螺旋桨
        add_beveled_box(f"SP_Gon_OutStrut_{sx}", (0.18, 0.05, 0.04), (sx * 0.30, 0.14, 0.02), (0, 0, 0), mats["brass"], col, gon, bevel=0.008, segs=1)
        add_cyl(f"SP_Gon_OutPod_{sx}", 0.068, 0.052, 0.26, 10, (sx * 0.40, 0.14, 0.02), (math.pi * 0.5, 0, 0), mats["copper"], col, gon)
        pname = "SP_Airship_PropR" if sx > 0 else "SP_Airship_PropL"
        _create_propeller(pname, 0.15, (sx * 0.40, 0.30, 0.02), (0, 0, 0), mats, col, gon)

    # 8 根斜拉悬吊缆绳连接吊舱与气囊两侧铜箍
    for sx in [-1, 1]:
        for idx, y_off in enumerate([-0.48, -0.18, 0.14, 0.44]):
            p0 = Vector((sx * 0.22, y_off - 0.08, -0.02))
            p1 = Vector((sx * 0.38, y_off, env_z - 0.34))
            v = p1 - p0
            rot = v.normalized().to_track_quat("Z", "Y").to_euler()
            add_cyl(f"SP_Airship_Cable_{sx}_{idx}", 0.008, 0.008, v.length, 5, tuple((p0 + p1) * 0.5), tuple(rot), mats["rope"], col, root)

    return root


def _create_balloon_envelope(name, height, max_r, mat, col, parent):
    """创建复古膨润泪滴形热气球球囊（带 12 瓣轻微鼓包起伏）。"""
    bm = bmesh.new()
    rings = 16
    segs = 24
    ring_verts = []
    for ri in range(rings):
        t = ri / (rings - 1)  # 0=下燃烧口, 1=顶冠
        z = t * height
        if t < 0.52:
            u = t / 0.52
            r_base = max_r * (0.28 + 0.72 * math.sin(u * math.pi * 0.5) ** 0.85)
        else:
            u = (t - 0.52) / 0.48
            r_base = max_r * max(0.06, math.cos(u * math.pi * 0.5) ** 0.88)
        verts = []
        for si in range(segs):
            a = (si / segs) * math.pi * 2.0
            gore = 1.0 + 0.032 * abs(math.sin(a * 6.0))
            r = r_base * gore
            verts.append(bm.verts.new((math.cos(a) * r, math.sin(a) * r, z)))
        ring_verts.append(verts)

    for ri in range(rings - 1):
        for si in range(segs):
            ns = (si + 1) % segs
            bm.faces.new((ring_verts[ri][si], ring_verts[ri][ns], ring_verts[ri + 1][ns], ring_verts[ri + 1][si]))

    top_c = bm.verts.new((0, 0, height + 0.02))
    bot_c = bm.verts.new((0, 0, 0.0))
    for si in range(segs):
        ns = (si + 1) % segs
        bm.faces.new((top_c, ring_verts[-1][si], ring_verts[-1][ns]))
        bm.faces.new((bot_c, ring_verts[0][ns], ring_verts[0][si]))

    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            u = (math.atan2(co.y, co.x) + math.pi) / (2.0 * math.pi)
            v = co.z / height
            loop[uv_layer].uv = (u, v)
    return _finish_mesh(name, bm, (0, 0, 0), (0, 0, 0), mat, col, parent, smooth=True)


def _build_balloon(name: str, mat_key: str, mats: dict, col):
    root = make_empty(name, (0, 0, 0), col)
    # 编织吊篮（底部原点 z=0）
    add_cyl(f"{name}_Basket", 0.16, 0.19, 0.28, 12, (0, 0, 0.14), (0, 0, 0), mats["wicker"], col, root)
    add_torus(f"{name}_BasketRim", 0.195, 0.018, 14, 6, (0, 0, 0.275), (0, 0, 0), mats["brass"], col, root)
    add_torus(f"{name}_BasketBase", 0.162, 0.016, 14, 6, (0, 0, 0.02), (0, 0, 0), mats["bronze"], col, root)
    # 4 只小压舱沙袋
    for i in range(4):
        a = i * math.pi * 0.5 + math.pi * 0.25
        add_sphere(f"{name}_Bag_{i}", 0.042, (math.cos(a) * 0.20, math.sin(a) * 0.20, 0.18), (0.85, 0.85, 1.35), (0, 0, 0), mats["airship_canvas"], col, root, 7, 5)

    # 燃烧器铜环与暖金火焰核心
    add_torus(f"{name}_BurnerRing", 0.145, 0.022, 14, 6, (0, 0, 0.58), (0, 0, 0), mats["copper"], col, root)
    add_sphere(f"{name}_Burner", 0.075, (0, 0, 0.62), (0.85, 0.85, 1.35), (0, 0, 0), mats["burner_glow"], col, root, 10, 8)

    # 4 根斜拉悬索
    for i in range(4):
        a = i * math.pi * 0.5 + math.pi * 0.25
        p0 = Vector((math.cos(a) * 0.18, math.sin(a) * 0.18, 0.28))
        p1 = Vector((math.cos(a) * 0.145, math.sin(a) * 0.145, 0.58))
        v = p1 - p0
        rot = v.normalized().to_track_quat("Z", "Y").to_euler()
        add_cyl(f"{name}_Rope_{i}", 0.008, 0.008, v.length, 5, tuple((p0 + p1) * 0.5), tuple(rot), mats["rope"], col, root)

    # 膨润菱格纹球囊 + 黄铜赤道环 + 顶冠铜盖
    env_grp = make_empty(f"{name}_EnvGrp", (0, 0, 0.62), col, root)
    _create_balloon_envelope(f"{name}_Envelope", 1.28, 0.56, mats[mat_key], col, env_grp)
    add_torus(f"{name}_EqRing", 0.575, 0.018, 24, 6, (0, 0, 0.68), (0, 0, 0), mats["brass"], col, env_grp)
    add_cyl(f"{name}_CrownCap", 0.15, 0.04, 0.09, 12, (0, 0, 1.28), (0, 0, 0), mats["brass_bright"], col, env_grp)
    add_sphere(f"{name}_CrownBall", 0.036, (0, 0, 1.35), (1, 1, 1), (0, 0, 0), mats["brass_bright"], col, env_grp, 8, 6)
    return root


def _build_mech_bird(mats: dict, col):
    """关节可动发条黄铜机械鸟（机身朝 Blender -Y，独立扑动双翼 + 背部外露齿轮）。"""
    root = make_empty("SP_MechBird_Root", (0, 0, 0), col)
    # 雕花流线机身
    add_sphere("SP_Bird_Body", 0.16, (0, 0.04, 0.0), (0.85, 1.55, 0.88), (0.14, 0, 0), mats["brass"], col, root, 14, 10)
    add_torus("SP_Bird_ChestBand", 0.145, 0.018, 14, 6, (0, -0.06, 0.0), (math.pi * 0.48, 0, 0), mats["copper"], col, root)
    # 头部 + 发光琥珀圆眼 + 尖喙
    add_sphere("SP_Bird_Head", 0.105, (0, -0.22, 0.08), (0.94, 1.05, 0.96), (0, 0, 0), mats["brass_bright"], col, root, 12, 8)
    add_cyl("SP_Bird_Beak", 0.042, 0.005, 0.16, 8, (0, -0.36, 0.06), (math.pi * 0.56, 0, 0), mats["copper"], col, root)
    for sx in [-1, 1]:
        add_sphere(f"SP_Bird_Eye_{sx}", 0.025, (sx * 0.072, -0.26, 0.11), (1, 1, 1), (0, 0, 0), mats["filament_glow"], col, root, 8, 6)
        add_torus(f"SP_Bird_EyeRing_{sx}", 0.028, 0.006, 8, 4, (sx * 0.072, -0.26, 0.11), (0, math.pi * 0.5, 0), mats["bronze"], col, root)

    # 背部外露可旋转发条小齿轮
    add_spur_gear(
        "SP_Bird_BackGear",
        0.095,
        10,
        0.028,
        0.02,
        4,
        0.026,
        (0, 0.04, 0.14),
        (0, 0, 0),
        mats["brass_bright"],
        mats["copper"],
        col,
        root,
        with_rivets=False,
    )

    # 扇形红铜尾羽（5 片）
    for i in range(5):
        ang = (i - 2) * 0.18
        add_beveled_box(
            f"SP_Bird_Tail_{i}",
            (0.055, 0.28, 0.014),
            (math.sin(ang) * 0.14, 0.34, -0.02 + abs(i - 2) * 0.008),
            (-0.14, 0, -ang),
            mats["copper"],
            col,
            root,
            bevel=0.004,
            segs=1,
        )

    # 左右独立关节扑翼（每侧 5 片错叠层次黄铜羽片）
    for side, wname in [(-1, "SP_Bird_WingL"), (1, "SP_Bird_WingR")]:
        wing = make_empty(wname, (side * 0.12, -0.02, 0.05), col, root)
        # 肩部铰链齿轮
        add_cyl(f"{wname}_Hinge", 0.045, 0.045, 0.05, 10, (0, 0, 0), (math.pi * 0.5, 0, 0), mats["bronze"], col, wing)
        # 主翼前缘骨梁
        add_beveled_box(
            f"{wname}_Spar",
            (0.56, 0.042, 0.032),
            (side * 0.28, 0.02, 0.06),
            (0, -side * 0.22, -side * 0.12),
            mats["brass_bright"],
            col,
            wing,
            bevel=0.006,
            segs=1,
        )
        for f in range(5):
            span = 0.28 + (4 - f) * 0.065
            fx = side * (0.12 + f * 0.105)
            fy = 0.08 + f * 0.024
            fz = 0.04 + f * 0.02
            add_beveled_box(
                f"{wname}_Feather_{f}",
                (0.11, span, 0.014),
                (fx, fy, fz),
                (-0.08, -side * 0.18, -side * (0.28 + f * 0.11)),
                mats["brass"] if f % 2 == 0 else mats["copper"],
                col,
                wing,
                bevel=0.004,
                segs=1,
            )
    return root


def build_aerial_fleet(mats: dict):
    col = ensure_collection("SP_AerialFleet")
    _build_airship(mats, col)
    _build_balloon("SP_Balloon_Teal", "balloon_teal", mats, col)
    _build_balloon("SP_Balloon_Red", "balloon_red", mats, col)
    _build_balloon("SP_Balloon_Purple", "balloon_purple", mats, col)
    _build_mech_bird(mats, col)
    return col
