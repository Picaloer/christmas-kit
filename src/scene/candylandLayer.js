/**
 * 模块职责：将糖果姜饼仙境 4 组 Blender .glb（薄荷旋转底座/拐杖糖螺旋带/棒棒糖树冠/姜饼糖果专列/
 * 糖果小屋套件/马卡龙木马与威化风车/姜饼人雕塑/3 只糖霜热气球）与冰湖薄荷漩涡纹、360° 糖果世界背景
 * 装配进立体书场景层级，由单一进度 progress ∈ [0, 1] 驱动错峰过渡。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';
import { cloneGlbNode } from './glbAssetLoader.js';
import { computeCandylandMorphWaves } from './themeRegistry.js';
import { buildCandylandBackdrop } from './candylandBackdrop.js';

function collectEmissiveEntries(root, outEntries, dayScale = 0.75, nightScale = 2.6) {
  const seen = new Set();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (seen.has(mat.uuid)) return;
    const mn = mat.name || '';
    if (mn.includes('WindowGlow') || mn.includes('Bulb') || mn.includes('SugarGlow') || mn.includes('CND_Ribbon')) {
      seen.add(mat.uuid);
      const isRibbon = mn.includes('CND_Ribbon');
      const isStrong = mn.includes('SugarGlow');
      outEntries.push({
        mat,
        day: isRibbon ? 0.14 : isStrong ? 1.35 : dayScale,
        night: isRibbon ? 0.30 : isStrong ? 2.85 : nightScale,
      });
    }
  });
}

function easeOutSweet(t) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/** 构建冰湖冰下发光糖霜六瓣雪花与拉花漩涡纹（1:1 对齐 candyland_master_ref.jpg，y=0.161 零穿模） */
function buildPondCandySwirl(leftTerrain, glowHaloMap, markIgnore) {
  const grp = new THREE.Group();
  grp.name = 'candyland-pond-swirl';
  grp.position.set(-3.05, 0.161, 2.05);
  grp.visible = false;
  markIgnore(grp);

  // 六瓣精致糖霜雪花 + 优雅糖霜曲线（落于肾形冰湖安全区内）
  const vertsA = [];
  const addSnowflake = (cx, cz, r) => {
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      vertsA.push(cx, 0, cz, cx + ca * r, 0, cz + sa * r);
      const bx = cx + ca * r * 0.62;
      const bz = cz + sa * r * 0.62;
      for (const sgn of [-1, 1]) {
        const ba = a + sgn * 0.58;
        vertsA.push(bx, 0, bz, bx + Math.cos(ba) * r * 0.34, 0, bz + Math.sin(ba) * r * 0.34);
      }
    }
  };
  addSnowflake(0.28, 0.24, 0.26);
  addSnowflake(-0.56, -0.14, 0.22);
  addSnowflake(-0.12, -0.44, 0.18);

  const vertsB = [];
  for (let i = 0; i < 32; i++) {
    const t0 = i / 32;
    const t1 = (i + 1) / 32;
    const a0 = t0 * Math.PI * 2.4;
    const a1 = t1 * Math.PI * 2.4;
    const r0 = 0.14 + t0 * 0.72;
    const r1 = 0.14 + t1 * 0.72;
    vertsB.push(Math.cos(a0) * r0, 0, Math.sin(a0) * r0 * 0.60, Math.cos(a1) * r1, 0, Math.sin(a1) * r1 * 0.60);
  }

  const geoA = new THREE.BufferGeometry();
  geoA.setAttribute('position', new THREE.Float32BufferAttribute(vertsA, 3));
  const matA = new THREE.LineBasicMaterial({ color: 0xfff8ee, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const geoB = new THREE.BufferGeometry();
  geoB.setAttribute('position', new THREE.Float32BufferAttribute(vertsB, 3));
  const matB = new THREE.LineBasicMaterial({ color: 0xffd6e6, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  grp.add(new THREE.LineSegments(geoA, matA), new THREE.LineSegments(geoB, matB));

  const pts = [[0.28, 0.24], [-0.56, -0.14], [-0.12, -0.44], [0.58, -0.10], [-0.42, 0.34], [0.04, 0.08]];
  const pVerts = [];
  for (const [px, pz] of pts) pVerts.push(px, 0.004, pz);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pVerts, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xfff4d6, map: glowHaloMap, size: 0.38, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  grp.add(new THREE.Points(pGeo, pMat));

  leftTerrain.add(grp);
  return { grp, matA, matB, pMat };
}

export function createCandylandLayer(opts) {
  const {
    cndAssets,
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
    trackCurve,
    EXPLODED_LAYERS,
    glowHaloMap,
    markIgnore,
  } = opts;

  if (!cndAssets) {
    return {
      available: false,
      setPrewarmVisible() {},
      update() {},
      getMorphWaves: () => computeCandylandMorphWaves(0),
    };
  }

  const cndEmissives = [];
  const spinners = [];
  const halos = [];

  const addHalo = (parent, x, y, z, scale, colorHex, baseOp = 0.34) => {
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

  // ==================== 1. 01 圣诞树：薄荷姜饼星盘半环 + 拐杖糖螺旋带 + 棒棒糖星冠 ====================
  const plazaLeft = cloneGlbNode(cndAssets.treeCandy, 'CND_TreePlaza_Left');
  const plazaRight = cloneGlbNode(cndAssets.treeCandy, 'CND_TreePlaza_Right');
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
  const spiralRoot = cloneGlbNode(cndAssets.treeCandy, 'CND_TreeSpiral_Root', false);
  if (spiralRoot && treeSpinGroup) {
    spiralRoot.visible = false;
    markIgnore(spiralRoot);
    collectEmissiveEntries(spiralRoot, cndEmissives, 1.0, 2.5);
    treeSpinGroup.add(spiralRoot);
  }

  const topperRoot = cloneGlbNode(cndAssets.treeCandy, 'CND_CandyTopper_Root', false);
  if (topperRoot && treeSpinGroup) {
    topperRoot.position.set(0, 4.02, 0);
    topperRoot.visible = false;
    markIgnore(topperRoot);
    collectEmissiveEntries(topperRoot, cndEmissives, 1.35, 3.0);
    const lolly = topperRoot.getObjectByName('CND_Top_Lollipop');
    const o0 = topperRoot.getObjectByName('CND_CandyOrbit_0');
    const o1 = topperRoot.getObjectByName('CND_CandyOrbit_1');
    if (lolly) spinners.push({ obj: lolly, axis: 'y', speed: 0.72 });
    if (o0) spinners.push({ obj: o0, axis: 'y', speed: -0.84 });
    if (o1) spinners.push({ obj: o1, axis: 'y', speed: 0.54 });
    addHalo(topperRoot, 0, 0.56, 0, 1.12, 0xffd8e6, 0.26);
    treeSpinGroup.add(topperRoot);
  }

  // ==================== 2. 05 冰湖薄荷漩涡纹 ====================
  const pondSwirl = buildPondCandySwirl(leftTerrain, glowHaloMap, markIgnore);

  // ==================== 3. 03 姜饼小屋套件 + 06 马卡龙木马/姜饼人/威化风车 + 04 市集拐杖糖灯柱 ====================
  const buildingItems = [];
  const cottageNodes = cottagesResult?.cottageNodes || [];
  const variants = ['A', 'B', 'C', 'A'];
  cottageNodes.forEach((cn, idx) => {
    const v = variants[idx % variants.length];
    const wallKit = cloneGlbNode(cndAssets.cottageKit, `CND_Cottage_Wall_${v}`);
    if (wallKit) {
      wallKit.visible = false;
      markIgnore(wallKit);
      collectEmissiveEntries(wallKit, cndEmissives, 0.9, 2.6);
      cn.root.add(wallKit);
      buildingItems.push({ obj: wallKit, baseScale: 1.0, delay: idx * 0.06, mode: 'scale' });
    }
    if (cn.roofLocal) {
      const roofKit = cloneGlbNode(cndAssets.cottageKit, `CND_Cottage_Roof_${v}`);
      if (roofKit) {
        roofKit.visible = false;
        markIgnore(roofKit);
        collectEmissiveEntries(roofKit, cndEmissives, 0.9, 2.6);
        const pin = roofKit.getObjectByName('CND_CotB_Pinwheel');
        if (pin) spinners.push({ obj: pin, axis: 'z', speed: 1.6 });
        cn.roofLocal.add(roofKit);
        buildingItems.push({ obj: roofKit, baseScale: 1.0, delay: 0.05 + idx * 0.06, mode: 'scale' });
      }
    }
  });

  const carouselKit = cloneGlbNode(cndAssets.carouselWindmill, 'CND_Carousel_Kit');
  if (carouselKit && carouselResult?.root) {
    carouselKit.visible = false;
    markIgnore(carouselKit);
    const ring = carouselKit.getObjectByName('CND_Carousel_RingGear');
    if (ring) spinners.push({ obj: ring, axis: 'y', speed: 0.28 });
    carouselResult.root.add(carouselKit);
    buildingItems.push({ obj: carouselKit, baseScale: 1.0, delay: 0.06, mode: 'scaleY' });
  }
  const carouselCanopy = cloneGlbNode(cndAssets.carouselWindmill, 'CND_Carousel_Canopy', false);
  if (carouselCanopy && (carouselResult?.deck || carouselResult?.root)) {
    carouselCanopy.visible = false;
    markIgnore(carouselCanopy);
    collectEmissiveEntries(carouselCanopy, cndEmissives, 1.0, 2.6);
    const crown = carouselCanopy.getObjectByName('CND_Carousel_Crown');
    if (crown) spinners.push({ obj: crown, axis: 'y', speed: 0.8 });
    (carouselResult.deck || carouselResult.root).add(carouselCanopy);
    buildingItems.push({ obj: carouselCanopy, baseScale: 1.0, delay: 0.1, mode: 'scaleY' });
  }

  // 姜饼人饼干守卫雕塑（经距离校验的木马左前空地 (-4.8, 0.02, -2.3)）
  const gingy = cloneGlbNode(cndAssets.carouselWindmill, 'CND_Gingerbread_Root', false);
  let gingyArmL = null;
  let gingyArmR = null;
  if (gingy) {
    gingy.position.set(-4.8, 0.02, -2.3);
    gingy.rotation.y = 0.68;
    gingy.scale.setScalar(1.36);
    gingy.visible = false;
    markIgnore(gingy);
    gingyArmL = gingy.getObjectByName('CND_Gingy_ArmL');
    gingyArmR = gingy.getObjectByName('CND_Gingy_ArmR');
    leftArch.add(gingy);
    buildingItems.push({ obj: gingy, baseScale: 1.36, delay: 0.14, mode: 'scale' });
  }

  // 姜饼威化风车（原位无缝替代纸风车）
  const cndWindmill = cloneGlbNode(cndAssets.carouselWindmill, 'CND_Windmill_Root', false);
  let cndWindmillRotor = null;
  if (cndWindmill) {
    cndWindmill.position.set(6.55, 0.02, -3.95);
    cndWindmill.rotation.y = -0.65;
    cndWindmill.scale.setScalar(0.76);
    cndWindmill.visible = false;
    markIgnore(cndWindmill);
    collectEmissiveEntries(cndWindmill, cndEmissives, 0.85, 2.6);
    cndWindmillRotor = cndWindmill.getObjectByName('CND_Windmill_Rotor');
    rightArch.add(cndWindmill);
  }

  // 市集 4 根拐杖糖灯柱原位替换
  const marketPoles = [];
  if (marketResult?.marketRoot && Array.isArray(marketResult.poleCoords)) {
    marketResult.poleCoords.forEach(([px, pz], idx) => {
      const mp = cloneGlbNode(cndAssets.carouselWindmill, 'CND_Market_CandyPole', false);
      if (!mp) return;
      mp.position.set(px, 0, pz);
      mp.rotation.y = px < 0 ? 0.35 : Math.PI - 0.35;
      mp.visible = false;
      markIgnore(mp);
      collectEmissiveEntries(mp, cndEmissives, 1.25, 3.0);
      marketResult.marketRoot.add(mp);
      marketPoles.push({ obj: mp, delay: idx * 0.06 });
    });
  }

  // ==================== 4. 02 糖果薄荷列车（同轨同速接管） ====================
  const cndEngine = new THREE.Group();
  cndEngine.visible = false;
  const engMesh = cloneGlbNode(cndAssets.train, 'CND_Train_Engine', false);
  const cndWheels = [];
  const cndRods = [];
  if (engMesh) {
    cndEngine.add(engMesh);
    collectEmissiveEntries(engMesh, cndEmissives, 0.9, 2.7);
    for (let i = 0; i < 6; i++) {
      const w = engMesh.getObjectByName(`CND_Train_Wheel_${i}`);
      if (w) cndWheels.push(w);
    }
    const rL = engMesh.getObjectByName('CND_Train_Rod_L');
    const rR = engMesh.getObjectByName('CND_Train_Rod_R');
    if (rL) cndRods.push(rL);
    if (rR) cndRods.push(rR);
  }
  const cndTender = new THREE.Group();
  cndTender.visible = false;
  const tenMesh = cloneGlbNode(cndAssets.train, 'CND_Train_Tender', false);
  if (tenMesh) {
    cndTender.add(tenMesh);
    collectEmissiveEntries(tenMesh, cndEmissives, 1.15, 2.8);
  }
  const cndCoaches = ['CND_Train_Coach_0', 'CND_Train_Coach_1'].map((name) => {
    const c = new THREE.Group();
    c.visible = false;
    const cm = cloneGlbNode(cndAssets.train, name, false);
    if (cm) {
      c.add(cm);
      collectEmissiveEntries(cm, cndEmissives, 0.9, 2.6);
    }
    return c;
  });
  const cndUnits = [
    { obj: cndEngine, offset: 0 },
    { obj: cndTender, offset: 0.96 },
    { obj: cndCoaches[0], offset: 2.02 },
    { obj: cndCoaches[1], offset: 3.3 },
  ];
  cndUnits.forEach((u) => {
    markIgnore(u.obj);
    rightKinetic.add(u.obj);
  });
  const trackLen = trackCurve.getLength();

  // ==================== 5. 五只高空扁圆法式马卡龙热气球（五色齐聚，左右后高空错落悬浮不遮树顶） ====================
  const balloonSpecs = [
    { name: 'CND_Balloon_Pink', pos: [-3.9, 5.2, -3.4], scale: 0.86, delay: 0.0, amp: 0.20, freq: 1.0, phase: 0.4 },
    { name: 'CND_Balloon_Mint', pos: [-6.0, 5.8, -4.3], scale: 0.74, delay: 0.10, amp: 0.18, freq: 0.92, phase: 1.8 },
    { name: 'CND_Balloon_Lemon', pos: [4.0, 5.4, -3.2], scale: 0.88, delay: 0.16, amp: 0.22, freq: 1.08, phase: 3.1 },
    { name: 'CND_Balloon_Lavender', pos: [6.2, 5.9, -4.2], scale: 0.76, delay: 0.22, amp: 0.19, freq: 0.96, phase: 4.5 },
    { name: 'CND_Balloon_Peach', pos: [-1.8, 6.2, -4.9], scale: 0.72, delay: 0.28, amp: 0.17, freq: 1.04, phase: 5.4 },
  ];
  const balloons = [];
  balloonSpecs.forEach((sp) => {
    const b = cloneGlbNode(cndAssets.carouselWindmill, sp.name, false);
    if (!b) return;
    b.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    b.scale.setScalar(sp.scale);
    b.visible = false;
    markIgnore(b);
    collectEmissiveEntries(b, cndEmissives, 1.2, 2.8);
    fxRoot.add(b);
    balloons.push({ obj: b, ...sp });
  });

  // ==================== 6. 360° 糖果姜饼仙境天空与远景城堡 ====================
  const skyFx = buildCandylandBackdrop(fxRoot, glowHaloMap, markIgnore);

  return {
    available: true,
    setPrewarmVisible(on) {
      if (plazaLeft) plazaLeft.visible = on;
      if (plazaRight) plazaRight.visible = on;
      if (spiralRoot) spiralRoot.visible = on;
      if (topperRoot) topperRoot.visible = on;
      pondSwirl.grp.visible = on;
      buildingItems.forEach((it) => (it.obj.visible = on));
      marketPoles.forEach((it) => (it.obj.visible = on));
      if (cndWindmill) cndWindmill.visible = on;
      cndUnits.forEach((u) => (u.obj.visible = on));
      balloons.forEach((b) => (b.obj.visible = on));
      skyFx.skyRoot.visible = on;
    },
    update(opts2) {
      const { progress, dt, elapsed, nightFactor, speedFactor, openAngleDeg, explodedAmt, trainProgress, windmillAngle, skyOpacity } = opts2;
      const waves = computeCandylandMorphWaves(progress);
      const isFlatOpen = openAngleDeg >= 166;
      const foldShow = openAngleDeg > 20;
      const active = progress > 0.002;

      const coreE = easeOutSweet(waves.core);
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
        const tE = easeOutSweet(waves.topper);
        topperRoot.visible = active && foldShow && waves.topper > 0.01;
        topperRoot.scale.setScalar(Math.max(0.01, tE * 1.06));
        topperRoot.position.y = lerp(3.75, 4.02, tE);
      }

      // 冰湖薄荷漩涡纹
      pondSwirl.grp.visible = active && foldShow && waves.pond > 0.01;
      if (pondSwirl.grp.visible) {
        pondSwirl.grp.rotation.y = elapsed * 0.14;
        const pulse = 0.85 + Math.sin(elapsed * 2.0) * 0.15;
        pondSwirl.matA.opacity = waves.pond * 0.82 * pulse;
        pondSwirl.matB.opacity = waves.pond * 0.78 * pulse;
        pondSwirl.pMat.opacity = waves.pond * 0.92 * pulse;
      }

      // 姜饼小屋套件 + 木马 + 姜饼人守卫
      buildingItems.forEach((it) => {
        const localT = clamp((waves.buildings - it.delay) / Math.max(0.08, 1 - it.delay), 0, 1);
        const e = easeOutSweet(localT);
        it.obj.visible = active && foldShow && localT > 0.01;
        if (!it.obj.visible) return;
        if (it.mode === 'scaleY') it.obj.scale.set(it.baseScale, Math.max(0.01, it.baseScale * e), it.baseScale);
        else it.obj.scale.setScalar(Math.max(0.01, it.baseScale * e));
      });
      if (gingy?.visible) {
        const wave = Math.sin(elapsed * 3.0) * 0.22;
        if (gingyArmL) gingyArmL.rotation.z = wave;
        if (gingyArmR) gingyArmR.rotation.z = -wave * 0.85;
      }

      // 市集拐杖糖灯柱
      marketPoles.forEach((it) => {
        const localT = clamp((waves.market - it.delay) / Math.max(0.1, 1 - it.delay), 0, 1);
        const e = easeOutSweet(localT);
        it.obj.visible = active && foldShow && localT > 0.02;
        if (it.obj.visible) it.obj.scale.set(1, Math.max(0.01, e), 1);
      });

      // 威化甜点风车
      if (cndWindmill) {
        const wIn = clamp((waves.buildings - 0.12) / 0.88, 0, 1);
        cndWindmill.visible = active && foldShow && wIn > 0.02;
        cndWindmill.scale.setScalar(0.76 * Math.max(0.01, easeOutSweet(wIn)));
        if (cndWindmillRotor) cndWindmillRotor.rotation.z = -windmillAngle;
      }

      // 糖果列车同轨接管
      const showTrain = active && waves.trainCandy > 0.015;
      cndUnits.forEach((u) => {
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
        u.obj.visible = openAngleDeg > 35 && !nearCrease && showTrain;
        u.obj.scale.setScalar(1.22 * Math.max(0.01, waves.trainCandy));
        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
      });
      const spin = elapsed * 5.2 * speedFactor;
      cndWheels.forEach((w) => (w.rotation.x = spin));
      cndRods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.04;
        r.position.z = 0.02 + Math.cos(spin) * 0.045;
      });

      // 高空糖霜气球漂浮
      const airShow = active && openAngleDeg > 90 && waves.aerial > 0.01;
      balloons.forEach((b) => {
        const localT = clamp((waves.aerial - b.delay) / Math.max(0.15, 1 - b.delay), 0, 1);
        const e = easeOutSweet(localT);
        b.obj.visible = airShow && localT > 0.02;
        if (!b.obj.visible) return;
        b.obj.scale.setScalar(Math.max(0.01, b.scale * e));
        b.obj.position.set(
          b.pos[0] + Math.sin(elapsed * 0.45 + b.phase) * 0.35,
          lerp(b.pos[1] - 1.4, b.pos[1], e) + Math.sin(elapsed * b.freq + b.phase) * b.amp + explodedAmt * 1.4,
          b.pos[2] + Math.cos(elapsed * 0.38 + b.phase) * 0.25
        );
        b.obj.rotation.y = elapsed * 0.18 + b.phase;
      });

      const gSpeed = Math.max(0.2, speedFactor);
      spinners.forEach((s) => {
        s.obj.rotation[s.axis] += dt * s.speed * gSpeed;
      });
      halos.forEach((h, idx) => {
        h.mat.opacity = waves.topper * h.baseOp * (0.85 + Math.sin(elapsed * 2.8 + idx) * 0.15);
      });

      const effSkyOp = skyOpacity !== undefined ? skyOpacity : waves.sky;
      const skyOn = openAngleDeg > 90 && effSkyOp > 0.01;
      skyFx.update(skyOn, effSkyOp, elapsed, nightFactor);

      const glowMult = clamp(progress * 1.2, 0, 1);
      cndEmissives.forEach((e) => {
        e.mat.emissiveIntensity = lerp(e.day, e.night, nightFactor) * Math.max(0.2, glowMult);
      });
    },
  };
}
