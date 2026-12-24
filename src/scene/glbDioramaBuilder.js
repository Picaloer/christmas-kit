/**
 * 模块职责：将 Blender 5.2 导出的 7 个高精 .glb 英雄资产装配进立体书场景层级。
 * 严格保持与 architecturalAssets.js 完全一致的位置、缩放、旋转、markEntity/markIgnore 契约与动画句柄，
 * 确保翻书零穿模、昼夜灯火联动、03 掀顶、火车动态吸附、滑冰椭圆防撞与旋转木马/风车动画全部丝滑运行。
 */
import * as THREE from 'three';
import { lerp, sampleSkaterPose } from '../utils/math.js';
import { cloneGlbNode, batchStaticGroup } from './glbAssetLoader.js';
import { addContactAO } from './architecturalAssets.js';

/** 遍历子树，将 WindowGlow / Bulb 材质注册进昼夜发光数组 */
function registerEmissives(root, emissiveWindows, winDay = 0.32, winNight = 2.4, bulbDay = 0.25, bulbNight = 2.4) {
  const seen = new Set();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (seen.has(mat.uuid)) return;
    seen.add(mat.uuid);
    const mn = mat.name || '';
    if (mn.includes('WindowGlow')) {
      emissiveWindows.push({ mat, day: winDay, night: winNight });
    } else if (mn.includes('Bulb')) {
      emissiveWindows.push({ mat, day: bulbDay, night: bulbNight });
    }
  });
}

/** 通用：从 hero_props.glb 取出六角玻璃提灯路灯（共享材质，零额外点光源开销） */
function spawnGlbLamp(glbProps, emissiveWindows, localLights) {
  const g = cloneGlbNode(glbProps, 'Prop_Lamp', false) || new THREE.Group();
  registerEmissives(g, emissiveWindows, 0.45, 2.75, 0.4, 2.9);
  void localLights;
  return g;
}

/** 肾形叠纸冰湖（Blender 高精雪岸 + 冰面划痕 + 双横栏木栅栏 + 六角路灯） */
export function buildKidneyPondGlb(leftParent, m, glbAssets, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity) {
  const pondGroup = new THREE.Group();
  pondGroup.position.set(-3.05, 0.02, 2.05);
  markEntity(pondGroup, 'pond-base', 'terrain', ['skater-0', 'skater-1', 'skater-2', 'pond-fence', 'pond-bench', 'pond-lamp-0', 'pond-lamp-1'], 0.06);

  const pondMesh = cloneGlbNode(glbAssets.pond, 'Pond_Base');
  if (pondMesh) pondGroup.add(pondMesh);

  // 淡雅冰面滑冰轨迹引导线
  const guidePts = [];
  for (let i = 0; i <= 56; i++) {
    const p = sampleSkaterPose((i / 56) * Math.PI * 2, 1.18, 0.72);
    guidePts.push(new THREE.Vector3(p.x, 0.156, p.z));
  }
  const guideLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(guidePts),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })
  );
  pondGroup.add(guideLine);

  const bench = cloneGlbNode(glbAssets.props, 'Prop_Bench');
  if (bench) {
    bench.position.set(-0.35, 0.14, 1.48);
    bench.rotation.y = Math.PI;
    pondGroup.add(bench);
  }
  const l1 = spawnGlbLamp(glbAssets.props, emissiveWindows, localLights);
  l1.position.set(1.92, 0.12, -0.58);
  const l2 = spawnGlbLamp(glbAssets.props, emissiveWindows, localLights);
  l2.position.set(-1.95, 0.12, -0.45);
  pondGroup.add(l1, l2);

  void m;
  void foldLinesOut;
  tagLandmark(pondGroup, 'pond');
  leftParent.add(pondGroup);
}

