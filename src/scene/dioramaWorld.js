/**
 * 模块职责：精细化多层纸艺微缩圣诞世界（Layer 2~6），彻底对齐设计总稿 V2.1 与各拆解表。
 * 核心架构改进：
 *   1. 左页/右页/中缝 V-Fold 三大挂载域严格跟随 bookAndDesk 的真实铰链运动，从根本上杜绝翻书穿模；
 *   2. 闭合外环铁轨自动按左右书页切分为 leftRailGroup / rightRailGroup，翻书时各自紧贴书页旋转；
 *   3. 蒸汽小火车翻书时每节车厢按当前 x 正负动态吸附到左页或右页并贴页收纳；
 *   4. 六大地标全面升级：7 层雪边手风琴圣诞树+金珠链、4 栋带阁楼老虎窗与木筋山墙的环抱小屋（03 主屋全套壁炉内景）、
 *      放大 22% 的铜箍蒸汽火车与双层顶客车厢、波浪花边条纹市集、肾形叠纸冰湖与摆臂蹬冰滑冰人、奔马旋转木马与八角风车。
 */
import * as THREE from 'three';
import {
  clamp,
  createSeededRandom,
  lerp,
  sampleSkaterPose,
  smoothstep,
} from '../utils/math.js';
import { LANDMARKS, EXPLODED_LAYERS } from '../data/landmarks.js';
import { BOOK_DEPTH, BOOK_HALF_W, H_PIVOT } from './bookAndDesk.js';
import { rbox } from './roundedGeo.js';

/** 书页内安全边界，防止任何雪堆/铁轨/树木超出纸页边缘 */
const SAFE_MAX_X = BOOK_HALF_W - 0.34;
const SAFE_MAX_Z = BOOK_DEPTH * 0.5 - 0.34;

/**
 * 构建完整高精度纸艺微缩世界。
 * @param {ReturnType<import('../textures/craftMaterials.js').createCraftMaterialLibrary>} lib 材质库
 * @param {THREE.Object3D[]} foldLinesOut 折痕蓝图边线集合
 * @param {{ leftPageSurface: THREE.Group, rightPageSurface: THREE.Group, spineCenterGroup: THREE.Group }} anchors 书页铰链锚点
 */
export function createDioramaWorld(lib, foldLinesOut, anchors) {
  const m = lib.materials;
  const rng = createSeededRandom(20261225);

  // 为左页、右页、中缝分别建立“内容缩放容器” + “爆炸拆解偏移子容器”
  const leftContent = new THREE.Group();
  leftContent.name = 'left-page-content';
  const rightContent = new THREE.Group();
  rightContent.name = 'right-page-content';
  const spineContent = new THREE.Group();
  spineContent.name = 'spine-vfold-content';
  // 让 spineContent 在 180° 展开时底面精确贴合世界 Y=0（抵消 H_PIVOT）
  spineContent.position.set(0, -H_PIVOT, 0);

  anchors.leftPageSurface.add(leftContent);
  anchors.rightPageSurface.add(rightContent);
  anchors.spineCenterGroup.add(spineContent);

  // 爆炸拆解子层（挂载在各自书页内，180° 展开后拉开 Y 轴间距）
  const leftTerrain = new THREE.Group();
  const leftArch = new THREE.Group();
  const leftKinetic = new THREE.Group();
  leftContent.add(leftTerrain, leftArch, leftKinetic);

  const rightTerrain = new THREE.Group();
  const rightArch = new THREE.Group();
  const rightKinetic = new THREE.Group();
  rightContent.add(rightTerrain, rightArch, rightKinetic);

  const treeLayer = new THREE.Group();
  spineContent.add(treeLayer);

  // 粒子与全局特效层（挂在世界坐标，仅在书打开后显现）
  const fxRoot = new THREE.Group();
  fxRoot.name = 'layer-fx';

  const markEntity = (obj, name, category = 'solid', allowWith = [], shrink = 0.05) => {
    obj.name = name;
    obj.userData.clipEntity = name;
    obj.userData.clipCategory = category;
    obj.userData.clipAllowWith = allowWith;
    obj.userData.clipShrink = shrink;
    return obj;
  };
  const markIgnore = (obj) => {
    obj.userData.clipIgnore = true;
    return obj;
  };

  const interactiveMeshes = [];
  const tagLandmark = (obj, id) => {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.userData.landmarkId = id;
        interactiveMeshes.push(child);
      }
    });
  };

  const emissiveWindows = [];
  const treeFairyMats = [];
  const localLights = [];
  const chimneyTips = [];

  // ==================== 宽通道对称外环闭合铁轨样条（绕过广场与市集/冰湖，与全部木屋松树保持安全净空） ====================
  const trackCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-5.85, 0.08, 1.9),
      new THREE.Vector3(-5.15, 0.08, 4.08),
      new THREE.Vector3(-2.5, 0.08, 4.28),
      new THREE.Vector3(0.0, 0.08, 4.28),
      new THREE.Vector3(2.5, 0.08, 4.28),
      new THREE.Vector3(5.15, 0.08, 4.08),
      new THREE.Vector3(5.85, 0.08, 1.9),
      new THREE.Vector3(5.75, 0.08, 0.25),
      new THREE.Vector3(4.25, 0.08, -0.95),
      new THREE.Vector3(2.72, 0.08, -2.25),
      new THREE.Vector3(0.0, 0.08, -2.75),
      new THREE.Vector3(-2.72, 0.08, -2.25),
      new THREE.Vector3(-4.25, 0.08, -0.95),
      new THREE.Vector3(-5.75, 0.08, 0.25),
    ],
    true,
    'catmullrom',
    0.45
  );
  buildSplitTrackMeshes(leftTerrain, rightTerrain, m, trackCurve);

  // ==================== Layer 2: 左右书页叠纸雪坡、棉花雪岸与肾形冰湖 ====================
  buildSnowTerrain(leftTerrain, rightTerrain, m, rng);
  buildKidneyPond(leftTerrain, m, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity);

  // ==================== Layer 3: 四栋环抱木筋阁楼小屋、市集、木马、风车与松林 ====================
  const cottagesResult = buildCottages(
    leftArch,
    rightArch,
    m,
    foldLinesOut,
    emissiveWindows,
    localLights,
    chimneyTips,
    tagLandmark,
    markEntity,
    markIgnore
  );
  const marketResult = buildMarket(
    rightArch,
    m,
    foldLinesOut,
    emissiveWindows,
    localLights,
    tagLandmark,
    markEntity,
    markIgnore
  );
  const carouselResult = buildCarousel(leftArch, m, foldLinesOut, tagLandmark, markEntity, markIgnore);
  const windmillResult = buildWindmill(rightArch, m, foldLinesOut, tagLandmark, markEntity, markIgnore);
  buildPineForest(leftArch, rightArch, m, foldLinesOut, rng, markEntity, markIgnore);

  // ==================== Layer 4: 中央书脊 V-Fold 7 层手风琴圣诞树与左右双半圆广场 ====================
  const treeResult = buildAccordionTreePlaza(
    treeLayer,
    leftTerrain,
    rightTerrain,
    m,
    lib.glowHaloMap,
    foldLinesOut,
    emissiveWindows,
    treeFairyMats,
    localLights,
    tagLandmark,
    markEntity,
    markIgnore
  );

  // ==================== Layer 5: 复古铜箍蒸汽小火车（动态吸附书页）与摆臂滑冰小人 ====================
  const trainResult = buildToyTrain(
    fxRoot,
    leftKinetic,
    rightKinetic,
    m,
    foldLinesOut,
    trackCurve,
    localLights,
    tagLandmark,
    markEntity,
    markIgnore
  );
  const skatersResult = buildSkaters(leftKinetic, m, tagLandmark, markEntity);

  // ==================== Layer 6: 棉花纸烟、热点光环与柔和飘雪/彩屑 ====================
  const smokeSystem = buildPaperSmoke(fxRoot, m, chimneyTips, trainResult.chimneyAnchor, markIgnore);
  const ringSystem = buildSelectionAndAudioRings(fxRoot, m, markIgnore);
  const snowSystem = buildSnowAndConfetti(fxRoot, rng, lib.softDotMap, markIgnore);

  const state = {
    openAngleDeg: 180,
    explodedAmount: 0,
    targetExplodedAmount: 0,
    rpm: 28,
    playing: true,
    trainProgress: 0.14,
    trainBoost: 0,
    treeSpinBoost: 0,
    treeMusicTime: 0,
    roofOpen: false,
    roofProgress: 0,
    marketCheerTime: 0,
    pondTwirlTime: 0,
    carouselBoostTime: 0,
    carouselAngle: 0,
    windmillAngle: 0,
    skaterPhase: 0,
    selectedLandmarkId: null,
    showAudioNodes: false,
    snowEnabled: true,
    confettiMode: false,
    snowDensity: 0.65,
    windSpeed: 0.35,
  };

  function setFoldBlueprintVisible(visible) {
    for (const lines of foldLinesOut) {
      lines.visible = visible;
    }
  }

  /**
   * 同步立体书折叠运动学（零穿模核心）与爆炸拆解 Y 轴偏移。
   * @param {number} dt 帧间隔（秒）
   * @param {ReturnType<import('../utils/math.js').computePopUpKinematics>} kin 书壳运动学输出
   */
  function applyFoldAndExplosion(dt, kin) {
    const a = state.openAngleDeg;

    // 1. 爆炸拆解仅在书本打开后生效，平滑拉开 6 层垂直间距
    const allowExplode = smoothstep(160, 178, a);
    state.explodedAmount = lerp(
      state.explodedAmount,
      state.targetExplodedAmount * allowExplode,
      Math.min(1, dt * 6.5)
    );
    const ex = state.explodedAmount;

    leftTerrain.position.y = ex * EXPLODED_LAYERS[1].offsetY;
    rightTerrain.position.y = ex * EXPLODED_LAYERS[1].offsetY;
    leftArch.position.y = ex * EXPLODED_LAYERS[2].offsetY;
    rightArch.position.y = ex * EXPLODED_LAYERS[2].offsetY;
    treeLayer.position.y = ex * EXPLODED_LAYERS[3].offsetY;
    leftKinetic.position.y = ex * EXPLODED_LAYERS[4].offsetY;
    rightKinetic.position.y = ex * EXPLODED_LAYERS[4].offsetY;

    // 2. 书页内建筑与地形随书页角度平滑压扁贴页收纳（始终在书页内表面 Y >= 0 一侧，零穿背！）
    leftContent.visible = kin.itemsVisible;
    rightContent.visible = kin.itemsVisible;
    spineContent.visible = kin.itemsVisible;

    leftContent.scale.set(1, kin.pageScaleY, 1);
    rightContent.scale.set(1, kin.pageScaleY, 1);

    // 3. 中央 V-Fold 圣诞树横向手风琴压扁、纵向微缩收纳进空腔（双半圆广场随左右书页自然翻转，零穿模！）
    const treeFoldScaleX = lerp(0.02, 1.0, smoothstep(38, 165, a));
    treeResult.treeWrap.scale.set(treeFoldScaleX, kin.treeScaleY, lerp(0.18, 1.0, smoothstep(32, 158, a)));
    spineContent.position.y = lerp(0.12, -H_PIVOT, smoothstep(20, 165, a));

    // 4. 飘雪/纸烟仅在书本翻开到 65° 以上后显现，防止合拢书封面穿烟
    fxRoot.visible = a > 65;
  }

  function triggerAction(kind) {
    switch (kind) {
      case 'tree-music':
        state.treeSpinBoost = 2.6;
        state.treeMusicTime = 4.2;
        return '已展开圣诞树八音盒，彩灯律动中';
      case 'train-whistle':
        state.trainBoost = 2.2;
        smokeSystem.burstTrainSteam();
        return '蒸汽小火车拉响黄铜双音汽笛并加速出发';
      case 'cottage-roof':
        state.roofOpen = !state.roofOpen;
        return state.roofOpen ? '03 号小屋厚雪屋顶已掀开，窥见暖心壁炉与扶手椅' : '03 号小屋屋顶已轻轻合上';
      case 'market-cheer':
        state.marketCheerTime = 4.0;
        return '冬日市集串灯点亮，毛毡村民欢呼摇铃';
      case 'pond-twirl':
        state.pondTwirlTime = 4.2;
        return '冰面滑冰小人开启花样旋转表演';
      case 'carousel-boost':
        state.carouselBoostTime = 4.5;
        return '旋转木马与纸风车开启华尔兹加速';
      default:
        return '机关已触发';
    }
  }

  /**
   * 每帧更新所有动态构件、火车吸附与粒子效果。
   */
  function update(dt, elapsed, nightFactor, kin) {
    applyFoldAndExplosion(dt, kin);

    const speedFactor = state.playing ? state.rpm / 28 : 0;
    state.trainBoost = Math.max(0, state.trainBoost - dt * 0.72);
    state.treeSpinBoost = Math.max(0, state.treeSpinBoost - dt * 0.85);
    state.treeMusicTime = Math.max(0, state.treeMusicTime - dt);
    state.marketCheerTime = Math.max(0, state.marketCheerTime - dt);
    state.pondTwirlTime = Math.max(0, state.pondTwirlTime - dt);
    state.carouselBoostTime = Math.max(0, state.carouselBoostTime - dt);

    // 1. 蒸汽小火车（166° 以上跨页运行；翻书时自动按各节所在左右页吸附折叠）
    const isFlatOpen = state.openAngleDeg >= 166;
    const trainSpeed = isFlatOpen ? 0.044 * speedFactor + 0.085 * state.trainBoost : 0;
    state.trainProgress = (state.trainProgress + dt * trainSpeed) % 1;
    trainResult.update(state.trainProgress, elapsed, speedFactor + state.trainBoost, isFlatOpen, state.openAngleDeg, state.explodedAmount, nightFactor);

    // 2. 滑冰小人
    const skateSpeed = 0.74 * speedFactor + (state.pondTwirlTime > 0 ? 1.55 : 0);
    state.skaterPhase += dt * skateSpeed;
    skatersResult.update(state.skaterPhase, state.pondTwirlTime > 0, elapsed, dt);

    // 3. 旋转木马与四叶纸风车
    const carouselSpeed = 0.86 * speedFactor + (state.carouselBoostTime > 0 ? 2.2 : 0);
    state.carouselAngle += dt * carouselSpeed;
    state.windmillAngle += dt * (0.9 * speedFactor + (state.carouselBoostTime > 0 ? 1.8 : 0));
    carouselResult.update(state.carouselAngle, elapsed, nightFactor, state.carouselBoostTime > 0);
    windmillResult.update(state.windmillAngle);

    // 4. 中央手风琴圣诞树
    treeResult.update(dt, elapsed, nightFactor, state.treeSpinBoost, state.treeMusicTime > 0);

    // 5. 03 号暖心小屋翻盖屋顶与壁炉火光
    const targetRoof = state.roofOpen ? 1 : 0;
    state.roofProgress = lerp(state.roofProgress, targetRoof, Math.min(1, dt * 6));
    cottagesResult.update(state.roofProgress, elapsed, nightFactor);

    // 6. 冬日市集村民与串灯
    marketResult.update(elapsed, nightFactor, state.marketCheerTime > 0);

    // 7. 烟囱/火车蒸汽纸烟、柔和飘雪/剪纸彩屑、热点光环
    smokeSystem.update(dt, isFlatOpen, speedFactor + state.trainBoost);
    snowSystem.update(dt, elapsed, state.snowEnabled && state.openAngleDeg > 90, state.confettiMode, state.snowDensity, state.windSpeed);
    ringSystem.update(elapsed, state.selectedLandmarkId, state.showAudioNodes, trainResult.currentPos, state.explodedAmount);
  }

  return {
    worldRoot: fxRoot, // 仅全局粒子挂在 scene 下，其余物理构件全部随书壳铰链运动！
    interactiveMeshes,
    emissiveWindows,
    treeFairyMats,
    localLights,
    state,
    getTrainPosition: () => trainResult.currentPos.clone(),
    getExplodedOffset: (id) => {
      const idx = EXPLODED_LAYERS.findIndex((l) => l.id === id);
      return idx >= 0 ? EXPLODED_LAYERS[idx].offsetY * state.explodedAmount : 0;
    },
    setFoldBlueprintVisible,
    triggerAction,
    update,
  };
}

