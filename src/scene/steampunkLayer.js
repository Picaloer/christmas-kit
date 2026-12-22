/**
 * 模块职责：将 Blender 5.2 导出的 6 组蒸汽朋克模块化机械 .glb 装配进立体书场景层级，
 * 并由单一归一化过渡进度 progress ∈ [0, 1] 驱动分阶段机械变形、咬合齿轮旋转、列车无缝接轨、
 * 飞艇/热气球/机械鸟巡航与过渡蒸汽火花特效。
 *
 * 零穿模契约：
 *   - 双半圆黄铜阶环严格按 X<0 / X>0 挂入 leftTerrain / rightTerrain；
 *   - 圣诞树腰环与天体仪挂入 treeSpinGroup，自动随 V-Fold 中轴折叠；
 *   - 4 栋小屋改造套件分别挂入各自 root 与 roofLocal（03 号小屋掀顶无缝同步）；
 *   - 冰湖拱桥、雪地齿轮群与路灯严格分挂左右书页并避开铁轨与滑冰轨迹；
 *   - 蒸汽朋克列车与原纸艺列车共用同一条 trackCurve 与动态跨页吸附逻辑；
 *   - 空中编队（飞艇、3 热气球、2 机械鸟）仅在书本充分展开（>140°）时渐显。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';
import { cloneGlbNode } from './glbAssetLoader.js';
import { computeSteampunkMorphWaves } from './themeRegistry.js';

/** 遍历子树，将发光材质注册进昼夜联动列表，同时保存独立基准倍率以便乘以 morph 权重 */
function collectEmissiveEntries(root, outEntries, dayScale = 0.65, nightScale = 2.6) {
  const seen = new Set();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (seen.has(mat.uuid)) return;
    const mn = mat.name || '';
    if (
      mn.includes('WindowGlow') ||
      mn.includes('Bulb') ||
      mn.includes('FilamentGlow') ||
      mn.includes('MoonGlow') ||
      mn.includes('SunGlow') ||
      mn.includes('BurnerGlow')
    ) {
      seen.add(mat.uuid);
      outEntries.push({
        mat,
        day: mn.includes('Filament') || mn.includes('Moon') || mn.includes('Sun') || mn.includes('Burner') ? 1.55 : dayScale,
        night: mn.includes('Filament') || mn.includes('Moon') || mn.includes('Sun') || mn.includes('Burner') ? 3.4 : nightScale,
      });
    }
  });
}

