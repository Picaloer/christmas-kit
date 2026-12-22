/**
 * 模块职责：将重做后的 6 组原生一体蒸汽朋克 .glb 装配进立体书场景层级，
 * 并由单一归一化过渡进度 progress ∈ [0, 1] 驱动逐建筑错峰原位融合过渡：
 *   - 01 圣诞树：树腰第 2 层纸松平滑内收，双层中空齿圈与爱迪生玻璃罩提灯原生嵌入；五角星淡出、轻盈天体仪升起；
 *   - 02 小火车：同轨同速同位无缝交接，共享同一盏 SpotLight 前照灯；
 *   - 03 暖心小屋：4 栋小屋按 [A, B, C, A] 差异化低矮内嵌钟盘/细铜管/风向标/檐下暗铜小齿轮（03 号随屋顶掀开）；
 *   - 04 冬日市集：在原 4 根木灯柱完全相同坐标原位替换为纤细古铜齿轮灯柱；
 *   - 05 冰湖拱桥：拱桥平滑凝现并附柔和暖金蓝图余辉，雪边仅保留 4 枚克制暗铜小齿轮；
 *   - 06 木马/风车/天空编队：木马贴底单圈齿圈、原木蒸汽风车同位切换、飞艇/热气球/机械鸟高空柔现微降。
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
        day: mn.includes('Filament') || mn.includes('Moon') || mn.includes('Sun') || mn.includes('Burner') ? 1.45 : dayScale,
        night: mn.includes('Filament') || mn.includes('Moon') || mn.includes('Sun') || mn.includes('Burner') ? 3.2 : nightScale,
      });
    }
  });
}

/** 柔和机械落位曲线（适度收敛过冲，贴合优雅纸艺呼吸感） */
function easeOutMechanical(t) {
  const x = clamp(t, 0, 1);
  const c1 = 0.85;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * 构建完整的原生一体蒸汽朋克风格转换层。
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
    glowHaloMap,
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
  const spinningGears = []; // { obj, axis: 'x'|'y'|'z', speed }
  const bobbers = []; // { obj, basePos, ampY, freq, phase, rotAmp }

  // ==================== 1. 01 圣诞树：两级外镶边半圆环 + 树腰嵌入灯笼画廊 + 轻盈天体仪 ====================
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
  const collarRoot = cloneGlbNode(spAssets.treeClockwork, 'SP_TreeCollar_Root', false);
  const collarHalos = [];
  const orreryHalos = [];
  const snowColor = new THREE.Color(0xf5f2ea);
  const goldTrimColor = new THREE.Color(0xd8a848);
  const tmpTrimColor = new THREE.Color();

  const addWarmHalo = (parent, x, y, z, scale, colorHex, bucket) => {
    if (!glowHaloMap || !parent) return;
    const spMat = new THREE.SpriteMaterial({
      map: glowHaloMap,
      color: colorHex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(spMat);
    sp.position.set(x, y, z);
    sp.scale.set(scale, scale, 1);
    markIgnore(sp);
    parent.add(sp);
    bucket.push({ mat: spMat, baseScale: scale });
  };

  if (collarRoot && treeSpinGroup) {
    collarRoot.position.set(0, 0.0, 0);
    collarRoot.visible = false;
    markIgnore(collarRoot);
    collectEmissiveEntries(collarRoot, spEmissives, 1.55, 3.4);
    // 3 层反向啮合中空大齿圈（下两层主圈 + 顶部金冠圈）+ 4 枚外露行星齿轮（与 4 盏提灯角向错开 45°）
    const collarRingSpeeds = [0.44, -0.58, 0.72];
    for (let i = 0; i < 3; i++) {
      const g = collarRoot.getObjectByName(`SP_Collar_Gear_${i}`);
      if (g) spinningGears.push({ obj: g, axis: 'y', speed: collarRingSpeeds[i] });
    }
    for (let i = 0; i < 4; i++) {
      const g = collarRoot.getObjectByName(`SP_Collar_SatGear_${i}`);
      if (g) spinningGears.push({ obj: g, axis: 'y', speed: i % 2 === 0 ? -1.25 : 1.25 });
    }
    // 为 4 盏高耸树腰爱迪生提灯添加零光源开销的炽热暖金光晕（Three.js Y-up，对应 Blender r=1.10, z=1.235+0.345）
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      addWarmHalo(collarRoot, Math.cos(a) * 1.10, 1.58, -Math.sin(a) * 1.10, 0.82, 0xffc663, collarHalos);
    }
    treeSpinGroup.add(collarRoot);
  }

  const orreryRoot = cloneGlbNode(spAssets.treeClockwork, 'SP_Orrery_Root', false);
  const orreryRings = [];
  if (orreryRoot && treeSpinGroup) {
    orreryRoot.position.set(0, 3.98, 0);
    orreryRoot.visible = false;
    markIgnore(orreryRoot);
    collectEmissiveEntries(orreryRoot, spEmissives, 1.65, 3.6);
    for (let i = 0; i < 3; i++) {
      const r = orreryRoot.getObjectByName(`SP_Orrery_Ring_${i}`);
      if (r) orreryRings.push({ obj: r, speed: i === 0 ? 0.72 : i === 1 ? -0.48 : 0.30 });
    }
    const sideGear = orreryRoot.getObjectByName('SP_Orrery_SideGear_0');
    if (sideGear) spinningGears.push({ obj: sideGear, axis: 'x', speed: 1.4 });
    // 为中心圆月与金日挂载温暖星芒光晕
    addWarmHalo(orreryRoot, 0, 0.76, 0, 1.18, 0xffe296, orreryHalos);
    const sunNode = orreryRoot.getObjectByName('SP_Orrery_Sun');
    if (sunNode) addWarmHalo(sunNode, 0, 0, 0, 0.92, 0xffba42, orreryHalos);
    treeSpinGroup.add(orreryRoot);
  }

  // ==================== 2. 05 冰湖古铜 X 桁架拱桥 + 极克制雪边暗铜小齿轮（4 枚） ====================
  const pondBridge = cloneGlbNode(spAssets.bridgeGears, 'SP_PondBridge_Root');
  const bridgeTintMats = [];
  if (pondBridge) {
    pondBridge.position.set(-4.08, 0.04, 0.88);
    pondBridge.rotation.y = 0.52;
    pondBridge.scale.setScalar(0.92);
    pondBridge.visible = false;
    // 为拱桥独立克隆材质以便在蓝图凝桥中段叠加柔和暖金自发光脉冲
    const seenMat = new Map();
    pondBridge.traverse((c) => {
      if (!c.isMesh) return;
      c.castShadow = true;
      if (c.material) {
        if (!seenMat.has(c.material.uuid)) {
          const cloned = c.material.clone();
          cloned.emissive = new THREE.Color(0xc99640);
          cloned.emissiveIntensity = 0;
          seenMat.set(c.material.uuid, cloned);
          bridgeTintMats.push(cloned);
        }
        c.material = seenMat.get(c.material.uuid);
      }
    });
    markIgnore(pondBridge);
    leftTerrain.add(pondBridge);
  }

  // 左右书页各仅保留 1 对低矮暗铜小齿轮贴地缓慢咬合，彻底告别旧版杂乱满地大齿轮
  const groundGroupItems = [];
  const gearClusters = [
    { x: -1.42, z: 0.96, node: 'SP_GroundGear_M', s: 0.72, speed: 0.42 },
    { x: -1.08, z: 1.18, node: 'SP_GroundGear_S', s: 0.70, speed: -0.66 },
    { x: 1.46, z: 1.12, node: 'SP_GroundGear_M', s: 0.72, speed: -0.44 },
    { x: 1.80, z: 0.86, node: 'SP_GroundGear_S', s: 0.68, speed: 0.68 },
  ];
  gearClusters.forEach((gc, idx) => {
    const g = cloneGlbNode(spAssets.bridgeGears, gc.node);
    if (!g) return;
    g.position.set(gc.x, 0.014, gc.z);
    g.scale.setScalar(gc.s);
    g.visible = false;
    markIgnore(g);
    (gc.x < 0 ? leftTerrain : rightTerrain).add(g);
    spinningGears.push({ obj: g, axis: 'y', speed: gc.speed });
    groundGroupItems.push({ obj: g, baseScale: gc.s, baseY: 0.014, delay: idx * 0.08 });
  });

  // ==================== 3. 建筑套件：4 栋差异化小屋 [A,B,C,A] + 木马贴底单圈齿圈 + 原木蒸汽风车 + 市集原位铜柱 ====================
  const buildingItems = [];

  // 3A. 4 栋暖心小屋差异化低矮内嵌套件（03 号屋顶部件继续挂载 roofLocal 随掀顶同步）
  const cottageNodes = cottagesResult?.cottageNodes || [];
  const cottageVariants = ['A', 'B', 'C', 'A'];
  cottageNodes.forEach((cn, idx) => {
    const variant = cottageVariants[idx % cottageVariants.length];
    const wallKit = cloneGlbNode(spAssets.cottageKit, `SP_Cottage_Wall_${variant}`);
    if (wallKit) {
      wallKit.visible = false;
      markIgnore(wallKit);
      const hm = wallKit.getObjectByName('SP_Cottage_HandM');
      if (hm) spinningGears.push({ obj: hm, axis: 'z', speed: -0.22 });
      for (const gn of ['SP_Cottage_Gear_0', 'SP_Cottage_Gear_1', 'SP_Cottage_Gear_2']) {
        const g = wallKit.getObjectByName(gn);
        if (g) spinningGears.push({ obj: g, axis: 'z', speed: gn.endsWith('1') ? -0.78 : 0.56 });
      }
      cn.root.add(wallKit);
      buildingItems.push({ obj: wallKit, baseScale: 1.0, baseY: 0, delay: idx * 0.06, mode: 'scale' });
    }
    if (cn.roofLocal) {
      const roofKit = cloneGlbNode(spAssets.cottageKit, `SP_Cottage_Roof_${variant}`);
      if (roofKit) {
        roofKit.visible = false;
        markIgnore(roofKit);
        cn.roofLocal.add(roofKit);
        buildingItems.push({ obj: roofKit, baseScale: 1.0, baseY: 0, delay: 0.05 + idx * 0.06, mode: 'scale' });
      }
    }
  });

  // 3B. 旋转木马贴底纤细古铜外齿圈与顶冠
  const carouselKit = cloneGlbNode(spAssets.carouselWindmill, 'SP_Carousel_GearKit');
  if (carouselKit && carouselResult?.root) {
    carouselKit.visible = false;
    markIgnore(carouselKit);
    const ring = carouselKit.getObjectByName('SP_Carousel_RingGear');
    if (ring) spinningGears.push({ obj: ring, axis: 'y', speed: 0.36 });
    carouselResult.root.add(carouselKit);
    buildingItems.push({ obj: carouselKit, baseScale: 1.0, baseY: 0, delay: 0.08, mode: 'scaleY' });
  }

  // 3C. 原生一体原木蒸汽风车（与原纸风车同位无缝交叉切换）
  const spWindmill = cloneGlbNode(spAssets.carouselWindmill, 'SP_Windmill_Root', false);
  let spWindmillRotor = null;
  if (spWindmill) {
    spWindmill.position.set(6.55, 0.02, -3.95);
    spWindmill.rotation.y = -0.65;
    spWindmill.scale.setScalar(0.76);
    spWindmill.visible = false;
    markIgnore(spWindmill);
    collectEmissiveEntries(spWindmill, spEmissives, 0.72, 2.5);
    spWindmillRotor = spWindmill.getObjectByName('SP_Windmill_Rotor');
    rightArch.add(spWindmill);
  }

  // 3D. 冬日市集：在原 4 根木灯柱完全相同坐标原位替换为古铜齿轮灯柱
  const marketGearPoles = [];
  const woodPoles = marketResult?.woodPoles || [];
  if (marketResult?.marketRoot && Array.isArray(marketResult.poleCoords)) {
    marketResult.poleCoords.forEach(([px, pz], idx) => {
      const mp = cloneGlbNode(spAssets.bridgeGears, 'SP_Market_GearPole', false);
      if (!mp) return;
      mp.position.set(px, 0, pz);
      mp.rotation.y = px < 0 ? 0.25 : -0.25;
      mp.visible = false;
      markIgnore(mp);
      const pg = mp.getObjectByName('SP_Market_PoleGear');
      if (pg) spinningGears.push({ obj: pg, axis: 'z', speed: idx % 2 === 0 ? 0.85 : -0.85 });
      marketResult.marketRoot.add(mp);
      marketGearPoles.push({ obj: mp, delay: idx * 0.06 });
    });
  }

  // ==================== 4. 02 蒸汽朋克红铜黄铜列车（同轨同位无缝接管） ====================
  const spEngine = new THREE.Group();
  spEngine.visible = false;
  const engMesh = cloneGlbNode(spAssets.train, 'SP_Train_Engine', false);
  const spWheels = [];
  const spRods = [];
  if (engMesh) {
    spEngine.add(engMesh);
    collectEmissiveEntries(engMesh, spEmissives, 0.65, 2.5);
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

  const spTender = new THREE.Group();
  spTender.visible = false;
  const tenMesh = cloneGlbNode(spAssets.train, 'SP_Train_Tender');
  if (tenMesh) spTender.add(tenMesh);

  const spCoaches = ['SP_Train_Coach_0', 'SP_Train_Coach_1'].map((name) => {
    const c = new THREE.Group();
    c.visible = false;
    const cm = cloneGlbNode(spAssets.train, name, false);
    if (cm) {
      c.add(cm);
      collectEmissiveEntries(cm, spEmissives, 0.7, 2.4);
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

  // ==================== 5. 06 空中编队（高空柔现微降，不再从地面穿楼窜出） ====================
  const aerialRoot = new THREE.Group();
  aerialRoot.name = 'steampunk-aerial-fleet';
  aerialRoot.visible = false;
  markIgnore(aerialRoot);
  fxRoot.add(aerialRoot);

  const airship = cloneGlbNode(spAssets.aerialFleet, 'SP_Airship_Root', false);
  const airshipProps = [];
  if (airship) {
    airship.scale.setScalar(1.06);
    airship.position.set(3.2, 6.25, -3.55);
    airship.rotation.y = -0.58;
    collectEmissiveEntries(airship, spEmissives, 0.85, 2.6);
    for (const pn of ['SP_Airship_PropRear', 'SP_Airship_PropL', 'SP_Airship_PropR']) {
      const p = airship.getObjectByName(pn);
      if (p) airshipProps.push(p);
    }
    aerialRoot.add(airship);
    bobbers.push({ obj: airship, basePos: airship.position.clone(), baseScale: 1.06, ampY: 0.22, freq: 0.65, phase: 0.4, rotAmp: 0.032 });
  }

  const balloonSpecs = [
    { node: 'SP_Balloon_Teal', pos: [-7.35, 4.75, -4.35], s: 0.96, phase: 0.0 },
    { node: 'SP_Balloon_Red', pos: [-5.35, 5.85, -4.65], s: 1.22, phase: 1.9 },
    { node: 'SP_Balloon_Purple', pos: [7.15, 5.0, -3.45], s: 1.10, phase: 3.4 },
  ];
  balloonSpecs.forEach((bs) => {
    const b = cloneGlbNode(spAssets.aerialFleet, bs.node, false);
    if (!b) return;
    b.position.set(...bs.pos);
    b.scale.setScalar(bs.s);
    collectEmissiveEntries(b, spEmissives, 1.35, 3.2);
    aerialRoot.add(b);
    bobbers.push({ obj: b, basePos: b.position.clone(), baseScale: bs.s, ampY: 0.25, freq: 0.58, phase: bs.phase, rotAmp: 0.038 });
  });

  const birds = [];
  const birdSpecs = [
    { pos: [-2.85, 6.05, -2.55], rotY: 0.68, s: 1.02, phase: 0.2 },
    { pos: [5.45, 5.85, -3.2], rotY: -0.78, s: 0.86, phase: 2.4 },
  ];
  birdSpecs.forEach((bs) => {
    const bird = cloneGlbNode(spAssets.aerialFleet, 'SP_MechBird_Root', false);
    if (!bird) return;
    bird.position.set(...bs.pos);
    bird.rotation.y = bs.rotY;
    bird.scale.setScalar(bs.s);
    collectEmissiveEntries(bird, spEmissives, 1.1, 2.8);
    const wingL = bird.getObjectByName('SP_Bird_WingL');
    const wingR = bird.getObjectByName('SP_Bird_WingR');
    const backGear = bird.getObjectByName('SP_Bird_BackGear');
    if (backGear) spinningGears.push({ obj: backGear, axis: 'y', speed: 2.0 });
    aerialRoot.add(bird);
    birds.push({ obj: bird, wingL, wingR, basePos: bird.position.clone(), baseScale: bs.s, phase: bs.phase, baseRotY: bs.rotY });
  });

  // ==================== 6. 变形过渡暖金星尘微光粒子 ====================
  const sparkCount = 72;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkVel = new Float32Array(sparkCount * 3);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xf4cd7c,
    size: 0.19,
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
    sparkActiveTimer = 1.05;
    for (let i = 0; i < sparkCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.6 + Math.random() * 5.0;
      sparkPos[i * 3] = Math.cos(a) * r;
      sparkPos[i * 3 + 1] = 0.3 + Math.random() * 2.5;
      sparkPos[i * 3 + 2] = Math.sin(a) * r * 0.72;
      sparkVel[i * 3] = (Math.random() - 0.5) * 0.45;
      sparkVel[i * 3 + 1] = 0.9 + Math.random() * 1.8;
      sparkVel[i * 3 + 2] = (Math.random() - 0.5) * 0.45;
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
    /** 着色器预热前短暂展示全部蒸汽朋克网格，避免首次切换时编译卡顿 */
    setPrewarmVisible(on) {
      if (plazaLeft) plazaLeft.visible = on;
      if (plazaRight) plazaRight.visible = on;
      if (collarRoot) collarRoot.visible = on;
      if (orreryRoot) orreryRoot.visible = on;
      if (pondBridge) pondBridge.visible = on;
      groundGroupItems.forEach((it) => (it.obj.visible = on));
      buildingItems.forEach((it) => (it.obj.visible = on));
      marketGearPoles.forEach((it) => (it.obj.visible = on));
      if (spWindmill) spWindmill.visible = on;
      spUnits.forEach((u) => (u.obj.visible = on));
      aerialRoot.visible = on;
    },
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

      if (Math.abs(progress - lastProgress) > 0.002) {
        if (sparkActiveTimer < 0.25) triggerSparks();
      }
      lastProgress = progress;

      // 1. 01 圣诞树：两级外镶边 + 第 2 层纸松内收让位给嵌入灯笼画廊
      const coreE = easeOutMechanical(waves.core);
      const coreShow = foldShow && waves.core > 0.01;
      if (plazaLeft) {
        plazaLeft.visible = coreShow;
        plazaLeft.scale.set(lerp(0.9, 1.0, coreE), Math.max(0.01, coreE), lerp(0.9, 1.0, coreE));
      }
      if (plazaRight) {
        plazaRight.visible = coreShow;
        plazaRight.scale.set(lerp(0.9, 1.0, coreE), Math.max(0.01, coreE), lerp(0.9, 1.0, coreE));
      }
      if (treeResult?.waistTier?.length) {
        const wShrink = clamp(1 - waves.core * 1.15, 0, 1);
        const wScale = lerp(0.38, 1.0, wShrink);
        treeResult.waistTier.forEach((mesh) => {
          mesh.visible = waves.core < 0.85;
          mesh.scale.set(wScale, lerp(0.6, 1.0, wShrink), wScale);
        });
      }
      if (treeResult?.setWaistClearance) {
        treeResult.setWaistClearance(waves.core);
      }
      if (collarRoot) {
        collarRoot.visible = coreShow;
        collarRoot.scale.set(lerp(0.35, 1.0, coreE), lerp(0.42, 1.0, coreE), lerp(0.35, 1.0, coreE));
      }
      // 树冠雪边平滑渐变至复古鎏金折边（呼应 01_steampunk_tree.jpg 一体工艺感）
      if (treeResult?.treeTrimMat) {
        const tm = treeResult.treeTrimMat;
        tmpTrimColor.copy(snowColor).lerp(goldTrimColor, waves.core);
        tm.color.copy(tmpTrimColor);
        tm.metalness = lerp(0.0, 0.58, waves.core);
        tm.roughness = lerp(0.92, 0.32, waves.core);
      }
      collarHalos.forEach((h, idx) => {
        const flicker = 0.86 + Math.sin(elapsed * 5.2 + idx * 1.7) * 0.14;
        h.mat.opacity = waves.core * 0.68 * flicker;
      });

      // 2. 树顶五角星退场 & 雕塑级天体仪升起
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
        orreryRoot.scale.setScalar(Math.max(0.01, oE * 1.12));
        orreryRoot.position.y = lerp(3.58, 3.98, clamp(oE, 0, 1.08));
      }
      orreryHalos.forEach((h, idx) => {
        const pulse = 0.9 + Math.sin(elapsed * 2.8 + idx * 2.1) * 0.1;
        h.mat.opacity = waves.orrery * 0.72 * pulse;
      });
      orreryRings.forEach((r) => {
        r.obj.rotation.y += dt * r.speed * (0.25 + speedFactor * 0.75);
      });

      // 3. 05 冰湖拱桥（过渡中段叠加柔和暖金蓝图余辉）+ 雪边 4 枚暗铜小齿轮
      const bWave = waves.bridge ?? waves.ground;
      if (pondBridge) {
        const be = easeOutMechanical(bWave);
        pondBridge.visible = foldShow && bWave > 0.01;
        if (pondBridge.visible) {
          pondBridge.scale.set(0.92 * Math.max(0.01, be), 0.92 * Math.max(0.01, clamp(bWave * 1.15, 0, 1)), 0.92 * Math.max(0.01, be));
          pondBridge.position.y = 0.04 - (1 - clamp(bWave, 0, 1)) * 0.12;
          const pulse = bWave > 0.1 && bWave < 0.9 ? Math.sin(bWave * Math.PI) * 0.55 : 0;
          bridgeTintMats.forEach((bm) => (bm.emissiveIntensity = pulse));
        }
      }

      groundGroupItems.forEach((it) => {
        const localT = clamp((waves.ground - it.delay) / Math.max(0.08, 1 - it.delay), 0, 1);
        const e = easeOutMechanical(localT);
        it.obj.visible = foldShow && localT > 0.01;
        if (it.obj.visible) {
          it.obj.scale.setScalar(Math.max(0.005, it.baseScale * e));
          it.obj.position.y = it.baseY - (1 - clamp(localT, 0, 1)) * 0.06;
        }
      });

      // 4. 03 差异化小屋内嵌套件 & 06 木马外齿圈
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

      // 4B. 04 冬日市集：原 4 根木灯柱原位替换古铜齿轮灯柱
      const mWave = waves.market ?? waves.buildings;
      marketGearPoles.forEach((it, idx) => {
        const localT = clamp((mWave - it.delay) / Math.max(0.1, 1 - it.delay), 0, 1);
        const e = easeOutMechanical(localT);
        it.obj.visible = foldShow && localT > 0.02;
        if (it.obj.visible) {
          it.obj.scale.set(1, Math.max(0.01, e), 1);
        }
        const wp = woodPoles[idx];
        if (wp) {
          const out = clamp(1 - localT * 1.35, 0, 1);
          wp.visible = out > 0.02;
          wp.scale.set(1, Math.max(0.01, out), 1);
        }
      });

      // 4C. 06 原木蒸汽风车与原纸艺风车同位无缝交叉缩放
      if (windmillResult?.root && spWindmill) {
        const pOut = clamp(1 - waves.buildings * 1.25, 0, 1);
        windmillResult.root.visible = foldShow && pOut > 0.02;
        windmillResult.root.scale.setScalar(0.76 * Math.max(0.01, pOut));

        const sIn = clamp((waves.buildings - 0.12) / 0.88, 0, 1);
        spWindmill.visible = foldShow && sIn > 0.02;
        spWindmill.scale.setScalar(0.76 * Math.max(0.01, easeOutMechanical(sIn)));
        if (spWindmillRotor) spWindmillRotor.rotation.z = -windmillAngle;
      }

      // 5. 02 列车同轨同位交接（共享纸艺机车容器同一盏 SpotLight）
      if (paperTrainResult?.setMorphScale) {
        paperTrainResult.setMorphScale(waves.trainPaper);
      }
      const stScale = waves.trainSteam;
      const showSteamTrain = stScale > 0.015;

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

      // 6. 旋转所有齿轮
      const gSpeed = Math.max(0.15, speedFactor);
      spinningGears.forEach((g) => {
        g.obj.rotation[g.axis] += dt * g.speed * gSpeed;
      });

      // 7. 06 空中编队：高空缩放柔现 + 轻盈微降（baseY + 0.9 -> baseY），杜绝地面穿楼窜出
      const aerialAllowed = openAngleDeg > 140 && waves.aerial > 0.01;
      aerialRoot.visible = aerialAllowed;
      if (aerialAllowed) {
        const ae = clamp(waves.aerial, 0, 1);
        const sEase = easeOutMechanical(ae);
        bobbers.forEach((b, idx) => {
          const drift = Math.sin(elapsed * b.freq + b.phase);
          b.obj.scale.setScalar(Math.max(0.01, b.baseScale * sEase));
          b.obj.position.y = lerp(b.basePos.y + 0.9, b.basePos.y, ae) + drift * b.ampY;
          b.obj.position.x = b.basePos.x + Math.sin(elapsed * 0.35 + idx * 1.7) * 0.22;
          b.obj.rotation.z = Math.sin(elapsed * 0.55 + b.phase) * b.rotAmp;
        });
        airshipProps.forEach((p, idx) => {
          p.rotation.z += dt * (idx === 0 ? 9.5 : 13.0) * gSpeed;
        });
        birds.forEach((bd) => {
          const flap = Math.sin(elapsed * 5.8 + bd.phase) * 0.52;
          if (bd.wingL) bd.wingL.rotation.z = flap;
          if (bd.wingR) bd.wingR.rotation.z = -flap;
          bd.obj.scale.setScalar(Math.max(0.01, bd.baseScale * sEase));
          bd.obj.position.y = lerp(bd.basePos.y + 0.8, bd.basePos.y, ae) + Math.sin(elapsed * 1.4 + bd.phase) * 0.2;
          bd.obj.position.x = bd.basePos.x + Math.cos(elapsed * 0.45 + bd.phase) * 0.36;
          bd.obj.rotation.y = bd.baseRotY + Math.sin(elapsed * 0.45 + bd.phase) * 0.14;
        });
      }

      // 8. 同步蒸汽朋克发光材质
      const glowMult = clamp(progress * 1.25, 0, 1);
      spEmissives.forEach((e) => {
        e.mat.emissiveIntensity = lerp(e.day, e.night, nightFactor) * Math.max(0.2, glowMult);
      });

      // 9. 更新过渡暖金星尘粒子
      if (sparkActiveTimer > 0) {
        sparkActiveTimer = Math.max(0, sparkActiveTimer - dt);
        sparkPoints.visible = true;
        sparkMat.opacity = Math.min(0.85, sparkActiveTimer * 1.0);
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