/** 按 X 坐标切分闭合样条铁轨并分别挂载到左书页和右书页上（杜绝翻书时铁轨穿背） */
function buildSplitTrackMeshes(leftParent, rightParent, m, curve) {
  const sleeperCount = 86;
  const sleeperGeo = new THREE.BoxGeometry(0.62, 0.055, 0.11);
  const ballastGeo = new THREE.BoxGeometry(0.76, 0.025, 0.24);
  const up = new THREE.Vector3(0, 1, 0);

  const leftSamples = [];
  const rightSamples = [];
  const sampleN = 180;
  for (let i = 0; i <= sampleN; i++) {
    const t = i / sampleN;
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();
    const pair = {
      l: p.clone().addScaledVector(right, -0.19).add(new THREE.Vector3(0, 0.05, 0)),
      r: p.clone().addScaledVector(right, 0.19).add(new THREE.Vector3(0, 0.05, 0)),
      x: p.x,
    };
    if (p.x <= -0.06) leftSamples.push(pair);
    else if (p.x >= 0.06) rightSamples.push(pair);
  }

  // 枕木与道砟按 x 正负分流到左/右书页组（中缝极窄带挂至右页，确保平铺时前侧铁轨视觉连贯不断开）
  for (let i = 0; i < sleeperCount; i++) {
    const t = i / sleeperCount;
    const pos = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const holder = pos.x < -0.02 ? leftParent : rightParent;

    const ballast = new THREE.Mesh(ballastGeo, m.kraft);
    ballast.position.set(pos.x, 0.015, pos.z);
    ballast.lookAt(pos.x + tan.x, 0.015, pos.z + tan.z);
    ballast.receiveShadow = true;
    holder.add(ballast);

    const sleeper = new THREE.Mesh(sleeperGeo, m.barkDark);
    sleeper.position.set(pos.x, 0.036, pos.z);
    sleeper.lookAt(pos.x + tan.x, 0.036, pos.z + tan.z);
    sleeper.castShadow = true;
    sleeper.receiveShadow = true;
    holder.add(sleeper);
  }

  // 将连续的同侧采样点打包成开曲线钢轨管线（避免跨中缝拉直线）
  const buildRailSegments = (samples, targetParent) => {
    const segments = [];
    let cur = [];
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (cur.length > 0 && cur[cur.length - 1].l.distanceTo(s.l) > 0.85) {
        if (cur.length >= 2) segments.push(cur);
        cur = [];
      }
      cur.push(s);
    }
    if (cur.length >= 2) segments.push(cur);

    for (const seg of segments) {
      for (const side of ['l', 'r']) {
        const railCurve = new THREE.CatmullRomCurve3(seg.map((it) => it[side]), false);
        const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, Math.max(16, seg.length * 2), 0.026, 6, false), m.metalDark);
        rail.castShadow = true;
        targetParent.add(rail);
      }
    }
  };

  buildRailSegments(leftSamples, leftParent);
  buildRailSegments(rightSamples, rightParent);
}

/** Layer 2A: 左右书页严格限界的叠纸雪坡与蓬松棉花雪岸（还原 Cover V2.1） */
function buildSnowTerrain(leftParent, rightParent, m, rng) {
  // 后方双层阶梯剪纸雪坡（严格限制在各页安全边界以内）
  const makeSteppedRidge = (pts, height, mat) => {
    const shape = new THREE.Shape();
    pts.forEach(([x, y], i) => {
      if (i === 0) shape.moveTo(x, -y);
      else shape.lineTo(x, -y);
    });
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.04, bevelSegments: 2 });
    geo.rotateX(-Math.PI * 0.5);
    const mesh = new THREE.Mesh(geo, mat);
    // 向上抬高 bevelThickness，确保底面严格 >= 0，翻书时绝不穿出书背！
    mesh.position.y = 0.025;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  };

  // 左页阶梯雪坡（前缘退到后弯道铁轨后方，避免白色雪坡掩埋铁轨枕木！）
  const leftRidge = makeSteppedRidge(
    [
      [-SAFE_MAX_X, -2.1],
      [-0.35, -3.1],
      [-0.35, -SAFE_MAX_Z],
      [-SAFE_MAX_X, -SAFE_MAX_Z],
    ],
    0.07,
    m.paperSnow
  );
  leftParent.add(leftRidge);

  // 右页阶梯雪坡
  const rightRidge = makeSteppedRidge(
    [
      [0.35, -3.1],
      [SAFE_MAX_X, -2.1],
      [SAFE_MAX_X, -SAFE_MAX_Z],
      [0.35, -SAFE_MAX_Z],
    ],
    0.07,
    m.paperSnow
  );
  rightParent.add(rightRidge);

  // 沿书页四周边缘点缀蓬松棉花团（Cover Draft V2.1 棉花雪岸）
  const leftCottonSpots = [
    [-6.95, 0.9], [-6.85, 2.7], [-6.6, 4.15], [-4.4, 4.55], [-1.3, 4.5],
    [-6.8, -1.6], [-6.7, -3.5], [-3.2, -4.4], [-1.1, -4.45],
  ];
  const rightCottonSpots = [
    [6.95, 0.9], [6.85, 2.7], [6.6, 4.15], [4.4, 4.55], [1.3, 4.5],
    [6.8, -1.6], [6.7, -3.5], [3.2, -4.4], [1.1, -4.45],
  ];

  const addCottonCluster = (parent, x, z) => {
    const cluster = new THREE.Group();
    cluster.position.set(x, 0.0, z);
    const n = 2 + Math.floor(rng() * 3);
    for (let i = 0; i < n; i++) {
      const r = 0.22 + rng() * 0.14;
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), m.cotton);
      const sy = 0.5;
      puff.scale.set(1.15, sy, 1.05);
      // 中心高度严格等于竖向半径，保证底面贴合 Y >= 0 绝不穿透书壳背面
      puff.position.set((rng() - 0.5) * 0.42, r * sy + 0.01, (rng() - 0.5) * 0.32);
      puff.receiveShadow = true;
      cluster.add(puff);
    }
    parent.add(cluster);
  };

  leftCottonSpots.forEach(([x, z]) => addCottonCluster(leftParent, x, z));
  rightCottonSpots.forEach(([x, z]) => addCottonCluster(rightParent, x, z));
}

/** Layer 2B: 有机肾形多层叠纸冰封溜冰场（左前页，还原 Cover V2.1 & Sheet [03/10]-04） */
function buildKidneyPond(leftParent, m, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity) {
  const pondGroup = new THREE.Group();
  pondGroup.position.set(-3.05, 0.02, 2.05);
  markEntity(pondGroup, 'pond-base', 'terrain', ['skater-0', 'skater-1', 'skater-2', 'pond-fence', 'pond-bench', 'pond-lamp-0', 'pond-lamp-1'], 0.06);

  const makeKidneyShape = (scale = 1) => {
    const s = new THREE.Shape();
    const pts = [
      [-1.95, 0.15],
      [-1.65, 1.05],
      [-0.55, 1.25],
      [0.35, 0.85],
      [1.25, 1.12],
      [1.95, 0.4],
      [1.75, -0.68],
      [0.75, -1.18],
      [-0.45, -0.95],
      [-1.55, -0.88],
    ].map(([x, y]) => new THREE.Vector2(x * scale, y * scale));
    s.moveTo(pts[0].x, pts[0].y);
    s.splineThru([...pts.slice(1), pts[0]]);
    return s;
  };

  // 外层叠纸雪岸切口
  const bankOuterGeo = new THREE.ExtrudeGeometry(makeKidneyShape(1.06), {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  bankOuterGeo.rotateX(-Math.PI * 0.5);
  const bankOuter = new THREE.Mesh(bankOuterGeo, m.paperSnow);
  bankOuter.position.y = 0.02;
  bankOuter.receiveShadow = true;
  bankOuter.castShadow = true;
  pondGroup.add(bankOuter);

  // 内层半镜面冰湖
  const iceGeo = new THREE.ExtrudeGeometry(makeKidneyShape(0.95), { depth: 0.145, bevelEnabled: false });
  iceGeo.rotateX(-Math.PI * 0.5);
  const iceMesh = new THREE.Mesh(iceGeo, m.ice);
  iceMesh.receiveShadow = true;
  pondGroup.add(iceMesh);

  // 冰面淡雅滑冰弧线轨迹
  const guidePts = [];
  for (let i = 0; i <= 56; i++) {
    const p = sampleSkaterPose((i / 56) * Math.PI * 2, 1.18, 0.72);
    guidePts.push(new THREE.Vector3(p.x, 0.155, p.z));
  }
  const guideLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(guidePts),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.58 })
  );
  pondGroup.add(guideLine);

  // 湖畔木栅栏（圆润横栏与球形柱帽，沿湖岸弧线排布）
  for (let i = 0; i < 8; i++) {
    const ang = -0.3 + (i / 7) * (Math.PI * 1.15);
    const px = Math.cos(ang) * 2.08;
    const pz = Math.sin(ang) * 1.32;
    const post = new THREE.Mesh(rbox(0.085, 0.36, 0.085, 0.025, 2), m.barkDark);
    post.position.set(px, 0.24, pz);
    post.castShadow = true;
    const postCap = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 6), m.paperSnow);
    postCap.scale.set(1.05, 0.65, 1.05);
    postCap.position.set(px, 0.43, pz);
    pondGroup.add(post, postCap);

    if (i < 7) {
      const nAng = -0.3 + ((i + 1) / 7) * (Math.PI * 1.15);
      const nx = Math.cos(nAng) * 2.08;
      const nz = Math.sin(nAng) * 1.32;
      const len = Math.hypot(nx - px, nz - pz);
      for (const ry of [0.22, 0.34]) {
        const rail = new THREE.Mesh(rbox(len, 0.048, 0.044, 0.016, 2), m.corrugatedBrown);
        rail.position.set((px + nx) / 2, ry, (pz + nz) / 2);
        rail.rotation.y = -Math.atan2(nz - pz, nx - px);
        pondGroup.add(rail);
      }
    }
  }

  // 湖畔小木长椅 + 2 盏复古弯杆暖光路灯
  const bench = createMiniBench(m);
  bench.position.set(-0.35, 0.14, 1.48);
  bench.rotation.y = Math.PI;
  pondGroup.add(bench);

  const l1 = createLampPost(m, emissiveWindows, localLights);
  l1.position.set(1.92, 0.12, -0.58);
  const l2 = createLampPost(m, emissiveWindows, localLights);
  l2.position.set(-1.95, 0.12, -0.45);
  pondGroup.add(l1, l2);

  // 折痕蓝图边线
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(bankOuterGeo, 28),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.65 })
  );
  edges.visible = false;
  bankOuter.add(edges);
  foldLinesOut.push(edges);

  tagLandmark(pondGroup, 'pond');
  leftParent.add(pondGroup);
}

