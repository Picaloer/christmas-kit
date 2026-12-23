/**
 * 模块职责：将星空星座主题 4 组 Blender .glb（十二宫星盘/螺旋金带/星辰列车/天文台小屋/星穹木马/飞马）
 * 与程序化冰下星图、天空星座画廊、银河星云、流星雨装配进立体书场景层级，
 * 由单一归一化进度 progress ∈ [0, 1] 驱动错峰原位融合过渡。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';
import { cloneGlbNode } from './glbAssetLoader.js';
import { computeConstellationMorphWaves } from './themeRegistry.js';

/** 收集所有包含 Glow / Bulb 的发光材质，接入昼夜 + 主题进度双联动 */
function collectEmissiveEntries(root, outEntries, dayScale = 0.72, nightScale = 2.8) {
  const seen = new Set();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (seen.has(mat.uuid)) return;
    const mn = mat.name || '';
    if (
      mn.includes('WindowGlow') ||
      mn.includes('Bulb') ||
      mn.includes('StarGlow') ||
      mn.includes('CyanGlow') ||
      mn.includes('RibbonGlow')
    ) {
      seen.add(mat.uuid);
      const isStrong = mn.includes('StarGlow') || mn.includes('CyanGlow');
      const isRibbon = mn.includes('RibbonGlow');
      outEntries.push({
        mat,
        day: isStrong ? 1.65 : isRibbon ? 0.16 : dayScale,
        night: isStrong ? 3.6 : isRibbon ? 0.34 : nightScale,
      });
    }
  });
}

function easeOutCelestial(t) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/** 构造远景夜空 7 组经典星座连线（降低高度至 y=3.1..5.3，确保在默认全景机位中完整入画且构图平衡） */
const CONSTELLATION_PATTERNS = [
  // 白羊座（左低）
  { x: -10.8, y: 3.4, z: -12.0, s: 0.92, color: 0xffe4a0, pts: [[-1.2, 0.2], [-0.2, 0.45], [0.7, 0.22], [1.15, -0.25]], edges: [[0, 1], [1, 2], [2, 3]] },
  // 双子座（左中）
  { x: -7.1, y: 4.5, z: -12.4, s: 0.88, color: 0xbfe2ff, pts: [[-0.6, 1.1], [0.5, 1.0], [-0.55, 0.2], [0.45, 0.1], [-0.75, -0.9], [0.65, -0.95]], edges: [[0, 1], [0, 2], [2, 4], [1, 3], [3, 5], [2, 3]] },
  // 巨蟹座（中左）
  { x: -3.4, y: 5.1, z: -12.8, s: 0.86, color: 0xffd98e, pts: [[0, 0.9], [0, 0.1], [-0.7, -0.5], [0.75, -0.55]], edges: [[0, 1], [1, 2], [1, 3]] },
  // 狮子座（中右）
  { x: 3.2, y: 5.2, z: -12.8, s: 0.92, color: 0xffe6a8, pts: [[-1.2, -0.2], [-0.4, 0.2], [0.4, 0.15], [0.9, 0.55], [1.25, 0.2], [0.85, -0.35], [-0.35, -0.55]], edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 0]] },
  // 天秤座（右中）
  { x: 6.9, y: 4.6, z: -12.4, s: 0.88, color: 0xffdca0, pts: [[0, 0.9], [-0.8, 0.0], [0.8, 0.0], [-0.45, -0.8], [0.45, -0.8]], edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4]] },
  // 射手座（右低）
  { x: 10.6, y: 3.6, z: -12.0, s: 0.92, color: 0xc2e6ff, pts: [[-0.9, -0.5], [0.0, 0.2], [0.9, 0.7], [0.35, -0.45], [-0.15, -0.9], [0.95, 0.1]], edges: [[0, 1], [1, 2], [1, 3], [3, 4], [2, 5], [0, 3]] },
  // 双鱼座（最右低）
  { x: 13.0, y: 4.8, z: -12.2, s: 0.78, color: 0xffe29c, pts: [[-0.9, 0.7], [-0.5, 0.0], [0.0, -0.6], [0.65, -0.15], [1.05, 0.5]], edges: [[0, 1], [1, 2], [2, 3], [3, 4]] },
];