/** 4 栋都铎半木筋暖心小屋（03 号主屋完整掀顶 + 双层火焰 + 3 只圣诞袜 + 画廊 + 室内圣诞树） */
export function buildCottagesGlb(
  leftParent,
  rightParent,
  m,
  glbAssets,
  foldLinesOut,
  emissiveWindows,
  localLights,
  chimneyTips,
  tagLandmark,
  markEntity,
  markIgnore
) {
  const specs = [
    { parent: leftParent, x: -1.85, z: -4.08, rot: 0.16, scale: 0.78, interactive: false },
    { parent: leftParent, x: -6.35, z: -2.35, rot: 0.9, scale: 0.72, interactive: false },
    { parent: rightParent, x: 1.85, z: -4.08, rot: -0.16, scale: 0.78, interactive: false },
    { parent: rightParent, x: 4.48, z: -3.85, rot: -0.32, scale: 0.82, interactive: true },
  ];

  let mainRoofPivot = null;
  let fireplaceLight = null;
  let fireplaceFlame = null;
  const cottageNodes = [];

  specs.forEach((sp, idx) => {
    const root = new THREE.Group();
    // 删除白色台阶板后直接稳稳落于书页雪地表面 y=0.02，消除底部白色色块与悬空缝隙
    root.position.set(sp.x, 0.02, sp.z);
    root.rotation.y = sp.rot;
    root.scale.setScalar(sp.scale);
    markEntity(root, sp.interactive ? 'cottage-03' : `cottage-${idx}`, 'cottage', ['terrain'], 0.06);
    addContactAO(root, m, 2.35, 1.98, 0.01, markIgnore);

    const model = cloneGlbNode(glbAssets.cottage, 'Cottage_Root', sp.interactive);
    let roofLocal = null;
    const paperRoofShells = [];
    if (model) {
      root.add(model);
      registerEmissives(model, emissiveWindows, 0.68, 2.55, 0.65, 2.6);

      const roofPivot = model.getObjectByName('Cottage_RoofPivot');
      roofLocal = model.getObjectByName('Cottage_RoofLocal') || roofPivot || model;
      // 收集并静态合批原始纸艺屋面瓦片、积雪板、屋脊与老虎窗至统一 paperRoofGroup，
      // 既可供水墨飞檐瓦顶主题一键平滑收隐，又能将 4 栋小屋 40+ 个独立屋顶零件合批降 Draw Call
      const roofShellGroup = new THREE.Group();
      roofShellGroup.name = 'Cottage_PaperRoofGroup';
      const matchedRoof = roofLocal.children.filter((ch) =>
        /^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$/.test(ch.name || '')
      );
      if (matchedRoof.length > 0) {
        roofLocal.add(roofShellGroup);
        matchedRoof.forEach((ch) => roofShellGroup.add(ch));
        batchStaticGroup(roofShellGroup, new Set(), { ignoreLandmarkId: true });
        paperRoofShells.push(roofShellGroup);
      }
      const tipParent = roofLocal;
      const tip = new THREE.Object3D();
      tip.position.set(0.52, 1.24, -0.22);
      tipParent.add(tip);
      chimneyTips.push(tip);

      if (sp.interactive) {
        mainRoofPivot = roofPivot;
        fireplaceFlame = model.getObjectByName('Cottage_Flame');
        fireplaceLight = new THREE.PointLight(0xff9b3d, 0.8, 4.0, 1.5);
        fireplaceLight.position.set(-0.1, 0.76, 0.0);
        root.add(fireplaceLight);

        const pt = new THREE.PointLight(0xffb554, 0.15, 4.6, 1.8);
        pt.position.set(0, 0.9, 1.18);
        root.add(pt);
        localLights.push({ light: pt, day: 0.0, night: 1.8 });
        tagLandmark(root, 'cottage');
      } else {
        // 外村闭合小屋隐藏内部装饰以减少不必要的 draw call
        const interior = model.getObjectByName('Cottage_Interior');
        if (interior) interior.visible = false;
      }
    }

    // 简易折痕参考线（兼容折痕蓝图开关）
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.72, 1.06, 1.36), 24),
      new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: sp.interactive ? 0.72 : 0.56 })
    );
    outline.position.y = 0.73;
    outline.visible = false;
    root.add(outline);
    foldLinesOut.push(outline);

    cottageNodes.push({ root, roofLocal, paperRoofShells, interactive: sp.interactive, idx });
    sp.parent.add(root);
  });

  return {
    cottageNodes,
    update(roofProgress, elapsed, nightFactor) {
      if (mainRoofPivot) {
        // Blender 导出的 Cottage_RoofPivot 轴心已在后墙顶沿，绕 X 负向掀开
        mainRoofPivot.rotation.x = -roofProgress * 1.04;
      }
      if (fireplaceLight) {
        const flick = 0.85 + Math.sin(elapsed * 14) * 0.14 + Math.cos(elapsed * 21) * 0.08;
        if (fireplaceFlame) fireplaceFlame.scale.set(1, flick, 1);
        fireplaceLight.intensity = (0.9 + nightFactor * 2.1 + roofProgress * 2.6) * flick;
      }
    },
  };
}