/** 迷你圆角牛皮纸木长椅（双横条弧背 + 扶手） */
function createMiniBench(m) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(rbox(0.68, 0.055, 0.24, 0.02, 2), m.corrugatedBrown);
  seat.position.y = 0.16;
  for (const by of [0.25, 0.34]) {
    const slat = new THREE.Mesh(rbox(0.68, 0.06, 0.04, 0.015, 2), m.corrugatedBrown);
    slat.position.set(0, by, -0.1);
    slat.rotation.x = -0.12;
    g.add(slat);
  }
  for (const lx of [-0.28, 0.28]) {
    const leg = new THREE.Mesh(rbox(0.055, 0.18, 0.22, 0.018, 2), m.barkDark);
    leg.position.set(lx, 0.09, 0);
    const arm = new THREE.Mesh(rbox(0.05, 0.04, 0.22, 0.016, 2), m.barkDark);
    arm.position.set(lx, 0.24, 0);
    g.add(leg, arm);
  }
  g.add(seat);
  return g;
}

/** 复古暖光微缩路灯 */
function createLampPost(m, emissiveWindows, localLights) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.12, 8), m.metalDark);
  base.position.y = 0.06;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 1.0, 8), m.metalDark);
  pole.position.y = 0.56;
  pole.castShadow = true;
  const bulbMat = m.lanternBulb.clone();
  emissiveWindows.push({ mat: bulbMat, day: 0.22, night: 2.5 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 10), bulbMat);
  bulb.position.y = 1.1;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.12, 8), m.metalDark);
  cap.position.y = 1.22;
  const pt = new THREE.PointLight(0xffba5c, 0.0, 4.4, 1.8);
  pt.position.set(0, 1.08, 0);
  localLights.push({ light: pt, day: 0.0, night: 2.0 });
  g.add(base, pole, bulb, cap, pt);
  return g;
}

/** 在实体底部铺设一层极薄柔和接触 AO 阴影片，消除“模型漂浮在纸面上”的塑料感 */
function addContactAO(parent, m, w, d, y = 0.008, markIgnore) {
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m.contactShadow);
  ao.rotation.x = -Math.PI * 0.5;
  ao.position.y = y;
  ao.renderOrder = 1;
  if (markIgnore) markIgnore(ao);
  parent.add(ao);
}

