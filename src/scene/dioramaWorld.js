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
import {
  buildCottagesAsset,
  buildMarketAsset,
  buildCarouselAsset,
  buildWindmillAsset,
  buildAccordionTreePlazaAsset,
  buildToyTrainAsset,
  addContactAO,
  createMiniBench,
  createLampPost,
  createDetailedFeltPerson,
  createAccordionConeGeo,
} from './architecturalAssets.js';
import {
  buildKidneyPondGlb,
  buildCottagesGlb,
  buildMarketGlb,
  buildCarouselGlb,
  buildToyTrainGlb,
  buildSkatersGlb,
} from './glbDioramaBuilder.js';
import { buildNanoBananaDetails } from './sceneDetails.js';
import { createSteampunkLayer } from './steampunkLayer.js';
import { createConstellationLayer } from './constellationLayer.js';
import { createCandylandLayer } from './candylandLayer.js';
import { createInkwinterLayer } from './inkwinterLayer.js';
import { createAuroraLayer } from './auroraLayer.js';
import { buildPapercraftBackdrop } from './papercraftBackdrop.js';
import {
  STYLE_THEME_IDS,
  computeSteampunkMorphWaves,
  computeConstellationMorphWaves,
  computeCandylandMorphWaves,
  computeInkwinterMorphWaves,
  computeAuroraMorphWaves,
} from './themeRegistry.js';
import { batchStaticGroup, cloneGlbNode } from './glbAssetLoader.js';

/** 书页内安全边界，防止任何雪堆/铁轨/树木超出纸页边缘 */
const SAFE_MAX_X = BOOK_HALF_W - 0.34;
const SAFE_MAX_Z = BOOK_DEPTH * 0.5 - 0.34;

/**
 * 构建完整高精度纸艺微缩世界。
 * @param {ReturnType<import('../textures/craftMaterials.js').createCraftMaterialLibrary>} lib 材质库
 * @param {THREE.Object3D[]} foldLinesOut 折痕蓝图边线集合
 * @param {{ leftPageSurface: THREE.Group, rightPageSurface: THREE.Group, spineCenterGroup: THREE.Group }} anchors 书页铰链锚点
 * @param {Record<string, THREE.Group> | null} [glbAssets=null] Blender 导出的高精 GLB 英雄资产包（圣诞树与风车保留当前风格）
 * @param {Record<string, THREE.Group> | null} [steampunkAssets=null] Blender 导出的蒸汽朋克模块化机械资产包
 */