/** 4 座差异化主题冬日市集摊位（对齐 market_layout_v4.jpg：U 型暖灰石砖庭院 + 背后灯串木柱 + 面向摊位村民） */
export function buildMarketGlb(rightParent, m, glbAssets, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity, markIgnore) {
  const marketRoot = new THREE.Group();
  marketRoot.position.set(3.42, 0.02, 2.24);

  // 1. 统一暖灰小石砖市集庭院地垫（置于 y=0.006 低于摊位接触 AO，确保摊位投影紧贴石砖）
  const courtyard = new THREE.Mesh(new THREE.PlaneGeometry(3.48, 2.7), m.marketCourtyard);
  courtyard.rotation.x = -Math.PI * 0.5;
  courtyard.position.set(0, 0.006, 0.04);
  courtyard.receiveShadow = true;
  markIgnore(courtyard);
  marketRoot.add(courtyard);

  // 2. 对称有序的 U 型开放排布：后排两摊拉开留出北口石径通道，4 座摊位外观/顶棚/商品完全不同
  const stalls = [
    { x: -0.82, z: -0.78, rot: 0.16, node: 'Market_Stall_Cocoa' },   // 左后：红白细条纹热可可铜锅屋
    { x: 0.84, z: -0.78, rot: -0.16, node: 'Market_Stall_Bakery' },  // 右后：森绿宽条纹拐杖糖姜饼坊
    { x: -1.04, z: 0.34, rot: 0.52, node: 'Market_Stall_Gifts' },    // 左前：金红绿棋盘拼接礼盒玩具铺
    { x: 1.06, z: 0.34, rot: -0.52, node: 'Market_Stall_Florist' },  // 右前：鱼鳞木瓦雪顶圣诞花环花艺摊
  ];

  const stringBulbMats = [];
  stalls.forEach((st, stIdx) => {
    const sg = new THREE.Group();
    sg.position.set(st.x, 0, st.z);
    sg.rotation.y = st.rot;
    sg.scale.setScalar(0.65);
    markEntity(sg, `market-stall-${stIdx}`, 'market', ['terrain'], 0.05);
    addContactAO(sg, m, 1.56, 1.0, 0.015, markIgnore);

    const model = cloneGlbNode(glbAssets.market, st.node, true);
    if (model) {
      sg.add(model);
      model.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mn = obj.material.name || '';
        if (mn.includes('Bulb')) {
          stringBulbMats.push(obj.material);
          emissiveWindows.push({ mat: obj.material, day: 0.72, night: 2.5 });
        }
      });
    }
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.18, 0.44, 0.58), 24),
      new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.62 })
    );
    outline.position.y = 0.22;
    outline.visible = false;
    sg.add(outline);
    foldLinesOut.push(outline);
    marketRoot.add(sg);
  });

  // 3. 背后 4 根木立柱牵引的半环暖光灯串 + 彩色剪纸三角旗串（呼应参考图背景舞台感，避开北口）
  const poleCoords = [
    [-1.56, 0.56],
    [-1.3, -1.08],
    [1.32, -1.08],
    [1.56, 0.56],
  ];
  const woodPoles = [];
  const poleTops = poleCoords.map(([px, pz]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 1.05, 6), m.barkDark);
    pole.position.set(px, 0.525, pz);
    pole.castShadow = true;
    markIgnore(pole);
    marketRoot.add(pole);
    woodPoles.push(pole);
    return new THREE.Vector3(px, 1.02, pz);
  });

  const buntingColors = [0x9e4a3b, 0xd9a04b, 0x3d6a53, 0xf5efeb];
  const buntingMats = buntingColors.map((col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.88 }));
  const bulbMat = m.lanternBulb.clone();
  stringBulbMats.push(bulbMat);
  emissiveWindows.push({ mat: bulbMat, day: 0.75, night: 2.6 });

  const buntingGroup = new THREE.Group();
  buntingGroup.name = 'Market_BuntingGroup';
  markIgnore(buntingGroup);
  marketRoot.add(buntingGroup);

  for (let s = 0; s < poleTops.length - 1; s++) {
    const p0 = poleTops[s];
    const p2 = poleTops[s + 1];
    const p1 = new THREE.Vector3((p0.x + p2.x) * 0.5, 0.84, (p0.z + p2.z) * 0.5);
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
    const cord = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(16)), new THREE.LineBasicMaterial({ color: 0x6c4830 }));
    markIgnore(cord);
    buntingGroup.add(cord);
    for (let i = 1; i <= 5; i++) {
      const p = curve.getPoint(i / 6);
      const flag = new THREE.Mesh(
        new THREE.ConeGeometry(0.052, 0.11, 3),
        buntingMats[(i + s) % buntingMats.length]
      );
      flag.position.set(p.x, p.y - 0.05, p.z);
      flag.rotation.z = Math.PI;
      markIgnore(flag);
      buntingGroup.add(flag);
      if (i % 2 === 1) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 5), bulbMat);
        b.position.set(p.x, p.y - 0.015, p.z);
        markIgnore(b);
        buntingGroup.add(b);
      }
    }
  }
  batchStaticGroup(buntingGroup, new Set(), { ignoreLandmarkId: true });

  // 4. 5 位羊毛毡村民有序面向各自摊位逛街选购（绝不扎堆贴脸，给北口通道留空）
  const villagers = [];
  const vSpecs = [
    { x: -0.56, z: -0.24, rot: Math.PI + 0.2 },   // 面向左后热可可屋
    { x: 0.54, z: -0.26, rot: Math.PI - 0.25 },   // 面向右后烘焙坊
    { x: -0.58, z: 0.64, rot: -1.1 },             // 面向左前礼盒铺
    { x: 0.62, z: 0.6, rot: 1.1 },                // 面向右前花艺摊
    { x: 0.02, z: 0.26, rot: 2.9 },               // 漫步于中庭石砖中央
  ];
  vSpecs.forEach((vs, i) => {
    const v = cloneGlbNode(glbAssets.market, `Market_Villager_${i % 3}`);
    if (!v) return;
    v.position.set(vs.x, 0.01, vs.z);
    v.rotation.y = vs.rot;
    marketRoot.add(v);
    villagers.push(v);
  });

  const pt = new THREE.PointLight(0xffbe64, 0.5, 5.4, 1.6);
  pt.position.set(0, 1.35, 0);
  marketRoot.add(pt);
  localLights.push({ light: pt, day: 0.5, night: 2.8 });

  tagLandmark(marketRoot, 'market');
  rightParent.add(marketRoot);

  return {
    marketRoot,
    poleCoords,
    woodPoles,
    update(elapsed, nightFactor, cheering) {
      villagers.forEach((v, idx) => {
        const amp = cheering ? 0.16 : 0.035;
        const speed = cheering ? 9.5 : 2.1;
        v.rotation.z = Math.sin(elapsed * speed + idx * 1.4) * amp;
        v.position.y = 0.01 + (cheering ? Math.abs(Math.sin(elapsed * 8 + idx)) * 0.09 : 0);
      });
      if (cheering) {
        stringBulbMats.forEach((bm, idx) => {
          bm.emissiveIntensity = 1.6 + Math.sin(elapsed * 16 + idx * 0.8) * 1.1;
        });
      } else {
        stringBulbMats.forEach((bm) => {
          bm.emissiveIntensity = lerp(0.72, 2.5, nightFactor);
        });
      }
    },
  };
}