/** Layer 3A: 3 栋外村暖心小屋 + 03 号主故事屋（对称半圆环抱，与木马/风车/铁轨/广场保持充足安全净空） */
function buildCottages(leftParent, rightParent, m, foldLinesOut, emissiveWindows, localLights, chimneyTips, tagLandmark, markEntity, markIgnore) {
  const specs = [
    { parent: leftParent, x: -1.85, z: -4.08, rot: 0.16, scale: 0.78, interactive: false },
    { parent: leftParent, x: -6.35, z: -2.35, rot: 0.9, scale: 0.72, interactive: false },
    { parent: rightParent, x: 1.85, z: -4.08, rot: -0.16, scale: 0.78, interactive: false },
    { parent: rightParent, x: 4.48, z: -3.85, rot: -0.32, scale: 0.82, interactive: true }, // 03 号主故事屋
  ];

  let mainRoofPivot = null;
  let fireplaceLight = null;
  let fireplaceFlame = null;

  specs.forEach((sp, idx) => {
    const root = new THREE.Group();
    root.position.set(sp.x, 0.16, sp.z);
    root.rotation.y = sp.rot;
    root.scale.setScalar(sp.scale);
    markEntity(root, sp.interactive ? 'cottage-03' : `cottage-${idx}`, 'cottage', ['terrain'], 0.06);
    addContactAO(root, m, 2.35, 1.98, 0.01, markIgnore);

    const W = 1.72;
    const H = 1.06;
    const D = 1.36;

    // 1. 圆角石砖纸雕地基（厚实柔和底座）
    const plinth = new THREE.Mesh(rbox(W + 0.18, 0.18, D + 0.18, 0.055, 2), m.stoneBase);
    plinth.position.y = 0.09;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    root.add(plinth);

    const baseY = 0.16;

    // 2. 圆角墙体（03 号主屋做空心内壁 + 全套圆润微缩壁炉沙发地毯内景）
    if (sp.interactive) {
      const wt = 0.12;
      const front = new THREE.Mesh(rbox(W, H, wt, 0.035, 2), m.cottageWood);
      front.position.set(0, baseY + H * 0.5, D * 0.5 - wt * 0.5);
      const back = new THREE.Mesh(rbox(W, H, wt, 0.035, 2), m.cottageWood);
      back.position.set(0, baseY + H * 0.5, -D * 0.5 + wt * 0.5);
      const left = new THREE.Mesh(rbox(wt, H, D - wt * 2, 0.035, 2), m.cottageWood);
      left.position.set(-W * 0.5 + wt * 0.5, baseY + H * 0.5, 0);
      const right = new THREE.Mesh(rbox(wt, H, D - wt * 2, 0.035, 2), m.cottageWood);
      right.position.set(W * 0.5 - wt * 0.5, baseY + H * 0.5, 0);
      const floor = new THREE.Mesh(rbox(W - 0.1, 0.06, D - 0.1, 0.02, 2), m.kraft);
      floor.position.set(0, baseY + 0.03, 0);
      [front, back, left, right, floor].forEach((p) => {
        p.castShadow = true;
        p.receiveShadow = true;
        root.add(p);
      });

      // 屋内红绿编织圆地毯
      const rug = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.025, 18), m.crimson);
      rug.position.set(0, baseY + 0.072, 0.08);
      const rugInner = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 18), m.feltGreen);
      rugInner.position.set(0, baseY + 0.075, 0.08);
      root.add(rug, rugInner);

      // 圆润红砖壁炉 + 弧形壁炉架 + 3 只白绒边圣诞袜 + 多层纸火焰
      const hearth = new THREE.Mesh(rbox(0.56, 0.58, 0.28, 0.045, 2), m.brick);
      hearth.position.set(0, baseY + 0.32, -D * 0.5 + 0.24);
      const mantel = new THREE.Mesh(rbox(0.68, 0.08, 0.34, 0.028, 2), m.barkDark);
      mantel.position.set(0, baseY + 0.62, -D * 0.5 + 0.25);
      // 3 只白绒边红圣诞袜
      for (const sx of [-0.2, 0.0, 0.2]) {
        const sock = new THREE.Mesh(rbox(0.072, 0.13, 0.048, 0.02, 2), m.crimson);
        sock.position.set(sx, baseY + 0.51, -D * 0.5 + 0.39);
        const cuff = new THREE.Mesh(rbox(0.086, 0.038, 0.056, 0.014, 2), m.cotton);
        cuff.position.set(sx, baseY + 0.57, -D * 0.5 + 0.39);
        root.add(sock, cuff);
      }
      const fireBox = new THREE.Mesh(
        rbox(0.28, 0.24, 0.08, 0.03, 2),
        new THREE.MeshBasicMaterial({ color: 0x3b1f14 })
      );
      fireBox.position.set(0, baseY + 0.18, -D * 0.5 + 0.35);
      fireplaceFlame = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.28, 6),
        new THREE.MeshBasicMaterial({ color: 0xffcb57 })
      );
      fireplaceFlame.position.set(0, baseY + 0.24, -D * 0.5 + 0.39);
      fireplaceLight = new THREE.PointLight(0xff9b3d, 0.8, 4.0, 1.5);
      fireplaceLight.position.set(0, baseY + 0.55, 0.0);
      root.add(hearth, mantel, fireBox, fireplaceFlame, fireplaceLight);

      // 圆润绯红毛毡单人扶手椅（含暖米色小靠枕） + 热可可小圆桌 + 迷你故事书
      const chair = new THREE.Group();
      const cSeat = new THREE.Mesh(rbox(0.3, 0.16, 0.28, 0.05, 2), m.crimson);
      cSeat.position.y = 0.08;
      const cBack = new THREE.Mesh(rbox(0.3, 0.28, 0.09, 0.04, 2), m.crimson);
      cBack.position.set(0, 0.24, -0.09);
      const cushion = new THREE.Mesh(rbox(0.16, 0.12, 0.06, 0.025, 2), m.kraft);
      cushion.position.set(0, 0.2, -0.02);
      cushion.rotation.x = -0.25;
      for (const ax of [-0.145, 0.145]) {
        const arm = new THREE.Mesh(rbox(0.068, 0.19, 0.26, 0.028, 2), m.crimson);
        arm.position.set(ax, 0.15, 0);
        chair.add(arm);
      }
      chair.add(cSeat, cBack, cushion);
      chair.position.set(-0.46, baseY + 0.06, 0.06);
      chair.rotation.y = 0.5;
      root.add(chair);

      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.2, 10), m.barkDark);
      table.position.set(0.42, baseY + 0.16, 0.14);
      const miniBook = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.13), m.paperSnow);
      miniBook.position.set(0.4, baseY + 0.28, 0.14);
      miniBook.rotation.y = -0.3;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.036, 0.08, 8), m.crimson);
      cup.position.set(0.49, baseY + 0.3, 0.19);
      // 壁炉架上方挂微缩风景小画框 + 角落迷你室内圣诞树
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.03), m.goldFoil);
      frame.position.set(0, baseY + 0.82, -D * 0.5 + 0.135);
      const art = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.16), m.ice);
      art.position.set(0, baseY + 0.82, -D * 0.5 + 0.155);
      const miniTree = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 7), m.feltGreen);
      miniTree.position.set(0.56, baseY + 0.25, -0.32);
      const miniStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), m.goldFoil);
      miniStar.position.set(0.56, baseY + 0.46, -0.32);
      // 室内后墙一排暖光小灯串
      for (let b = -2; b <= 2; b++) {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), m.lanternBulb);
        bulb.position.set(b * 0.28, baseY + 0.96, -D * 0.5 + 0.16);
        root.add(bulb);
      }
      root.add(table, miniBook, cup, frame, art, miniTree, miniStar);

      const outline = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D), 24),
        new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.72 })
      );
      outline.position.y = baseY + H * 0.5;
      outline.visible = false;
      root.add(outline);
      foldLinesOut.push(outline);
    } else {
      // 外村小屋圆角墙体
      const body = new THREE.Mesh(rbox(W, H, D, 0.075, 3), m.cottageWood);
      body.position.y = baseY + H * 0.5;
      body.castShadow = true;
      body.receiveShadow = true;
      root.add(body);

      const outline = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D), 24),
        new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.58 })
      );
      outline.position.y = baseY + H * 0.5;
      outline.visible = false;
      root.add(outline);
      foldLinesOut.push(outline);
    }

    // 3. 圆角四角深棕木筋立柱、横向腰梁与山墙装饰斜撑
    for (const cx of [-W * 0.5, W * 0.5]) {
      for (const cz of [-D * 0.5, D * 0.5]) {
        const beam = new THREE.Mesh(rbox(0.115, H + 0.04, 0.115, 0.03, 2), m.barkDark);
        beam.position.set(cx, baseY + H * 0.5, cz);
        root.add(beam);
      }
    }
    const midBeam = new THREE.Mesh(rbox(W + 0.06, 0.075, 0.085, 0.022, 2), m.barkDark);
    midBeam.position.set(0, baseY + H - 0.06, D * 0.5 + 0.01);
    const lowTrim = new THREE.Mesh(rbox(W + 0.08, 0.06, D + 0.08, 0.02, 2), m.barkDark);
    lowTrim.position.set(0, baseY + 0.03, 0);
    root.add(midBeam, lowTrim);
    // 两侧山墙斜向半木筋人字梁（欧式童话木屋标志性细节）
    for (const sideX of [-1, 1]) {
      for (const tilt of [-0.52, 0.52]) {
        const diag = new THREE.Mesh(rbox(0.055, 0.88, 0.055, 0.016, 2), m.barkDark);
        diag.position.set(sideX * (W * 0.5 + 0.015), baseY + H * 0.55, tilt > 0 ? 0.34 : -0.34);
        diag.rotation.x = tilt;
        root.add(diag);
      }
    }

    // 4. 圆角立体木门、圆弧门眉、黄铜小把手、石砖门阶与门顶圣诞花环
    const doorStep = new THREE.Mesh(rbox(0.54, 0.1, 0.24, 0.03, 2), m.stoneBase);
    doorStep.position.set(0, baseY + 0.04, D * 0.5 + 0.11);
    const doorFrame = new THREE.Mesh(rbox(0.46, 0.64, 0.065, 0.035, 2), m.barkDark);
    doorFrame.position.set(0, baseY + 0.33, D * 0.5 + 0.02);
    const door = new THREE.Mesh(rbox(0.36, 0.56, 0.065, 0.03, 2), m.cottageWood);
    door.position.set(0, baseY + 0.3, D * 0.5 + 0.038);
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), m.goldFoil);
    doorKnob.position.set(0.11, baseY + 0.28, D * 0.5 + 0.08);
    const doorArch = new THREE.Mesh(rbox(0.52, 0.09, 0.18, 0.038, 2), m.paperSnow);
    doorArch.position.set(0, baseY + 0.67, D * 0.5 + 0.08);
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.034, 8, 14), m.feltGreen);
    wreath.position.set(0, baseY + 0.44, D * 0.5 + 0.08);
    const wreathBow = new THREE.Mesh(rbox(0.09, 0.055, 0.035, 0.015, 2), m.crimson);
    wreathBow.position.set(0, baseY + 0.53, D * 0.5 + 0.09);
    // 门廊小挂灯
    const porchMat = m.lanternBulb.clone();
    emissiveWindows.push({ mat: porchMat, day: 0.25, night: 2.5 });
    const porchLamp = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), porchMat);
    porchLamp.position.set(0.28, baseY + 0.56, D * 0.5 + 0.09);
    root.add(doorStep, doorFrame, door, doorKnob, doorArch, wreath, wreathBow, porchLamp);

    // 5. 带圆角立体窗框、3D 十字窗棂、圆润积雪窗台与百叶窗板的透光暖窗
    const winMat = m.windowGlow.clone();
    emissiveWindows.push({ mat: winMat, day: 0.32, night: 2.5 });
    const addDetailedWindow = (wx, wy, wz, rotY) => {
      const wg = new THREE.Group();
      wg.position.set(wx, wy, wz);
      wg.rotation.y = rotY;
      const frame = new THREE.Mesh(rbox(0.42, 0.42, 0.04, 0.02, 2), m.paperSnow);
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), winMat);
      pane.position.z = 0.022;
      // 3D 立体十字窗棂
      const barH = new THREE.Mesh(rbox(0.34, 0.028, 0.028, 0.01, 1), m.barkDark);
      barH.position.z = 0.026;
      const barV = new THREE.Mesh(rbox(0.028, 0.34, 0.028, 0.01, 1), m.barkDark);
      barV.position.z = 0.026;
      const sill = new THREE.Mesh(rbox(0.48, 0.075, 0.12, 0.032, 2), m.paperSnow);
      sill.position.set(0, -0.21, 0.035);
      for (const sx of [-0.24, 0.24]) {
        const shutter = new THREE.Mesh(rbox(0.095, 0.36, 0.038, 0.016, 2), m.feltGreen);
        shutter.position.set(sx, 0, 0.018);
        wg.add(shutter);
      }
      wg.add(frame, pane, barH, barV, sill);
      root.add(wg);
    };
    addDetailedWindow(-0.52, baseY + 0.58, D * 0.5 + 0.025, 0);
    addDetailedWindow(0.52, baseY + 0.58, D * 0.5 + 0.025, 0);
    addDetailedWindow(W * 0.5 + 0.025, baseY + 0.58, 0, Math.PI * 0.5);
    addDetailedWindow(-W * 0.5 - 0.025, baseY + 0.58, 0, -Math.PI * 0.5);

    // 墙边迷你劈柴堆
    for (let log = 0; log < 3; log++) {
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 6), m.barkDark);
      lg.rotation.x = Math.PI * 0.5;
      lg.position.set(-W * 0.5 - 0.09, baseY + 0.06 + (log === 2 ? 0.08 : 0), 0.34 + (log === 1 ? 0.12 : log === 2 ? 0.06 : 0));
      root.add(lg);
    }

    // 6. 厚实雪毡双坡屋顶 + 正面小阁楼老虎窗 (Dormer) + 红砖积雪领口烟囱
    const roofPivot = new THREE.Group();
    roofPivot.position.set(0, baseY + H, sp.interactive ? -D * 0.5 : 0);
    const roofLocal = new THREE.Group();
    roofLocal.position.set(0, 0, sp.interactive ? D * 0.5 : 0);

    // 深木色挑檐底板
    const eaveShape = new THREE.Shape();
    eaveShape.moveTo(-D * 0.66, -0.06);
    eaveShape.lineTo(0, 0.72);
    eaveShape.lineTo(D * 0.66, -0.06);
    eaveShape.closePath();
    const eaveGeo = new THREE.ExtrudeGeometry(eaveShape, { depth: W + 0.34, bevelEnabled: false });
    eaveGeo.center();
    eaveGeo.rotateY(Math.PI * 0.5);
    const eave = new THREE.Mesh(eaveGeo, m.barkDark);
    eave.position.y = 0.31;
    roofLocal.add(eave);

    // 覆雪圆润厚屋顶
    const snowRoofShape = new THREE.Shape();
    snowRoofShape.moveTo(-D * 0.69, 0.0);
    snowRoofShape.lineTo(0, 0.8);
    snowRoofShape.lineTo(D * 0.69, 0.0);
    snowRoofShape.closePath();
    const snowRoofGeo = new THREE.ExtrudeGeometry(snowRoofShape, {
      depth: W + 0.42,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.055,
      bevelSegments: 3,
    });
    snowRoofGeo.center();
    snowRoofGeo.rotateY(Math.PI * 0.5);
    const snowRoof = new THREE.Mesh(snowRoofGeo, m.paperSnow);
    snowRoof.position.y = 0.4;
    snowRoof.castShadow = true;
    snowRoof.receiveShadow = true;
    // 屋脊圆弧厚雪盖帽 + 前后檐口圆润雪团垂边（彻底告别生硬直棱！）
    const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, W + 0.48, 12), m.paperSnow);
    ridgeCap.rotation.z = Math.PI * 0.5;
    ridgeCap.position.y = 0.82;
    roofLocal.add(snowRoof, ridgeCap);
    for (let sx = -3; sx <= 3; sx++) {
      for (const sideZ of [-1, 1]) {
        const drift = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), m.paperSnow);
        drift.scale.set(1.25, 0.65, 0.85);
        drift.position.set(sx * 0.3, 0.0, sideZ * (D * 0.66));
        roofLocal.add(drift);
      }
    }

    // 圆角正面小阁楼老虎窗（还原 Sheet [03/10]-02）
    const dormer = new THREE.Group();
    dormer.position.set(0, 0.46, D * 0.25);
    const dBox = new THREE.Mesh(rbox(0.46, 0.38, 0.46, 0.04, 2), m.cottageWood);
    const dWin = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.22), winMat);
    dWin.position.set(0, 0.0, 0.235);
    const dRoof = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.28, 4), m.paperSnow);
    dRoof.position.set(0, 0.3, 0.02);
    dRoof.rotation.y = Math.PI * 0.25;
    dormer.add(dBox, dWin, dRoof);
    roofLocal.add(dormer);

    // 圆角红砖烟囱 + 圆润积雪领口
    const chimney = new THREE.Mesh(rbox(0.28, 0.68, 0.28, 0.045, 2), m.brick);
    chimney.position.set(0.52, 0.68, -0.22);
    chimney.castShadow = true;
    const chCap = new THREE.Mesh(rbox(0.38, 0.11, 0.38, 0.045, 2), m.paperSnow);
    chCap.position.set(0.52, 1.03, -0.22);
    roofLocal.add(chimney, chCap);

    const tip = new THREE.Object3D();
    tip.position.set(0.52, 1.12, -0.22);
    roofLocal.add(tip);
    chimneyTips.push(tip);

    roofPivot.add(roofLocal);
    root.add(roofPivot);

    if (sp.interactive) {
      mainRoofPivot = roofPivot;
      const pt = new THREE.PointLight(0xffb554, 0.15, 4.6, 1.8);
      pt.position.set(0, baseY + 0.72, 1.18);
      root.add(pt);
      localLights.push({ light: pt, day: 0.0, night: 1.8 });
      tagLandmark(root, 'cottage');
    }

    sp.parent.add(root);
  });

  return {
    update(roofProgress, elapsed, nightFactor) {
      if (mainRoofPivot) {
        mainRoofPivot.rotation.x = -roofProgress * 0.98;
      }
      if (fireplaceFlame && fireplaceLight) {
        const flick = 0.85 + Math.sin(elapsed * 14) * 0.14 + Math.cos(elapsed * 21) * 0.08;
        fireplaceFlame.scale.set(1, flick, 1);
        fireplaceLight.intensity = (0.9 + nightFactor * 2.1 + roofProgress * 2.2) * flick;
      }
    },
  };
}