/** 构建冰湖冰下发光星座线网（贴合冰面 y=0.16，depthWrite=false 避免 Z-fighting 与滑冰小人穿模） */
function buildPondConstellation(leftTerrain, glowHaloMap, markIgnore) {
  const grp = new THREE.Group();
  grp.name = 'zodiac-pond-constellation';
  grp.position.set(-3.05, 0.161, 2.05);
  grp.visible = false;
  markIgnore(grp);

  // 两组精致星群顶点（严格落于肾形冰湖中央安全区内 rx<1.1, rz<0.65）
  const stars = [
    [-0.78, -0.22], [-0.42, 0.08], [-0.14, -0.18], [0.18, 0.14], [0.58, -0.05], [0.84, 0.24],
    [-0.52, 0.38], [0.02, 0.42], [0.46, 0.36],
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
    [1, 6], [6, 7], [7, 3], [7, 8], [8, 4],
  ];

  const lineVerts = [];
  for (const [a, b] of edges) {
    lineVerts.push(stars[a][0], 0, stars[a][1], stars[b][0], 0, stars[b][1]);
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0xdff2ff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  grp.add(new THREE.LineSegments(lineGeo, lineMat));

  const ptVerts = [];
  for (const [sx, sz] of stars) ptVerts.push(sx, 0.004, sz);
  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.Float32BufferAttribute(ptVerts, 3));
  const ptMat = new THREE.PointsMaterial({
    color: 0xfff2be,
    map: glowHaloMap,
    size: 0.44,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  grp.add(new THREE.Points(ptGeo, ptMat));

  leftTerrain.add(grp);
  return { grp, lineMat, ptMat };
}

/** 构建远景星空星座画廊、银河星云、头顶金色轨道星环与流星雨 */
function buildCelestialSky(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'zodiac-celestial-sky';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  const lineMats = [];
  const starMats = [];
  const nebulaMats = [];

  // 1. 7 组远景星座连线与发光星点
  CONSTELLATION_PATTERNS.forEach((pat) => {
    const cg = new THREE.Group();
    cg.position.set(pat.x, pat.y, pat.z);
    cg.lookAt(0, pat.y * 0.85, 16);

    const lVerts = [];
    for (const [a, b] of pat.edges) {
      lVerts.push(pat.pts[a][0] * pat.s, pat.pts[a][1] * pat.s, 0, pat.pts[b][0] * pat.s, pat.pts[b][1] * pat.s, 0);
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lVerts, 3));
    const lMat = new THREE.LineBasicMaterial({
      color: pat.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    cg.add(new THREE.LineSegments(lGeo, lMat));
    lineMats.push(lMat);

    const pVerts = [];
    for (const [px, py] of pat.pts) pVerts.push(px * pat.s, py * pat.s, 0.02);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pVerts, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xfff8dc,
      map: glowHaloMap,
      size: 0.72,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    cg.add(new THREE.Points(pGeo, pMat));
    starMats.push(pMat);
    skyRoot.add(cg);
  });

  // 2. 紫蓝青柔和星云光雾精灵（下移配合全景视框）
  if (glowHaloMap) {
    const nebSpecs = [
      { pos: [-8.8, 3.8, -14.8], s: 12.5, col: 0x6242a8, baseOp: 0.36 },
      { pos: [-1.8, 5.2, -15.4], s: 14.5, col: 0x2c60a8, baseOp: 0.34 },
      { pos: [6.4, 4.4, -15.0], s: 13.5, col: 0x5245a4, baseOp: 0.36 },
      { pos: [11.2, 3.6, -14.2], s: 10.5, col: 0x2a7294, baseOp: 0.30 },
    ];
    nebSpecs.forEach((ns) => {
      const mat = new THREE.SpriteMaterial({
        map: glowHaloMap,
        color: ns.col,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(...ns.pos);
      sp.scale.set(ns.s, ns.s * 0.56, 1);
      skyRoot.add(sp);
      nebulaMats.push({ mat, baseOp: ns.baseOp });
    });
  }

  // 移除斜劈屏幕的大尺寸 haloRing，避免干扰干净优雅的圣诞树轮廓（对齐 01_constellation_tree.jpg）
  const haloRing = { rotation: { z: 0 } };
  const haloRingMat = { opacity: 0 };
  const hsMat = { opacity: 0 };

  // 4. 3 道周期划过夜空的流星
  const meteors = [];
  for (let i = 0; i < 3; i++) {
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 2.2, 0.95, 0], 3));
    const mMat = new THREE.LineBasicMaterial({
      color: i === 1 ? 0xffe6a8 : 0xd8f0ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(mGeo, mMat);
    skyRoot.add(line);
    meteors.push({ line, mat: mMat, phase: i * 3.1, period: 7.5 + i * 2.1, startX: 8 + i * 2.5, startY: 5.8 - i * 0.9, z: -11.5 - i * 0.6 });
  }

  return { skyRoot, lineMats, starMats, nebulaMats, haloRing, haloRingMat, hsMat, meteors };
}

/**
 * 构建完整的星空星座主题转换层。
 */
export function createConstellationLayer(opts) {
  const {
    zodAssets,
    leftTerrain,
    rightTerrain,
    rightArch,
    leftArch,
    leftKinetic,
    rightKinetic,
    fxRoot,
    treeResult,
    cottagesResult,
    marketResult,
    carouselResult,
    windmillResult,
    trackCurve,
    EXPLODED_LAYERS,
    glowHaloMap,
    bookCoverMat,
    markIgnore,
  } = opts;

  if (!zodAssets) {
    return {
      available: false,
      setPrewarmVisible() {},
      update() {},
      getMorphWaves: () => computeConstellationMorphWaves(0),
    };
  }

  const zodEmissives = [];
  const spinners = [];
  const halos = [];

  const addHalo = (parent, x, y, z, scale, colorHex, baseOp = 0.65) => {
    if (!glowHaloMap || !parent) return;
    const mat = new THREE.SpriteMaterial({
      map: glowHaloMap,
      color: colorHex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(x, y, z);
    sp.scale.set(scale, scale, 1);
    markIgnore(sp);
    parent.add(sp);
    halos.push({ mat, baseOp });
  };

  // ==================== 1. 01 圣诞树：十二宫星盘半环 + 螺旋金带 + 树顶八芒金星 ====================
  const plazaLeft = cloneGlbNode(zodAssets.treeCelestial, 'ZOD_TreePlaza_Left');
  const plazaRight = cloneGlbNode(zodAssets.treeCelestial, 'ZOD_TreePlaza_Right');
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
  const spiralRoot = cloneGlbNode(zodAssets.treeCelestial, 'ZOD_TreeSpiral_Root', false);
  if (spiralRoot && treeSpinGroup) {
    spiralRoot.visible = false;
    markIgnore(spiralRoot);
    collectEmissiveEntries(spiralRoot, zodEmissives, 1.15, 2.8);
    const o0 = spiralRoot.getObjectByName('ZOD_OrbitRing_0');
    const o1 = spiralRoot.getObjectByName('ZOD_OrbitRing_1');
    if (o0) spinners.push({ obj: o0, axis: 'y', speed: 0.42 });
    if (o1) spinners.push({ obj: o1, axis: 'y', speed: -0.58 });
    treeSpinGroup.add(spiralRoot);
  }

  const topperRoot = cloneGlbNode(zodAssets.treeCelestial, 'ZOD_StarTopper_Root', false);
  if (topperRoot && treeSpinGroup) {
    topperRoot.position.set(0, 4.02, 0);
    topperRoot.visible = false;
    markIgnore(topperRoot);
    collectEmissiveEntries(topperRoot, zodEmissives, 1.55, 3.6);
    const topStar = topperRoot.getObjectByName('ZOD_Top_Star');
    const tr0 = topperRoot.getObjectByName('ZOD_OrbitRing_Top0');
    const tr1 = topperRoot.getObjectByName('ZOD_OrbitRing_Top1');
    if (topStar) spinners.push({ obj: topStar, axis: 'y', speed: 0.68 });
    if (tr0) spinners.push({ obj: tr0, axis: 'y', speed: -0.82 });
    if (tr1) spinners.push({ obj: tr1, axis: 'y', speed: 0.52 });
    addHalo(topperRoot, 0, 0.54, 0, 1.15, 0xffe49a, 0.22);
    treeSpinGroup.add(topperRoot);
  }

  // ==================== 2. 05 溜冰场：冰下发光星图 ====================
  const pondConst = buildPondConstellation(leftTerrain, glowHaloMap, markIgnore);

  // ==================== 3. 03 天文台小屋套件 + 06 星穹木马/飞马/风车 + 04 市集星辉灯柱 ====================
  const buildingItems = [];
  const cottageNodes = cottagesResult?.cottageNodes || [];
  const cottageVariants = ['A', 'B', 'C', 'A'];
  cottageNodes.forEach((cn, idx) => {
    const variant = cottageVariants[idx % cottageVariants.length];
    const wallKit = cloneGlbNode(zodAssets.cottageKit, `ZOD_Cottage_Wall_${variant}`);
    if (wallKit) {
      wallKit.visible = false;
      markIgnore(wallKit);
      collectEmissiveEntries(wallKit, zodEmissives, 0.9, 2.8);
      cn.root.add(wallKit);
      buildingItems.push({ obj: wallKit, baseScale: 1.0, delay: idx * 0.06, mode: 'scale' });
    }
    if (cn.roofLocal) {
      const roofKit = cloneGlbNode(zodAssets.cottageKit, `ZOD_Cottage_Roof_${variant}`);
      if (roofKit) {
        roofKit.visible = false;
        markIgnore(roofKit);
        collectEmissiveEntries(roofKit, zodEmissives, 0.9, 2.8);
        const orbB = roofKit.getObjectByName('ZOD_OrbitRing_CotB');
        if (orbB) spinners.push({ obj: orbB, axis: 'y', speed: 0.75 });
        cn.roofLocal.add(roofKit);
        buildingItems.push({ obj: roofKit, baseScale: 1.0, delay: 0.05 + idx * 0.06, mode: 'scale' });
      }
    }
  });

  // 旋转木马贴底星环 + 随 Deck 旋转的午夜星空顶棚
  const carouselKit = cloneGlbNode(zodAssets.carouselWindmill, 'ZOD_Carousel_Kit');
  if (carouselKit && carouselResult?.root) {
    carouselKit.visible = false;
    markIgnore(carouselKit);
    const ring = carouselKit.getObjectByName('ZOD_Carousel_RingGear');
    if (ring) spinners.push({ obj: ring, axis: 'y', speed: 0.25 });
    carouselResult.root.add(carouselKit);
    buildingItems.push({ obj: carouselKit, baseScale: 1.0, delay: 0.06, mode: 'scaleY' });
  }
  const carouselCanopy = cloneGlbNode(zodAssets.carouselWindmill, 'ZOD_Carousel_Canopy', false);
  if (carouselCanopy && (carouselResult?.deck || carouselResult?.root)) {
    carouselCanopy.visible = false;
    markIgnore(carouselCanopy);
    collectEmissiveEntries(carouselCanopy, zodEmissives, 1.0, 2.8);
    const crown = carouselCanopy.getObjectByName('ZOD_Carousel_Crown');
    if (crown) spinners.push({ obj: crown, axis: 'y', speed: 0.7 });
    (carouselResult.deck || carouselResult.root).add(carouselCanopy);
    buildingItems.push({ obj: carouselCanopy, baseScale: 1.0, delay: 0.1, mode: 'scaleY' });
  }

  // 星辰飞马雕塑（经距离校验的木马左前空地 (-4.8, -2.3)）
  const pegasus = cloneGlbNode(zodAssets.carouselWindmill, 'ZOD_Pegasus_Root', false);
  let pegWingL = null;
  let pegWingR = null;
  if (pegasus) {
    pegasus.position.set(-4.8, 0.02, -2.3);
    pegasus.rotation.y = 0.72;
    pegasus.scale.setScalar(1.32);
    pegasus.visible = false;
    markIgnore(pegasus);
    collectEmissiveEntries(pegasus, zodEmissives, 1.2, 3.0);
    pegWingL = pegasus.getObjectByName('ZOD_Peg_WingL');
    pegWingR = pegasus.getObjectByName('ZOD_Peg_WingR');
    addHalo(pegasus, 0, 0.45, 0, 0.92, 0x8db6ff, 0.42);
    leftArch.add(pegasus);
    buildingItems.push({ obj: pegasus, baseScale: 1.32, delay: 0.14, mode: 'scale' });
  }

  // 天文台风车（原位无缝替代纸风车）
  const zodWindmill = cloneGlbNode(zodAssets.carouselWindmill, 'ZOD_Windmill_Root', false);
  let zodWindmillRotor = null;
  if (zodWindmill) {
    zodWindmill.position.set(6.55, 0.02, -3.95);
    zodWindmill.rotation.y = -0.65;
    zodWindmill.scale.setScalar(0.76);
    zodWindmill.visible = false;
    markIgnore(zodWindmill);
    collectEmissiveEntries(zodWindmill, zodEmissives, 0.85, 2.7);
    zodWindmillRotor = zodWindmill.getObjectByName('ZOD_Windmill_Rotor');
    rightArch.add(zodWindmill);
  }

  // 冬日市集 4 根星辉灯柱原位替换
  const marketStarPoles = [];
  if (marketResult?.marketRoot && Array.isArray(marketResult.poleCoords)) {
    marketResult.poleCoords.forEach(([px, pz], idx) => {
      const mp = cloneGlbNode(zodAssets.carouselWindmill, 'ZOD_Market_StarPole', false);
      if (!mp) return;
      mp.position.set(px, 0, pz);
      mp.rotation.y = px < 0 ? 0.25 : -0.25;
      mp.visible = false;
      markIgnore(mp);
      collectEmissiveEntries(mp, zodEmissives, 1.3, 3.2);
      const star = mp.getObjectByName('ZOD_PoleStar');
      if (star) spinners.push({ obj: star, axis: 'y', speed: idx % 2 === 0 ? 0.95 : -0.95 });
      marketResult.marketRoot.add(mp);
      marketStarPoles.push({ obj: mp, delay: idx * 0.06 });
    });
  }

  // ==================== 4. 02 午夜蓝星辰列车（同轨同速无缝接管） ====================
  const zodEngine = new THREE.Group();
  zodEngine.visible = false;
  const engMesh = cloneGlbNode(zodAssets.train, 'ZOD_Train_Engine', false);
  const zodWheels = [];
  const zodRods = [];
  if (engMesh) {
    zodEngine.add(engMesh);
    collectEmissiveEntries(engMesh, zodEmissives, 0.85, 2.8);
    for (let i = 0; i < 6; i++) {
      const w = engMesh.getObjectByName(`ZOD_Train_Wheel_${i}`);
      if (w) zodWheels.push(w);
    }
    const rL = engMesh.getObjectByName('ZOD_Train_Rod_L');
    const rR = engMesh.getObjectByName('ZOD_Train_Rod_R');
    if (rL) zodRods.push(rL);
    if (rR) zodRods.push(rR);
  }
  const zodTender = new THREE.Group();
  zodTender.visible = false;
  const tenMesh = cloneGlbNode(zodAssets.train, 'ZOD_Train_Tender', false);
  if (tenMesh) {
    zodTender.add(tenMesh);
    collectEmissiveEntries(tenMesh, zodEmissives, 1.25, 3.2);
  }
  const zodCoaches = ['ZOD_Train_Coach_0', 'ZOD_Train_Coach_1'].map((name) => {
    const c = new THREE.Group();
    c.visible = false;
    const cm = cloneGlbNode(zodAssets.train, name, false);
    if (cm) {
      c.add(cm);
      collectEmissiveEntries(cm, zodEmissives, 0.85, 2.7);
    }
    return c;
  });
  const zodUnits = [
    { obj: zodEngine, offset: 0 },
    { obj: zodTender, offset: 0.96 },
    { obj: zodCoaches[0], offset: 2.02 },
    { obj: zodCoaches[1], offset: 3.3 },
  ];
  zodUnits.forEach((u) => {
    markIgnore(u.obj);
    rightKinetic.add(u.obj);
  });
  const trackLen = trackCurve.getLength();

  // ==================== 5. 远景星座夜空画廊、银河星云、高空金环与流星雨 ====================
  const skyFx = buildCelestialSky(fxRoot, glowHaloMap, markIgnore);

  // 备份原始森林绿书封色，便于平稳过渡至午夜深蓝书封
  const baseCoverColor = bookCoverMat ? bookCoverMat.color.clone() : null;
  const navyCoverColor = new THREE.Color(0x0f1f44);

  void windmillResult;

  return {
    available: true,
    setPrewarmVisible(on) {
      if (plazaLeft) plazaLeft.visible = on;
      if (plazaRight) plazaRight.visible = on;
      if (spiralRoot) spiralRoot.visible = on;
      if (topperRoot) topperRoot.visible = on;
      pondConst.grp.visible = on;
      buildingItems.forEach((it) => (it.obj.visible = on));
      marketStarPoles.forEach((it) => (it.obj.visible = on));
      if (zodWindmill) zodWindmill.visible = on;
      zodUnits.forEach((u) => (u.obj.visible = on));
      skyFx.skyRoot.visible = on;
    },
    update(opts2) {
      const { progress, dt, elapsed, nightFactor, speedFactor, openAngleDeg, explodedAmt, trainProgress, windmillAngle } = opts2;
      const waves = computeConstellationMorphWaves(progress);
      const isFlatOpen = openAngleDeg >= 166;
      const foldShow = openAngleDeg > 20;
      const active = progress > 0.002;

      // 书封颜色从森林绿优雅过渡至午夜星蓝
      if (bookCoverMat && baseCoverColor) {
        bookCoverMat.color.copy(baseCoverColor).lerp(navyCoverColor, waves.atmosphere);
      }

      // 1. 01 树底星盘、螺旋金带、树顶八芒金星
      const coreE = easeOutCelestial(waves.core);
      const coreShow = active && foldShow && waves.core > 0.01;
      if (plazaLeft) {
        plazaLeft.visible = coreShow;
        plazaLeft.scale.set(lerp(0.92, 1.0, coreE), Math.max(0.01, coreE), lerp(0.92, 1.0, coreE));
      }
      if (plazaRight) {
        plazaRight.visible = coreShow;
        plazaRight.scale.set(lerp(0.92, 1.0, coreE), Math.max(0.01, coreE), lerp(0.92, 1.0, coreE));
      }
      if (spiralRoot) {
        spiralRoot.visible = coreShow;
        spiralRoot.scale.set(lerp(0.86, 1.0, coreE), Math.max(0.01, coreE), lerp(0.86, 1.0, coreE));
      }
      if (topperRoot) {
        const tE = easeOutCelestial(waves.topper);
        topperRoot.visible = active && foldShow && waves.topper > 0.01;
        topperRoot.scale.setScalar(Math.max(0.01, tE * 1.08));
        topperRoot.position.y = lerp(3.75, 4.02, tE);
      }

      // 2. 05 冰下星图
      pondConst.grp.visible = active && foldShow && waves.pond > 0.01;
      if (pondConst.grp.visible) {
        const pulse = 0.86 + Math.sin(elapsed * 2.2) * 0.14;
        pondConst.lineMat.opacity = waves.pond * 0.94 * pulse;
        pondConst.ptMat.opacity = waves.pond * 1.0 * pulse;
      }

      // 3. 03 天文台小屋 + 06 星穹木马/飞马
      buildingItems.forEach((it) => {
        const localT = clamp((waves.buildings - it.delay) / Math.max(0.08, 1 - it.delay), 0, 1);
        const e = easeOutCelestial(localT);
        it.obj.visible = active && foldShow && localT > 0.01;
        if (!it.obj.visible) return;
        if (it.mode === 'scaleY') it.obj.scale.set(it.baseScale, Math.max(0.01, it.baseScale * e), it.baseScale);
        else it.obj.scale.setScalar(Math.max(0.01, it.baseScale * e));
      });
      if (pegasus?.visible) {
        const flap = Math.sin(elapsed * 2.4) * 0.16;
        if (pegWingL) pegWingL.rotation.z = flap;
        if (pegWingR) pegWingR.rotation.z = -flap;
      }

      // 4. 04 市集星辉灯柱
      marketStarPoles.forEach((it) => {
        const localT = clamp((waves.market - it.delay) / Math.max(0.1, 1 - it.delay), 0, 1);
        const e = easeOutCelestial(localT);
        it.obj.visible = active && foldShow && localT > 0.02;
        if (it.obj.visible) it.obj.scale.set(1, Math.max(0.01, e), 1);
      });

      // 5. 06 天文台风车
      if (zodWindmill) {
        const wIn = clamp((waves.buildings - 0.12) / 0.88, 0, 1);
        zodWindmill.visible = active && foldShow && wIn > 0.02;
        zodWindmill.scale.setScalar(0.76 * Math.max(0.01, easeOutCelestial(wIn)));
        if (zodWindmillRotor) zodWindmillRotor.rotation.z = -windmillAngle;
      }

      // 6. 02 午夜蓝星辰列车
      const showZodTrain = active && waves.trainZodiac > 0.015;
      zodUnits.forEach((u) => {
        const t = (((trainProgress - u.offset / trackLen) % 1) + 1) % 1;
        const pos = trackCurve.getPointAt(t);
        const tangent = trackCurve.getTangentAt(t);
        const targetParent = isFlatOpen
          ? explodedAmt > 0.05
            ? pos.x < 0 ? leftKinetic : rightKinetic
            : fxRoot
          : pos.x < 0 ? leftKinetic : rightKinetic;
        if (u.obj.parent !== targetParent) targetParent.add(u.obj);
        const nearCrease = !isFlatOpen && Math.abs(pos.x) < 0.98;
        u.obj.visible = openAngleDeg > 35 && !nearCrease && showZodTrain;
        u.obj.scale.setScalar(1.22 * Math.max(0.01, waves.trainZodiac));
        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
      });
      const spin = elapsed * 5.2 * speedFactor;
      zodWheels.forEach((w) => (w.rotation.x = spin));
      zodRods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.04;
        r.position.z = 0.02 + Math.cos(spin) * 0.045;
      });

      // 7. 旋转星轨/星顶与光晕
      const gSpeed = Math.max(0.2, speedFactor);
      spinners.forEach((s) => {
        s.obj.rotation[s.axis] += dt * s.speed * gSpeed;
      });
      halos.forEach((h, idx) => {
        const twinkle = 0.85 + Math.sin(elapsed * 3.1 + idx * 1.9) * 0.15;
        h.mat.opacity = waves.topper * h.baseOp * twinkle;
      });

      // 8. 远景星座夜空、银河星云、高空金色轨道与流星
      const skyOn = active && openAngleDeg > 90 && waves.sky > 0.01;
      skyFx.skyRoot.visible = skyOn;
      if (skyOn) {
        const s = waves.sky;
        const twinkle = 0.86 + Math.sin(elapsed * 1.7) * 0.14;
        skyFx.lineMats.forEach((lm, idx) => {
          lm.opacity = s * 0.84 * (0.85 + Math.sin(elapsed * 1.4 + idx) * 0.15);
        });
        skyFx.starMats.forEach((pm) => {
          pm.opacity = s * 1.0 * twinkle;
        });
        skyFx.nebulaMats.forEach((nm) => {
          nm.mat.opacity = s * nm.baseOp;
        });
        skyFx.haloRing.rotation.z += dt * 0.08;
        skyFx.haloRingMat.opacity = s * 0.56;
        skyFx.hsMat.opacity = s * 0.92 * twinkle;

        skyFx.meteors.forEach((m) => {
          const cycle = (elapsed + m.phase) % m.period;
          if (cycle < 1.25) {
            const u = cycle / 1.25;
            m.line.position.set(m.startX - u * 11.5, m.startY - u * 4.8, m.z);
            m.mat.opacity = s * Math.sin(u * Math.PI) * 0.88;
            m.line.visible = true;
          } else {
            m.line.visible = false;
          }
        });
      }

      // 9. 同步自发光材质亮度
      const glowMult = clamp(progress * 1.2, 0, 1);
      zodEmissives.forEach((e) => {
        e.mat.emissiveIntensity = lerp(e.day, e.night, nightFactor) * Math.max(0.2, glowMult);
      });
    },
  };
}