/** 八角烫金旋转木马（Blender 雕塑奔马 + 双排 16 颗跑马灯 + Frieze 金框画板） */
export function buildCarouselGlb(leftParent, m, glbAssets, foldLinesOut, tagLandmark, markEntity, markIgnore) {
  const root = new THREE.Group();
  root.position.set(-4.15, 0.02, -4.08);
  root.scale.setScalar(0.65);
  markEntity(root, 'carousel', 'carousel', ['terrain'], 0.08);
  addContactAO(root, m, 3.0, 3.0, 0.008, markIgnore);

  const model = cloneGlbNode(glbAssets.carouselWindmill, 'Carousel_Root', true);
  let deck = null;
  const horses = [];
  const bulbs = [];
  const paperCanopyNodes = [];

  if (model) {
    root.add(model);
    deck = model.getObjectByName('Carousel_Deck');
    if (deck) {
      // 将原纸艺旋转木马伞顶、檐口画框与 32 颗跑马灯珠归并进 paperCanopyGroup 并合批，
      // 既实现四大定制华盖主题一键平滑替换隐藏，又把 46 次 Draw Call 压缩至 ~4 次！
      const canopyGroup = new THREE.Group();
      canopyGroup.name = 'Car_PaperCanopyGroup';
      const matchedCanopy = deck.children.filter((ch) =>
        /^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$/.test(ch.name || '')
      );
      if (matchedCanopy.length > 0) {
        deck.add(canopyGroup);
        matchedCanopy.forEach((ch) => canopyGroup.add(ch));
        batchStaticGroup(canopyGroup, new Set(), { ignoreLandmarkId: true });
        paperCanopyNodes.push(canopyGroup);
      }
    }
    for (let i = 0; i < 6; i++) {
      const h = model.getObjectByName(`Carousel_Horse_${i}`);
      if (h) horses.push({ group: h, baseY: h.position.y, phase: i * 1.05 });
    }
    const seen = new Set();
    model.traverse((obj) => {
      if (obj.isMesh && obj.material && (obj.material.name || '').includes('Bulb') && !seen.has(obj.material.uuid)) {
        seen.add(obj.material.uuid);
        bulbs.push(obj.material);
      }
    });
  }
  void foldLinesOut;
  tagLandmark(root, 'carousel');
  leftParent.add(root);

  return {
    root,
    deck,
    paperCanopyNodes,
    update(angle, elapsed, nightFactor, boosted) {
      // Blender 导出的马头朝 Three.js +Z（+X 处顺时针切线），故需取负角绕 Y 顺时针旋转
      if (deck) deck.rotation.y = -angle;
      horses.forEach((h) => {
        h.group.position.y = h.baseY + Math.sin(angle * 2.5 + h.phase) * 0.16;
      });
      bulbs.forEach((bm, idx) => {
        const chase = boosted ? (Math.sin(elapsed * 18 + idx * 0.9) * 0.5 + 0.5) * 2.2 : 0;
        bm.emissiveIntensity = lerp(0.35, 2.2, nightFactor) + chase;
      });
    },
  };
}