/** Layer 3B: 4 座波浪花边条纹羊毛毡冬日市集摊位（右前页） */
function buildMarket(rightParent, m, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity, markIgnore) {
  const marketRoot = new THREE.Group();
  marketRoot.position.set(3.25, 0.06, 2.25);

  const stalls = [
    { x: -0.82, z: -0.55, rot: 0.16, red: true },
    { x: 0.72, z: -0.62, rot: -0.16, red: false },
    { x: -0.78, z: 0.65, rot: 2.9, red: false },
    { x: 0.8, z: 0.58, rot: -2.75, red: true },
  ];

  const stringBulbMats = [];

  stalls.forEach((st, stIdx) => {
    const sg = new THREE.Group();
    sg.position.set(st.x, 0, st.z);
    sg.rotation.y = st.rot;
    markEntity(sg, `market-stall-${stIdx}`, 'market', ['terrain'], 0.05);
    addContactAO(sg, m, 1.56, 1.0, 0.008, markIgnore);

    // 带圆角台沿装饰线的木纹前柜台
    const counter = new THREE.Mesh(rbox(1.18, 0.44, 0.6, 0.05, 2), m.corrugatedBrown);
    counter.position.y = 0.22;
    counter.castShadow = true;
    counter.receiveShadow = true;
    const topLedge = new THREE.Mesh(rbox(1.26, 0.07, 0.68, 0.03, 2), m.kraft);
    topLedge.position.y = 0.46;
    // 后侧小木架（增加市集微缩商品层次感）
    const shelf = new THREE.Mesh(rbox(1.06, 0.05, 0.16, 0.02, 2), m.barkDark);
    shelf.position.set(0, 0.72, -0.2);
    for (let j = -1; j <= 1; j++) {
      const jar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, 0.12, 8),
        j === 0 ? m.goldFoil : j < 0 ? m.crimson : m.feltGreen
      );
      jar.position.set(j * 0.24, 0.8, -0.2);
      sg.add(jar);
    }
    sg.add(counter, topLedge, shelf);

    // 4 根圆角木立柱 + 横梁
    const poleGeo = rbox(0.07, 1.0, 0.07, 0.022, 2);
    for (const [px, pz] of [[-0.53, -0.24], [0.53, -0.24], [-0.53, 0.24], [0.53, 0.24]]) {
      const pole = new THREE.Mesh(poleGeo, m.barkDark);
      pole.position.set(px, 0.5, pz);
      sg.add(pole);
    }

    // 圆角条纹斜顶遮阳篷 + 圆润积雪块
    const awningMat = st.red ? m.awningRed : m.awningGreen;
    const awning = new THREE.Mesh(rbox(1.36, 0.1, 0.9, 0.04, 2), awningMat);
    awning.position.set(0, 1.04, 0.04);
    awning.rotation.x = 0.26;
    awning.castShadow = true;
    sg.add(awning);

    const snowCap = new THREE.Mesh(rbox(1.16, 0.09, 0.44, 0.04, 2), m.paperSnow);
    snowCap.position.set(0, 1.13, -0.06);
    snowCap.rotation.x = 0.26;
    sg.add(snowCap);

    // 前檐波浪圆瓣垂边
    for (let sc = -3; sc <= 3; sc++) {
      const lobe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 0.04, 10),
        sc % 2 === 0 ? (st.red ? m.crimson : m.feltGreen) : m.paperSnow
      );
      lobe.rotation.x = Math.PI * 0.5;
      lobe.position.set(sc * 0.18, 0.91, 0.46);
      sg.add(lobe);
    }

    // 柜台礼盒/热可可杯/点心架
    const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.16), m.crimson);
    g1.position.set(-0.34, 0.57, 0.0);
    const g2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), m.goldFoil);
    g2.position.set(-0.08, 0.56, 0.04);
    const cocoa1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.11, 8), m.paperSnow);
    cocoa1.position.set(0.22, 0.54, 0.02);
    const cocoa2 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.11, 8), m.crimson);
    cocoa2.position.set(0.38, 0.54, -0.04);
    sg.add(g1, g2, cocoa1, cocoa2);

    // 侧挂圆角木质手绘小店招牌 + 柜台前缘松枝彩灯花环饰条
    const signBoard = new THREE.Mesh(rbox(0.28, 0.24, 0.04, 0.018, 2), m.marketSign);
    signBoard.position.set(0.62, 0.78, 0.26);
    const garlandFront = new THREE.Mesh(rbox(1.16, 0.1, 0.09, 0.042, 2), m.feltGreen);
    garlandFront.position.set(0, 0.34, 0.32);
    for (const gx of [-0.36, 0, 0.36]) {
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), gx === 0 ? m.lanternBulb : m.crimson);
      berry.position.set(gx, 0.34, 0.37);
      sg.add(berry);
    }
    sg.add(signBoard, garlandFront);

    // 檐下暖光串灯
    for (let b = -2; b <= 2; b++) {
      const bm = new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffb347, emissiveIntensity: 0.7, roughness: 0.3 });
      stringBulbMats.push(bm);
      emissiveWindows.push({ mat: bm, day: 0.22, night: 2.3 });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), bm);
      bulb.position.set(b * 0.24, 0.87, 0.44);
      sg.add(bulb);
    }

    const line = new THREE.LineSegments(
      new THREE.EdgesGeometry(counter.geometry, 24),
      new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.65 })
    );
    line.visible = false;
    counter.add(line);
    foldLinesOut.push(line);

    marketRoot.add(sg);
  });

  // 双排悬链彩色剪纸三角旗串
  const buntingColors = [0x9e4a3b, 0xd9a04b, 0x3d6a53, 0xf5efeb];
  const makeBunting = (p0, p1, p2) => {
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
    marketRoot.add(
      new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(16)), new THREE.LineBasicMaterial({ color: 0x6c4830 }))
    );
    for (let i = 1; i <= 5; i++) {
      const p = curve.getPoint(i / 6);
      const flag = new THREE.Mesh(
        new THREE.ConeGeometry(0.068, 0.14, 3),
        new THREE.MeshStandardMaterial({ color: buntingColors[i % buntingColors.length], roughness: 0.85 })
      );
      flag.position.set(p.x, p.y - 0.06, p.z);
      flag.rotation.z = Math.PI;
      marketRoot.add(flag);
    }
  };
  makeBunting(new THREE.Vector3(-1.18, 1.0, -0.45), new THREE.Vector3(-0.26, 0.78, -0.3), new THREE.Vector3(0.58, 1.0, -0.7));
  makeBunting(new THREE.Vector3(-0.7, 1.0, 0.82), new THREE.Vector3(0.24, 0.78, 0.56), new THREE.Vector3(1.16, 1.0, 0.54));

  // 6 位精细毛毡村民（含小靴子、围巾垂尾与摆动双手）
  const villagers = [];
  const vCoords = [
    [-0.12, 0.08, 0x9e4a3b],
    [0.28, 0.24, 0x3d6a53],
    [-1.45, 0.35, 0xd9a04b],
    [0.92, -0.05, 0x233446],
    [0.06, -0.52, 0x9e4a3b],
    [-0.22, 0.62, 0x3d6a53],
  ];
  vCoords.forEach(([vx, vz, col], i) => {
    const v = createDetailedFeltPerson(m, col, false);
    v.root.position.set(vx, 0, vz);
    v.root.rotation.y = i * 1.05;
    marketRoot.add(v.root);
    villagers.push(v);
  });

  const pt = new THREE.PointLight(0xffb85c, 0.0, 5.2, 1.7);
  pt.position.set(0, 1.32, 0);
  marketRoot.add(pt);
  localLights.push({ light: pt, day: 0.0, night: 2.3 });

  tagLandmark(marketRoot, 'market');
  rightParent.add(marketRoot);

  return {
    update(elapsed, nightFactor, cheering) {
      villagers.forEach((v, idx) => {
        const amp = cheering ? 0.16 : 0.04;
        const speed = cheering ? 9.5 : 2.1;
        v.root.rotation.z = Math.sin(elapsed * speed + idx * 1.4) * amp;
        v.root.position.y = cheering ? Math.abs(Math.sin(elapsed * 8 + idx)) * 0.09 : 0;
      });
      if (cheering) {
        stringBulbMats.forEach((bm, idx) => {
          bm.emissiveIntensity = 1.6 + Math.sin(elapsed * 16 + idx * 0.8) * 1.1;
        });
      } else {
        stringBulbMats.forEach((bm) => {
          bm.emissiveIntensity = lerp(0.25, 2.3, nightFactor);
        });
      }
    },
  };
}

/** Layer 3C: 双层八角烫金旋转木马（6 匹立体剪纸奔马上下起伏） */
function buildCarousel(leftParent, m, foldLinesOut, tagLandmark, markEntity, markIgnore) {
  const root = new THREE.Group();
  root.position.set(-4.15, 0.12, -4.08);
  root.scale.setScalar(0.65);
  markEntity(root, 'carousel', 'carousel', ['terrain'], 0.08);
  addContactAO(root, m, 3.0, 3.0, 0.008, markIgnore);

  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.34, 0.16, 12), m.crimson);
  base1.position.y = 0.08;
  base1.castShadow = true;
  base1.receiveShadow = true;
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.16, 0.12, 12), m.goldFoil);
  base2.position.y = 0.2;
  root.add(base1, base2);

  const deck = new THREE.Group();
  deck.position.y = 0.26;
  root.add(deck);

  const centerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 1.62, 12), m.goldFoil);
  centerPole.position.y = 0.81;
  deck.add(centerPole);

  // 12 瓣红白绿三色条纹帐篷顶 + 金色波浪檐边（对齐 Nano Banana 设定表）
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.36, 0.78, 12), m.awningTri);
  roof.position.y = 1.82;
  roof.castShadow = true;
  deck.add(roof);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.05, 8, 24), m.goldFoil);
  rim.rotation.x = Math.PI * 0.5;
  rim.position.y = 1.44;
  deck.add(rim);

  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), m.goldFoil);
  finial.position.y = 2.3;
  deck.add(finial);

  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(roof.geometry, 20),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.65 })
  );
  line.visible = false;
  roof.add(line);
  foldLinesOut.push(line);

  // 6 匹带头颈、耳朵、四肢与马鞍的立体奔马 + 跑马灯珠
  const horses = [];
  const bulbs = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const r = 0.84;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.44, 6), m.brass);
    pole.position.set(Math.cos(ang) * r, 0.72, Math.sin(ang) * r);
    deck.add(pole);

    const horse = new THREE.Group();
    const hMat = i % 2 === 0 ? m.paperSnow : m.kraft;
    const hBody = new THREE.Mesh(rbox(0.15, 0.17, 0.38, 0.06, 2), hMat);
    const hNeck = new THREE.Mesh(rbox(0.12, 0.22, 0.13, 0.045, 2), hMat);
    hNeck.position.set(0, 0.14, 0.14);
    hNeck.rotation.x = 0.35;
    const hHead = new THREE.Mesh(rbox(0.11, 0.12, 0.19, 0.045, 2), hMat);
    hHead.position.set(0, 0.23, 0.23);
    hHead.rotation.x = 0.2;
    const mane = new THREE.Mesh(rbox(0.05, 0.16, 0.06, 0.02, 2), m.goldFoil);
    mane.position.set(0, 0.19, 0.09);
    const tail = new THREE.Mesh(rbox(0.05, 0.14, 0.05, 0.02, 2), m.goldFoil);
    tail.position.set(0, 0.02, -0.2);
    tail.rotation.x = 0.4;
    const saddle = new THREE.Mesh(rbox(0.17, 0.07, 0.17, 0.03, 2), i % 2 === 0 ? m.crimson : m.feltGreen);
    saddle.position.y = 0.1;
    // 圆润奔跑四肢
    const legGeo = rbox(0.045, 0.18, 0.048, 0.018, 2);
    for (const [lx, lz, rx] of [[-0.04, 0.12, -0.45], [0.04, 0.12, -0.25], [-0.04, -0.12, 0.45], [0.04, -0.12, 0.25]]) {
      const leg = new THREE.Mesh(legGeo, hMat);
      leg.position.set(lx, -0.12, lz);
      leg.rotation.x = rx;
      horse.add(leg);
    }
    horse.add(hBody, hNeck, hHead, mane, tail, saddle);
    horse.position.set(Math.cos(ang) * r, 0.46, Math.sin(ang) * r);
    horse.rotation.y = -ang;
    deck.add(horse);
    horses.push({ group: horse, phase: i * 1.05 });

    const bm = new THREE.MeshStandardMaterial({ color: 0xffefc2, emissive: 0xffb84c, emissiveIntensity: 0.85 });
    bulbs.push(bm);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.052, 6, 6), bm);
    bulb.position.set(Math.cos(ang) * 1.24, 1.4, Math.sin(ang) * 1.24);
    deck.add(bulb);
  }

  tagLandmark(root, 'carousel');
  leftParent.add(root);

  return {
    update(angle, elapsed, nightFactor, boosted) {
      deck.rotation.y = angle;
      horses.forEach((h) => {
        h.group.position.y = 0.46 + Math.sin(angle * 2.5 + h.phase) * 0.16;
      });
      bulbs.forEach((bm, idx) => {
        const chase = boosted ? (Math.sin(elapsed * 18 + idx * 1.1) * 0.5 + 0.5) * 2.2 : 0;
        bm.emissiveIntensity = lerp(0.3, 2.1, nightFactor) + chase;
      });
    },
  };
}

