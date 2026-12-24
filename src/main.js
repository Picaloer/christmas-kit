/**
 * 模块职责：应用总入口与帧循环调度器（装配层）。
 * 负责创建 WebGLRenderer、OrbitControls、立体书场景、光照时间线、移轴后处理、空间音频与 UI 事件绑定。
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { createCraftMaterialLibrary } from './textures/craftMaterials.js';
import { createBookAndDesk, BOOK_HALF_W, BOOK_DEPTH } from './scene/bookAndDesk.js';
import { createDioramaWorld } from './scene/dioramaWorld.js';
import {
  loadHeroGlbAssets,
  loadSteampunkGlbAssets,
  loadConstellationGlbAssets,
  loadCandylandGlbAssets,
  loadInkwinterGlbAssets,
  loadAuroraGlbAssets,
  batchStaticGroup,
} from './scene/glbAssetLoader.js';
import { SCENE_THEMES, getMorphPhaseLabel } from './scene/themeRegistry.js';
import { createLightingAndTime } from './scene/lightingAndTime.js';
import { createPostFX } from './scene/postfx.js';
import { createSoundscapeEngine } from './audio/soundscape.js';
import { scanClippingFrame, createClippingVisualizer } from './debug/clippingKit.js';
import { LANDMARKS, EXPLODED_LAYERS } from './data/landmarks.js';
import { clamp, easeInOutCubic, lerp } from './utils/math.js';
import { logger } from './utils/logger.js';
import { buildAppUI } from './ui/controller.js';
import { icon } from './ui/icons.js';

// 相机距离边界与 UI 1.0x~10.0x 缩放倍率映射基准（令默认全景 ≈ 1.4x，不截断爆炸视图退镜）
const CAM_MAX_DIST = 34.0;
const CAM_MIN_DIST = 4.6;
const ZOOM_BASE_DIST = 24.0;
// 正面微俯对称主视角（严格对齐封面设计总稿 V2.1）
const DEFAULT_CAM_POS = new THREE.Vector3(0.4, 11.4, 21.8);
const DEFAULT_TARGET = new THREE.Vector3(0, 1.35, 0.25);
const EXPLODED_CAM_POS = new THREE.Vector3(2.8, 15.2, 26.8);
const EXPLODED_TARGET = new THREE.Vector3(0, 2.9, 0.0);

async function bootstrap() {
  const rootEl = document.getElementById('app');
  if (!rootEl) return;

  const ui = buildAppUI(rootEl);
  const { el } = ui;

  // 1. 设备分级与 WebGL 渲染器初始化（桌面端高清晰度 + 柔阴影 + AgX；移动端保持轻量防黑屏）
  const isMobileDevice =
    /Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent || '') ||
    Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const maxDpr = isMobileDevice ? 1.0 : 1.75;
  const renderer = new THREE.WebGLRenderer({
    canvas: el.canvas,
    antialias: true,
    powerPreference: 'default',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isMobileDevice ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  // 按需/节流刷新阴影贴图，避免静态建筑每帧全量重绘阴影导致核显严重掉帧
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // 2. 创建 3D 场景、兜底环境反射与透视相机（离线 Cycles 棚拍 HDRI 加载成功后平滑替换）
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const warmTopPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.MeshBasicMaterial({ color: 0xffd996, side: THREE.DoubleSide })
  );
  warmTopPanel.position.set(0, 12, 6);
  warmTopPanel.lookAt(0, 0, 0);
  const warmSidePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 10),
    new THREE.MeshBasicMaterial({ color: 0xffb95c, side: THREE.DoubleSide })
  );
  warmSidePanel.position.set(12, 5, 4);
  warmSidePanel.lookAt(0, 0, 0);
  const coolRimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 12),
    new THREE.MeshBasicMaterial({ color: 0x345582, side: THREE.DoubleSide })
  );
  coolRimPanel.position.set(-12, 6, -6);
  coolRimPanel.lookAt(0, 0, 0);
  envScene.add(warmTopPanel, warmSidePanel, coolRimPanel);
  const fallbackEnvRT = pmrem.fromScene(envScene, 0.04);
  // 星座专属纯净中性冷暖棚拍反射（零琥珀偏色，确保深孔雀青金带、祖母绿树冠与香槟金星芒显色纯净）
  const zodEnvScene = new THREE.Scene();
  zodEnvScene.background = new THREE.Color(0x0c1426);
  const zodKeyBox = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 14),
    new THREE.MeshBasicMaterial({ color: 0xfffaf2, side: THREE.DoubleSide })
  );
  zodKeyBox.position.set(10, 11, 10);
  zodKeyBox.lookAt(0, 0, 0);
  const zodTopBox = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshBasicMaterial({ color: 0xa2bfff, side: THREE.DoubleSide })
  );
  zodTopBox.position.set(0, 14, 0);
  zodTopBox.lookAt(0, 0, 0);
  const zodRimBox = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 12),
    new THREE.MeshBasicMaterial({ color: 0x7a92ff, side: THREE.DoubleSide })
  );
  zodRimBox.position.set(-12, 7, -8);
  zodRimBox.lookAt(0, 0, 0);
  const zodFillBox = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe4be, side: THREE.DoubleSide })
  );
  zodFillBox.position.set(12, 3, -4);
  zodFillBox.lookAt(0, 0, 0);
  zodEnvScene.add(zodKeyBox, zodTopBox, zodRimBox, zodFillBox);
  const zodEnvRT = pmrem.fromScene(zodEnvScene, 0.035);
  scene.environment = fallbackEnvRT.texture;
  scene.environmentIntensity = 0.26;
  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.5, 85);
  camera.position.copy(DEFAULT_CAM_POS);

  // 3. 轨道控制器（严格限制俯仰角与目标边界，防止视角穿入桌面下方）
  const controls = new OrbitControls(camera, el.canvas);
  controls.target.copy(DEFAULT_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = CAM_MIN_DIST;
  controls.maxDistance = CAM_MAX_DIST;
  controls.minPolarAngle = THREE.MathUtils.degToRad(15); // 最高仰角 75°
  controls.maxPolarAngle = THREE.MathUtils.degToRad(70); // 最低仰角 20°
  controls.autoRotateSpeed = 0.85;
  controls.update();

  // 4. 构建手作材质库、工作台立体书、异步加载 Blender 高精 GLB 英雄资产、构建微缩世界与后处理管线
  const foldLines = [];
  const matLib = createCraftMaterialLibrary();
  const book = createBookAndDesk(matLib, foldLines);
  const maxAniso = isMobileDevice ? 2 : Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
  const loadStudioEnv = async () => {
    if (window.location.protocol === 'file:') return null;
    try {
      const hdrTex = await new RGBELoader().loadAsync('./assets/env/victorian_studio.hdr?v=23');
      hdrTex.mapping = THREE.EquirectangularReflectionMapping;
      const studioRT = pmrem.fromEquirectangular(hdrTex);
      hdrTex.dispose();
      return studioRT;
    } catch (err) {
      logger.warn('棚拍 HDRI 加载失败，继续使用程序化环境反射', { error: err?.message || String(err) });
      return null;
    }
  };
  const [glbAssets, steampunkAssets, constellationAssets, candylandAssets, inkwinterAssets, auroraAssets, studioEnvRT] = await Promise.all([
    loadHeroGlbAssets('./assets/models/', maxAniso),
    loadSteampunkGlbAssets('./assets/models/', maxAniso),
    loadConstellationGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    loadCandylandGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    loadInkwinterGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    loadAuroraGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    loadStudioEnv(),
  ]);
  const activeDefaultEnv = studioEnvRT ? studioEnvRT.texture : fallbackEnvRT.texture;
  if (studioEnvRT) {
    scene.environment = studioEnvRT.texture;
    fallbackEnvRT.dispose();
  }
  pmrem.dispose();
  const syncThemeEnv = (zodP, cndP = 0, inkP = 0, aurP = 0) => {
    // 星空星座、糖果姜饼、水墨雪韵、极光冰宫使用纯净中性棚拍反射，确保冰晶铂银与奶油糖霜零琥珀偏色
    const useNeutral = Math.max(zodP, cndP, inkP, aurP) >= 0.35;
    const nextEnv = useNeutral ? zodEnvRT.texture : activeDefaultEnv;
    if (scene.environment !== nextEnv) scene.environment = nextEnv;
  };
  const world = createDioramaWorld(
    matLib,
    foldLines,
    {
      leftPageSurface: book.leftPageSurface,
      rightPageSurface: book.rightPageSurface,
      spineCenterGroup: book.spineCenterGroup,
    },
    glbAssets,
    steampunkAssets,
    constellationAssets,
    candylandAssets,
    inkwinterAssets,
    auroraAssets
  );
  const lighting = createLightingAndTime(scene, matLib.softDotMap, { isMobile: isMobileDevice });
  const postfx = createPostFX(renderer, scene, camera);
  const audio = createSoundscapeEngine();

  scene.add(book.deskGroup);
  scene.add(book.bookRoot);
  scene.add(world.worldRoot);
  // 合并桌面静态道具（剪刀/蜡笔/雪花/铅笔/毛线球/碎纸片），压低桌面 Draw Call
  batchStaticGroup(book.deskGroup);

  // 默认关闭移轴模糊（保留面板滑块按需开启），白昼直出主渲染器大幅提升核显帧率
  postfx.setTiltShift(0.0);

  // 挂载浏览器端穿模调试器（URL 带 ?clipping=1 或控制台调用 window.__clippingKit.run()）
  const clipViz = createClippingVisualizer(scene);
  const runLiveClippingCheck = (highlight = true) => {
    const hits = scanClippingFrame({
      bookRoot: book.bookRoot,
      leftPageSurface: book.leftPageSurface,
      rightPageSurface: book.rightPageSurface,
      spineCenterGroup: book.spineCenterGroup,
      fxRoot: world.worldRoot,
      bookAngleDeg: bookAngle,
      bookHalfW: BOOK_HALF_W,
      bookDepth: BOOK_DEPTH,
      camera,
      label: `live angle=${bookAngle.toFixed(1)}`,
    });
    const visibleHits = hits.filter((h) => h.visibleInCamera);
    if (highlight) clipViz.show(visibleHits);
    return { total: hits.length, visible: visibleHits.length, findings: visibleHits };
  };
  window.__clippingKit = {
    run: () => runLiveClippingCheck(false),
    highlight: () => runLiveClippingCheck(true),
    clear: () => clipViz.clear(),
  };

  // WebGL 上下文丢失/恢复保护：防止核显驱动超时后无提示黑屏
  let isContextLost = false;
  el.canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    isContextLost = true;
    logger.warn('WebGL 上下文丢失，等待浏览器恢复');
    ui.showToast('图形渲染上下文暂时丢失，正在尝试恢复…');
  });
  el.canvas.addEventListener('webglcontextrestored', () => {
    isContextLost = false;
    logger.info('WebGL 上下文已恢复，重新编译着色器');
    renderer.compile(scene, camera);
    ui.showToast('画面已恢复');
  });

  // 只读性能遥测调试入口：window.__perfStats()
  window.__perfStats = () => ({
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    programs: renderer.info.programs ? renderer.info.programs.length : 0,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    contextLost: isContextLost,
  });

  // 5. 核心运行时状态（支持可选 URL 直达参数 ?theme=<id>&hour=<6..24>）
  const urlParams = new URLSearchParams(window.location.search);
  const urlHour = Number(urlParams.get('hour'));
  const urlTheme = (urlParams.get('theme') || '').trim().toLowerCase();
  const validInitTheme = SCENE_THEMES.some((t) => t.id === urlTheme) ? urlTheme : '';
  let currentHour = Number.isFinite(urlHour) && urlHour >= 6 && urlHour <= 24 ? urlHour : 14.2;
  let bookAngle = validInitTheme ? 180 : 52; // 默认开场从 52° 利落展开至 180°；直达主题时直接平展就绪
  let bookAnim = validInitTheme
    ? { active: false, from: 180, to: 180, t: 1, dur: 1.45 }
    : { active: true, from: 52, to: 180, t: 0, dur: 1.45 };
  let camAnim = null;
  let selectedId = null;
  let blueprintVisible = false;
  let tourActive = false;
  let tourAuto = true;
  let tourIndex = 0;
  let tourTimer = 0;
  let pointerDownPos = { x: 0, y: 0 };

  if (validInitTheme && validInitTheme !== 'papercraft') {
    world.setThemeProgress(1.0, validInitTheme);
    syncThemeEnv(
      world.state.constellationProgress,
      world.state.candylandProgress,
      world.state.inkwinterProgress,
      world.state.auroraProgress
    );
  }
  let nightFactor = lighting.applyHour(
    currentHour,
    world,
    world.state.steampunkProgress,
    world.state.constellationProgress,
    world.state.candylandProgress,
    world.state.inkwinterProgress,
    world.state.auroraProgress
  );
  if (validInitTheme && validInitTheme !== 'papercraft') {
    renderer.toneMappingExposure = 1.06;
  }
  let currentKin = book.updateOpenAngle(bookAngle);
  world.state.openAngleDeg = bookAngle;
  // 预热编译全部着色器（含全部 5 套主题材质），消除首次切换时的同步编译卡顿
  world.setSteampunkPrewarmVisible(true);
  renderer.compile(scene, camera);
  world.setSteampunkPrewarmVisible(false);
  ui.syncTimeUI(currentHour);
  ui.syncBookUI(180);
  ui.syncThemeUI(
    world.state.themeProgress,
    getMorphPhaseLabel(world.state.themeProgress, world.state.activeStyleId),
    world.state.themeId
  );

  /** 将相机距离线性换算为 1.0x~10.0x 缩放倍率 */
  function getZoomFactor() {
    const dist = camera.position.distanceTo(controls.target);
    const t = clamp((ZOOM_BASE_DIST - dist) / (ZOOM_BASE_DIST - CAM_MIN_DIST), 0, 1);
    return 1 + t * 9;
  }

  /** 将 1.0x~10.0x 缩放倍率反向换算为目标相机距离 */
  function setZoomFactor(factor) {
    const f = clamp(factor, 1, 10);
    const t = (f - 1) / 9;
    const dist = lerp(ZOOM_BASE_DIST, CAM_MIN_DIST, t);
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
    camera.position.copy(controls.target).addScaledVector(dir, dist);
    controls.update();
  }

  /** 平滑飞行相机至目标位置与注视点 */
  function flyTo(posArr, targetArr, dur = 1.05) {
    camAnim = {
      fromPos: camera.position.clone(),
      toPos: new THREE.Vector3(...posArr),
      fromTarget: controls.target.clone(),
      toTarget: new THREE.Vector3(...targetArr),
      t: 0,
      dur,
    };
  }

  /** 播放立体书开合补间动画 */
  function animateBookTo(targetDeg, dur = 1.65) {
    bookAnim = {
      active: true,
      from: bookAngle,
      to: clamp(targetDeg, 0, 180),
      t: 0,
      dur,
    };
    audio.playPaperRustle();
    logger.info('播放立体书折叠动画', { fromDeg: bookAngle, toDeg: targetDeg });
  }

  /** 选中并聚焦某个地标，展开反向停靠的折纸故事卡 */
  function selectLandmark(id, options = {}) {
    const lm = LANDMARKS.find((l) => l.id === id);
    if (!lm) return;

    // 若书仍合拢，自动先展开立体书
    if (bookAngle < 150) {
      animateBookTo(180, 1.35);
    }

    selectedId = id;
    world.state.selectedLandmarkId = id;
    const focusTarget =
      id === 'train'
        ? [world.getTrainPosition().x, 0.75, world.getTrainPosition().z]
        : [lm.target[0], lm.target[1] + world.getExplodedOffset(id === 'tree' ? 'tree' : id === 'pond' ? 'terrain' : 'arch'), lm.target[2]];

    if (!options.skipFly) {
      const camPos =
        id === 'train'
          ? [focusTarget[0] - 4.2, 3.8, focusTarget[2] + 5.2]
          : lm.cameraPos;
      flyTo(camPos, focusTarget, 1.0);
    }

    // 计算该地标在当前视图的目标屏幕 X 位置以决定卡片靠左或靠右
    const proj = new THREE.Vector3(...lm.hotspotPos).project(camera);
    const screenNormX = (proj.x + 1) * 0.5;
    ui.openStoryCard(lm, screenNormX);
    audio.playPaperRustle();

    el.landmarkButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.landmark === id));
    el.modeBadge.textContent = `聚焦 · ${lm.shortName}`;
    logger.info('选中地标并展开故事卡', { landmarkId: id });
  }

  /** 取消地标选中并收起故事卡 */
  function clearSelection() {
    selectedId = null;
    world.state.selectedLandmarkId = null;
    ui.openStoryCard(null, 0);
    el.landmarkButtons.forEach((b) => b.classList.remove('is-active'));
    if (!tourActive) {
      el.modeBadge.textContent = world.state.targetExplodedAmount > 0.05 ? '分层拆解中' : '自由环绕';
    }
  }

  /** 回到全景默认机位 */
  function resetOverview() {
    clearSelection();
    exitTour();
    flyTo(DEFAULT_CAM_POS.toArray(), DEFAULT_TARGET.toArray(), 1.05);
    if (bookAngle < 170) animateBookTo(180, 1.5);
    ui.setDrawer('none', false);
    logger.info('复位至全景视角');
  }

  /** 纸艺漫游模式控制 */
  function startTour() {
    tourActive = true;
    tourAuto = true;
    tourTimer = 0;
    el.tourBar.hidden = false;
    el.btnTourPlay.innerHTML = icon('pause');
    el.modeBadge.textContent = '纸艺漫游中';
    goTourStep(0);
    ui.setDrawer('none', false);
  }

  function exitTour() {
    tourActive = false;
    el.tourBar.hidden = true;
    el.modeBadge.textContent = world.state.targetExplodedAmount > 0.05 ? '分层拆解中' : '自由环绕';
  }

  function goTourStep(index) {
    tourIndex = ((index % LANDMARKS.length) + LANDMARKS.length) % LANDMARKS.length;
    tourTimer = 0;
    const lm = LANDMARKS[tourIndex];
    el.tourStatus.textContent = `${lm.code} / 0${LANDMARKS.length} · ${lm.name}`;
    selectLandmark(lm.id);
  }

  /** 统一同步当前 6 主题的光照、环境贴图与曝光参数（改用无闪回 skyWeights 驱动氛围，非纸艺直切不闪纸艺光） */
  function syncThemeLighting() {
    const sw = world.state.skyWeights;
    const sp = sw.steampunk;
    const zod = sw.constellation;
    const cnd = sw.candyland;
    const ink = sw.inkwinter;
    const aur = sw.aurora;
    syncThemeEnv(zod, cnd, ink, aur);
    nightFactor = lighting.applyHour(currentHour, world, sp, zod, cnd, ink, aur);
    renderer.toneMappingExposure = lerp(0.94, 1.06, Math.max(sp, zod, cnd, ink, aur));
    postfx.setBloomForNight(nightFactor);
  }

  /** 设置昼夜时间线并更新光照与暖光辉光强度 */
  function setHour(hour) {
    currentHour = clamp(hour, 6, 24);
    syncThemeLighting();
    ui.syncTimeUI(currentHour);
  }
  postfx.setBloomForNight(nightFactor);

  /** 触发场景风格平滑过渡（童话纸艺 ↔ 蒸汽朋克 ↔ 星空星座 ↔ 糖果姜饼 ↔ 水墨雪韵 ↔ 极光冰宫） */
  function switchTheme(themeId) {
    const availMap = {
      steampunk: world.steampunkAvailable,
      constellation: world.constellationAvailable,
      candyland: world.candylandAvailable,
      inkwinter: world.inkwinterAvailable,
      aurora: world.auroraAvailable,
    };
    if (themeId !== 'papercraft' && !availMap[themeId]) {
      ui.showToast('该主题模型包未加载（请通过本地 HTTP 服务打开）');
      return;
    }
    if (bookAngle < 150) animateBookTo(180, 1.35);
    world.setTheme(themeId);
    ui.syncThemeUI(world.state.themeProgress, null, themeId, true);
    if (themeId === 'constellation') {
      audio.playCelestialMorph(true);
      ui.showToast('正在点亮十二宫星盘与银河，过渡至星空星座奇境…');
    } else if (themeId === 'steampunk') {
      audio.playClockworkMorph(true);
      ui.showToast('正在启动发条机械，过渡至蒸汽朋克场景…');
    } else if (themeId === 'candyland') {
      audio.playCandyMorph(true);
      ui.showToast('正在凝结奶油糖霜与棒棒糖，过渡至糖果姜饼仙境…');
    } else if (themeId === 'inkwinter') {
      audio.playInkWinterMorph(true);
      ui.showToast('正在铺展宣纸山水与红灯笼，过渡至水墨雪韵冬景…');
    } else if (themeId === 'aurora') {
      audio.playAuroraMorph(true);
      ui.showToast('正在凝结水晶冰宫与北极极光，过渡至极光水晶冰宫…');
    } else {
      audio.playCelestialMorph(false);
      ui.showToast('正在收起主题机关，还原童话纸艺圣诞…');
    }
    logger.info('触发场景风格过渡', { themeId });
  }

  function cycleNextTheme() {
    const avail = SCENE_THEMES.map((t) => t.id).filter(
      (id) =>
        id === 'papercraft' ||
        (id === 'steampunk' && world.steampunkAvailable) ||
        (id === 'constellation' && world.constellationAvailable) ||
        (id === 'candyland' && world.candylandAvailable) ||
        (id === 'inkwinter' && world.inkwinterAvailable) ||
        (id === 'aurora' && world.auroraAvailable)
    );
    const idx = avail.indexOf(world.state.themeId);
    const nextId = avail[(idx + 1) % avail.length];
    switchTheme(nextId);
  }

  /** 触发地标专属机关与音效 */
  function triggerLandmarkAction(id) {
    const lm = LANDMARKS.find((l) => l.id === id);
    if (!lm) return;
    const msg = world.triggerAction(lm.actionKind);
    ui.showToast(msg);
    if (lm.actionKind === 'train-whistle') {
      audio.playTrainWhistle();
    } else if (lm.actionKind === 'tree-music') {
      audio.playMusicChord();
    } else if (lm.actionKind === 'market-cheer' || lm.actionKind === 'pond-twirl') {
      audio.playBellBurst();
    } else {
      audio.playPaperRustle();
    }
    logger.info('触发地标互动机关', { landmarkId: id, action: lm.actionKind });
  }

  // ==================== 6. UI 与手势事件绑定 ====================

  // 窄屏抽屉开关
  el.btnLeftDrawer.addEventListener('click', () => ui.setDrawer('left', true));
  el.btnRightDrawer.addEventListener('click', () => ui.setDrawer('right', true));
  el.btnCloseLeft.addEventListener('click', () => ui.setDrawer('left', false));
  el.btnCloseRight.addEventListener('click', () => ui.setDrawer('right', false));
  el.drawerBackdrop.addEventListener('click', () => ui.setDrawer('none', false));

  // 顶栏快捷按钮
  el.btnToggleTheme.addEventListener('click', cycleNextTheme);
  el.themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchTheme(btn.dataset.themeBtn));
  });
  el.sliderThemeMorph.addEventListener('input', (e) => {
    const p = Number(e.target.value) / 100;
    const styleId = world.state.activeStyleId || 'steampunk';
    const availMap = {
      steampunk: world.steampunkAvailable,
      constellation: world.constellationAvailable,
      candyland: world.candylandAvailable,
      inkwinter: world.inkwinterAvailable,
      aurora: world.auroraAvailable,
    };
    if (!availMap[styleId] && p > 0) return;
    world.setThemeProgress(p, styleId);
    syncThemeLighting();
    ui.syncThemeUI(p, getMorphPhaseLabel(p, styleId), world.state.themeId);
  });
  el.btnToggleBook.addEventListener('click', () => {
    const next = bookAngle < 90 ? 180 : 0;
    animateBookTo(next, 1.55);
    if (next === 0) clearSelection();
  });

  el.btnToggleDayNight.addEventListener('click', () => {
    const target = currentHour >= 19 ? 13.5 : 22.0;
    setHour(target);
    logger.info('一键切换昼夜', { hour: target });
  });

  el.btnToggleAudio.addEventListener('click', async () => {
    const on = await audio.toggle();
    ui.syncAudioUI(on);
    ui.showToast(on ? '已开启空间八音盒与冬日音景' : '已静音空间音景');
  });

  el.btnHelp.addEventListener('click', () => {
    el.helpModal.hidden = false;
  });
  el.btnHelpClose.addEventListener('click', () => {
    el.helpModal.hidden = true;
  });
  el.helpModal.addEventListener('click', (e) => {
    if (e.target === el.helpModal) el.helpModal.hidden = true;
  });

  // 左侧主导航 4 大模式
  el.navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      el.navButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const mode = btn.dataset.nav;
      if (mode === 'overview') {
        resetOverview();
      } else if (mode === 'tour') {
        startTour();
      } else if (mode === 'sounds') {
        world.state.showAudioNodes = true;
        el.chkAudioNodes.checked = true;
        audio.toggle(true).then((on) => ui.syncAudioUI(on));
        el.sectionAudio.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ui.setDrawer('right', true);
        ui.showToast('已激活 3D 空间音源脉冲光圈');
      } else if (mode === 'weather') {
        world.state.snowEnabled = true;
        world.state.confettiMode = !world.state.confettiMode;
        el.chkSnow.checked = true;
        el.chkConfetti.checked = world.state.confettiMode;
        el.sectionWeather.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ui.showToast(world.state.confettiMode ? '已切换为剪纸彩屑氛围' : '已切换为冬日绒雪氛围');
      }
    });
  });

  // 左侧地标速览清单
  el.landmarkButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLandmark(btn.dataset.landmark);
      ui.setDrawer('none', false);
    });
  });

  // 纸艺漫游步进栏
  el.btnTourPrev.addEventListener('click', () => goTourStep(tourIndex - 1));
  el.btnTourNext.addEventListener('click', () => goTourStep(tourIndex + 1));
  el.btnTourExit.addEventListener('click', () => {
    exitTour();
    clearSelection();
  });
  el.btnTourPlay.addEventListener('click', () => {
    tourAuto = !tourAuto;
    el.btnTourPlay.innerHTML = icon(tourAuto ? 'pause' : 'play');
  });

  // 折纸故事卡交互
  el.btnCardClose.addEventListener('click', clearSelection);
  el.btnCardAction.addEventListener('click', () => {
    if (selectedId) triggerLandmarkAction(selectedId);
  });
  el.btnCardSound.addEventListener('click', async () => {
    if (!audio.state.enabled) {
      const on = await audio.toggle(true);
      ui.syncAudioUI(on);
    }
    if (selectedId === 'train') audio.playTrainWhistle();
    else if (selectedId === 'tree') audio.playMusicChord();
    else audio.playBellBurst();
  });

  // 视口 HUD 微控件
  el.btnCompass.addEventListener('click', () => {
    const dist = camera.position.distanceTo(controls.target);
    const polar = controls.getPolarAngle();
    const target = controls.target.clone();
    const pos = [
      target.x,
      target.y + Math.cos(polar) * dist,
      target.z + Math.sin(polar) * dist,
    ];
    flyTo(pos, target.toArray(), 0.75);
  });
  el.btnZoomIn.addEventListener('click', () => setZoomFactor(getZoomFactor() + 1.0));
  el.btnZoomOut.addEventListener('click', () => setZoomFactor(getZoomFactor() - 1.0));
  el.btnResetView.addEventListener('click', resetOverview);

  // 底部 3D 视口控制器与童话昼夜轴
  el.btnAutoOrbit.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    el.btnAutoOrbit.setAttribute('aria-pressed', String(controls.autoRotate));
    el.btnAutoOrbit.classList.toggle('is-active', controls.autoRotate);
  });
  el.btnReplayOpen.addEventListener('click', () => {
    clearSelection();
    bookAngle = 0;
    book.updateOpenAngle(0);
    world.state.openAngleDeg = 0;
    animateBookTo(180, 2.0);
  });
  el.btnDockHome.addEventListener('click', resetOverview);
  const toggleBlueprint = (next) => {
    blueprintVisible = next !== undefined ? next : !blueprintVisible;
    world.setFoldBlueprintVisible(blueprintVisible);
    el.chkBlueprint.checked = blueprintVisible;
    el.btnDockBlueprint.setAttribute('aria-pressed', String(blueprintVisible));
    el.btnDockBlueprint.classList.toggle('is-active', blueprintVisible);
    logger.info('切换折痕裁切蓝图', { visible: blueprintVisible });
  };
  el.btnDockBlueprint.addEventListener('click', () => toggleBlueprint());
  el.chkBlueprint.addEventListener('change', (e) => toggleBlueprint(e.target.checked));

  el.sliderTime.addEventListener('input', (e) => setHour(Number(e.target.value)));
  el.timeMarks.forEach((btn) => {
    btn.addEventListener('click', () => {
      setHour(Number(btn.dataset.hour));
      logger.info('切换昼夜关键帧', { label: btn.textContent, hour: Number(btn.dataset.hour) });
    });
  });

  // 右侧立体书与爆炸拆解控制
  el.sliderBookAngle.addEventListener('input', (e) => {
    bookAnim.active = false;
    bookAngle = Number(e.target.value);
    currentKin = book.updateOpenAngle(bookAngle);
    world.state.openAngleDeg = bookAngle;
    ui.syncBookUI(bookAngle);
  });

  const setExploded = (pct) => {
    const val = clamp(pct, 0, 100);
    const wasOff = world.state.targetExplodedAmount <= 0.05;
    if (val > 5 && bookAngle < 176) {
      animateBookTo(180, 0.9);
    }
    world.state.targetExplodedAmount = val / 100;
    el.sliderExploded.value = String(val);
    el.valExploded.textContent = `${val}%`;
    el.chkExploded.checked = val > 2;
    if (!selectedId && !tourActive) {
      el.modeBadge.textContent = val > 5 ? '分层拆解中' : '自由环绕';
    }
    // 开启分层爆炸检视时平滑退镜，保证树顶星星和 6 层标签完整入画
    if (wasOff && val >= 50) {
      clearSelection();
      flyTo(EXPLODED_CAM_POS.toArray(), EXPLODED_TARGET.toArray(), 0.9);
    } else if (!wasOff && val === 0 && !selectedId) {
      flyTo(DEFAULT_CAM_POS.toArray(), DEFAULT_TARGET.toArray(), 0.85);
    }
  };
  el.chkExploded.addEventListener('change', (e) => setExploded(e.target.checked ? 100 : 0));
  el.sliderExploded.addEventListener('input', (e) => setExploded(Number(e.target.value)));

  // 镜头缩放与移轴景深
  el.sliderZoom.addEventListener('input', (e) => setZoomFactor(Number(e.target.value)));
  el.sliderDof.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    el.valDof.textContent = `${pct}%`;
    postfx.setTiltShift(pct / 100);
  });

  // 动力学控制器
  el.sliderRpm.addEventListener('input', (e) => {
    const rpm = Number(e.target.value);
    world.state.rpm = rpm;
    el.valRpm.textContent = `${rpm} RPM`;
  });
  el.btnKineticsPlay.addEventListener('click', () => {
    world.state.playing = !world.state.playing;
    el.btnKineticsPlay.innerHTML = `${icon(world.state.playing ? 'pause' : 'play')}<span>${
      world.state.playing ? '暂停机关' : '启动机关'
    }</span>`;
    logger.info('切换机关启停', { playing: world.state.playing });
  });
  el.btnTrainWhistle.addEventListener('click', () => triggerLandmarkAction('train'));

  // 天气与剪纸彩屑
  el.chkSnow.addEventListener('change', (e) => {
    world.state.snowEnabled = e.target.checked;
  });
  el.chkConfetti.addEventListener('change', (e) => {
    world.state.confettiMode = e.target.checked;
  });
  el.sliderSnowDensity.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    world.state.snowDensity = v / 100;
    el.valSnowDensity.textContent = `${v}%`;
  });
  el.sliderWind.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    world.state.windSpeed = v / 100;
    el.valWind.textContent = `${v}%`;
  });

  // 空间音景三轨混音
  el.chkAudioNodes.addEventListener('change', (e) => {
    world.state.showAudioNodes = e.target.checked;
  });
  const bindVol = (slider, label, key) => {
    slider.addEventListener('input', (e) => {
      const pct = Number(e.target.value);
      label.textContent = `${pct}%`;
      audio.setVolumes({ [key]: pct / 100 });
    });
  };
  bindVol(el.sliderVolMaster, el.valVolMaster, 'master');
  bindVol(el.sliderVolMusic, el.valVolMusic, 'music');
  bindVol(el.sliderVolAmbient, el.valVolAmbient, 'ambient');
  bindVol(el.sliderVolSfx, el.valVolSfx, 'sfx');

  // 3D 画布射线拾取与双击复位
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  const pickLandmarkAt = (clientX, clientY) => {
    const rect = el.canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(world.interactiveMeshes, false);
    if (hits.length > 0) {
      return hits[0].object.userData.landmarkId || null;
    }
    return null;
  };

  el.canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    // 用户开始手动拖拽时取消相机飞行补间
    camAnim = null;
  });

  el.canvas.addEventListener('pointerup', (e) => {
    const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moveDist > 6) return; // 拖拽旋转不触发点选
    const hitId = pickLandmarkAt(e.clientX, e.clientY);
    if (hitId) {
      selectLandmark(hitId);
    }
  });

  let lastPickTime = 0;
  el.canvas.addEventListener('pointermove', (e) => {
    if (e.buttons !== 0 || world.state.themeAnimActive || bookAnim.active) return;
    const now = performance.now();
    if (now - lastPickTime < 60) return;
    lastPickTime = now;
    const hitId = pickLandmarkAt(e.clientX, e.clientY);
    el.canvas.style.cursor = hitId ? 'pointer' : 'grab';
  });

  el.canvas.addEventListener('dblclick', (e) => {
    const hitId = pickLandmarkAt(e.clientX, e.clientY);
    if (hitId) selectLandmark(hitId);
    else resetOverview();
  });

  // 全套键盘快捷键（Esc 关闭弹窗/卡片、Space 启停机关、1~6 聚焦地标、←/→ 切换漫游）
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'Escape') {
      if (!el.helpModal.hidden) el.helpModal.hidden = true;
      else if (selectedId) clearSelection();
    } else if (e.code === 'Space') {
      e.preventDefault();
      el.btnKineticsPlay.click();
    } else if (e.key === 't' || e.key === 'T') {
      cycleNextTheme();
    } else if (e.key >= '1' && e.key <= '6') {
      const idx = Number(e.key) - 1;
      if (LANDMARKS[idx]) selectLandmark(LANDMARKS[idx].id);
    } else if (tourActive && e.key === 'ArrowRight') {
      goTourStep(tourIndex + 1);
    } else if (tourActive && e.key === 'ArrowLeft') {
      goTourStep(tourIndex - 1);
    }
  });

  // URL 含 ?clipping=1 时在开场动画结束后自动运行一次穿模可视化检查
  if (new URLSearchParams(window.location.search).get('clipping') === '1') {
    window.setTimeout(() => {
      const res = runLiveClippingCheck(true);
      logger.info('穿模调试模式扫描完成', { visible: res.visible, total: res.total });
    }, 1800);
  }

  // 7. 视口尺寸自适应
  let lastIsMobile = window.innerWidth <= 1120;
  let cachedViewW = 1280;
  let cachedViewH = 720;
  function handleResize() {
    const isMobile = window.innerWidth <= 1120;
    // 从桌面端缩至移动/平板断点时自动收起抽屉，避免遮挡画布
    if (isMobile && !lastIsMobile) {
      ui.setDrawer('none', false);
    }
    lastIsMobile = isMobile;
    const rect = el.viewport.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const aspect = w / h;
    cachedViewW = w;
    cachedViewH = h;
    camera.aspect = aspect;
    // 移动端竖屏自动拓宽视场角，保证左右小屋/风车/木马完整入画
    camera.fov = aspect < 0.75 ? 56 : aspect < 1.0 ? 48 : 36;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    postfx.resize(w, h, dpr);
  }
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(el.viewport);
  window.addEventListener('resize', handleResize);
  handleResize();

  // 8. 主渲染循环
  const projVec = new THREE.Vector3();
  const clock = new THREE.Clock();
  let lastHudSync = 0;

  function updateProjections() {
    // 仅在开启分层爆炸拆解时才投影层级标签，彻底消灭每帧 getBoundingClientRect() 强制同步布局重排！
    const exShow = world.state.explodedAmount > 0.25;
    for (const item of el.explodedLabelEls) {
      item.el.hidden = !exShow;
      if (!exShow) continue;
      projVec.set(
        item.layer.labelPos[0],
        item.layer.offsetY * world.state.explodedAmount + 0.5,
        item.layer.labelPos[2]
      );
      projVec.project(camera);
      if (projVec.z > -1 && projVec.z < 1) {
        const sx = clamp((projVec.x * 0.5 + 0.5) * cachedViewW, 86, cachedViewW - 86);
        const sy = clamp((-projVec.y * 0.5 + 0.5) * cachedViewH, 26, cachedViewH - 26);
        item.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%)`;
      } else {
        item.el.hidden = true;
      }
    }
  }

  let rafId = null;
  let pageHidden = document.hidden;
  let lastRenderTime = 0;
  let isInteracting = false;
  controls.addEventListener('start', () => {
    isInteracting = true;
  });
  controls.addEventListener('end', () => {
    isInteracting = false;
  });

  function scheduleNextFrame() {
    if (pageHidden || rafId !== null) return;
    rafId = requestAnimationFrame(animate);
  }

  document.addEventListener('visibilitychange', () => {
    pageHidden = document.hidden;
    if (pageHidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      // 重置时钟增量，避免后台恢复后出现大 dt 动画跳变
      clock.getDelta();
      scheduleNextFrame();
    }
  });

  let shadowFrameTick = 0;
  function animate(nowMs = 0) {
    rafId = null;
    if (pageHidden) return;
    scheduleNextFrame();

    // 帧率调度：机关运行/交互/翻书/运镜/环绕/风格过渡时满帧丝滑渲染，仅完全暂停且静置时降为 30 FPS 节能
    const needsFullRate =
      world.state.playing || isInteracting || bookAnim.active || Boolean(camAnim) || controls.autoRotate || world.state.themeAnimActive;
    if (!needsFullRate && nowMs - lastRenderTime < 31) {
      return;
    }
    lastRenderTime = nowMs;
    const dt = Math.min(clock.getDelta(), 0.06);
    const elapsed = clock.elapsedTime;

    // 立体书开合补间动画
    if (bookAnim.active) {
      bookAnim.t += dt / bookAnim.dur;
      const k = easeInOutCubic(Math.min(1, bookAnim.t));
      bookAngle = lerp(bookAnim.from, bookAnim.to, k);
      currentKin = book.updateOpenAngle(bookAngle);
      world.state.openAngleDeg = bookAngle;
      if (bookAnim.t >= 1) {
        bookAnim.active = false;
        bookAngle = bookAnim.to;
        currentKin = book.updateOpenAngle(bookAngle);
        ui.syncBookUI(bookAngle);
      } else if (elapsed - lastHudSync > 0.08) {
        ui.syncBookUI(bookAngle);
      }
    }

    // 相机飞行补间
    if (camAnim) {
      camAnim.t += dt / camAnim.dur;
      const k = easeInOutCubic(Math.min(1, camAnim.t));
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
      controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, k);
      if (camAnim.t >= 1) camAnim = null;
    }

    // 限制平移目标点在合理包围盒内，防止景物丢失
    controls.target.x = clamp(controls.target.x, -7, 7);
    controls.target.z = clamp(controls.target.z, -6, 6);
    controls.target.y = clamp(controls.target.y, 0.2, 4.5);
    controls.update();

    // 纸艺漫游自动步进
    if (tourActive && tourAuto) {
      tourTimer += dt;
      if (tourTimer > 6.5) {
        goTourStep(tourIndex + 1);
      }
    }

    const prevSp = world.state.steampunkProgress;
    const prevZod = world.state.constellationProgress;
    const prevCnd = world.state.candylandProgress;
    const prevInk = world.state.inkwinterProgress;
    const prevAur = world.state.auroraProgress;
    const prevSkySig =
      world.state.skyWeights.papercraft +
      world.state.skyWeights.steampunk * 2 +
      world.state.skyWeights.constellation * 3 +
      world.state.skyWeights.candyland * 4 +
      world.state.skyWeights.inkwinter * 5 +
      world.state.skyWeights.aurora * 6;
    lighting.update(elapsed);
    world.update(dt, elapsed, nightFactor, currentKin);
    const curSkySig =
      world.state.skyWeights.papercraft +
      world.state.skyWeights.steampunk * 2 +
      world.state.skyWeights.constellation * 3 +
      world.state.skyWeights.candyland * 4 +
      world.state.skyWeights.inkwinter * 5 +
      world.state.skyWeights.aurora * 6;
    if (
      Math.abs(world.state.steampunkProgress - prevSp) > 1e-5 ||
      Math.abs(world.state.constellationProgress - prevZod) > 1e-5 ||
      Math.abs(world.state.candylandProgress - prevCnd) > 1e-5 ||
      Math.abs(world.state.inkwinterProgress - prevInk) > 1e-5 ||
      Math.abs(world.state.auroraProgress - prevAur) > 1e-5 ||
      Math.abs(curSkySig - prevSkySig) > 1e-5
    ) {
      const mp = world.state.themeProgress;
      const activeStyle = world.state.activeStyleId;
      syncThemeLighting();
      // 过渡期间节流更新 DOM（~65ms），到达终点立刻同步精确值
      if (!world.state.themeAnimActive || nowMs - lastHudSync > 65) {
        lastHudSync = nowMs;
        // 非纸艺主题直切收旧阶段（mp < 0.04）跳过「童话纸艺」阶段文案，直接显示目标主题名
        const phaseLbl =
          world.state.themeAnimActive && world.state.themeId !== 'papercraft' && mp < 0.04
            ? null
            : getMorphPhaseLabel(mp, activeStyle);
        ui.syncThemeUI(mp, phaseLbl, world.state.themeId, world.state.themeAnimActive);
      }
    }
    // 桌面端运动时每帧丝滑更新阴影（消除火车/风车/滑冰人投影卡顿），移动端每 2 帧刷新兼顾流畅与功耗
    shadowFrameTick++;
    const shadowInterval = isMobileDevice ? 2 : 1;
    if (shadowFrameTick >= shadowInterval) {
      shadowFrameTick = 0;
      renderer.shadowMap.needsUpdate = true;
    }
    postfx.render();
    updateProjections();

    // 空间音量距离衰减与声波可视化（静音时跳过 2D Canvas 每帧重绘）
    if (audio.state.enabled) {
      const dist = camera.position.distanceTo(controls.target);
      audio.updateSpatial(dist);
      audio.drawWaveform(el.waveform, elapsed);
    }

    if (elapsed - lastHudSync > 0.08) {
      lastHudSync = elapsed;
      ui.syncCameraHud(controls.getAzimuthalAngle(), controls.getPolarAngle(), getZoomFactor());
    }
  }

  logger.info('纸艺童话微缩圣诞景观初始化完成', {
    landmarks: LANDMARKS.length,
    layers: EXPLODED_LAYERS.length,
    glbLoaded: Boolean(glbAssets),
  });
  scheduleNextFrame();
}

bootstrap();