export function createDioramaWorld(
  lib,
  foldLinesOut,
  anchors,
  glbAssets = null,
  steampunkAssets = null,
  constellationAssets = null,
  candylandAssets = null,
  inkwinterAssets = null,
  auroraAssets = null
) {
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
  if (glbAssets && glbAssets.pond && glbAssets.props) {
    buildKidneyPondGlb(leftTerrain, m, glbAssets, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity);
  } else {
    buildKidneyPond(leftTerrain, m, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity);
  }

  // ==================== Layer 3: 四栋环抱木筋阁楼小屋、市集、木马、风车与松林 ====================
  // 圣诞树与风车按用户要求保留当前程序化风格；其余 4 组核心资产优先加载 Blender 精细建模 GLB
  const cottagesResult =
    glbAssets && glbAssets.cottage
      ? buildCottagesGlb(
          leftArch,
          rightArch,
          m,
          glbAssets,
          foldLinesOut,
          emissiveWindows,
          localLights,
          chimneyTips,
          tagLandmark,
          markEntity,
          markIgnore
        )
      : buildCottagesAsset(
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
  const marketResult =
    glbAssets && glbAssets.market
      ? buildMarketGlb(
          rightArch,
          m,
          glbAssets,
          foldLinesOut,
          emissiveWindows,
          localLights,
          tagLandmark,
          markEntity,
          markIgnore
        )
      : buildMarketAsset(
          rightArch,
          m,
          foldLinesOut,
          emissiveWindows,
          localLights,
          tagLandmark,
          markEntity,
          markIgnore
        );
  const carouselResult =
    glbAssets && glbAssets.carouselWindmill
      ? buildCarouselGlb(leftArch, m, glbAssets, foldLinesOut, tagLandmark, markEntity, markIgnore)
      : buildCarouselAsset(leftArch, m, foldLinesOut, tagLandmark, markEntity, markIgnore);
  const windmillResult = buildWindmillAsset(rightArch, m, foldLinesOut, tagLandmark, markEntity, markIgnore);
  buildPineForest(leftArch, rightArch, m, foldLinesOut, rng, markEntity, markIgnore);
  buildNanoBananaDetails(leftTerrain, rightTerrain, leftArch, rightArch, m, emissiveWindows, markIgnore);

  // ==================== Layer 4: 中央书脊 V-Fold 7 层手风琴圣诞树与左右双半圆广场（保留当前风格） ====================
  const treeResult = buildAccordionTreePlazaAsset(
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

  // 全主题共享：若星空星座资产已在首屏传入则立刻挂载金珠灯带；浏览器端按需加载时通过 attachThemeAssets 延迟挂载
  let globalGarlandsRoot = null;
  let globalGarlandsWaist = null;
  const mountGlobalGarlands = (zodAssetsInput) => {
    if (globalGarlandsRoot || !zodAssetsInput?.treeCelestial || !treeResult?.treeSpinGroup) return;
    globalGarlandsRoot = cloneGlbNode(zodAssetsInput.treeCelestial, 'ZOD_TreeGarlands_Root', true);
    globalGarlandsWaist = globalGarlandsRoot?.getObjectByName('ZOD_Garlands_Waist') || null;
    if (globalGarlandsRoot) {
      markIgnore(globalGarlandsRoot);
      const seenGarlandMat = new Set();
      globalGarlandsRoot.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mn = obj.material.name || '';
        if (mn.includes('Bulb') && !seenGarlandMat.has(obj.material.uuid)) {
          seenGarlandMat.add(obj.material.uuid);
          treeFairyMats.push({ mat: obj.material, phase: 0.7 });
        }
      });
      treeResult.treeSpinGroup.add(globalGarlandsRoot);
    }
  };
  mountGlobalGarlands(constellationAssets);

  // ==================== Layer 5: 复古铜箍蒸汽小火车（动态吸附书页）与摆臂滑冰小人 ====================
  const trainResult =
    glbAssets && glbAssets.train
      ? buildToyTrainGlb(
          fxRoot,
          leftKinetic,
          rightKinetic,
          m,
          glbAssets,
          foldLinesOut,
          trackCurve,
          emissiveWindows,
          localLights,
          tagLandmark,
          markEntity,
          markIgnore,
          EXPLODED_LAYERS
        )
      : buildToyTrainAsset(
          fxRoot,
          leftKinetic,
          rightKinetic,
          m,
          foldLinesOut,
          trackCurve,
          localLights,
          tagLandmark,
          markEntity,
          markIgnore,
          EXPLODED_LAYERS
        );
  const skatersResult =
    glbAssets && glbAssets.pond
      ? buildSkatersGlb(leftKinetic, glbAssets, tagLandmark, markEntity)
      : buildSkaters(leftKinetic, m, tagLandmark, markEntity);

  // ==================== Layer 6: 棉花纸烟、热点光环与柔和飘雪/彩屑 ====================
  const smokeSystem = buildPaperSmoke(fxRoot, m, chimneyTips, trainResult.chimneyAnchor, markIgnore);
  const ringSystem = buildSelectionAndAudioRings(fxRoot, m, markIgnore);
  const snowSystem = buildSnowAndConfetti(fxRoot, rng, lib.softDotMap, markIgnore);

  // ==================== 静态程序化零件批量合批（在主题动态件挂载前执行） ====================
  // 彻底合并铁轨钢轨/石砖步道/雪人/雪橇/冬青/道口牌/黑板/松树/风车静态塔身/左右半圆广场（百余个零碎礼盒与路灯）！
  batchStaticGroup(leftTerrain);
  batchStaticGroup(rightTerrain);
  batchStaticGroup(leftArch);
  batchStaticGroup(rightArch);
  const plazaLeftNode = leftTerrain.getObjectByName('plaza-left');
  if (plazaLeftNode) {
    batchStaticGroup(plazaLeftNode, new Set(), {
      ignoreLandmarkId: true,
      assignLandmarkId: 'tree',
      interactiveMeshesOut: interactiveMeshes,
    });
  }
  const plazaRightNode = rightTerrain.getObjectByName('plaza-right');
  if (plazaRightNode) {
    batchStaticGroup(plazaRightNode, new Set(), {
      ignoreLandmarkId: true,
      assignLandmarkId: 'tree',
      interactiveMeshesOut: interactiveMeshes,
    });
  }
  if (windmillResult?.root) {
    const rotorGroups = windmillResult.root.children.filter((c) => c.type === 'Group');
    // 先把风车旋转叶片内部的 41 根木格栅与帆布就地合批为 3 次 Draw Call，再合批风车静态塔身！
    for (const rg of rotorGroups) {
      batchStaticGroup(rg, new Set(), {
        ignoreLandmarkId: true,
        assignLandmarkId: 'carousel',
        interactiveMeshesOut: interactiveMeshes,
      });
    }
    batchStaticGroup(windmillResult.root, new Set(rotorGroups), {
      ignoreLandmarkId: true,
      assignLandmarkId: 'carousel',
      interactiveMeshesOut: interactiveMeshes,
    });
  }

  // ==================== 风格转换层（支持首屏全量注入或运行时按需懒挂载，显著降低首屏下载与显存压力） ====================
  const makeStubLayer = () => ({ available: false, update() {}, setPrewarmVisible() {} });
  const buildSpLayer = (assets) =>
    assets
      ? createSteampunkLayer({
          spAssets: assets,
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
          paperTrainResult: trainResult,
          trackCurve,
          EXPLODED_LAYERS,
          emissiveWindows,
          localLights,
          glowHaloMap: lib.glowHaloMap,
          markEntity,
          markIgnore,
        })
      : makeStubLayer();
  const buildZodLayer = (assets) =>
    assets
      ? createConstellationLayer({
          zodAssets: assets,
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
          trackCurve,
          EXPLODED_LAYERS,
          glowHaloMap: lib.glowHaloMap,
          bookCoverMat: null,
          markIgnore,
        })
      : makeStubLayer();
  const buildCndLayer = (assets) =>
    assets
      ? createCandylandLayer({
          cndAssets: assets,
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
          glowHaloMap: lib.glowHaloMap,
          markIgnore,
        })
      : makeStubLayer();
  const buildInkLayer = (assets) =>
    assets
      ? createInkwinterLayer({
          inkAssets: assets,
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
          glowHaloMap: lib.glowHaloMap,
          markIgnore,
        })
      : makeStubLayer();
  const buildAurLayer = (assets) =>
    assets
      ? createAuroraLayer({
          aurAssets: assets,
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
          skatersResult,
          matLibMaterials: m,
          trackCurve,
          EXPLODED_LAYERS,
          glowHaloMap: lib.glowHaloMap,
          markIgnore,
        })
      : makeStubLayer();

  let steampunkLayer = buildSpLayer(steampunkAssets);
  let constellationLayer = buildZodLayer(constellationAssets);
  let candylandLayer = buildCndLayer(candylandAssets);
  let inkwinterLayer = buildInkLayer(inkwinterAssets);
  let auroraLayer = buildAurLayer(auroraAssets);

  /** 运行时按需挂载刚下载完成的主题 GLB 资产包（零重复挂载） */
  function attachThemeAssets(themeId, assets) {
    if (!assets) return false;
    if (themeId === 'steampunk' && !steampunkLayer.available) {
      steampunkLayer = buildSpLayer(assets);
      return steampunkLayer.available;
    }
    if (themeId === 'constellation' && !constellationLayer.available) {
      mountGlobalGarlands(assets);
      constellationLayer = buildZodLayer(assets);
      return constellationLayer.available;
    }
    if (themeId === 'candyland' && !candylandLayer.available) {
      candylandLayer = buildCndLayer(assets);
      return candylandLayer.available;
    }
    if (themeId === 'inkwinter' && !inkwinterLayer.available) {
      inkwinterLayer = buildInkLayer(assets);
      return inkwinterLayer.available;
    }
    if (themeId === 'aurora' && !auroraLayer.available) {
      auroraLayer = buildAurLayer(assets);
      return auroraLayer.available;
    }
    return true;
  }

  // 预分配 6 大主题配色常量（基于 skyWeights 做 A->B 直切线性混合，避免每帧分配对象且彻底杜绝非纸艺切换闪回原色）
  const baseBookCoverColor = m.bookCover ? m.bookCover.color.clone() : null;
  const coverPalette = {
    papercraft: baseBookCoverColor ? baseBookCoverColor.clone() : new THREE.Color(0x284e3d),
    steampunk: baseBookCoverColor ? baseBookCoverColor.clone() : new THREE.Color(0x284e3d),
    constellation: new THREE.Color(0x0f1f44),
    candyland: new THREE.Color(0x6b283c),
    inkwinter: new THREE.Color(0x1b2a34),
    aurora: new THREE.Color(0x527592),
  };
  const trimPalette = {
    papercraft: new THREE.Color(0xf5f2ea),
    steampunk: new THREE.Color(0xd8a848),
    constellation: new THREE.Color(0xdab86a),
    candyland: new THREE.Color(0xfff0f4),
    inkwinter: new THREE.Color(0xe0b454),
    aurora: new THREE.Color(0xf0f8ff),
  };
  const treeDarkPalette = {
    papercraft: treeResult?.baseGreenDarkColor ? treeResult.baseGreenDarkColor.clone() : new THREE.Color(0x2d5a45),
    steampunk: treeResult?.baseGreenDarkColor ? treeResult.baseGreenDarkColor.clone() : new THREE.Color(0x2d5a45),
    constellation: new THREE.Color(0x0b4032),
    candyland: new THREE.Color(0x287862),
    inkwinter: new THREE.Color(0x163834),
    aurora: new THREE.Color(0xaed8f4),
  };
  const treeLightPalette = {
    papercraft: treeResult?.baseGreenLightColor ? treeResult.baseGreenLightColor.clone() : new THREE.Color(0x41745c),
    steampunk: treeResult?.baseGreenLightColor ? treeResult.baseGreenLightColor.clone() : new THREE.Color(0x41745c),
    constellation: new THREE.Color(0x145e49),
    candyland: new THREE.Color(0x4ba88d),
    inkwinter: new THREE.Color(0x2d5e56),
    aurora: new THREE.Color(0xe4f6ff),
  };
  const cAuroraEmit = new THREE.Color(0x62bef2);
  const ALL_THEME_KEYS = ['papercraft', 'steampunk', 'constellation', 'candyland', 'inkwinter', 'aurora'];
  const blendColorByWeights = (target, palette, weights) => {
    let sum = 0;
    for (const k of ALL_THEME_KEYS) sum += weights[k] || 0;
    const inv = sum > 1e-5 ? 1 / sum : 1;
    target.setRGB(0, 0, 0);
    for (const k of ALL_THEME_KEYS) {
      const w = (weights[k] || 0) * inv;
      if (w > 1e-5) {
        const c = palette[k];
        target.r += c.r * w;
        target.g += c.g * w;
        target.b += c.b * w;
      }
    }
  };

  // 童话纸艺专属 360° 折纸雪山灯箱世界背景（默认展示，切入其他主题背景时平滑淡出）
  const papercraftSkyFx = buildPapercraftBackdrop(fxRoot, lib.glowHaloMap, markIgnore);

  const state = {
    openAngleDeg: 180,
    explodedAmount: 0,
    targetExplodedAmount: 0,
    themeId: 'papercraft',
    activeStyleId: 'steampunk',
    themeProgress: 0,
    targetThemeProgress: 0,
    steampunkProgress: 0,
    constellationProgress: 0,
    candylandProgress: 0,
    inkwinterProgress: 0,
    auroraProgress: 0,
    /** 独立的 6 主题天空/氛围交叉权重：非纸艺主题直切时直接 A -> B 交叉淡入淡出，绝不中途闪回童话纸艺！ */
    skyWeights: {
      papercraft: 1,
      steampunk: 0,
      constellation: 0,
      candyland: 0,
      inkwinter: 0,
      aurora: 0,
    },
    themeAnimActive: false,
    themeTransitionDur: 3.4,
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

  const STYLE_PROGRESS_KEY = {
    steampunk: 'steampunkProgress',
    constellation: 'constellationProgress',
    candyland: 'candylandProgress',
    inkwinter: 'inkwinterProgress',
    aurora: 'auroraProgress',
  };

  function setTheme(themeId) {
    if (STYLE_THEME_IDS.includes(themeId)) {
      state.themeId = themeId;
      state.activeStyleId = themeId;
      state.targetThemeProgress = 1;
      state.themeAnimActive = true;
      if (themeId === 'steampunk' && steampunkLayer.triggerMorphBurst) steampunkLayer.triggerMorphBurst();
    } else {
      state.themeId = 'papercraft';
      state.targetThemeProgress = 0;
      state.themeAnimActive = true;
      if (steampunkLayer.triggerMorphBurst && state.steampunkProgress > 0.1) steampunkLayer.triggerMorphBurst();
    }
  }

  function setThemeProgress(p, styleId = state.activeStyleId) {
    const v = clamp(p, 0, 1);
    const chosen = STYLE_THEME_IDS.includes(styleId) ? styleId : 'steampunk';
    state.activeStyleId = chosen;
    state.themeProgress = v;
    state.targetThemeProgress = v;
    state.themeAnimActive = false;
    state.themeId = v >= 0.5 ? chosen : 'papercraft';
    for (const id of STYLE_THEME_IDS) {
      state[STYLE_PROGRESS_KEY[id]] = id === chosen ? v : 0;
      state.skyWeights[id] = id === chosen ? v : 0;
    }
    state.skyWeights.papercraft = 1 - v;
  }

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

    // 0. 多风格平滑过渡推进：
    //    - 建筑层：先快速收起非目标旧主题至 <0.12 再展开新主题，杜绝两套建筑中段互穿；
    //    - 天空/氛围层（skyWeights）：直接从当前旧主题平滑交叉淡入目标新主题，绝不中途闪回童话纸艺雪山！
    if (state.themeAnimActive) {
      const step = dt / Math.max(0.5, state.themeTransitionDur);
      const skyStep = dt / 1.45;
      const targetStyle = STYLE_THEME_IDS.includes(state.themeId) ? state.themeId : null;
      const targetSkyId = targetStyle || 'papercraft';
      let maxOtherOut = 0;
      for (const id of STYLE_THEME_IDS) {
        if (id !== targetStyle) {
          maxOtherOut = Math.max(maxOtherOut, state[STYLE_PROGRESS_KEY[id]]);
        }
      }
      let allDone = true;
      for (const id of STYLE_THEME_IDS) {
        const key = STYLE_PROGRESS_KEY[id];
        const targetVal = id === targetStyle ? 1 : 0;
        const cur = state[key];
        if (targetVal === 0 && cur > 0) {
          state[key] = Math.max(0, cur - step * (targetStyle ? 2.6 : 1.0));
        } else if (targetVal === 1 && maxOtherOut < 0.12) {
          state[key] = Math.min(1, cur + step);
        }
        if (Math.abs(state[key] - targetVal) > 1e-4) allDone = false;
      }
      for (const skyId of ['papercraft', ...STYLE_THEME_IDS]) {
        const targetSky = skyId === targetSkyId ? 1 : 0;
        const curSky = state.skyWeights[skyId] ?? 0;
        if (curSky < targetSky) {
          state.skyWeights[skyId] = Math.min(targetSky, curSky + skyStep);
        } else if (curSky > targetSky) {
          state.skyWeights[skyId] = Math.max(targetSky, curSky - skyStep);
        }
        if (Math.abs(state.skyWeights[skyId] - targetSky) > 1e-4) allDone = false;
      }
      state.themeProgress = state[STYLE_PROGRESS_KEY[state.activeStyleId]] ?? 0;
      if (allDone) {
        for (const id of STYLE_THEME_IDS) {
          state[STYLE_PROGRESS_KEY[id]] = id === targetStyle ? 1 : 0;
          state.skyWeights[id] = id === targetStyle ? 1 : 0;
        }
        state.skyWeights.papercraft = targetStyle ? 0 : 1;
        state.themeProgress = targetStyle ? 1 : 0;
        state.themeAnimActive = false;
      }
    }

    // 7. 烟囱/火车蒸汽纸烟、柔和飘雪/剪纸彩屑、热点光环
    smokeSystem.update(dt, isFlatOpen, speedFactor + state.trainBoost);
    snowSystem.update(dt, elapsed, state.snowEnabled && state.openAngleDeg > 90, state.confettiMode, state.snowDensity, state.windSpeed);
    ringSystem.update(elapsed, state.selectedLandmarkId, state.showAudioNodes, trainResult.currentPos, state.explodedAmount);

    // 8. 五大扩展风格转换层（共享纸艺构件由下方统一仲裁，天空使用无闪回直切交叉权重 skyWeights）
    const spP = state.steampunkProgress;
    const zodP = state.constellationProgress;
    const cndP = state.candylandProgress;
    const inkP = state.inkwinterProgress;
    const aurP = state.auroraProgress;
    const sw = state.skyWeights;
    const sharedUpdateArgs = {
      dt,
      elapsed,
      nightFactor,
      speedFactor: speedFactor + state.trainBoost,
      openAngleDeg: state.openAngleDeg,
      explodedAmt: state.explodedAmount,
      trainProgress: state.trainProgress,
      windmillAngle: state.windmillAngle,
    };
    steampunkLayer.update({ progress: spP, skyOpacity: sw.steampunk, ...sharedUpdateArgs });
    constellationLayer.update({ progress: zodP, skyOpacity: sw.constellation, ...sharedUpdateArgs });
    candylandLayer.update({ progress: cndP, skyOpacity: sw.candyland, ...sharedUpdateArgs });
    inkwinterLayer.update({ progress: inkP, skyOpacity: sw.inkwinter, ...sharedUpdateArgs });
    auroraLayer.update({ progress: aurP, skyOpacity: sw.aurora, ...sharedUpdateArgs });

    // 统一仲裁共享纸艺元素（树顶原星 / 原列车 / 原风车 / 原市集木灯柱 / 原小屋屋顶 / 原木马伞顶 / 书封色 / 树冠色）
    const spW = computeSteampunkMorphWaves(spP);
    const zodW = computeConstellationMorphWaves(zodP);
    const cndW = computeCandylandMorphWaves(cndP);
    const inkW = computeInkwinterMorphWaves(inkP);
    const aurW = computeAuroraMorphWaves(aurP);
    const foldShow = state.openAngleDeg > 20;
    // 非纸艺主题直切期间 sw.papercraft 恒为 0，用 paperGate 彻底阻断原纸艺构件在切换中段闪回！
    const paperGate = smoothstep(0.02, 0.28, sw.papercraft);
    papercraftSkyFx.update(state.openAngleDeg > 90 && sw.papercraft > 0.01, sw.papercraft, elapsed, nightFactor);

    if (m.bookCover && baseBookCoverColor) {
      blendColorByWeights(m.bookCover.color, coverPalette, sw);
    }

    if (treeResult?.starGroup) {
      const sWave = Math.min(spW.treeStarOut, zodW.treeStarOut, cndW.treeStarOut, inkW.treeStarOut, aurW.treeStarOut);
      const sOut = Math.min(sWave, paperGate);
      treeResult.starGroup.visible = sOut > 0.02;
      treeResult.starGroup.scale.setScalar(Math.max(0.01, sOut));
    }
    if (treeResult?.topSnowCap) {
      const sWave = Math.min(spW.treeStarOut, zodW.treeStarOut, cndW.treeStarOut, inkW.treeStarOut, aurW.treeStarOut);
      const sOut = Math.min(sWave, paperGate);
      treeResult.topSnowCap.scale.setScalar(lerp(0.65, 1.0, sOut));
    }
    if (globalGarlandsRoot) {
      // 仅在纸艺 / 蒸汽朋克 / 星空星座下展示金珠垂坠灯带；糖果 / 水墨 / 极光自带全树垂饰，平滑收隐避免双层杂乱叠穿
      const garlandKeep = clamp(
        Math.min(
          1 - Math.max(cndW.core, inkW.core, aurW.core) * 1.25,
          smoothstep(0.02, 0.35, sw.papercraft + sw.steampunk + sw.constellation)
        ),
        0,
        1
      );
      globalGarlandsRoot.visible = foldShow && garlandKeep > 0.02;
      globalGarlandsRoot.scale.setScalar(Math.max(0.01, garlandKeep));
    }
    if (globalGarlandsWaist) {
      // 蒸汽朋克态同步收隐第 1、2 层垂坠灯带，避免穿入树腰齿轮画廊与爱迪生提灯
      const wShrink = clamp(1 - spW.core * 1.15, 0, 1);
      const wScale = lerp(0.38, 1.0, wShrink);
      globalGarlandsWaist.visible = spW.core < 0.85;
      globalGarlandsWaist.scale.set(wScale, lerp(0.6, 1.0, wShrink), wScale);
    }
    if (trainResult?.setMorphScale) {
      const tWave = Math.min(spW.trainPaper, zodW.trainPaper, cndW.trainPaper, inkW.trainPaper, aurW.trainPaper);
      trainResult.setMorphScale(Math.min(tWave, paperGate));
    }
    if (windmillResult?.root) {
      const pWave = clamp(1 - Math.max(spW.buildings, zodW.buildings, cndW.buildings, inkW.buildings, aurW.buildings) * 1.25, 0, 1);
      const pOut = Math.min(pWave, paperGate);
      windmillResult.root.visible = foldShow && pOut > 0.02;
      windmillResult.root.scale.setScalar(0.76 * Math.max(0.01, pOut));
    }
    if (marketResult?.woodPoles?.length) {
      const mOut = Math.max(spW.market, zodW.market, cndW.market, inkW.market, aurW.market);
      marketResult.woodPoles.forEach((wp, idx) => {
        const delay = idx * 0.06;
        const localT = clamp((mOut - delay) / Math.max(0.1, 1 - delay), 0, 1);
        const out = Math.min(clamp(1 - localT * 1.35, 0, 1), paperGate);
        wp.visible = out > 0.02;
        wp.scale.set(1, Math.max(0.01, out), 1);
      });
    }
    // 水墨雪韵主题使用完整琉璃飞檐瓦顶替换原纸艺瓦片/积雪/老虎窗，平滑收隐原屋顶外壳杜绝双屋顶穿模
    if (cottagesResult?.cottageNodes?.length) {
      const paperRoofKeep = clamp(1 - inkW.buildings * 1.5, 0, 1);
      const roofVisible = paperRoofKeep > 0.02;
      const roofSy = Math.max(0.01, paperRoofKeep);
      for (const cn of cottagesResult.cottageNodes) {
        if (!cn.paperRoofShells?.length) continue;
        for (const sh of cn.paperRoofShells) {
          sh.visible = roofVisible;
          sh.scale.set(1, roofSy, 1);
        }
      }
    }
    // 星座 / 糖果 / 水墨 / 极光均替换了旋转木马整顶华盖，平滑隐藏原纸艺伞顶/檐板/灯珠，彻底消除双层伞顶穿模
    if (carouselResult?.paperCanopyNodes?.length) {
      const customCanopyAmt = Math.max(zodW.buildings, cndW.buildings, inkW.buildings, aurW.buildings);
      const keepGate = smoothstep(0.02, 0.35, sw.papercraft + sw.steampunk);
      const canopyKeep = Math.min(clamp(1 - customCanopyAmt * 1.45, 0, 1), keepGate);
      const canopyVis = canopyKeep > 0.02;
      const canopyS = Math.max(0.01, canopyKeep);
      for (const node of carouselResult.paperCanopyNodes) {
        node.visible = canopyVis;
        node.scale.setScalar(canopyS);
      }
    }
    if (treeResult?.treeTrimMat) {
      blendColorByWeights(treeResult.treeTrimMat.color, trimPalette, sw);
      const metalMix = clamp(sw.steampunk + sw.constellation + sw.inkwinter + sw.aurora, 0, 1);
      treeResult.treeTrimMat.metalness = lerp(0.0, 0.78, metalMix);
      treeResult.treeTrimMat.roughness = lerp(0.92, 0.22, clamp(metalMix + sw.candyland * 0.55, 0, 1));
    }
    // 主题化圣诞树树冠色（按 skyWeights 连续混合，彻底消除 A->B 切换途中绿树闪回）
    if (treeResult?.treeGreenDarkMat && treeResult?.treeGreenLightMat) {
      blendColorByWeights(treeResult.treeGreenDarkMat.color, treeDarkPalette, sw);
      blendColorByWeights(treeResult.treeGreenLightMat.color, treeLightPalette, sw);
      const roughMix = clamp(sw.constellation + sw.candyland + sw.inkwinter, 0, 1);
      const aurMix = clamp(Math.max(aurW.core, sw.aurora * 0.85), 0, 1);
      treeResult.treeGreenDarkMat.roughness = lerp(lerp(0.92, 0.78, roughMix), 0.08, aurMix);
      treeResult.treeGreenLightMat.roughness = lerp(lerp(0.92, 0.78, roughMix), 0.06, aurMix);
      treeResult.treeGreenDarkMat.metalness = lerp(0.0, 0.24, aurMix);
      treeResult.treeGreenLightMat.metalness = lerp(0.0, 0.20, aurMix);
      treeResult.treeGreenDarkMat.emissive.setHex(0x000000).lerp(cAuroraEmit, aurMix);
      treeResult.treeGreenLightMat.emissive.setHex(0x000000).lerp(cAuroraEmit, aurMix);
      treeResult.treeGreenDarkMat.emissiveIntensity = 0.24 * aurMix;
      treeResult.treeGreenLightMat.emissiveIntensity = 0.26 * aurMix;
      const treeIceTrans = aurMix > 0.05;
      if (treeResult.treeGreenDarkMat.transparent !== treeIceTrans) {
        treeResult.treeGreenDarkMat.transparent = treeIceTrans;
        treeResult.treeGreenDarkMat.needsUpdate = true;
      }
      if (treeResult.treeGreenLightMat.transparent !== treeIceTrans) {
        treeResult.treeGreenLightMat.transparent = treeIceTrans;
        treeResult.treeGreenLightMat.needsUpdate = true;
      }
      treeResult.treeGreenDarkMat.opacity = lerp(1.0, 0.56, aurMix);
      treeResult.treeGreenLightMat.opacity = lerp(1.0, 0.62, aurMix);
    }
  }

  return {
    worldRoot: fxRoot, // 仅全局粒子挂在 scene 下，其余物理构件全部随书壳铰链运动！
    interactiveMeshes,
    emissiveWindows,
    treeFairyMats,
    localLights,
    state,
    get steampunkAvailable() {
      return steampunkLayer.available;
    },
    get constellationAvailable() {
      return constellationLayer.available;
    },
    get candylandAvailable() {
      return candylandLayer.available;
    },
    get inkwinterAvailable() {
      return inkwinterLayer.available;
    },
    get auroraAvailable() {
      return auroraLayer.available;
    },
    attachThemeAssets,
    setTheme,
    setThemeProgress,
    setSteampunkPrewarmVisible: (on) => {
      if (steampunkLayer.setPrewarmVisible) steampunkLayer.setPrewarmVisible(on);
      if (constellationLayer.setPrewarmVisible) constellationLayer.setPrewarmVisible(on);
      if (candylandLayer.setPrewarmVisible) candylandLayer.setPrewarmVisible(on);
      if (inkwinterLayer.setPrewarmVisible) inkwinterLayer.setPrewarmVisible(on);
      if (auroraLayer.setPrewarmVisible) auroraLayer.setPrewarmVisible(on);
    },
    getThemeProgress: () => state.themeProgress,
    getDebugRefs: () => ({
      cottagesResult,
      carouselResult,
      windmillResult,
      marketResult,
      treeResult,
      trainResult,
      trackCurve,
    }),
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

  // 枕木与道砟按左右书页改用 InstancedMesh 合批（172 个独立 Mesh 降至 4 个 Draw Call！）
  const leftMatricesB = [];
  const rightMatricesB = [];
  const leftMatricesS = [];
  const rightMatricesS = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < sleeperCount; i++) {
    const t = i / sleeperCount;
    const pos = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const isLeft = pos.x < -0.02;

    dummy.position.set(pos.x, 0.015, pos.z);
    dummy.lookAt(pos.x + tan.x, 0.015, pos.z + tan.z);
    dummy.updateMatrix();
    (isLeft ? leftMatricesB : rightMatricesB).push(dummy.matrix.clone());

    dummy.position.set(pos.x, 0.036, pos.z);
    dummy.lookAt(pos.x + tan.x, 0.036, pos.z + tan.z);
    dummy.updateMatrix();
    (isLeft ? leftMatricesS : rightMatricesS).push(dummy.matrix.clone());
  }
  const addInstBatch = (parent, geo, mat, matrices, castShadow) => {
    if (matrices.length === 0) return;
    const inst = new THREE.InstancedMesh(geo, mat, matrices.length);
    for (let i = 0; i < matrices.length; i++) inst.setMatrixAt(i, matrices[i]);
    inst.instanceMatrix.needsUpdate = true;
    inst.castShadow = castShadow;
    inst.receiveShadow = true;
    inst.userData.clipIgnore = true;
    parent.add(inst);
  };
  addInstBatch(leftParent, ballastGeo, m.kraft, leftMatricesB, false);
  addInstBatch(rightParent, ballastGeo, m.kraft, rightMatricesB, false);
  addInstBatch(leftParent, sleeperGeo, m.barkDark, leftMatricesS, false);
  addInstBatch(rightParent, sleeperGeo, m.barkDark, rightMatricesS, false);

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

/** Layer 2A: 书页边缘柔和蓬松棉花雪团（已彻底移除后方生硬白色台阶板，建筑直接稳稳落于书页雪地） */
function buildSnowTerrain(leftParent, rightParent, m, rng) {
  // 沿书页四周边缘点缀蓬松棉花团（严格避开建筑底脚与前直道火车包络）
  const leftCottonSpots = [
    [-6.95, 0.9], [-6.85, 2.7], [-6.6, 4.35], [-4.55, 4.82], [-1.35, 4.8],
  ];
  const rightCottonSpots = [
    [6.95, 0.9], [6.85, 2.7], [6.6, 4.35], [4.55, 4.82], [1.35, 4.8],
  ];

  const addCottonCluster = (parent, x, z) => {
    const cluster = new THREE.Group();
    cluster.position.set(x, 0.0, z);
    const n = 2 + Math.floor(rng() * 3);
    for (let i = 0; i < n; i++) {
      const r = 0.16 + rng() * 0.1;
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), m.cotton);
      const sy = 0.48;
      puff.scale.set(1.12, sy, 0.96);
      // 中心高度严格等于竖向半径，保证底面贴合 Y >= 0 绝不穿透书壳背面
      puff.position.set((rng() - 0.5) * 0.34, r * sy + 0.01, (rng() - 0.5) * 0.2);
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

  // 3 处低矮柔和棉花雪堆点缀湖岸边缘（底面严格 >= 0，不阻挡滑冰人）
  const rimMounds = [
    [-1.45, 1.05, 0.34, 0.42],
    [1.48, 0.92, 0.3, 0.38],
    [1.25, -1.08, 0.28, 0.36],
  ];
  for (const [mx, mz, mr, sy] of rimMounds) {
    const mound = new THREE.Mesh(new THREE.IcosahedronGeometry(mr, 2), m.cotton);
    mound.scale.set(1.45, sy, 0.95);
    mound.position.set(mx, mr * sy + 0.08, mz);
    mound.receiveShadow = true;
    pondGroup.add(mound);
  }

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

/** Layer 3E: 严控位置避开铁轨/木屋/风车/木马的雪边手风琴折纸松树群 */
function buildPineForest(leftParent, rightParent, m, foldLinesOut, rng, markEntity, markIgnore) {
  // 严格拉开松树间距（pine-2/3、pine-7/8 净空 >= 0.25m；pine-4/9 避让后排小屋屋檐）
  const coords = [
    [-6.95, -4.4], [-6.9, 1.55], [-6.85, 3.32], [-6.68, 4.52],
    [-0.54, -4.58],
    [6.95, -1.75], [6.85, 1.55], [6.85, 3.32], [6.68, 4.52],
    [0.54, -4.58],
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

/** Layer 6A: 柔化渐隐的棉花纸烟与蒸汽火车烟粒 */
function buildPaperSmoke(parent, m, chimneyTips, trainAnchor, markIgnore) {
  const puffs = [];
  // 降细分至 1（80 面替代 180 面）并精简至 16+16 团，视觉几乎无差且省 70% 烟粒面数
  const geo = new THREE.IcosahedronGeometry(0.15, 1);

  const makePuff = (isTrain) => {
    const puffMat = new THREE.MeshStandardMaterial({
      color: 0xfbf8f3,
      roughness: 0.96,
      metalness: 0.0,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, puffMat);
    markIgnore(mesh);
    mesh.visible = false;
    parent.add(mesh);
    return {
      mesh,
      mat: puffMat,
      isTrain,
      age: 0,
      life: 1.6 + Math.random() * 0.7,
      vel: new THREE.Vector3(),
      active: false,
      driftSeed: Math.random() * Math.PI * 2,
    };
  };
  void m;
  for (let i = 0; i < 16; i++) puffs.push(makePuff(false));
  for (let i = 0; i < 16; i++) puffs.push(makePuff(true));

  const tmpPos = new THREE.Vector3();
  let houseTimer = 0;
  let trainTimer = 0;

  const spawnFrom = (anchor, isTrain, initScale = 0.55) => {
    const puff = puffs.find((p) => p.isTrain === isTrain && !p.active);
    if (!puff || !anchor) return;
    anchor.getWorldPosition(tmpPos);
    puff.active = true;
    puff.age = 0;
    puff.life = isTrain ? 1.55 + Math.random() * 0.5 : 2.4 + Math.random() * 0.85;
    puff.mesh.position.copy(tmpPos);
    puff.mesh.scale.setScalar(initScale);
    puff.mat.opacity = isTrain ? 0.74 : 0.62;
    puff.mesh.visible = true;
    puff.vel.set((Math.random() - 0.5) * 0.16, isTrain ? 0.82 : 0.44, (Math.random() - 0.5) * 0.16);
  };

  return {
    burstTrainSteam() {
      for (let i = 0; i < 6; i++) spawnFrom(trainAnchor, true, 0.78 + i * 0.08);
    },
    update(dt, enabled, trainSpeed) {
      if (enabled) {
        houseTimer += dt;
        if (houseTimer > 0.42 && chimneyTips.length > 0) {
          houseTimer = 0;
          spawnFrom(chimneyTips[Math.floor(Math.random() * chimneyTips.length)], false, 0.46);
        }
        trainTimer += dt * Math.max(0.4, trainSpeed);
        if (trainTimer > 0.19) {
          trainTimer = 0;
          spawnFrom(trainAnchor, true, 0.5);
        }
      }
      for (const p of puffs) {
        if (!p.active) continue;
        p.age += dt;
        const u = p.age / p.life;
        if (u >= 1) {
          p.active = false;
          p.mesh.visible = false;
          p.mat.opacity = 0;
          continue;
        }
        p.mesh.position.addScaledVector(p.vel, dt);
        p.mesh.position.x += Math.sin(p.age * 3.2 + p.driftSeed) * dt * 0.2;
        p.mesh.position.z += Math.cos(p.age * 2.4 + p.driftSeed) * dt * 0.1;
        // 升起时轻柔膨胀并逐渐淡出消散，避免特写镜头下显得过于硕大
        const scale = (p.isTrain ? 0.38 : 0.32) + Math.pow(u, 0.72) * (p.isTrain ? 0.92 : 0.76);
        p.mesh.scale.setScalar(scale);
        const fadeIn = Math.min(1, u / 0.14);
        const fadeOut = Math.pow(Math.max(0, 1 - u), 1.55);
        p.mat.opacity = (p.isTrain ? 0.62 : 0.46) * fadeIn * fadeOut;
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

/** Layer 6C: 双层多尺度冬日柔雪 / 剪纸彩屑（Confetti）切换式粒子系统 */
function buildSnowAndConfetti(parent, rng, softDotMap, markIgnore) {
  const MAX_COUNT = 680;
  const FINE_COUNT = 460;
  const positions = new Float32Array(MAX_COUNT * 3);
  const speeds = new Float32Array(MAX_COUNT);
  const driftPhases = new Float32Array(MAX_COUNT);

  for (let i = 0; i < MAX_COUNT; i++) {
    positions[i * 3] = (rng() - 0.5) * 20;
    positions[i * 3 + 1] = 0.2 + rng() * 11.5;
    positions[i * 3 + 2] = (rng() - 0.5) * 16;
    speeds[i] = 0.65 + rng() * 1.1;
    driftPhases[i] = rng() * Math.PI * 2;
  }

  // 细雪层营造空气纵深感，避免特写镜头下统一大小白球带来的波点噪感
  const snowFineGeo = new THREE.BufferGeometry();
  snowFineGeo.setAttribute('position', new THREE.BufferAttribute(positions.subarray(0, FINE_COUNT * 3), 3));
  const snowFineMat = new THREE.PointsMaterial({
    color: 0xf4f8fc,
    map: softDotMap,
    size: 0.12,
    transparent: true,
    opacity: 0.72,
    alphaTest: 0.03,
    depthWrite: false,
  });
  const snowFinePoints = new THREE.Points(snowFineGeo, snowFineMat);
  markIgnore(snowFinePoints);
  parent.add(snowFinePoints);

  // 轻盈前景柔雪层
  const snowSoftGeo = new THREE.BufferGeometry();
  snowSoftGeo.setAttribute('position', new THREE.BufferAttribute(positions.subarray(FINE_COUNT * 3), 3));
  const snowSoftMat = new THREE.PointsMaterial({
    color: 0xffffff,
    map: softDotMap,
    size: 0.2,
    transparent: true,
    opacity: 0.54,
    alphaTest: 0.03,
    depthWrite: false,
  });
  const snowSoftPoints = new THREE.Points(snowSoftGeo, snowSoftMat);
  markIgnore(snowSoftPoints);
  parent.add(snowSoftPoints);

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
      const showSnow = enabled && !confettiMode;
      snowFinePoints.visible = showSnow;
      snowSoftPoints.visible = showSnow;
      confettiInst.visible = enabled && confettiMode;
      if (!enabled) return;

      const clampedDensity = clamp(density, 0, 1);
      const activeTotal = confettiMode
        ? Math.max(10, Math.floor(confettiCount * clampedDensity))
        : Math.max(10, Math.floor(MAX_COUNT * clampedDensity));

      for (let i = 0; i < activeTotal; i++) {
        const ix = i * 3;
        positions[ix + 1] -= dt * speeds[i] * 0.88;
        positions[ix] += Math.sin(elapsed * 0.8 + driftPhases[i]) * dt * 0.32 + dt * windSpeed * 1.35;
        if (positions[ix + 1] < 0.1) {
          positions[ix + 1] = 11.2;
          positions[ix] = (rng() - 0.5) * 20;
          positions[ix + 2] = (rng() - 0.5) * 16;
        }
        if (positions[ix] > 10.5) positions[ix] = -10.5;
      }

      if (confettiMode) {
        confettiInst.count = activeTotal;
        for (let i = 0; i < activeTotal; i++) {
          const ix = i * 3;
          dummy.position.set(positions[ix], positions[ix + 1], positions[ix + 2]);
          dummy.rotation.set(elapsed * 2.1 + driftPhases[i], elapsed * 1.5 + i * 0.3, elapsed * 1.1 + driftPhases[i]);
          dummy.updateMatrix();
          confettiInst.setMatrixAt(i, dummy.matrix);
        }
        confettiInst.instanceMatrix.needsUpdate = true;
      } else {
        const activeFine = Math.min(FINE_COUNT, Math.max(6, Math.floor(FINE_COUNT * clampedDensity)));
        const activeSoft = Math.min(MAX_COUNT - FINE_COUNT, Math.max(4, Math.floor((MAX_COUNT - FINE_COUNT) * clampedDensity)));
        snowFineGeo.setDrawRange(0, activeFine);
        snowSoftGeo.setDrawRange(0, activeSoft);
        snowFineGeo.attributes.position.needsUpdate = true;
        snowSoftGeo.attributes.position.needsUpdate = true;
      }
    },
  };
}