/** Layer 3D: 八角收分木筋四叶纸风车（右后雪坡高处，远离 03 屋翻顶范围） */
function buildWindmill(rightParent, m, foldLinesOut, tagLandmark, markEntity, markIgnore) {
  const root = new THREE.Group();
  root.position.set(6.55, 0.16, -3.95);
  root.rotation.y = -0.65;
  root.scale.setScalar(0.76);
  markEntity(root, 'windmill', 'windmill', ['terrain'], 0.08);
  addContactAO(root, m, 1.85, 1.85, 0.008, markIgnore);

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.24, 8), m.stoneBase);
  plinth.position.y = 0.12;
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.58, 1.85, 8), m.kraft);
  tower.position.y = 1.12;
  tower.castShadow = true;
  tower.receiveShadow = true;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.62, 8), m.crimson);
  cap.position.y = 2.34;
  cap.castShadow = true;
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.28), m.windowGlow);
  win.position.set(0, 1.0, 0.48);
  const wDoor = new THREE.Mesh(rbox(0.28, 0.46, 0.06, 0.03, 2), m.barkDark);
  wDoor.position.set(0, 0.42, 0.56);
  const wKnob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), m.goldFoil);
  wKnob.position.set(0.08, 0.4, 0.6);
  root.add(plinth, tower, cap, win, wDoor, wKnob);

  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(tower.geometry, 24),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.6 })
  );
  line.visible = false;
  tower.add(line);
  foldLinesOut.push(line);

  const rotor = new THREE.Group();
  rotor.position.set(0, 1.78, 0.44);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 10), m.barkDark);
  hub.rotation.x = Math.PI * 0.5;
  rotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.065, 1.02, 0.04), m.barkDark);
    arm.position.y = 0.54;
    const sail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.72, 0.025), m.paperSnow);
    sail.position.set(0.15, 0.6, 0.02);
    sail.castShadow = true;
    blade.add(arm, sail);
    // 真实木格框格栅横档（还原 Sheet [04/10]-4 格栅风帆）
    for (let r = 0; r < 4; r++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.022, 0.032), m.barkDark);
      slat.position.set(0.15, 0.34 + r * 0.18, 0.024);
      blade.add(slat);
    }
    rotor.add(blade);
  }
  // 塔身二层木质小环廊与 8 根护栏立柱
  const balcony = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 8), m.barkDark);
  balcony.position.y = 1.18;
  const railRing = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.024, 6, 8), m.barkDark);
  railRing.rotation.x = Math.PI * 0.5;
  railRing.rotation.z = Math.PI / 8;
  railRing.position.y = 1.38;
  root.add(balcony, railRing);
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2 + Math.PI / 8;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 6), m.barkDark);
    post.position.set(Math.cos(a) * 0.52, 1.28, Math.sin(a) * 0.52);
    root.add(post);
  }
  root.add(rotor);

  tagLandmark(root, 'carousel');
  rightParent.add(root);

  return {
    update(angle) {
      rotor.rotation.z = -angle;
    },
  };
}

/** Layer 3E: 严控位置避开铁轨/木屋/风车/木马的雪边手风琴折纸松树群 */
function buildPineForest(leftParent, rightParent, m, foldLinesOut, rng, markEntity, markIgnore) {
  const coords = [
    [-6.95, -4.4], [-6.9, 1.55], [-6.8, 3.65], [-6.7, 4.45],
    [-0.48, -4.45],
    [6.95, -1.75], [6.85, 1.55], [6.8, 3.65], [6.7, 4.45],
    [0.48, -4.45],
  ];
  coords.forEach(([px, pz], i) => {
    const g = new THREE.Group();
    g.position.set(px, 0.08, pz);
    markEntity(g, `pine-${i}`, 'pine', ['terrain'], 0.12);
    addContactAO(g, m, 1.25, 1.25, 0.008, markIgnore);
    const scale = 0.62 + rng() * 0.28;

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.095, 0.36, 6), m.barkDark);
    trunk.position.y = 0.18;
    g.add(trunk);

    const mat = i % 2 === 0 ? m.feltGreen : m.feltGreenLight;
    for (let t = 0; t < 3; t++) {
      const geo = createAccordionConeGeo(0.54 - t * 0.12, 0.66 - t * 0.06, 8, 0.76);
      const cone = new THREE.Mesh(geo, mat);
      cone.position.y = 0.58 + t * 0.36;
      cone.castShadow = true;
      cone.receiveShadow = true;
      g.add(cone);

      const trim = new THREE.Mesh(createAccordionConeGeo(0.55 - t * 0.12, 0.12, 8, 0.8), m.paperSnow);
      trim.position.y = 0.3 + t * 0.36;
      g.add(trim);

      if (t === 0 && i % 3 === 0) {
        const wire = new THREE.LineSegments(
          new THREE.EdgesGeometry(geo, 18),
          new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.55 })
        );
        wire.visible = false;
        cone.add(wire);
        foldLinesOut.push(wire);
      }
    }
    const snowTip = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.2, 8), m.paperSnow);
    snowTip.position.y = 1.62;
    g.add(snowTip);

    g.scale.setScalar(scale);
    (px < 0 ? leftParent : rightParent).add(g);
  });
}