/** 八角木板收分风车（牛腿护栏阳台 + 真木格栅透空四叶帆） */
export function buildWindmillGlb(rightParent, m, glbAssets, foldLinesOut, tagLandmark, markEntity, markIgnore) {
  const root = new THREE.Group();
  root.position.set(6.55, 0.16, -3.95);
  root.rotation.y = -0.65;
  root.scale.setScalar(0.76);
  markEntity(root, 'windmill', 'windmill', ['terrain'], 0.08);
  addContactAO(root, m, 1.85, 1.85, 0.008, markIgnore);

  const model = cloneGlbNode(glbAssets.carouselWindmill, 'Windmill_Root');
  let rotor = null;
  if (model) {
    root.add(model);
    rotor = model.getObjectByName('Windmill_Rotor');
  }
  void foldLinesOut;
  tagLandmark(root, 'carousel');
  rightParent.add(root);

  return {
    root,
    update(angle) {
      if (rotor) rotor.rotation.z = -angle;
    },
  };
}

/** 中央书脊 V-Fold 左右双半圆广场（挂 Blender 长椅/礼盒/路灯） + 7 层毛毡圣诞树 */
export function buildAccordionTreePlazaGlb(
  parent,
  leftPlazaParent,
  rightPlazaParent,
  m,
  glbAssets,
  glowHaloMap,
  foldLinesOut,
  emissiveWindows,
  treeFairyMats,
  localLights,
  tagLandmark,
  markEntity,
  markIgnore
) {
  const leftPlazaGroup = new THREE.Group();
  leftPlazaGroup.position.set(0, 0.0, -0.35);
  markEntity(leftPlazaGroup, 'plaza-left', 'plaza', ['terrain', 'tree-center'], 0.06);
  const rightPlazaGroup = new THREE.Group();
  rightPlazaGroup.position.set(0, 0.0, -0.35);
  markEntity(rightPlazaGroup, 'plaza-right', 'plaza', ['terrain', 'tree-center'], 0.06);

  const outerLeft = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 18, 1, false, Math.PI, Math.PI), m.plazaTile);
  outerLeft.position.y = 0.06;
  outerLeft.receiveShadow = true;
  const innerLeft = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.24, 0.15, 18, 1, false, Math.PI, Math.PI), m.paperSnow);
  innerLeft.position.y = 0.075;
  innerLeft.receiveShadow = true;
  leftPlazaGroup.add(outerLeft, innerLeft);

  const outerRight = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 18, 1, false, 0, Math.PI), m.plazaTile);
  outerRight.position.y = 0.06;
  outerRight.receiveShadow = true;
  const innerRight = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.24, 0.15, 18, 1, false, 0, Math.PI), m.paperSnow);
  innerRight.position.y = 0.075;
  innerRight.receiveShadow = true;
  rightPlazaGroup.add(outerRight, innerRight);

  for (const side of [-1, 1]) {
    const targetHalf = side < 0 ? leftPlazaGroup : rightPlazaGroup;
    const b = cloneGlbNode(glbAssets.props, 'Prop_Bench');
    if (b) {
      b.position.set(side * 1.42, 0.12, 0.42);
      b.rotation.y = side > 0 ? -Math.PI * 0.6 : Math.PI * 0.6;
      targetHalf.add(b);
    }
    const lamp = spawnGlbLamp(glbAssets.props, emissiveWindows, localLights);
    lamp.position.set(side * 1.38, 0.12, -0.78);
    targetHalf.add(lamp);
  }

  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + 0.18;
    const gx = Math.cos(ang) * (0.78 + (i % 2) * 0.18);
    const gz = Math.sin(ang) * (0.78 + (i % 2) * 0.18);
    const safeX = Math.abs(gx) < 0.22 ? (gx >= 0 ? 0.26 : -0.26) : gx;
    const gift = cloneGlbNode(glbAssets.props, `Prop_Gift_${i % 3}`);
    if (!gift) continue;
    gift.position.set(safeX, 0.14, gz);
    gift.rotation.y = ang * 0.65;
    gift.scale.setScalar(0.95 + (i % 2) * 0.22);
    (safeX < 0 ? leftPlazaGroup : rightPlazaGroup).add(gift);
  }
  leftPlazaParent.add(leftPlazaGroup);
  rightPlazaParent.add(rightPlazaGroup);

  const treeWrap = new THREE.Group();
  treeWrap.position.set(0, 0.16, -0.35);
  markEntity(treeWrap, 'tree-center', 'tree', ['plaza', 'terrain'], 0.1);
  const treeModel = cloneGlbNode(glbAssets.tree, 'Tree_Root', true);
  let treeSpinGroup = treeWrap;
  let starGroup = null;
  const haloSprites = [];

  if (treeModel) {
    treeWrap.add(treeModel);
    treeSpinGroup = treeModel.getObjectByName('Tree_SpinGroup') || treeModel;
    starGroup = treeModel.getObjectByName('Tree_Star');
    const seen = new Set();
    let idx = 0;
    treeModel.traverse((obj) => {
      if (!obj.isMesh) return;
      if (obj.name.startsWith('Tree_FairyBulb_')) {
        if (!seen.has(obj.material.uuid)) {
          seen.add(obj.material.uuid);
          treeFairyMats.push({ mat: obj.material, phase: idx * 0.7 });
        }
        if (idx % 3 === 0) {
          const spMat = new THREE.SpriteMaterial({
            map: glowHaloMap,
            color: obj.material.color?.clone() || 0xffd166,
            transparent: true,
            opacity: 0.2,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const sp = new THREE.Sprite(spMat);
          sp.scale.set(0.38, 0.38, 1);
          sp.position.copy(obj.position);
          markIgnore(sp);
          treeSpinGroup.add(sp);
          haloSprites.push({ mat: spMat, phase: idx * 0.55 });
        }
        idx++;
      }
    });
  }

  const starLight = new THREE.PointLight(0xffcf6e, 0.25, 8.0, 1.5);
  starLight.position.set(0, 4.3, 0);
  treeWrap.add(starLight);
  localLights.push({ light: starLight, day: 0.15, night: 2.8 });

  const bodyLight = new THREE.PointLight(0xffb454, 0.1, 6.8, 1.6);
  bodyLight.position.set(0, 2.2, 1.4);
  treeWrap.add(bodyLight);
  localLights.push({ light: bodyLight, day: 0.0, night: 2.0 });

  void foldLinesOut;
  tagLandmark(treeWrap, 'tree');
  tagLandmark(leftPlazaGroup, 'tree');
  tagLandmark(rightPlazaGroup, 'tree');
  parent.add(treeWrap);

  let spinAngle = 0;
  return {
    treeWrap,
    treeSpinGroup,
    starGroup,
    leftPlazaGroup,
    rightPlazaGroup,
    update(dt, elapsed, nightFactor, spinBoost, musicActive) {
      spinAngle += dt * (0.04 + spinBoost * 0.85);
      treeSpinGroup.rotation.y = musicActive ? spinAngle : Math.sin(elapsed * 0.3) * 0.04;
      if (starGroup) starGroup.rotation.y = elapsed * (musicActive ? 2.8 : 0.72);
      treeFairyMats.forEach(({ mat, phase }) => {
        const pulse = Math.sin(elapsed * (musicActive ? 9.0 : 3.2) + phase) * 0.5 + 0.5;
        mat.emissiveIntensity = lerp(0.35, 2.3, nightFactor) + pulse * (musicActive ? 1.8 : 0.65);
      });
      haloSprites.forEach(({ mat, phase }) => {
        const pulse = Math.sin(elapsed * (musicActive ? 9.0 : 3.2) + phase) * 0.5 + 0.5;
        mat.opacity = lerp(0.06, 0.55, nightFactor) * (0.65 + 0.45 * pulse) + (musicActive ? 0.25 : 0);
      });
    },
  };
}

/** 复古铜箍蒸汽机车 + 煤水车 + 2 节金线双层顶客车厢（Blender 高精模型） */
export function buildToyTrainGlb(
  fxRoot,
  leftKinetic,
  rightKinetic,
  m,
  glbAssets,
  foldLinesOut,
  curve,
  emissiveWindows,
  localLights,
  tagLandmark,
  markEntity,
  markIgnore,
  EXPLODED_LAYERS
) {
  const engine = new THREE.Group();
  engine.scale.setScalar(1.22);
  markEntity(engine, 'train-engine', 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
  const engModel = cloneGlbNode(glbAssets.train, 'Train_Engine', true);
  const wheels = [];
  const rods = [];
  if (engModel) {
    engine.add(engModel);
    registerEmissives(engModel, emissiveWindows, 0.4, 2.3, 0.35, 2.6);
    for (let i = 0; i < 6; i++) {
      const w = engModel.getObjectByName(`Train_Wheel_${i}`);
      if (w) wheels.push(w);
    }
    const rL = engModel.getObjectByName('Train_Rod_L');
    const rR = engModel.getObjectByName('Train_Rod_R');
    if (rL) rods.push(rL);
    if (rR) rods.push(rR);
  }
  const chimneyAnchor = new THREE.Object3D();
  chimneyAnchor.position.set(0, 0.96, 0.43);
  engine.add(chimneyAnchor);

  // 真实实时前照聚光灯 SpotLight（随火车转向沿轨道前方实时照亮雪地、铁轨与沿途建筑，替代假白色圆锥）
  const headSpot = new THREE.SpotLight(0xffda8c, 0.8, 10.5, Math.PI * 0.24, 0.58, 1.35);
  headSpot.position.set(0, 0.56, 0.62);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, 0.02, 4.2);
  engine.add(headSpot, headTarget);
  headSpot.target = headTarget;
  localLights.push({ light: headSpot, day: 0.9, night: 22.0 });

  // 灯口近距暖光补光，照亮车头黄铜护罩与排障器
  const headPt = new THREE.PointLight(0xffd27a, 0.15, 2.4, 1.8);
  headPt.position.set(0, 0.56, 0.78);
  engine.add(headPt);
  localLights.push({ light: headPt, day: 0.15, night: 2.2 });
  void m;
  void markIgnore;
  tagLandmark(engine, 'train');

  const tender = new THREE.Group();
  tender.scale.setScalar(1.22);
  markEntity(tender, 'train-tender', 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
  const tenModel = cloneGlbNode(glbAssets.train, 'Train_Tender');
  if (tenModel) tender.add(tenModel);
  tagLandmark(tender, 'train');

  const carriages = ['Train_Coach_Red', 'Train_Coach_Green'].map((nodeName, idx) => {
    const c = new THREE.Group();
    c.scale.setScalar(1.22);
    markEntity(c, `train-car-${idx}`, 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
    const cm = cloneGlbNode(glbAssets.train, nodeName, true);
    if (cm) {
      c.add(cm);
      registerEmissives(cm, emissiveWindows, 0.4, 2.3, 0.3, 2.4);
    }
    tagLandmark(c, 'train');
    return c;
  });

  const units = [
    { obj: engine, offset: 0 },
    { obj: tender, offset: 0.96 },
    { obj: carriages[0], offset: 2.02 },
    { obj: carriages[1], offset: 3.3 },
  ];
  units.forEach((u) => rightKinetic.add(u.obj));

  const currentPos = new THREE.Vector3();
  const trackLen = curve.getLength();
  let morphScale = 1.0;
  void foldLinesOut;

  return {
    chimneyAnchor,
    currentPos,
    setMorphScale(s) {
      morphScale = s;
    },
    update(progress, elapsed, speedMult, isFlatOpen, openAngleDeg, explodedAmt, nightFactor = 0) {
      const showMorph = morphScale > 0.015;
      // 绝不切换 Light.visible（避免触发 WebGL 着色器重编译），改用强度控制；
      // 风格切换至蒸汽朋克时，仅缩放隐藏纸艺 engModel，保留 engine 容器以共享前照灯无缝照亮蒸汽列车！
      const nearCreaseHead = !isFlatOpen && Math.abs(currentPos.x) < 0.98;
      const headActive = openAngleDeg > 35 && !nearCreaseHead && isFlatOpen;
      headSpot.intensity = headActive ? lerp(0.9, 22.0, nightFactor) : 0.0;
      headPt.intensity = headActive ? lerp(0.15, 2.2, nightFactor) : 0.0;
      if (engModel) {
        engModel.visible = showMorph;
        engModel.scale.setScalar(Math.max(0.01, morphScale));
      }
      units.forEach((u, idx) => {
        const t = (((progress - u.offset / trackLen) % 1) + 1) % 1;
        const pos = curve.getPointAt(t);
        const tangent = curve.getTangentAt(t);

        const targetParent = isFlatOpen ? (explodedAmt > 0.05 ? (pos.x < 0 ? leftKinetic : rightKinetic) : fxRoot) : pos.x < 0 ? leftKinetic : rightKinetic;
        if (u.obj.parent !== targetParent) targetParent.add(u.obj);

        const nearCrease = !isFlatOpen && Math.abs(pos.x) < 0.98;
        if (idx === 0) {
          // engine 根容器保持 visible=true，仅在内部控制 engModel 显隐，防止共享前照灯被连带隐藏
          u.obj.visible = true;
          u.obj.scale.setScalar(1.22);
        } else {
          u.obj.visible = openAngleDeg > 35 && !nearCrease && showMorph;
          u.obj.scale.setScalar(1.22 * Math.max(0.01, morphScale));
        }

        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);

        if (idx === 0) currentPos.set(pos.x, baseY, pos.z);
      });

      const spin = elapsed * 5.2 * speedMult;
      wheels.forEach((w) => (w.rotation.x = spin));
      rods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.04;
        r.position.z = 0.02 + Math.cos(spin) * 0.045;
      });
    },
  };
}

