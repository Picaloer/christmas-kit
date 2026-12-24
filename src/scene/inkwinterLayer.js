/**
 * 模块职责：将水墨雪韵冬景 4 组 Blender .glb（青瓷八卦星盘/朱砂祥云丝带/六角御制宫灯树冠/朱砂飞檐列车/
 * 亭阁小屋套件/八角飞檐木马与宝塔风车/丹顶仙鹤/3 盏立体孔明灯）与冰湖锦鲤水墨波纹、360° 东方山水背景
 * 装配进立体书场景层级，由单一进度 progress ∈ [0, 1] 驱动错峰过渡。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';
import { cloneGlbNode } from './glbAssetLoader.js';
import { computeInkwinterMorphWaves } from './themeRegistry.js';
import { buildInkwinterBackdrop } from './inkwinterBackdrop.js';

function collectEmissiveEntries(root, outEntries, dayScale = 0.78, nightScale = 2.8) {
  const seen = new Set();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (seen.has(mat.uuid)) return;
    const mn = mat.name || '';
    if (
      mn.includes('WindowGlow') ||
      mn.includes('Bulb') ||
      mn.includes('LanternGlow') ||
      mn.includes('SkyLanternGlow') ||
      mn.includes('INK_Ribbon')
    ) {
      seen.add(mat.uuid);
      const isRibbon = mn.includes('INK_Ribbon');
      const isLantern = mn.includes('LanternGlow') || mn.includes('SkyLanternGlow');
      outEntries.push({
        mat,
        day: isRibbon ? 0.16 : isLantern ? 1.45 : dayScale,
        night: isRibbon ? 0.34 : isLantern ? 3.2 : nightScale,
      });
    }
  });
}

function easeOutInk(t) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/** 构建冰湖冰下发光红金锦鲤（3D 游动锦鲤鱼形网格）与同心水墨涟漪（1:1 对齐 inkwinter_master_ref.jpg，y=0.162 零穿模） */
function buildPondInkRipple(leftTerrain, glowHaloMap, markIgnore) {
  const grp = new THREE.Group();
  grp.name = 'inkwinter-pond-ripple';
  grp.position.set(-3.05, 0.162, 2.05);
  grp.visible = false;
  markIgnore(grp);

  // 同心椭圆细腻青白水墨涟漪
  const ringVerts = [];
  for (const scale of [0.28, 0.50, 0.74, 0.94]) {
    const segs = 40;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      ringVerts.push(
        Math.cos(a0) * scale, 0, Math.sin(a0) * scale * 0.62,
        Math.cos(a1) * scale, 0, Math.sin(a1) * scale * 0.62
      );
    }
  }
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringVerts, 3));
  const ringMat = new THREE.LineBasicMaterial({
    color: 0xd0f4ec,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  grp.add(new THREE.LineSegments(ringGeo, ringMat));

  // 三尾在冰下轻盈绕游的 3D 发光朱金锦鲤（扁平流线鱼身 + 灵动鱼尾）
  const koiBodyMat = new THREE.MeshBasicMaterial({
    color: 0xff7e3a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const koiFinMat = new THREE.MeshBasicMaterial({
    color: 0xffd27a,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const koiList = [];
  const koiSpecs = [
    { rx: 0.72, rz: 0.44, speed: 0.48, phase: 0.0, scale: 1.05 },
    { rx: 0.58, rz: 0.34, speed: -0.42, phase: 2.2, scale: 0.92 },
    { rx: 0.80, rz: 0.48, speed: 0.36, phase: 4.1, scale: 0.88 },
  ];
  for (const sp of koiSpecs) {
    const fish = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), koiBodyMat);
    body.scale.set(0.62, 0.12, 2.2);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.13, 4), koiFinMat);
    tail.rotation.x = Math.PI * 0.5;
    tail.scale.set(1.0, 1.0, 0.15);
    tail.position.z = -0.14;
    fish.add(body, tail);
    fish.scale.setScalar(sp.scale);
    grp.add(fish);
    koiList.push({ fish, tail, ...sp });
  }

  leftTerrain.add(grp);
  return { grp, ringMat, koiBodyMat, koiFinMat, koiList };
}

export function createInkwinterLayer(opts) {
  const {
    inkAssets,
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

  if (!inkAssets) {
    return {
      available: false,
      setPrewarmVisible() {},
      update() {},
      getMorphWaves: () => computeInkwinterMorphWaves(0),
    };
  }

  const inkEmissives = [];
  const spinners = [];
  const halos = [];

  const addHalo = (parent, x, y, z, scale, colorHex, baseOp = 0.36) => {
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

  // ==================== 1. 01 圣诞树：青瓷八卦半环 + 朱砂祥云丝带 + 御制六角宫灯树冠 ====================
  const plazaLeft = cloneGlbNode(inkAssets.treeInkwinter, 'INK_TreePlaza_Left');
  const plazaRight = cloneGlbNode(inkAssets.treeInkwinter, 'INK_TreePlaza_Right');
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
  const spiralRoot = cloneGlbNode(inkAssets.treeInkwinter, 'INK_TreeSpiral_Root', false);
  if (spiralRoot && treeSpinGroup) {
    spiralRoot.visible = false;
    markIgnore(spiralRoot);
    collectEmissiveEntries(spiralRoot, inkEmissives, 1.15, 2.8);
    treeSpinGroup.add(spiralRoot);
  }

  const topperRoot = cloneGlbNode(inkAssets.treeInkwinter, 'INK_LanternTopper_Root', false);
  if (topperRoot && treeSpinGroup) {
    topperRoot.position.set(0, 4.02, 0);
    topperRoot.visible = false;
    markIgnore(topperRoot);
    collectEmissiveEntries(topperRoot, inkEmissives, 1.45, 3.3);
    const topLan = topperRoot.getObjectByName('INK_Top_Lantern');
    const c0 = topperRoot.getObjectByName('INK_CloudOrbit_0');
    const c1 = topperRoot.getObjectByName('INK_CloudOrbit_1');
    if (topLan) spinners.push({ obj: topLan, axis: 'y', speed: 0.45 });
    if (c0) spinners.push({ obj: c0, axis: 'y', speed: -0.68 });
    if (c1) spinners.push({ obj: c1, axis: 'y', speed: 0.46 });
    addHalo(topperRoot, 0, 0.56, 0, 1.25, 0xffaa66, 0.30);
    treeSpinGroup.add(topperRoot);
  }

  // ==================== 2. 05 冰湖锦鲤水墨涟漪 ====================
  const pondRipple = buildPondInkRipple(leftTerrain, glowHaloMap, markIgnore);

  // ==================== 3. 03 东方亭阁小屋 + 06 八角亭木马/丹顶仙鹤/宝塔风车 + 04 市集宫灯柱 ====================
  const buildingItems = [];
  const cottageNodes = cottagesResult?.cottageNodes || [];
  const variants = ['A', 'B', 'C', 'A'];
  cottageNodes.forEach((cn, idx) => {
    const v = variants[idx % variants.length];
    const wallKit = cloneGlbNode(inkAssets.cottageKit, `INK_Cottage_Wall_${v}`);
    if (wallKit) {
      wallKit.visible = false;
      markIgnore(wallKit);
      collectEmissiveEntries(wallKit, inkEmissives, 1.0, 2.9);
      cn.root.add(wallKit);
      buildingItems.push({ obj: wallKit, baseScale: 1.0, delay: idx * 0.06, mode: 'scale' });
    }
    if (cn.roofLocal) {
      const roofKit = cloneGlbNode(inkAssets.cottageKit, `INK_Cottage_Roof_${v}`);
      if (roofKit) {
        roofKit.visible = false;
        markIgnore(roofKit);
        collectEmissiveEntries(roofKit, inkEmissives, 1.0, 2.9);
        const vane = roofKit.getObjectByName('INK_CotB_CloudVane');
        if (vane) spinners.push({ obj: vane, axis: 'y', speed: 0.72 });
        cn.roofLocal.add(roofKit);
        buildingItems.push({ obj: roofKit, baseScale: 1.0, delay: 0.05 + idx * 0.06, mode: 'scale' });
      }
    }
  });

  const carouselKit = cloneGlbNode(inkAssets.carouselWindmill, 'INK_Carousel_Kit');
  if (carouselKit && carouselResult?.root) {
    carouselKit.visible = false;
    markIgnore(carouselKit);
    const ring = carouselKit.getObjectByName('INK_Carousel_RingGear');
    if (ring) spinners.push({ obj: ring, axis: 'y', speed: 0.24 });
    carouselResult.root.add(carouselKit);
    buildingItems.push({ obj: carouselKit, baseScale: 1.0, delay: 0.06, mode: 'scaleY' });
  }
  const carouselCanopy = cloneGlbNode(inkAssets.carouselWindmill, 'INK_Carousel_Canopy', false);
  if (carouselCanopy && (carouselResult?.deck || carouselResult?.root)) {
    carouselCanopy.visible = false;
    markIgnore(carouselCanopy);
    collectEmissiveEntries(carouselCanopy, inkEmissives, 1.15, 3.0);
    const crown = carouselCanopy.getObjectByName('INK_Carousel_Crown');
    if (crown) spinners.push({ obj: crown, axis: 'y', speed: 0.55 });
    (carouselResult.deck || carouselResult.root).add(carouselCanopy);
    buildingItems.push({ obj: carouselCanopy, baseScale: 1.0, delay: 0.1, mode: 'scaleY' });
  }

  // 丹顶仙鹤雕塑（经距离校验的木马左前空地 (-4.8, 0.02, -2.3)）
  const crane = cloneGlbNode(inkAssets.carouselWindmill, 'INK_Crane_Root', false);
  let craneWingL = null;
  let craneWingR = null;
  if (crane) {
    crane.position.set(-4.8, 0.02, -2.3);
    crane.rotation.y = 0.72;
    crane.scale.setScalar(1.36);
    crane.visible = false;
    markIgnore(crane);
    craneWingL = crane.getObjectByName('INK_Crane_WingL');
    craneWingR = crane.getObjectByName('INK_Crane_WingR');
    leftArch.add(crane);
    buildingItems.push({ obj: crane, baseScale: 1.36, delay: 0.14, mode: 'scale' });
  }

  // 黛青宝塔折扇风车
  const inkWindmill = cloneGlbNode(inkAssets.carouselWindmill, 'INK_Windmill_Root', false);
  let inkWindmillRotor = null;
  if (inkWindmill) {
    inkWindmill.position.set(6.55, 0.02, -3.95);
    inkWindmill.rotation.y = -0.65;
    inkWindmill.scale.setScalar(0.76);
    inkWindmill.visible = false;
    markIgnore(inkWindmill);
    collectEmissiveEntries(inkWindmill, inkEmissives, 0.9, 2.7);
    inkWindmillRotor = inkWindmill.getObjectByName('INK_Windmill_Rotor');
    rightArch.add(inkWindmill);
  }

  // 市集 4 根朱砂宫灯灯柱原位替换
  const marketPoles = [];
  if (marketResult?.marketRoot && Array.isArray(marketResult.poleCoords)) {
    marketResult.poleCoords.forEach(([px, pz], idx) => {
      const mp = cloneGlbNode(inkAssets.carouselWindmill, 'INK_Market_LanternPole', false);
      if (!mp) return;
      mp.position.set(px, 0, pz);
      mp.rotation.y = px < 0 ? 0.32 : Math.PI - 0.32;
      mp.visible = false;
      markIgnore(mp);
      collectEmissiveEntries(mp, inkEmissives, 1.35, 3.2);
      marketResult.marketRoot.add(mp);
      marketPoles.push({ obj: mp, delay: idx * 0.06 });
    });
  }

  // ==================== 4. 02 朱砂飞檐瑞雪列车 ====================
  const inkEngine = new THREE.Group();
  inkEngine.visible = false;
  const engMesh = cloneGlbNode(inkAssets.train, 'INK_Train_Engine', false);
  const inkWheels = [];
  const inkRods = [];
  if (engMesh) {
    inkEngine.add(engMesh);
    collectEmissiveEntries(engMesh, inkEmissives, 0.9, 2.8);
    for (let i = 0; i < 6; i++) {
      const w = engMesh.getObjectByName(`INK_Train_Wheel_${i}`);
      if (w) inkWheels.push(w);
    }
    const rL = engMesh.getObjectByName('INK_Train_Rod_L');
    const rR = engMesh.getObjectByName('INK_Train_Rod_R');
    if (rL) inkRods.push(rL);
    if (rR) inkRods.push(rR);
  }
  const inkTender = new THREE.Group();
  inkTender.visible = false;
  const tenMesh = cloneGlbNode(inkAssets.train, 'INK_Train_Tender', false);
  if (tenMesh) {
    inkTender.add(tenMesh);
    collectEmissiveEntries(tenMesh, inkEmissives, 1.3, 3.1);
  }
  const inkCoaches = ['INK_Train_Coach_0', 'INK_Train_Coach_1'].map((name) => {
    const c = new THREE.Group();
    c.visible = false;
    const cm = cloneGlbNode(inkAssets.train, name, false);
    if (cm) {
      c.add(cm);
      collectEmissiveEntries(cm, inkEmissives, 0.9, 2.7);
    }
    return c;
  });
  const inkUnits = [
    { obj: inkEngine, offset: 0 },
    { obj: inkTender, offset: 0.96 },
    { obj: inkCoaches[0], offset: 2.02 },
    { obj: inkCoaches[1], offset: 3.3 },
  ];
  inkUnits.forEach((u) => {
    markIgnore(u.obj);
    rightKinetic.add(u.obj);
  });
  const trackLen = trackCurve.getLength();

  // ==================== 5. 三盏高空立体孔明灯（对齐 inkwinter_master_ref.jpg 舒展比例与站位） ====================
  const lanternSpecs = [
    { name: 'INK_SkyLantern_0', pos: [-4.9, 5.2, -3.6], scale: 0.72, delay: 0.0, amp: 0.24, freq: 0.82, phase: 0.6 },
    { name: 'INK_SkyLantern_1', pos: [-2.6, 5.9, -4.1], scale: 0.80, delay: 0.14, amp: 0.22, freq: 0.90, phase: 2.4 },
    { name: 'INK_SkyLantern_2', pos: [4.0, 5.8, -3.4], scale: 0.68, delay: 0.24, amp: 0.20, freq: 0.78, phase: 4.1 },
  ];
  const skyLanterns = [];
  lanternSpecs.forEach((sp) => {
    const sl = cloneGlbNode(inkAssets.carouselWindmill, sp.name, false);
    if (!sl) return;
    sl.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
    sl.scale.setScalar(sp.scale);
    sl.visible = false;
    markIgnore(sl);
    collectEmissiveEntries(sl, inkEmissives, 1.45, 3.2);
    addHalo(sl, 0, 0.28, 0, 1.35, 0xffaa55, 0.34);
    fxRoot.add(sl);
    skyLanterns.push({ obj: sl, ...sp });
  });

  // ==================== 6. 360° 宣纸水墨山水、山腰云岚与远景祈福孔明灯海 ====================
  const skyFx = buildInkwinterBackdrop(fxRoot, glowHaloMap, markIgnore);

  return {
    available: true,
    setPrewarmVisible(on) {
      if (plazaLeft) plazaLeft.visible = on;
      if (plazaRight) plazaRight.visible = on;
      if (spiralRoot) spiralRoot.visible = on;
      if (topperRoot) topperRoot.visible = on;
      pondRipple.grp.visible = on;
      buildingItems.forEach((it) => (it.obj.visible = on));
      marketPoles.forEach((it) => (it.obj.visible = on));
      if (inkWindmill) inkWindmill.visible = on;
      inkUnits.forEach((u) => (u.obj.visible = on));
      skyLanterns.forEach((sl) => (sl.obj.visible = on));
      skyFx.skyRoot.visible = on;
    },
    update(opts2) {
      const { progress, dt, elapsed, nightFactor, speedFactor, openAngleDeg, explodedAmt, trainProgress, windmillAngle } = opts2;
      const waves = computeInkwinterMorphWaves(progress);
      const isFlatOpen = openAngleDeg >= 166;
      const foldShow = openAngleDeg > 20;
      const active = progress > 0.002;

      const coreE = easeOutInk(waves.core);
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
        const tE = easeOutInk(waves.topper);
        topperRoot.visible = active && foldShow && waves.topper > 0.01;
        topperRoot.scale.setScalar(Math.max(0.01, tE * 1.06));
        topperRoot.position.y = lerp(3.75, 4.02, tE);
      }

      // 冰湖水墨波纹与三尾 3D 发光锦鲤游动
      pondRipple.grp.visible = active && foldShow && waves.pond > 0.01;
      if (pondRipple.grp.visible) {
        const pulse = 0.84 + Math.sin(elapsed * 1.8) * 0.16;
        pondRipple.ringMat.opacity = waves.pond * 0.72 * pulse;
        pondRipple.koiBodyMat.opacity = waves.pond * 0.88;
        pondRipple.koiFinMat.opacity = waves.pond * 0.82;
        for (const k of pondRipple.koiList) {
          const a = elapsed * k.speed + k.phase;
          const x = Math.cos(a) * k.rx;
          const z = Math.sin(a) * k.rz;
          const dx = -Math.sin(a) * k.rx * k.speed;
          const dz = Math.cos(a) * k.rz * k.speed;
          k.fish.position.set(x, 0.004, z);
          k.fish.rotation.y = Math.atan2(dx, dz);
          k.tail.rotation.y = Math.sin(elapsed * 6.5 + k.phase) * 0.28;
        }
      }

      // 亭阁小屋 + 八角木马 + 丹顶仙鹤
      buildingItems.forEach((it) => {
        const localT = clamp((waves.buildings - it.delay) / Math.max(0.08, 1 - it.delay), 0, 1);
        const e = easeOutInk(localT);
        it.obj.visible = active && foldShow && localT > 0.01;
        if (!it.obj.visible) return;
        if (it.mode === 'scaleY') it.obj.scale.set(it.baseScale, Math.max(0.01, it.baseScale * e), it.baseScale);
        else it.obj.scale.setScalar(Math.max(0.01, it.baseScale * e));
      });
      if (crane?.visible) {
        const flap = Math.sin(elapsed * 1.9) * 0.14;
        if (craneWingL) craneWingL.rotation.z = flap;
        if (craneWingR) craneWingR.rotation.z = -flap;
      }

      // 市集朱砂宫灯灯柱
      marketPoles.forEach((it) => {
        const localT = clamp((waves.market - it.delay) / Math.max(0.1, 1 - it.delay), 0, 1);
        const e = easeOutInk(localT);
        it.obj.visible = active && foldShow && localT > 0.02;
        if (it.obj.visible) it.obj.scale.set(1, Math.max(0.01, e), 1);
      });

      // 黛青宝塔风车
      if (inkWindmill) {
        const wIn = clamp((waves.buildings - 0.12) / 0.88, 0, 1);
        inkWindmill.visible = active && foldShow && wIn > 0.02;
        inkWindmill.scale.setScalar(0.76 * Math.max(0.01, easeOutInk(wIn)));
        if (inkWindmillRotor) inkWindmillRotor.rotation.z = -windmillAngle;
      }

      // 朱砂飞檐瑞雪列车同轨接管
      const showTrain = active && waves.trainInk > 0.015;
      inkUnits.forEach((u) => {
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
        u.obj.scale.setScalar(1.22 * Math.max(0.01, waves.trainInk));
        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
      });
      const spin = elapsed * 5.2 * speedFactor;
      inkWheels.forEach((w) => (w.rotation.x = spin));
      inkRods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.04;
        r.position.z = 0.02 + Math.cos(spin) * 0.045;
      });

      // 高空立体孔明灯摇曳升浮
      const airShow = active && openAngleDeg > 90 && waves.aerial > 0.01;
      skyLanterns.forEach((sl) => {
        const localT = clamp((waves.aerial - sl.delay) / Math.max(0.15, 1 - sl.delay), 0, 1);
        const e = easeOutInk(localT);
        sl.obj.visible = airShow && localT > 0.02;
        if (!sl.obj.visible) return;
        sl.obj.scale.setScalar(Math.max(0.01, sl.scale * e));
        sl.obj.position.set(
          sl.pos[0] + Math.sin(elapsed * 0.40 + sl.phase) * 0.32,
          lerp(sl.pos[1] - 1.5, sl.pos[1], e) + Math.sin(elapsed * sl.freq + sl.phase) * sl.amp + explodedAmt * 1.4,
          sl.pos[2] + Math.cos(elapsed * 0.35 + sl.phase) * 0.24
        );
        sl.obj.rotation.y = elapsed * 0.14 + sl.phase;
      });

      const gSpeed = Math.max(0.2, speedFactor);
      spinners.forEach((s) => {
        s.obj.rotation[s.axis] += dt * s.speed * gSpeed;
      });
      halos.forEach((h, idx) => {
        h.mat.opacity = waves.topper * h.baseOp * (0.84 + Math.sin(elapsed * 2.5 + idx * 1.4) * 0.16);
      });

      const effSkyOp = opts2.skyOpacity !== undefined ? opts2.skyOpacity : waves.sky;
      const skyOn = openAngleDeg > 90 && effSkyOp > 0.01;
      skyFx.update(skyOn, effSkyOp, elapsed, nightFactor);

      const glowMult = clamp(progress * 1.2, 0, 1);
      inkEmissives.forEach((e) => {
        e.mat.emissiveIntensity = lerp(e.day, e.night, nightFactor) * Math.max(0.2, glowMult);
      });
    },
  };
}