/** Layer 4: 中央书脊 V-Fold 左右双半圆放射石砖广场 + 7 层 14 折雪边手风琴圣诞树 + 悬链金珠链 */
function buildAccordionTreePlaza(parent, leftPlazaParent, rightPlazaParent, m, glowHaloMap, foldLinesOut, emissiveWindows, treeFairyMats, localLights, tagLandmark, markEntity, markIgnore) {
  // 将圆形广场严格按 X=0 切为左右双半圆，随各自书页翻转，180° 时无缝合拢，0°~179° 绝对零穿背！
  const leftPlazaGroup = new THREE.Group();
  leftPlazaGroup.position.set(0, 0.0, -0.35);
  markEntity(leftPlazaGroup, 'plaza-left', 'plaza', ['terrain', 'tree-center'], 0.06);
  const rightPlazaGroup = new THREE.Group();
  rightPlazaGroup.position.set(0, 0.0, -0.35);
  markEntity(rightPlazaGroup, 'plaza-right', 'plaza', ['terrain', 'tree-center'], 0.06);

  const outerLeft = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 18, 1, false, Math.PI, Math.PI), m.plazaStone);
  outerLeft.position.y = 0.06;
  outerLeft.receiveShadow = true;
  const innerLeft = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.15, 18, 1, false, Math.PI, Math.PI), m.paperSnow);
  innerLeft.position.y = 0.075;
  innerLeft.receiveShadow = true;
  leftPlazaGroup.add(outerLeft, innerLeft);

  const outerRight = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 18, 1, false, 0, Math.PI), m.plazaStone);
  outerRight.position.y = 0.06;
  outerRight.receiveShadow = true;
  const innerRight = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.15, 18, 1, false, 0, Math.PI), m.paperSnow);
  innerRight.position.y = 0.075;
  innerRight.receiveShadow = true;
  rightPlazaGroup.add(outerRight, innerRight);

  // 广场 2 张迷你长椅 + 2 盏复古路灯（左挂左半圆，右挂右半圆）
  for (const side of [-1, 1]) {
    const targetHalf = side < 0 ? leftPlazaGroup : rightPlazaGroup;
    const b = createMiniBench(m);
    b.position.set(side * 1.42, 0.12, 0.42);
    b.rotation.y = side > 0 ? -Math.PI * 0.6 : Math.PI * 0.6;
    targetHalf.add(b);

    const lamp = createLampPost(m, emissiveWindows, localLights);
    lamp.position.set(side * 1.38, 0.12, -0.78);
    targetHalf.add(lamp);
  }

  // 树下 12 个带十字丝带蝴蝶结的彩色礼盒（按 X 正负挂入对应半圆）
  const boxColors = [m.crimson, m.goldFoil, m.feltGreen, m.kraft, m.twilightBlue];
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + 0.18;
    const gx = Math.cos(ang) * (0.78 + (i % 2) * 0.18);
    const gz = Math.sin(ang) * (0.78 + (i % 2) * 0.18);
    const safeX = Math.abs(gx) < 0.22 ? (gx >= 0 ? 0.26 : -0.26) : gx;
    const w = 0.22 + (i % 3) * 0.05;
    const h = 0.18 + ((i + 1) % 3) * 0.07;
    const box = new THREE.Mesh(rbox(w, h, w, 0.032, 2), boxColors[i % boxColors.length]);
    box.position.set(safeX, h * 0.5 + 0.14, gz);
    box.rotation.y = ang * 0.65;
    box.castShadow = true;
    const rib1 = new THREE.Mesh(rbox(w + 0.02, h + 0.02, 0.04, 0.012, 1), m.goldFoil);
    const rib2 = new THREE.Mesh(rbox(0.04, h + 0.02, w + 0.02, 0.012, 1), m.goldFoil);
    // 顶部双耳立体蝴蝶结
    const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.014, 6, 10), m.goldFoil);
    bowL.position.set(-0.036, h * 0.5 + 0.028, 0);
    const bowR = bowL.clone();
    bowR.position.x = 0.036;
    box.add(rib1, rib2, bowL, bowR);
    (safeX < 0 ? leftPlazaGroup : rightPlazaGroup).add(box);
  }
  leftPlazaParent.add(leftPlazaGroup);
  rightPlazaParent.add(rightPlazaGroup);

  // V-Fold 手风琴树冠主体（折叠时单独压缩横向 X 厚度，严丝合缝躺入书页空腔）
  const treeWrap = new THREE.Group();
  treeWrap.position.set(0, 0.16, -0.35);
  markEntity(treeWrap, 'tree-center', 'tree', ['plaza', 'terrain'], 0.1);
  const treeSpinGroup = new THREE.Group();
  treeWrap.add(treeSpinGroup);

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 0.68, 10), m.barkDark);
  trunk.position.y = 0.34;
  trunk.castShadow = true;
  treeSpinGroup.add(trunk);

  // 7 层 14 折锐利手风琴树冠 + 白色覆雪裙边（精巧尺寸适配广场与轨道净空）
  const tiers = [
    { r: 1.48, h: 0.96, y: 1.02, mat: m.feltGreen },
    { r: 1.3, h: 0.9, y: 1.54, mat: m.feltGreenLight },
    { r: 1.12, h: 0.85, y: 2.04, mat: m.feltGreen },
    { r: 0.94, h: 0.8, y: 2.52, mat: m.feltGreenLight },
    { r: 0.76, h: 0.74, y: 2.98, mat: m.feltGreen },
    { r: 0.58, h: 0.68, y: 3.4, mat: m.feltGreenLight },
    { r: 0.39, h: 0.6, y: 3.78, mat: m.feltGreen },
  ];
  tiers.forEach((tier, idx) => {
    const geo = createAccordionConeGeo(tier.r, tier.h, 14, 0.74);
    const mesh = new THREE.Mesh(geo, tier.mat);
    mesh.position.y = tier.y;
    mesh.rotation.y = idx * 0.22;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    treeSpinGroup.add(mesh);

    // 贴合折棱的象牙白雪边裙摆
    const snowEdge = new THREE.Mesh(
      createAccordionConeGeo(tier.r + 0.025, 0.14, 14, 0.76),
      m.paperSnow
    );
    snowEdge.position.y = tier.y - tier.h * 0.46;
    snowEdge.rotation.y = idx * 0.22;
    treeSpinGroup.add(snowEdge);

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo, 16),
      new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.7 })
    );
    edges.visible = false;
    mesh.add(edges);
    foldLinesOut.push(edges);
  });

  // 螺旋垂坠金色珠链 (TubeGeometry)
  const garlandPts = [];
  for (let i = 0; i <= 72; i++) {
    const t = i / 72;
    const a = t * Math.PI * 10;
    const y = 0.72 + t * 3.05 + Math.sin(a * 4) * 0.04;
    const r = lerp(1.44, 0.3, t) + 0.04;
    garlandPts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  const garland = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(garlandPts), 100, 0.03, 6, false),
    m.goldFoil
  );
  treeSpinGroup.add(garland);

  // 36 颗呼吸彩灯 + 暖光光晕精灵 + 18 颗带金帽的红金圣诞球
  const fairyColors = [0xffd166, 0xff7b6b, 0xfff3c4, 0x80d8ff];
  const haloSprites = [];
  for (let i = 0; i < 36; i++) {
    const t = i / 35;
    const angle = t * Math.PI * 9.5 + 0.6;
    const y = 0.72 + t * 3.1;
    const r = lerp(1.42, 0.28, t) + 0.03;
    const cMat = new THREE.MeshStandardMaterial({
      color: fairyColors[i % fairyColors.length],
      emissive: fairyColors[i % fairyColors.length],
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    treeFairyMats.push({ mat: cMat, phase: i * 0.55 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), cMat);
    bulb.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
    treeSpinGroup.add(bulb);
    if (i % 3 === 0) {
      const spMat = new THREE.SpriteMaterial({
        map: glowHaloMap,
        color: fairyColors[i % fairyColors.length],
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(spMat);
      sp.scale.set(0.38, 0.38, 1);
      sp.position.copy(bulb.position);
      markIgnore(sp);
      treeSpinGroup.add(sp);
      haloSprites.push({ mat: spMat, phase: i * 0.55 });
    }
  }

  for (let i = 0; i < 18; i++) {
    const t = (i + 0.4) / 18;
    const ang = i * 2.15;
    const y = 0.88 + t * 2.65;
    const r = lerp(1.38, 0.42, t);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), i % 2 === 0 ? m.crimson : m.goldFoil);
    ball.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.038, 6), m.brass);
    cap.position.y = 0.1;
    ball.add(cap);
    treeSpinGroup.add(ball);
  }

  // 双层立体烫金伯利恒顶星 + 树顶小雪帽
  const topSnowCap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.28, 10), m.paperSnow);
  topSnowCap.position.y = 4.02;
  const starOuter = new THREE.Mesh(createFivePointStarGeo(0.42, 0.18, 0.13), m.goldFoil);
  const starInner = new THREE.Mesh(createFivePointStarGeo(0.28, 0.11, 0.18), m.goldFoil);
  starInner.rotation.z = Math.PI / 5;
  const starGroup = new THREE.Group();
  starGroup.position.y = 4.38;
  starGroup.add(starOuter, starInner);
  treeSpinGroup.add(topSnowCap, starGroup);

  const starLight = new THREE.PointLight(0xffcf6e, 0.25, 8.0, 1.5);
  starLight.position.set(0, 4.3, 0);
  treeWrap.add(starLight);
  localLights.push({ light: starLight, day: 0.15, night: 2.8 });

  const bodyLight = new THREE.PointLight(0xffb454, 0.1, 6.8, 1.6);
  bodyLight.position.set(0, 2.2, 1.4);
  treeWrap.add(bodyLight);
  localLights.push({ light: bodyLight, day: 0.0, night: 2.0 });

  tagLandmark(treeWrap, 'tree');
  tagLandmark(leftPlazaGroup, 'tree');
  tagLandmark(rightPlazaGroup, 'tree');
  parent.add(treeWrap);

  let spinAngle = 0;
  return {
    treeWrap,
    leftPlazaGroup,
    rightPlazaGroup,
    update(dt, elapsed, nightFactor, spinBoost, musicActive) {
      spinAngle += dt * (0.04 + spinBoost * 0.85);
      treeSpinGroup.rotation.y = musicActive ? spinAngle : Math.sin(elapsed * 0.3) * 0.04;
      starGroup.rotation.y = elapsed * (musicActive ? 2.8 : 0.72);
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

/** 生成手风琴折纸放射状锥体几何（真实尖锐折痕棱线） */
function createAccordionConeGeo(radius, height, pleats, innerRatio) {
  const count = pleats * 2;
  const positions = [];
  const top = [0, height * 0.5, 0];
  const baseY = -height * 0.5;
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const r = i % 2 === 0 ? radius : radius * innerRatio;
    const y = baseY + (i % 2 === 0 ? -0.055 : 0.075);
    pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  for (let i = 0; i < count; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % count];
    positions.push(...top, ...p2, ...p1);
    positions.push(0, baseY + 0.05, 0, ...p1, ...p2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/** 生成立体挤压五角星 */
function createFivePointStarGeo(outerR, innerR, depth) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 2 });
  geo.center();
  return geo;
}

/** Layer 5A: 放大 22% 的复古铜箍蒸汽机车 + 煤水车 + 2 节双层采光高顶客车厢 */
function buildToyTrain(fxRoot, leftKinetic, rightKinetic, m, foldLinesOut, curve, localLights, tagLandmark, markEntity, markIgnore) {
  const engine = new THREE.Group();
  engine.scale.setScalar(1.22);
  markEntity(engine, 'train-engine', 'train', ['terrain', 'plaza', 'pond-base'], 0.04);

  const chassis = new THREE.Mesh(rbox(0.48, 0.14, 1.12, 0.038, 2), m.metalDark);
  chassis.position.y = 0.2;
  chassis.castShadow = true;
  // 两侧圆筒蒸汽汽缸
  for (const sx of [-0.26, 0.26]) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.26, 10), m.brass);
    cyl.rotation.x = Math.PI * 0.5;
    cyl.position.set(sx, 0.18, 0.36);
    engine.add(cyl);
  }
  engine.add(chassis);

  // 绯红圆筒锅炉 + 墨绿烟箱圆盖 + 3 道黄铜箍圈 + 蒸汽包（对齐 Nano Banana 设定表）
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.66, 14), m.crimson);
  boiler.rotation.x = Math.PI * 0.5;
  boiler.position.set(0, 0.44, 0.2);
  boiler.castShadow = true;
  const smokeboxCap = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.16, 14), m.feltGreen);
  smokeboxCap.rotation.x = Math.PI * 0.5;
  smokeboxCap.position.set(0, 0.44, 0.49);
  engine.add(boiler, smokeboxCap);

  for (const bz of [-0.04, 0.2, 0.44]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.018, 6, 16), m.brass);
    band.position.set(0, 0.44, bz);
    engine.add(band);
  }
  // 锅炉两侧黄铜扶手杆
  for (const sx of [-0.23, 0.23]) {
    const handrail = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.58, 6), m.brass);
    handrail.rotation.x = Math.PI * 0.5;
    handrail.position.set(sx, 0.5, 0.2);
    engine.add(handrail);
  }

  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), m.goldFoil);
  dome.position.set(0, 0.64, 0.12);
  engine.add(dome);

  // 圆角拱亮窗驾驶室
  const cab = new THREE.Mesh(rbox(0.5, 0.54, 0.42, 0.055, 2), m.crimson);
  cab.position.set(0, 0.54, -0.3);
  cab.castShadow = true;
  const cabRoof = new THREE.Mesh(rbox(0.58, 0.08, 0.52, 0.035, 2), m.goldFoil);
  cabRoof.position.set(0, 0.83, -0.3);
  for (const sx of [-0.255, 0.255]) {
    const cWin = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.2), m.windowGlow);
    cWin.position.set(sx, 0.58, -0.3);
    cWin.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    engine.add(cWin);
  }
  engine.add(cab, cabRoof);

  // 喇叭口高烟囱
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.06, 0.36, 12), m.twilightBlue);
  chimney.position.set(0, 0.74, 0.4);
  const chRim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 12), m.brass);
  chRim.rotation.x = Math.PI * 0.5;
  chRim.position.set(0, 0.91, 0.4);
  engine.add(chimney, chRim);

  const chimneyAnchor = new THREE.Object3D();
  chimneyAnchor.position.set(0, 0.96, 0.4);
  engine.add(chimneyAnchor);

  const headlight = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), m.lanternBulb);
  headlight.position.set(0, 0.46, 0.56);
  const headPt = new THREE.PointLight(0xffd27a, 0.2, 4.2, 1.8);
  headPt.position.set(0, 0.46, 1.0);
  // 黄昏/雪夜柔和半透明探照灯光锥（标记 clipIgnore 不参与实体穿模检测）
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.85, 16, 1, true), m.headlampBeam);
  beamCone.rotation.x = -Math.PI * 0.5;
  beamCone.position.set(0, 0.42, 1.48);
  markIgnore(beamCone);
  engine.add(headlight, headPt, beamCone);
  localLights.push({ light: headPt, day: 0.0, night: 2.5 });

  // 绯红斜条排障器
  const cowcatcher = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.26, 4), m.crimson);
  cowcatcher.rotation.set(Math.PI * 0.5, Math.PI * 0.25, 0);
  cowcatcher.position.set(0, 0.16, 0.64);
  engine.add(cowcatcher);

  // 金色大动轮与往复连杆
  const wheels = [];
  const rods = [];
  for (const sx of [-0.27, 0.27]) {
    for (const wz of [-0.32, 0.04, 0.36]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.055, 14), m.goldFoil);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(sx, 0.14, wz);
      engine.add(wheel);
      wheels.push(wheel);
    }
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.044, 0.72), m.paperSnow);
    rod.position.set(sx + (sx > 0 ? 0.035 : -0.035), 0.14, 0.02);
    engine.add(rod);
    rods.push(rod);
  }

  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(cab.geometry, 24),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.7 })
  );
  line.visible = false;
  cab.add(line);
  foldLinesOut.push(line);
  tagLandmark(engine, 'train');

  // 煤水车（绯红镶金边车斗 + 黑炭块）
  const tender = new THREE.Group();
  tender.scale.setScalar(1.22);
  markEntity(tender, 'train-tender', 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
  const tBase = new THREE.Mesh(rbox(0.46, 0.12, 0.66, 0.035, 2), m.metalDark);
  tBase.position.y = 0.18;
  const tBody = new THREE.Mesh(rbox(0.48, 0.34, 0.62, 0.055, 2), m.crimson);
  tBody.position.y = 0.38;
  tBody.castShadow = true;
  for (let c = 0; c < 6; c++) {
    const lump = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), m.coal);
    lump.position.set(((c % 3) - 1) * 0.11, 0.56 + (c % 2) * 0.04, (Math.floor(c / 3) - 0.5) * 0.18);
    tender.add(lump);
  }
  for (const wz of [-0.18, 0.18]) {
    for (const sx of [-0.25, 0.25]) {
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10), m.goldFoil);
      wh.rotation.z = Math.PI * 0.5;
      wh.position.set(sx, 0.12, wz);
      tender.add(wh);
    }
  }
  tender.add(tBase, tBody);
  tagLandmark(tender, 'train');

  // 2 节双层采光高顶（Clerestory roof）复古长客车厢
  const carriages = [0, 1].map((idx) => {
    const c = new THREE.Group();
    c.scale.setScalar(1.22);
    markEntity(c, `train-car-${idx}`, 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
    const base = new THREE.Mesh(rbox(0.46, 0.12, 0.96, 0.035, 2), m.metalDark);
    base.position.y = 0.18;
    const body = new THREE.Mesh(rbox(0.48, 0.44, 0.92, 0.058, 2), idx === 0 ? m.crimson : m.feltGreen);
    body.position.y = 0.46;
    body.castShadow = true;
    const roof = new THREE.Mesh(rbox(0.54, 0.075, 0.98, 0.034, 2), m.paperSnow);
    roof.position.y = 0.7;
    // 圆角双层采光顶盖 + 2 枚通风帽
    const clerestory = new THREE.Mesh(rbox(0.28, 0.1, 0.74, 0.04, 2), m.goldFoil);
    clerestory.position.y = 0.76;
    for (const vz of [-0.22, 0.22]) {
      const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 8), m.brass);
      vent.position.set(0, 0.83, vz);
      c.add(vent);
    }

    for (const wz of [-0.3, -0.1, 0.1, 0.3]) {
      for (const sx of [-0.245, 0.245]) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.18), m.windowGlow);
        win.position.set(sx, 0.48, wz);
        win.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        c.add(win);
      }
    }
    for (const wz of [-0.28, 0.28]) {
      for (const sx of [-0.25, 0.25]) {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10), m.goldFoil);
        wh.rotation.z = Math.PI * 0.5;
        wh.position.set(sx, 0.12, wz);
        c.add(wh);
      }
    }
    c.add(base, body, roof, clerestory);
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

  return {
    chimneyAnchor,
    currentPos,
    update(progress, elapsed, speedMult, isFlatOpen, openAngleDeg, explodedAmt, nightFactor = 0) {
      m.headlampBeam.opacity = isFlatOpen ? lerp(0.0, 0.2, nightFactor) : 0.0;
      units.forEach((u, idx) => {
        const t = (((progress - u.offset / trackLen) % 1) + 1) % 1;
        const pos = curve.getPointAt(t);
        const tangent = curve.getTangentAt(t);

        // 关键：翻书时按每节车厢所在 X 正负动态吸附到左页或右页，彻底消除穿模！
        const targetParent = isFlatOpen ? (explodedAmt > 0.05 ? (pos.x < 0 ? leftKinetic : rightKinetic) : fxRoot) : pos.x < 0 ? leftKinetic : rightKinetic;
        if (u.obj.parent !== targetParent) {
          targetParent.add(u.obj);
        }

        // 若正在翻书且某节车厢靠近书脊中缝，隐藏避免切过折痕夹角
        const nearCrease = !isFlatOpen && Math.abs(pos.x) < 0.98;
        u.obj.visible = openAngleDeg > 35 && !nearCrease;

        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        // 使用局部朝向角而非世界坐标 lookAt，彻底修复左页翻起时车厢拧歪穿出左书背！
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);

        if (idx === 0) currentPos.set(pos.x, baseY, pos.z);
      });

      const spin = elapsed * 5.2 * speedMult;
      wheels.forEach((w) => (w.rotation.x = spin));
      rods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.045;
        r.position.z = 0.02 + Math.cos(spin) * 0.05;
      });
    },
  };
}