/** 3 位 Blender 雕塑羊毛毡滑冰小人（沿无碰撞椭圆动态滑行） */
export function buildSkatersGlb(leftKinetic, glbAssets, tagLandmark, markEntity) {
  const configs = [
    { offset: 0, rx: 1.18, rz: 0.74 },
    { offset: (Math.PI * 2) / 3, rx: 1.12, rz: 0.7 },
    { offset: (Math.PI * 4) / 3, rx: 1.06, rz: 0.66 },
  ];
  const skaters = configs.map((cfg, idx) => {
    const root = cloneGlbNode(glbAssets.pond, `Skater_${idx}`) || new THREE.Group();
    markEntity(root, `skater-${idx}`, 'skater', ['pond-base', 'terrain'], 0.03);
    tagLandmark(root, 'pond');
    leftKinetic.add(root);
    return { root, ...cfg };
  });

  return {
    update(phase, twirling, elapsed, dt) {
      for (const s of skaters) {
        const pose = sampleSkaterPose(phase + s.offset, s.rx, s.rz);
        s.root.position.set(-3.05 + pose.x, 0.145, 2.05 + pose.z);
        if (twirling) s.root.rotation.y += dt * 9.5;
        else s.root.rotation.y = pose.heading;
        s.root.rotation.z = pose.roll + Math.sin(elapsed * 4.5 + s.offset) * 0.04;
      }
    },
  };
}