/** 弹性微弹出曲线（用于机械零部件从书页中利落升起落位） */
function easeOutMechanical(t) {
  const x = clamp(t, 0, 1);
  const c1 = 1.15;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * 构建完整的蒸汽朋克机械风格转换层。
 */
export function createSteampunkLayer(opts) {
  const {
    spAssets,
    leftTerrain,
    rightTerrain,
    leftArch,
    rightArch,
    leftKinetic,
    rightKinetic,
    fxRoot,
    treeResult,
    cottagesResult,
    marketResult,
    carouselResult,
    windmillResult,
    paperTrainResult,
    trackCurve,
    EXPLODED_LAYERS,
    emissiveWindows,
    localLights,
    markEntity,
    markIgnore,
  } = opts;

  if (!spAssets) {
    return {
      available: false,
      update() {},
      getTrainChimneyAnchor: () => null,
      getMorphSmokeBurst: () => {},
    };
  }

  const spEmissives = [];
  const spLights = [];
  const spinningGears = []; // { obj, axis: 'x'|'y'|'z', speed }
  const bobbers = []; // { obj, basePos, ampY, freq, phase, rotAmp }

  const registerSpLight = (light, day, night) => {
    spLights.push({ light, day, night, group: 'core' });
  };

  // ==================== 1. 中央双半圆黄铜广场 + 圣诞树齿轮灯笼腰环 + 树顶天体仪 ====================
  const plazaLeft = cloneGlbNode(spAssets.treeClockwork, 'SP_TreePlaza_Left');
  const plazaRight = cloneGlbNode(spAssets.treeClockwork, 'SP_TreePlaza_Right');
  if (plazaLeft) {
    plazaLeft.position.set(0, 0.0, -0.35);
    plazaLeft.visible = false;
    markIgnore(plazaLeft);
    leftTerrain.add(plazaLeft);
  }
  if (plazaRight) {
    plazaRight.position.set(0, 0.0, -0.35);
    plazaRight.visible = false;
    markIgnore(plazaRight);
    rightTerrain.add(plazaRight);
  }

  const treeSpinGroup = treeResult?.treeSpinGroup || treeResult?.treeWrap;
  const collarRoot = cloneGlbNode(spAssets.treeClockwork, 'SP_TreeCollar_Root', true);
  if (collarRoot && treeSpinGroup) {
    collarRoot.position.set(0, 0.0, 0);
    collarRoot.visible = false;
    markIgnore(collarRoot);
    collectEmissiveEntries(collarRoot, spEmissives, 1.4, 3.2);
    // 3 层反向咬合大齿圈 + 8 枚行星小齿轮（Three.js 中水平绕 Y 轴转动）
    for (let i = 0; i < 3; i++) {
      const g = collarRoot.getObjectByName(`SP_Collar_Gear_${i}`);
      if (g) spinningGears.push({ obj: g, axis: 'y', speed: i % 2 === 0 ? 0.55 : -0.72 });
    }
    for (let i = 0; i < 8; i++) {
      const g = collarRoot.getObjectByName(`SP_Collar_SatGear_${i}`);
      if (g) spinningGears.push({ obj: g, axis: 'y', speed: i % 2 === 0 ? -1.4 : 1.4 });
    }
    const collarLight = new THREE.PointLight(0xffb85c, 0, 5.2, 1.6);
    collarLight.position.set(0, 1.55, 1.25);
    collarRoot.add(collarLight);
    registerSpLight(collarLight, 0.45, 2.8);
    treeSpinGroup.add(collarRoot);
  }

  const orreryRoot = cloneGlbNode(spAssets.treeClockwork, 'SP_Orrery_Root', true);
  const orreryRings = [];
  if (orreryRoot && treeSpinGroup) {
    orreryRoot.position.set(0, 4.02, 0);
    orreryRoot.visible = false;
    markIgnore(orreryRoot);
    collectEmissiveEntries(orreryRoot, spEmissives, 1.6, 3.6);
    for (let i = 0; i < 3; i++) {
      const r = orreryRoot.getObjectByName(`SP_Orrery_Ring_${i}`);
      if (r) orreryRings.push({ obj: r, speed: i === 0 ? 0.78 : i === 1 ? -0.52 : 0.34 });
    }
    const sideGear = orreryRoot.getObjectByName('SP_Orrery_SideGear_0');
    if (sideGear) spinningGears.push({ obj: sideGear, axis: 'x', speed: 1.5 });
    const orreryLight = new THREE.PointLight(0xffcf72, 0, 7.6, 1.4);
    orreryLight.position.set(0, 0.82, 0);
    orreryRoot.add(orreryLight);
    registerSpLight(orreryLight, 0.65, 3.4);
    treeSpinGroup.add(orreryRoot);
  }

  // ==================== 2. 冰湖拱形黄铜桁架桥 + 雪地咬合齿轮群 + 多臂复古黄铜路灯 ====================
  const groundGroupItems = [];

  const pondBridge = cloneGlbNode(spAssets.bridgeGears, 'SP_PondBridge_Root');
  if (pondBridge) {
    // 精准跨在左前冰湖后颈凹口处（避开滑冰小人椭圆与外环铁轨）
    pondBridge.position.set(-4.08, 0.04, 0.88);
    pondBridge.rotation.y = 0.52;
    pondBridge.scale.setScalar(0.92);
    pondBridge.visible = false;
    markIgnore(pondBridge);
    leftTerrain.add(pondBridge);
    groundGroupItems.push({ obj: pondBridge, baseScale: 0.92, baseY: 0.04, delay: 0.08 });
  }

  // 散落于雪地四周安全空地的咬合黄铜齿轮群（按 X<0 / X>0 严格挂载到左右书页）
  const gearClusters = [
    { x: -1.45, z: 0.92, node: 'SP_GroundGear_L', s: 0.78, speed: 0.45 },
    { x: -1.04, z: 1.24, node: 'SP_GroundGear_M', s: 0.74, speed: -0.68 },
    { x: -6.48, z: 3.12, node: 'SP_GroundGear_L', s: 0.72, speed: -0.4 },
    { x: -6.22, z: 2.52, node: 'SP_GroundGear_S', s: 0.85, speed: 0.92 },
    { x: -5.45, z: -2.42, node: 'SP_GroundGear_M', s: 0.82, speed: 0.58 },
    { x: 1.48, z: 1.15, node: 'SP_GroundGear_M', s: 0.86, speed: 0.56 },
    { x: 1.88, z: 0.76, node: 'SP_GroundGear_S', s: 0.82, speed: -0.88 },
    { x: 5.92, z: 3.35, node: 'SP_GroundGear_L', s: 0.76, speed: 0.42 },
    { x: 6.32, z: 2.75, node: 'SP_GroundGear_M', s: 0.72, speed: -0.62 },
    { x: 5.45, z: -1.65, node: 'SP_GroundGear_S', s: 0.9, speed: 0.75 },
  ];
  gearClusters.forEach((gc, idx) => {
    const g = cloneGlbNode(spAssets.bridgeGears, gc.node);
    if (!g) return;
    g.position.set(gc.x, 0.02, gc.z);
    g.scale.setScalar(gc.s);
    g.visible = false;
    markIgnore(g);
    (gc.x < 0 ? leftTerrain : rightTerrain).add(g);
    spinningGears.push({ obj: g, axis: 'y', speed: gc.speed });
    groundGroupItems.push({ obj: g, baseScale: gc.s, baseY: 0.02, delay: idx * 0.04 });
  });

  // 4 盏多臂复古黄铜路灯（点缀书页四角步道旁）
  const spLampSpots = [
    { x: -5.3, z: 4.55, rot: 0.25 },
    { x: 5.35, z: 4.55, rot: -0.25 },
    { x: -2.02, z: 0.22, rot: 0.8 },
    { x: 2.02, z: -0.15, rot: -0.8 },
  ];
  spLampSpots.forEach((ls, idx) => {
    const lamp = cloneGlbNode(spAssets.bridgeGears, 'SP_Lamp_Steampunk', true);
    if (!lamp) return;
    lamp.position.set(ls.x, 0.02, ls.z);
    lamp.rotation.y = ls.rot;
    lamp.scale.setScalar(0.95);
    lamp.visible = false;
    markIgnore(lamp);
    collectEmissiveEntries(lamp, spEmissives, 0.75, 2.8);
    const cg = lamp.getObjectByName('SP_Lamp_CollarGear');
    if (cg) spinningGears.push({ obj: cg, axis: 'z', speed: idx % 2 === 0 ? 1.1 : -1.1 });
    const pt = new THREE.PointLight(0xffb858, 0, 4.2, 1.8);
    pt.position.set(0, 1.05, 0);
    lamp.add(pt);
    registerSpLight(pt, 0.2, 2.1);
    (ls.x < 0 ? leftTerrain : rightTerrain).add(lamp);
    groundGroupItems.push({ obj: lamp, baseScale: 0.95, baseY: 0.02, delay: 0.1 + idx * 0.05 });
  });

  // ==================== 3. 建筑改造套件：4 栋小屋 + 木马底座 + 机械风车 + 市集齿轮灯柱 ====================
  const buildingItems = [];

  // 3A. 4 栋暖心小屋铜管/钟表/齿轮套件（03 号屋顶齿轮随屋顶掀开！）
  const cottageNodes = cottagesResult?.cottageNodes || [];
  cottageNodes.forEach((cn, idx) => {
    const wallKit = cloneGlbNode(spAssets.cottageKit, 'SP_Cottage_WallKit');
    if (wallKit) {
      wallKit.visible = false;
      markIgnore(wallKit);
      for (const gn of ['SP_Cottage_Gear_0', 'SP_Cottage_Gear_1']) {
        const g = wallKit.getObjectByName(gn);
        if (g) spinningGears.push({ obj: g, axis: 'z', speed: gn.endsWith('0') ? 0.85 : -1.05 });
      }
      const hm = wallKit.getObjectByName('SP_Cottage_HandM');
      if (hm) spinningGears.push({ obj: hm, axis: 'z', speed: -0.25 });
      cn.root.add(wallKit);
      buildingItems.push({ obj: wallKit, baseScale: 1.0, baseY: 0, delay: idx * 0.06, mode: 'scale' });
    }
    if (cn.roofLocal) {
      const roofKit = cloneGlbNode(spAssets.cottageKit, 'SP_Cottage_RoofKit');
      if (roofKit) {
        roofKit.visible = false;
        markIgnore(roofKit);
        for (const gn of ['SP_Cottage_RoofGear_0', 'SP_Cottage_RoofGear_1']) {
          const g = roofKit.getObjectByName(gn);
          if (g) spinningGears.push({ obj: g, axis: 'z', speed: gn.endsWith('0') ? 0.62 : -0.9 });
        }
        cn.roofLocal.add(roofKit);
        buildingItems.push({ obj: roofKit, baseScale: 1.0, baseY: 0, delay: 0.05 + idx * 0.06, mode: 'scale' });
      }
    }
  });

  // 3B. 旋转木马黄铜齿轮底座与冠饰套件
  const carouselKit = cloneGlbNode(spAssets.carouselWindmill, 'SP_Carousel_GearKit');
  if (carouselKit && carouselResult?.root) {
    carouselKit.visible = false;
    markIgnore(carouselKit);
    const ring = carouselKit.getObjectByName('SP_Carousel_RingGear');
    if (ring) spinningGears.push({ obj: ring, axis: 'y', speed: 0.42 });
    for (let i = 0; i < 4; i++) {
      const sg = carouselKit.getObjectByName(`SP_Carousel_SatGear_${i}`);
      if (sg) spinningGears.push({ obj: sg, axis: 'y', speed: -1.18 });
    }
    carouselResult.root.add(carouselKit);
    buildingItems.push({ obj: carouselKit, baseScale: 1.0, baseY: 0, delay: 0.08, mode: 'scaleY' });
  }

  // 3C. 蒸汽朋克机械风车（与原纸风车同位无缝交叉切换）
  const spWindmill = cloneGlbNode(spAssets.carouselWindmill, 'SP_Windmill_Root', true);
  let spWindmillRotor = null;
  if (spWindmill) {
    spWindmill.position.set(6.55, 0.02, -3.95);
    spWindmill.rotation.y = -0.65;
    spWindmill.scale.setScalar(0.76);
    spWindmill.visible = false;
    markIgnore(spWindmill);
    collectEmissiveEntries(spWindmill, spEmissives, 0.72, 2.6);
    spWindmillRotor = spWindmill.getObjectByName('SP_Windmill_Rotor');
    rightArch.add(spWindmill);
  }

  // 3D. 市集 2 根齿轮顶机械灯柱（放在市集左右前外侧）
  if (marketResult?.marketRoot) {
    for (const [px, pz] of [[-1.62, 0.62], [1.62, 0.62]]) {
      const mp = cloneGlbNode(spAssets.bridgeGears, 'SP_Market_GearPole', true);
      if (!mp) continue;
      mp.position.set(px, 0, pz);
      mp.visible = false;
      markIgnore(mp);
      collectEmissiveEntries(mp, spEmissives, 0.8, 2.7);
      const pg = mp.getObjectByName('SP_Market_PoleGear');
      if (pg) spinningGears.push({ obj: pg, axis: 'z', speed: px < 0 ? 0.95 : -0.95 });
      marketResult.marketRoot.add(mp);
      buildingItems.push({ obj: mp, baseScale: 1.0, baseY: 0, delay: 0.14, mode: 'scaleY' });
    }
  }

  // ==================== 4. 蒸汽朋克黄铜列车编组（同轨同位无缝接管） ====================
  const spEngine = new THREE.Group();
  spEngine.visible = false;
  const engMesh = cloneGlbNode(spAssets.train, 'SP_Train_Engine', true);
  const spWheels = [];
  const spRods = [];
  if (engMesh) {
    spEngine.add(engMesh);
    collectEmissiveEntries(engMesh, spEmissives, 0.65, 2.6);
    for (let i = 0; i < 6; i++) {
      const w = engMesh.getObjectByName(`SP_Train_Wheel_${i}`);
      if (w) spWheels.push(w);
    }
    const rL = engMesh.getObjectByName('SP_Train_Rod_L');
    const rR = engMesh.getObjectByName('SP_Train_Rod_R');
    if (rL) spRods.push(rL);
    if (rR) spRods.push(rR);
  }
  const spChimneyAnchor = new THREE.Object3D();
  spChimneyAnchor.position.set(0, 0.96, 0.43);
  spEngine.add(spChimneyAnchor);

  const spHeadSpot = new THREE.SpotLight(0xffd27a, 0, 11.2, Math.PI * 0.25, 0.56, 1.3);
  spHeadSpot.position.set(0, 0.58, 0.62);
  const spHeadTarget = new THREE.Object3D();
  spHeadTarget.position.set(0, 0.02, 4.3);
  spEngine.add(spHeadSpot, spHeadTarget);
  spHeadSpot.target = spHeadTarget;

  const spHeadPt = new THREE.PointLight(0xffcc6e, 0, 2.8, 1.8);
  spHeadPt.position.set(0, 0.58, 0.78);
  spEngine.add(spHeadPt);

  const spTender = new THREE.Group();
  spTender.visible = false;
  const tenMesh = cloneGlbNode(spAssets.train, 'SP_Train_Tender');
  if (tenMesh) spTender.add(tenMesh);

  const spCoaches = ['SP_Train_Coach_0', 'SP_Train_Coach_1'].map((name) => {
    const c = new THREE.Group();
    c.visible = false;
    const cm = cloneGlbNode(spAssets.train, name, true);
    if (cm) {
      c.add(cm);
      collectEmissiveEntries(cm, spEmissives, 0.7, 2.5);
    }
    return c;
  });

  const spUnits = [
    { obj: spEngine, offset: 0 },
    { obj: spTender, offset: 0.96 },
    { obj: spCoaches[0], offset: 2.02 },
    { obj: spCoaches[1], offset: 3.3 },
  ];
  spUnits.forEach((u) => {
    markIgnore(u.obj);
    rightKinetic.add(u.obj);
  });
  const trackLen = trackCurve.getLength();

  // ==================== 5. 空中编队（飞艇 + 3 热气球 + 2 发条机械鸟） ====================
  const aerialRoot = new THREE.Group();
  aerialRoot.name = 'steampunk-aerial-fleet';
  aerialRoot.visible = false;
  markIgnore(aerialRoot);
  fxRoot.add(aerialRoot);

  // 5A. 维多利亚飞艇
  const airship = cloneGlbNode(spAssets.aerialFleet, 'SP_Airship_Root', true);
  const airshipProps = [];
  if (airship) {
    airship.scale.setScalar(1.08);
    airship.position.set(3.2, 6.25, -3.55);
    airship.rotation.y = -0.58;
    collectEmissiveEntries(airship, spEmissives, 0.9, 2.8);
    for (const pn of ['SP_Airship_PropRear', 'SP_Airship_PropL', 'SP_Airship_PropR']) {
      const p = airship.getObjectByName(pn);
      if (p) airshipProps.push(p);
    }
    const airLight = new THREE.PointLight(0xffcb74, 0, 5.5, 1.5);
    airLight.position.set(0, -0.35, 0);
    airship.add(airLight);
    registerSpLight(airLight, 0.2, 1.8);
    aerialRoot.add(airship);
    bobbers.push({ obj: airship, basePos: airship.position.clone(), ampY: 0.22, freq: 0.65, phase: 0.4, rotAmp: 0.035 });
  }

  // 5B. 3 只复古菱格纹热气球（严格对应原图左远青金 / 左中绯红金 / 右中紫金）
  const balloonSpecs = [
    { node: 'SP_Balloon_Teal', pos: [-7.35, 4.75, -4.35], s: 0.98, phase: 0.0 },
    { node: 'SP_Balloon_Red', pos: [-5.35, 5.85, -4.65], s: 1.24, phase: 1.9 },
    { node: 'SP_Balloon_Purple', pos: [7.15, 5.0, -3.45], s: 1.12, phase: 3.4 },
  ];
  balloonSpecs.forEach((bs) => {
    const b = cloneGlbNode(spAssets.aerialFleet, bs.node, true);
    if (!b) return;
    b.position.set(...bs.pos);
    b.scale.setScalar(bs.s);
    collectEmissiveEntries(b, spEmissives, 1.4, 3.4);
    aerialRoot.add(b);
    bobbers.push({ obj: b, basePos: b.position.clone(), ampY: 0.26, freq: 0.58, phase: bs.phase, rotAmp: 0.04 });
  });

  // 5C. 2 只关节扑翼发条机械鸟
  const birds = [];
  const birdSpecs = [
    { pos: [-2.85, 6.05, -2.55], rotY: 0.68, s: 1.05, phase: 0.2 },
    { pos: [5.45, 5.85, -3.2], rotY: -0.78, s: 0.88, phase: 2.4 },
  ];
  birdSpecs.forEach((bs) => {
    const bird = cloneGlbNode(spAssets.aerialFleet, 'SP_MechBird_Root', true);
    if (!bird) return;
    bird.position.set(...bs.pos);
    bird.rotation.y = bs.rotY;
    bird.scale.setScalar(bs.s);
    collectEmissiveEntries(bird, spEmissives, 1.2, 3.0);
    const wingL = bird.getObjectByName('SP_Bird_WingL');
    const wingR = bird.getObjectByName('SP_Bird_WingR');
    const backGear = bird.getObjectByName('SP_Bird_BackGear');
    if (backGear) spinningGears.push({ obj: backGear, axis: 'y', speed: 2.2 });
    aerialRoot.add(bird);
    birds.push({ obj: bird, wingL, wingR, basePos: bird.position.clone(), phase: bs.phase, baseRotY: bs.rotY });
  });

  // ==================== 6. 变形过渡鎏金火星与暖蒸汽脉冲粒子 ====================
  const sparkCount = 96;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = new Float32Array(sparkCount * 3);
  const sparkLife = new Float32Array(sparkCount);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xffd175,
    size: 0.22,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  markIgnore(sparkPoints);
  fxRoot.add(sparkPoints);

  let lastProgress = 0;
  let sparkActiveTimer = 0;

  const triggerSparks = () => {
    sparkActiveTimer = 1.1;
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * 5.2;
      sparkPos[i * 3] = Math.cos(a) * r;
      sparkPos[i * 3 + 1] = 0.2 + Math.random() * 2.4;
      sparkPos[i * 3 + 2] = Math.sin(a) * r * 0.72;
      sparkVel[i * 3] = (Math.random() - 0.5) * 0.6;
      sparkVel[i * 3 + 1] = 1.2 + Math.random() * 2.2;
      sparkVel[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
      sparkLife[i] = 0.4 + Math.random() * 0.6;
    }
    sparkGeo.attributes.position.needsUpdate = true;
  };

  void markEntity;
  void emissiveWindows;
  void localLights;

  return {
    available: true,
    getTrainChimneyAnchor: () => spChimneyAnchor,
    triggerMorphBurst: triggerSparks,
    update(opts2) {
      const {
        progress,
        dt,
        elapsed,
        nightFactor,
        speedFactor,
        openAngleDeg,
        explodedAmt,
        trainProgress,
        windmillAngle,
      } = opts2;

      const waves = computeSteampunkMorphWaves(progress);
      const isFlatOpen = openAngleDeg >= 166;
      const foldShow = openAngleDeg > 20;

      // 进度发生明显变化时释放鎏金火花粒子强化机械重组仪式感
      if (Math.abs(progress - lastProgress) > 0.002) {
        if (sparkActiveTimer < 0.25) triggerSparks();
      }
      lastProgress = progress;

      // 1. 中央双半圆黄铜阶环 & 树腰齿轮灯笼环
      const coreE = easeOutMechanical(waves.core);
      const coreShow = foldShow && waves.core > 0.01;
      if (plazaLeft) {
        plazaLeft.visible = coreShow;
        plazaLeft.scale.set(lerp(0.84, 1.0, coreE), Math.max(0.01, coreE), lerp(0.84, 1.0, coreE));
      }
      if (plazaRight) {
        plazaRight.visible = coreShow;
        plazaRight.scale.set(lerp(0.84, 1.0, coreE), Math.max(0.01, coreE), lerp(0.84, 1.0, coreE));
      }
      if (collarRoot) {
        collarRoot.visible = coreShow;
        collarRoot.scale.set(lerp(0.35, 1.0, coreE), lerp(0.25, 1.0, coreE), lerp(0.35, 1.0, coreE));
      }

      // 2. 树顶五角星退场 & 黄铜天体仪升起
      if (treeResult?.starGroup) {
        treeResult.starGroup.visible = waves.treeStarOut > 0.02;
        treeResult.starGroup.scale.setScalar(Math.max(0.01, waves.treeStarOut));
      }
      if (treeResult?.topSnowCap) {
        treeResult.topSnowCap.scale.setScalar(lerp(0.65, 1.0, waves.treeStarOut));
      }
      if (orreryRoot) {
        const oE = easeOutMechanical(waves.orrery);
        orreryRoot.visible = foldShow && waves.orrery > 0.01;
        orreryRoot.scale.setScalar(Math.max(0.01, oE * 1.04));
        orreryRoot.position.y = lerp(3.45, 4.02, clamp(oE, 0, 1.15));
      }
      orreryRings.forEach((r) => {
        r.obj.rotation.y += dt * r.speed * (0.25 + speedFactor * 0.75);
      });

      // 3. 地面齿轮群 + 冰湖黄铜拱桥 + 多臂路灯
      groundGroupItems.forEach((it) => {
        const localT = clamp((waves.ground - it.delay) / Math.max(0.08, 1 - it.delay), 0, 1);
        const e = easeOutMechanical(localT);
        it.obj.visible = foldShow && localT > 0.01;
        if (it.obj.visible) {
          it.obj.scale.setScalar(Math.max(0.005, it.baseScale * e));
          it.obj.position.y = it.baseY - (1 - clamp(localT, 0, 1)) * 0.14;
        }
      });

      // 4. 建筑套件（小屋铜管/钟表/齿轮、木马底座、市集齿轮灯柱）
      buildingItems.forEach((it) => {
        const localT = clamp((waves.buildings - it.delay) / Math.max(0.08, 1 - it.delay), 0, 1);
        const e = easeOutMechanical(localT);
        it.obj.visible = foldShow && localT > 0.01;
        if (!it.obj.visible) return;
        if (it.mode === 'scaleY') {
          it.obj.scale.set(it.baseScale, Math.max(0.01, it.baseScale * e), it.baseScale);
        } else {
          it.obj.scale.setScalar(Math.max(0.01, it.baseScale * e));
        }
      });

      // 4B. 机械风车与原纸艺风车平滑交叉缩放
      if (windmillResult?.root && spWindmill) {
        const pOut = clamp(1 - waves.buildings * 1.25, 0, 1);
        windmillResult.root.visible = foldShow && pOut > 0.02;
        windmillResult.root.scale.setScalar(0.76 * Math.max(0.01, pOut));

        const sIn = clamp((waves.buildings - 0.12) / 0.88, 0, 1);
        spWindmill.visible = foldShow && sIn > 0.02;
        spWindmill.scale.setScalar(0.76 * Math.max(0.01, easeOutMechanical(sIn)));
        if (spWindmillRotor) spWindmillRotor.rotation.z = -windmillAngle;
      }

      // 5. 列车无缝交接（同轨同速同位）
      if (paperTrainResult?.setMorphScale) {
        paperTrainResult.setMorphScale(waves.trainPaper);
      }
      const stScale = waves.trainSteam;
      const showSteamTrain = stScale > 0.015;
      spHeadSpot.visible = isFlatOpen && showSteamTrain;
      spHeadPt.visible = isFlatOpen && showSteamTrain;
      spHeadSpot.intensity = lerp(1.0, 24.0, nightFactor) * stScale;
      spHeadPt.intensity = lerp(0.2, 2.5, nightFactor) * stScale;

      spUnits.forEach((u) => {
        const t = (((trainProgress - u.offset / trackLen) % 1) + 1) % 1;
        const pos = trackCurve.getPointAt(t);
        const tangent = trackCurve.getTangentAt(t);
        const targetParent = isFlatOpen
          ? explodedAmt > 0.05
            ? pos.x < 0
              ? leftKinetic
              : rightKinetic
            : fxRoot
          : pos.x < 0
            ? leftKinetic
            : rightKinetic;
        if (u.obj.parent !== targetParent) targetParent.add(u.obj);
        const nearCrease = !isFlatOpen && Math.abs(pos.x) < 0.98;
        u.obj.visible = openAngleDeg > 35 && !nearCrease && showSteamTrain;
        u.obj.scale.setScalar(1.22 * Math.max(0.01, stScale));
        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
      });

      const spin = elapsed * 5.2 * speedFactor;
      spWheels.forEach((w) => (w.rotation.x = spin));
      spRods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.04;
        r.position.z = 0.02 + Math.cos(spin) * 0.045;
      });

      // 6. 旋转所有齿轮（腰环、地面齿轮群、小屋钟面与屋顶齿轮、木马外齿圈、市集齿轮灯柱）
      const gSpeed = Math.max(0.15, speedFactor);
      spinningGears.forEach((g) => {
        g.obj.rotation[g.axis] += dt * g.speed * gSpeed;
      });

      // 7. 空中编队（飞艇、3 热气球、2 机械鸟），仅书页充分展开时显现
      const aerialAllowed = openAngleDeg > 140 && waves.aerial > 0.01;
      aerialRoot.visible = aerialAllowed;
      if (aerialAllowed) {
        const ae = easeOutMechanical(waves.aerial);
        bobbers.forEach((b, idx) => {
          const drift = Math.sin(elapsed * b.freq + b.phase);
          b.obj.position.y = lerp(b.basePos.y - 2.6, b.basePos.y, clamp(ae, 0, 1.12)) + drift * b.ampY;
          b.obj.position.x = b.basePos.x + Math.sin(elapsed * 0.35 + idx * 1.7) * 0.24;
          b.obj.rotation.z = Math.sin(elapsed * 0.55 + b.phase) * b.rotAmp;
        });
        airshipProps.forEach((p, idx) => {
          p.rotation.z += dt * (idx === 0 ? 9.5 : 13.0) * gSpeed;
        });
        birds.forEach((bd) => {
          const flap = Math.sin(elapsed * 5.8 + bd.phase) * 0.52;
          if (bd.wingL) bd.wingL.rotation.z = flap;
          if (bd.wingR) bd.wingR.rotation.z = -flap;
          bd.obj.position.y = lerp(bd.basePos.y - 2.0, bd.basePos.y, clamp(ae, 0, 1.1)) + Math.sin(elapsed * 1.4 + bd.phase) * 0.22;
          bd.obj.position.x = bd.basePos.x + Math.cos(elapsed * 0.45 + bd.phase) * 0.38;
          bd.obj.rotation.y = bd.baseRotY + Math.sin(elapsed * 0.45 + bd.phase) * 0.16;
        });
      }

      // 8. 同步蒸汽朋克发光材质与局部点光源（随昼夜与过渡进度双调制）
      const glowMult = clamp(progress * 1.25, 0, 1);
      spEmissives.forEach((e) => {
        e.mat.emissiveIntensity = lerp(e.day, e.night, nightFactor) * Math.max(0.2, glowMult);
      });
      spLights.forEach((l) => {
        l.light.intensity = lerp(l.day, l.night, nightFactor) * glowMult;
      });

      // 9. 更新过渡鎏金火花粒子
      if (sparkActiveTimer > 0) {
        sparkActiveTimer = Math.max(0, sparkActiveTimer - dt);
        sparkPoints.visible = true;
        sparkMat.opacity = Math.min(0.9, sparkActiveTimer * 1.1);
        for (let i = 0; i < sparkCount; i++) {
          sparkPos[i * 3] += sparkVel[i * 3] * dt;
          sparkPos[i * 3 + 1] += sparkVel[i * 3 + 1] * dt;
          sparkPos[i * 3 + 2] += sparkVel[i * 3 + 2] * dt;
        }
        sparkGeo.attributes.position.needsUpdate = true;
      } else {
        sparkPoints.visible = false;
      }
    },
  };
}