/** 创建一位精致羊毛毡小人（小靴子、围巾垂尾、针织绒球帽、双臂动作） */
function createDetailedFeltPerson(m, coatColor, isSkater) {
  const root = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.92 });

  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.05), m.twilightBlue);
  legL.position.set(-0.045, 0.08, 0);
  const legR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.05), m.twilightBlue);
  legR.position.set(0.045, 0.08, 0);
  if (isSkater) {
    // 银色冰刀刀刃
    const bladeGeo = new THREE.BoxGeometry(0.018, 0.025, 0.15);
    const blL = new THREE.Mesh(bladeGeo, m.paperSnow);
    blL.position.set(0, -0.08, 0.02);
    const blR = blL.clone();
    legL.add(blL);
    legR.add(blR);
  }

  const coat = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.34, 10), coatMat);
  coat.position.y = 0.28;
  coat.castShadow = true;

  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.05), coatMat);
  armL.position.set(-0.13, 0.32, 0);
  armL.rotation.z = isSkater ? 0.65 : 0.3;
  const armR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.05), coatMat);
  armR.position.set(0.13, 0.32, 0);
  armR.rotation.z = isSkater ? -0.65 : -0.3;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), m.kraft);
  head.position.y = 0.51;
  head.castShadow = true;

  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.15, 10), coatMat);
  hat.position.y = 0.62;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), m.cotton);
  pom.position.y = 0.7;

  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.024, 6, 12), m.cotton);
  scarf.rotation.x = Math.PI * 0.5;
  scarf.position.y = 0.44;
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.02), m.cotton);
  tail.position.set(0.06, 0.37, -0.08);
  tail.rotation.x = 0.25;

  root.add(legL, legR, coat, armL, armR, head, hat, pom, scarf, tail);
  return { root, legL, legR, armL, armR };
}

/** Layer 5B: 3 位迈步蹬冰摆臂舒展的滑冰毛毡小人（左页冰湖内） */
function buildSkaters(leftKinetic, m, tagLandmark, markEntity) {
  const configs = [
    { offset: 0, color: 0x9e4a3b, rx: 1.18, rz: 0.74 },
    { offset: (Math.PI * 2) / 3, color: 0x3d6a53, rx: 1.12, rz: 0.7 },
    { offset: (Math.PI * 4) / 3, color: 0xd9a04b, rx: 1.06, rz: 0.66 },
  ];
  const skaters = configs.map((cfg, idx) => {
    const p = createDetailedFeltPerson(m, cfg.color, true);
    markEntity(p.root, `skater-${idx}`, 'skater', ['pond-base', 'terrain'], 0.03);
    tagLandmark(p.root, 'pond');
    leftKinetic.add(p.root);
    return { ...p, ...cfg };
  });

  return {
    update(phase, twirling, elapsed, dt) {
      for (const s of skaters) {
        const pose = sampleSkaterPose(phase + s.offset, s.rx, s.rz);
        s.root.position.set(-3.05 + pose.x, 0.145, 2.05 + pose.z);
        if (twirling) s.root.rotation.y += dt * 9.5;
        else s.root.rotation.y = pose.heading;
        s.root.rotation.z = pose.roll;
        // 双腿交替蹬冰摆动动作
        const stride = Math.sin(elapsed * 5.2 + s.offset) * 0.42;
        s.legL.rotation.x = stride;
        s.legR.rotation.x = -stride;
        s.armL.rotation.x = -stride * 0.6;
        s.armR.rotation.x = stride * 0.6;
      }
    },
  };
}

/** Layer 6A: 棉花纸烟与蒸汽火车烟粒 */
function buildPaperSmoke(parent, m, chimneyTips, trainAnchor, markIgnore) {
  const puffs = [];
  const geo = new THREE.IcosahedronGeometry(0.16, 1);

  const makePuff = (isTrain) => {
    const mesh = new THREE.Mesh(geo, m.cotton);
    markIgnore(mesh);
    mesh.visible = false;
    parent.add(mesh);
    return { mesh, isTrain, age: 0, life: 1.6 + Math.random() * 0.7, vel: new THREE.Vector3(), active: false };
  };
  for (let i = 0; i < 24; i++) puffs.push(makePuff(false));
  for (let i = 0; i < 24; i++) puffs.push(makePuff(true));

  const tmpPos = new THREE.Vector3();
  let houseTimer = 0;
  let trainTimer = 0;

  const spawnFrom = (anchor, isTrain, initScale = 0.6) => {
    const puff = puffs.find((p) => p.isTrain === isTrain && !p.active);
    if (!puff || !anchor) return;
    anchor.getWorldPosition(tmpPos);
    puff.active = true;
    puff.age = 0;
    puff.life = isTrain ? 1.35 + Math.random() * 0.45 : 2.1 + Math.random() * 0.8;
    puff.mesh.position.copy(tmpPos);
    puff.mesh.scale.setScalar(initScale);
    puff.mesh.visible = true;
    puff.vel.set((Math.random() - 0.5) * 0.14, isTrain ? 0.88 : 0.48, (Math.random() - 0.5) * 0.14);
  };

  return {
    burstTrainSteam() {
      for (let i = 0; i < 6; i++) spawnFrom(trainAnchor, true, 0.85 + i * 0.08);
    },
    update(dt, enabled, trainSpeed) {
      if (enabled) {
        houseTimer += dt;
        if (houseTimer > 0.34 && chimneyTips.length > 0) {
          houseTimer = 0;
          spawnFrom(chimneyTips[Math.floor(Math.random() * chimneyTips.length)], false, 0.52);
        }
        trainTimer += dt * Math.max(0.4, trainSpeed);
        if (trainTimer > 0.15) {
          trainTimer = 0;
          spawnFrom(trainAnchor, true, 0.6);
        }
      }
      for (const p of puffs) {
        if (!p.active) continue;
        p.age += dt;
        const u = p.age / p.life;
        if (u >= 1) {
          p.active = false;
          p.mesh.visible = false;
          continue;
        }
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.position.x += Math.sin(p.age * 4) * dt * 0.16;
        const scale = (p.isTrain ? 0.55 : 0.48) + Math.sin(u * Math.PI) * 1.1;
        p.mesh.scale.setScalar(Math.max(0.05, scale * (1 - u * 0.55)));
      }
    },
  };
}

/** Layer 6B: 选中地标光环与空间音源脉冲光圈 */
function buildSelectionAndAudioRings(parent, m, markIgnore) {
  const selectRing = new THREE.Group();
  markIgnore(selectRing);
  const r1 = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.08, 32),
    new THREE.MeshBasicMaterial({ color: 0xd9a04b, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  const r2 = new THREE.Mesh(
    new THREE.RingGeometry(1.26, 1.33, 32),
    new THREE.MeshBasicMaterial({ color: 0x9e4a3b, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  r1.rotation.x = -Math.PI * 0.5;
  r2.rotation.x = -Math.PI * 0.5;
  selectRing.add(r1, r2);
  selectRing.visible = false;
  parent.add(selectRing);

  const audioRings = LANDMARKS.map((lm) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.8, 0.92, 32),
      new THREE.MeshBasicMaterial({ color: 0x3d6a53, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
    );
    markIgnore(ring);
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.set(lm.audioPos[0], 0.22, lm.audioPos[2]);
    ring.visible = false;
    parent.add(ring);
    return { id: lm.id, mesh: ring, phase: Math.random() * 6 };
  });
  void m;

  return {
    update(elapsed, selectedId, showAudioNodes, trainPos, explodedAmt) {
      if (selectedId && explodedAmt < 0.2) {
        const lm = LANDMARKS.find((l) => l.id === selectedId);
        if (lm) {
          selectRing.visible = true;
          const pos = selectedId === 'train' ? [trainPos.x, 0.24, trainPos.z] : [lm.target[0], 0.24, lm.target[2]];
          selectRing.position.set(pos[0], pos[1], pos[2]);
          selectRing.scale.setScalar(1 + Math.sin(elapsed * 4.5) * 0.08);
          r2.rotation.z = elapsed * 0.6;
        }
      } else {
        selectRing.visible = false;
      }
      for (const a of audioRings) {
        a.mesh.visible = showAudioNodes;
        if (!showAudioNodes) continue;
        if (a.id === 'train') a.mesh.position.set(trainPos.x, 0.24, trainPos.z);
        const wave = (elapsed * 0.65 + a.phase) % 1;
        a.mesh.scale.setScalar(0.65 + wave * 1.9);
        a.mesh.material.opacity = (1 - wave) * 0.65;
      }
    },
  };
}

/** Layer 6C: 柔和圆形冬日绒雪 / 剪纸彩屑（Confetti）切换式粒子系统 */
function buildSnowAndConfetti(parent, rng, softDotMap, markIgnore) {
  const MAX_COUNT = 680;
  const positions = new Float32Array(MAX_COUNT * 3);
  const speeds = new Float32Array(MAX_COUNT);
  const driftPhases = new Float32Array(MAX_COUNT);

  for (let i = 0; i < MAX_COUNT; i++) {
    positions[i * 3] = (rng() - 0.5) * 20;
    positions[i * 3 + 1] = 0.2 + rng() * 11.5;
    positions[i * 3 + 2] = (rng() - 0.5) * 16;
    speeds[i] = 0.75 + rng() * 1.15;
    driftPhases[i] = rng() * Math.PI * 2;
  }

  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const snowMat = new THREE.PointsMaterial({
    color: 0xffffff,
    map: softDotMap,
    size: 0.24,
    transparent: true,
    opacity: 0.92,
    alphaTest: 0.04,
    depthWrite: false,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  markIgnore(snowPoints);
  parent.add(snowPoints);

  const confettiGeo = new THREE.PlaneGeometry(0.14, 0.1);
  const confettiMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const confettiCount = 260;
  const confettiInst = new THREE.InstancedMesh(confettiGeo, confettiMat, confettiCount);
  markIgnore(confettiInst);
  const cColors = [
    new THREE.Color(0x9e4a3b),
    new THREE.Color(0xd9a04b),
    new THREE.Color(0x3d6a53),
    new THREE.Color(0xf5efeb),
  ];
  for (let i = 0; i < confettiCount; i++) {
    confettiInst.setColorAt(i, cColors[i % cColors.length]);
  }
  confettiInst.instanceColor.needsUpdate = true;
  confettiInst.visible = false;
  parent.add(confettiInst);

  const dummy = new THREE.Object3D();

  return {
    update(dt, elapsed, enabled, confettiMode, density, windSpeed) {
      snowPoints.visible = enabled && !confettiMode;
      confettiInst.visible = enabled && confettiMode;
      if (!enabled) return;

      const activeSnow = Math.max(10, Math.floor(MAX_COUNT * clamp(density, 0, 1)));
      snowGeo.setDrawRange(0, activeSnow);

      for (let i = 0; i < activeSnow; i++) {
        const ix = i * 3;
        positions[ix + 1] -= dt * speeds[i] * 0.92;
        positions[ix] += Math.sin(elapsed * 0.8 + driftPhases[i]) * dt * 0.35 + dt * windSpeed * 1.4;
        if (positions[ix + 1] < 0.1) {
          positions[ix + 1] = 11.2;
          positions[ix] = (rng() - 0.5) * 20;
          positions[ix + 2] = (rng() - 0.5) * 16;
        }
        if (positions[ix] > 10.5) positions[ix] = -10.5;
      }
      snowGeo.attributes.position.needsUpdate = true;

      if (confettiMode) {
        const activeC = Math.max(10, Math.floor(confettiCount * clamp(density, 0, 1)));
        confettiInst.count = activeC;
        for (let i = 0; i < activeC; i++) {
          const ix = i * 3;
          dummy.position.set(positions[ix], positions[ix + 1], positions[ix + 2]);
          dummy.rotation.set(elapsed * 2.1 + driftPhases[i], elapsed * 1.5 + i * 0.3, elapsed * 1.1 + driftPhases[i]);
          dummy.updateMatrix();
          confettiInst.setMatrixAt(i, dummy.matrix);
        }
        confettiInst.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
