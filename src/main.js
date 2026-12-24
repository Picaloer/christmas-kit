/**
 * 模块职责：应用总入口与帧循环调度器（装配层）。
 * 负责创建 WebGLRenderer、防穿帮 OrbitControls、方案三云海雾融圆桌立体书、光照时间线、
 * 移轴后处理、空间音频与方案 A 极简悬浮 UI 绑定（无弹窗直触播动画）。
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { createCraftMaterialLibrary } from './textures/craftMaterials.js';
import { createBookAndDesk, BOOK_HALF_W, BOOK_DEPTH } from './scene/bookAndDesk.js';
import { createDioramaWorld } from './scene/dioramaWorld.js';
import {
  configureGlbDecoders,
  loadHeroGlbAssets,
  loadSteampunkGlbAssets,
  loadConstellationGlbAssets,
  loadCandylandGlbAssets,
  loadInkwinterGlbAssets,
  loadAuroraGlbAssets,
  batchStaticGroup,
} from './scene/glbAssetLoader.js';
import { SCENE_THEMES } from './scene/themeRegistry.js';
import { createLightingAndTime } from './scene/lightingAndTime.js';
import { createPostFX } from './scene/postfx.js';
import { createSoundscapeEngine } from './audio/soundscape.js';
import { scanClippingFrame, createClippingVisualizer } from './debug/clippingKit.js';
import { LANDMARKS } from './data/landmarks.js';
import { clamp, easeInOutCubic, lerp } from './utils/math.js';
import { logger } from './utils/logger.js';
import { buildAppUI } from './ui/controller.js';

// 防穿帮相机距离与俯仰边界：默认全景即严格接近最远距离（21.4m），禁止拉远露出桌面外空洞
const CAM_MAX_DIST = 21.8;
const CAM_MIN_DIST = 6.2;
const DEFAULT_CAM_POS = new THREE.Vector3(0.0, 9.5, 19.3);
const DEFAULT_TARGET = new THREE.Vector3(0, 1.15, 0.25);

async function bootstrap() {
  const rootEl = document.getElementById('app');
  if (!rootEl) return;

  const ui = buildAppUI(rootEl);
  const { el } = ui;

  // 1. 硬件分级自动探测与 WebGL 渲染器初始化：
  //    - 独显（NVIDIA RTX/GTX / AMD Radeon RX / Apple Silicon）：自动满血高画质档（1.5x DPR + 2048 柔阴影 + 暖光辉光 Bloom）
  //    - 核显 / 软件渲染 / 移动端：自动流畅档（1.2x DPR + 1024 阴影 + AgX 直出），并支持 ?quality=high|smooth 手动覆写
  const urlParams = new URLSearchParams(window.location.search);
  const urlQuality = (urlParams.get('quality') || '').trim().toLowerCase();
  const isMobileDevice =
    /Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(navigator.userAgent || '') ||
    Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  const renderer = new THREE.WebGLRenderer({
    canvas: el.canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  let gpuName = '';
  try {
    const gl = renderer.getContext();
    const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) gpuName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
  } catch {}
  const isDiscreteOrAppleGpu =
    !isMobileDevice &&
    /(NVIDIA|GeForce|RTX|GTX|Quadro|Radeon RX|Radeon Pro|Apple M\d|Apple GPU)/i.test(gpuName) &&
    !/(SwiftShader|Microsoft Basic|llvmpipe|Software)/i.test(gpuName);
  let qualityTier =
    urlQuality === 'high' || urlQuality === 'ultra'
      ? 'high'
      : urlQuality === 'smooth' || urlQuality === 'low'
        ? 'smooth'
        : isDiscreteOrAppleGpu
          ? 'high'
          : 'smooth';
  let maxDpr = isMobileDevice ? 1.0 : qualityTier === 'high' ? 1.5 : 1.2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = qualityTier === 'high' ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // 注册本地离线 KTX2 (UASTC) GPU 纹理转码器与 Meshopt 几何解码器
  configureGlbDecoders(renderer, './assets/basis/');

  // 2. 创建 3D 场景、双套棚拍环境反射与透视相机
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
  scene.environmentIntensity = 0.28;
  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.5, 90);
  camera.position.copy(DEFAULT_CAM_POS);

  // 3. 防穿帮轨道控制器：锁定最远距离、俯仰角与平移，保证圆桌与云海始终自然满幅不穿帮
  let orbitSpeed = 1.0;
  const controls = new OrbitControls(camera, el.canvas);
  controls.target.copy(DEFAULT_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.minDistance = CAM_MIN_DIST;
  controls.maxDistance = CAM_MAX_DIST;
  controls.minPolarAngle = THREE.MathUtils.degToRad(26);
  controls.maxPolarAngle = THREE.MathUtils.degToRad(64);
  controls.autoRotate = false;
  controls.autoRotateSpeed = orbitSpeed * 0.9;
  controls.update();

  // 4. 构建材质库与云海圆桌；首屏仅加载基础纸艺资产（KTX2+Meshopt 极小体积）+ 若 URL 指定主题则一并加载，其余 5 主题按需懒加载！
  const urlHour = Number(urlParams.get('hour'));
  const urlTheme = (urlParams.get('theme') || '').trim().toLowerCase();
  const validInitTheme = SCENE_THEMES.some((t) => t.id === urlTheme) ? urlTheme : '';

  const foldLines = [];
  const matLib = createCraftMaterialLibrary();
  const book = createBookAndDesk(matLib, foldLines);
  const maxAniso = isMobileDevice ? 2 : qualityTier === 'high' ? Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4) : 4;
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

  const themeLoaderFns = {
    steampunk: () => loadSteampunkGlbAssets('./assets/models/', maxAniso),
    constellation: () => loadConstellationGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    candyland: () => loadCandylandGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    inkwinter: () => loadInkwinterGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
    aurora: () => loadAuroraGlbAssets('./assets/models/', maxAniso, { isMobile: isMobileDevice }),
  };
  const themeLoadPromises = new Map();

  const [glbAssets, initStyleAssets, studioEnvRT] = await Promise.all([
    loadHeroGlbAssets('./assets/models/', maxAniso),
    validInitTheme && themeLoaderFns[validInitTheme] ? themeLoaderFns[validInitTheme]() : Promise.resolve(null),
    loadStudioEnv(),
  ]);

  const activeDefaultEnv = studioEnvRT ? studioEnvRT.texture : fallbackEnvRT.texture;
  if (studioEnvRT) {
    scene.environment = studioEnvRT.texture;
    fallbackEnvRT.dispose();
  }
  pmrem.dispose();

  const syncThemeEnv = (zodP, cndP = 0, inkP = 0, aurP = 0) => {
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
    validInitTheme === 'steampunk' ? initStyleAssets : null,
    validInitTheme === 'constellation' ? initStyleAssets : null,
    validInitTheme === 'candyland' ? initStyleAssets : null,
    validInitTheme === 'inkwinter' ? initStyleAssets : null,
    validInitTheme === 'aurora' ? initStyleAssets : null
  );
  const lighting = createLightingAndTime(scene, matLib.softDotMap, { isMobile: isMobileDevice, qualityTier });
  const postfx = createPostFX(renderer, scene, camera);
  const audio = createSoundscapeEngine();

  scene.add(book.deskGroup);
  scene.add(book.bookRoot);
  scene.add(world.worldRoot);
  // 合并圆桌静态手作道具（自动跳过标注 noBatch 的蜡烛、热可可热气、羽化桌沿与云海柔雾环）
  batchStaticGroup(book.deskGroup);
  postfx.setTiltShift(0.0);

  /** 按需懒加载并挂载指定扩展主题的 GLB 资产包（已加载则直接秒切） */
  async function ensureThemeLoaded(themeId) {
    if (themeId === 'papercraft') return true;
    const availMap = {
      steampunk: world.steampunkAvailable,
      constellation: world.constellationAvailable,
      candyland: world.candylandAvailable,
      inkwinter: world.inkwinterAvailable,
      aurora: world.auroraAvailable,
    };
    if (availMap[themeId]) return true;
    const loaderFn = themeLoaderFns[themeId];
    if (!loaderFn) return false;
    if (!themeLoadPromises.has(themeId)) {
      themeLoadPromises.set(
        themeId,
        loaderFn()
          .then((assets) => {
            if (!assets) return false;
            const ok = world.attachThemeAssets(themeId, assets);
            if (ok) renderer.shadowMap.needsUpdate = true;
            return ok;
          })
          .catch(() => false)
          .finally(() => themeLoadPromises.delete(themeId))
      );
    }
    return themeLoadPromises.get(themeId);
  }

  // 浏览器端穿模调试器与性能遥测入口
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
  window.__perfStats = () => ({
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    programs: renderer.info.programs ? renderer.info.programs.length : 0,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    qualityTier,
    gpuName,
    contextLost: isContextLost,
  });

  // 5. 核心运行时状态（全部高级参数使用最佳默认值）
  let currentHour = Number.isFinite(urlHour) && urlHour >= 6 && urlHour <= 24 ? urlHour : 16.2;
  let bookAngle = validInitTheme ? 180 : 68;
  let bookAnim = validInitTheme
    ? { active: false, from: 180, to: 180, t: 1, dur: 1.25 }
    : { active: true, from: 68, to: 180, t: 0, dur: 1.25 };
  let camAnim = null;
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

  // 仅编译当前首屏必需的着色器（避免阻塞式一次性预编译全部 6 套主题 110 套着色器！）
  renderer.compile(scene, camera);

  ui.syncTimeUI(currentHour);
  ui.syncOrbitUI(controls.autoRotate, orbitSpeed);
  ui.syncAudioUI(audio.state.enabled);
  ui.syncThemeUI(world.state.themeProgress, world.state.themeId, false);
  postfx.setBloomForNight(nightFactor);

  function flyTo(posArr, targetArr, dur = 0.95) {
    camAnim = {
      fromPos: camera.position.clone(),
      toPos: new THREE.Vector3(...posArr),
      fromTarget: controls.target.clone(),
      toTarget: new THREE.Vector3(...targetArr),
      t: 0,
      dur,
    };
  }

  function resetOverview() {
    flyTo(DEFAULT_CAM_POS.toArray(), DEFAULT_TARGET.toArray(), 0.95);
    logger.info('复位至默认全景视角');
  }

  /** 同步 6 主题氛围光照与曝光（基于无闪回 skyWeights） */
  function syncThemeLighting() {
    const sw = world.state.skyWeights;
    syncThemeEnv(sw.constellation, sw.candyland, sw.inkwinter, sw.aurora);
    nightFactor = lighting.applyHour(
      currentHour,
      world,
      sw.steampunk,
      sw.constellation,
      sw.candyland,
      sw.inkwinter,
      sw.aurora
    );
    renderer.toneMappingExposure = lerp(
      0.96,
      1.06,
      Math.max(sw.steampunk, sw.constellation, sw.candyland, sw.inkwinter, sw.aurora)
    );
    postfx.setBloomForNight(nightFactor);
  }

  function setHour(hour) {
    currentHour = clamp(hour, 6, 24);
    syncThemeLighting();
    ui.syncTimeUI(currentHour);
  }

  let pendingThemeReq = 0;
  async function switchTheme(themeId) {
    const reqId = ++pendingThemeReq;
    const targetBtn = el.themeButtons.find((b) => b.dataset.themeBtn === themeId);
    const meta = SCENE_THEMES.find((t) => t.id === themeId);
    const needLoad =
      themeId !== 'papercraft' &&
      !{
        steampunk: world.steampunkAvailable,
        constellation: world.constellationAvailable,
        candyland: world.candylandAvailable,
        inkwinter: world.inkwinterAvailable,
        aurora: world.auroraAvailable,
      }[themeId];

    if (needLoad) {
      if (targetBtn) targetBtn.classList.add('is-loading');
      ui.showToast(`正在加载${meta ? meta.shortName : '主题'}模型…`);
      const ok = await ensureThemeLoaded(themeId);
      if (targetBtn) targetBtn.classList.remove('is-loading');
      if (reqId !== pendingThemeReq) return;
      if (!ok) {
        ui.showToast('该主题模型包加载失败，请通过本地 HTTP 服务打开');
        return;
      }
    }

    world.setTheme(themeId);
    ui.syncThemeUI(world.state.themeProgress, themeId, true);
    if (themeId === 'constellation') audio.playCelestialMorph(true);
    else if (themeId === 'steampunk') audio.playClockworkMorph(true);
    else if (themeId === 'candyland') audio.playCandyMorph(true);
    else if (themeId === 'inkwinter') audio.playInkWinterMorph(true);
    else if (themeId === 'aurora') audio.playAuroraMorph(true);
    else audio.playCelestialMorph(false);
    logger.info('触发场景风格过渡', { themeId });
  }

  function cycleNextTheme() {
    const ids = SCENE_THEMES.map((t) => t.id);
    const idx = ids.indexOf(world.state.themeId);
    switchTheme(ids[(idx + 1) % ids.length]);
  }

  /**
   * 点击地标直接播放对应机关动画与音效，不再弹出任何弹窗卡片。
   * @param {string} id 地标 ID
   */
  function playLandmarkDirect(id) {
    const lm = LANDMARKS.find((l) => l.id === id);
    if (!lm) return;
    world.triggerAction(lm.actionKind);
    ui.pulseBeacon(id);
    if (lm.actionKind === 'train-whistle') {
      audio.playTrainWhistle();
    } else if (lm.actionKind === 'tree-music') {
      audio.playMusicChord();
    } else if (lm.actionKind === 'market-cheer' || lm.actionKind === 'pond-twirl') {
      audio.playBellBurst();
    } else {
      audio.playPaperRustle();
    }
    logger.info('直触播放地标动画', { landmarkId: id, action: lm.actionKind });
  }

  // ==================== 6. 极简 UI 与画布交互绑定 ====================
  el.themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchTheme(btn.dataset.themeBtn));
  });

  el.sliderTime.addEventListener('input', (e) => setHour(Number(e.target.value)));
  el.timeTicks.forEach((btn) => {
    btn.addEventListener('click', () => setHour(Number(btn.dataset.hour)));
  });

  el.btnAutoOrbit.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    ui.syncOrbitUI(controls.autoRotate, orbitSpeed);
  });

  el.sliderOrbitSpeed.addEventListener('input', (e) => {
    orbitSpeed = clamp(Number(e.target.value), 0.2, 2.5);
    controls.autoRotateSpeed = orbitSpeed * 0.9;
    // 调节环绕速度时自动开启环绕，让反馈立竿见影
    if (!controls.autoRotate) controls.autoRotate = true;
    ui.syncOrbitUI(controls.autoRotate, orbitSpeed);
  });

  el.btnToggleAudio.addEventListener('click', async () => {
    const on = await audio.toggle();
    ui.syncAudioUI(on);
  });

  // 6 个微光地标光点直触播放动画
  el.beaconItems.forEach(({ landmark, el: btn }) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      playLandmarkDirect(landmark.id);
    });
  });

  // 3D 画布射线拾取：单击任意地标直接播动画（无弹窗），双击空白桌面平滑复位全景
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const pickLandmarkAt = (clientX, clientY) => {
    const rect = el.canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(world.interactiveMeshes, false);
    return hits.length > 0 ? hits[0].object.userData.landmarkId || null : null;
  };

  el.canvas.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    camAnim = null;
  });

  el.canvas.addEventListener('pointerup', (e) => {
    const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moveDist > 6) return;
    const hitId = pickLandmarkAt(e.clientX, e.clientY);
    if (hitId) playLandmarkDirect(hitId);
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
    if (hitId) playLandmarkDirect(hitId);
    else resetOverview();
  });

  // 轻量键盘快捷键：T 切换主题 · 1~6 直触地标动画 · O 启停环绕 · M 开关声音 · R 复位视角
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 't' || e.key === 'T') {
      cycleNextTheme();
    } else if (e.key === 'o' || e.key === 'O') {
      el.btnAutoOrbit.click();
    } else if (e.key === 'm' || e.key === 'M') {
      el.btnToggleAudio.click();
    } else if (e.key === 'r' || e.key === 'R') {
      resetOverview();
    } else if (e.key >= '1' && e.key <= '6') {
      const lm = LANDMARKS[Number(e.key) - 1];
      if (lm) playLandmarkDirect(lm.id);
    }
  });

  if (new URLSearchParams(window.location.search).get('clipping') === '1') {
    window.setTimeout(() => {
      const res = runLiveClippingCheck(true);
      logger.info('穿模调试模式扫描完成', { visible: res.visible, total: res.total });
    }, 1800);
  }

  // ==================== 7. 全屏视口自适应 ====================
  let cachedViewW = 1280;
  let cachedViewH = 720;
  function handleResize() {
    const rect = el.viewport.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const aspect = w / h;
    cachedViewW = w;
    cachedViewH = h;
    camera.aspect = aspect;
    // 窄竖屏适度放宽 FOV，同时仍严守圆桌不穿帮
    camera.fov = aspect < 0.75 ? 50 : aspect < 1.0 ? 44 : 36;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    postfx.resize(w, h, dpr);
  }
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(el.viewport);
  window.addEventListener('resize', handleResize);
  handleResize();

  // ==================== 8. 主渲染循环 ====================
  const projVec = new THREE.Vector3();
  const clock = new THREE.Clock();
  let lastHudSync = 0;

  /** 将 6 个轻盈微光地标光点投影到屏幕坐标（火车实时跟随列车位置） */
  function updateBeacons() {
    const ready = bookAngle > 160;
    for (const item of el.beaconItems) {
      if (!ready) {
        item.el.hidden = true;
        continue;
      }
      if (item.landmark.id === 'train') {
        const tp = world.getTrainPosition();
        projVec.set(tp.x, 1.35, tp.z);
      } else {
        const hp = item.landmark.hotspotPos;
        projVec.set(hp[0], hp[1], hp[2]);
      }
      projVec.project(camera);
      if (projVec.z > -1 && projVec.z < 1) {
        const sx = (projVec.x * 0.5 + 0.5) * cachedViewW;
        const sy = (-projVec.y * 0.5 + 0.5) * cachedViewH;
        const inside = sx > 24 && sx < cachedViewW - 24 && sy > 74 && sy < cachedViewH - 92;
        item.el.hidden = !inside;
        if (inside) {
          item.el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -50%)`;
        }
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
      clock.getDelta();
      scheduleNextFrame();
    }
  });

  let shadowFrameTick = 0;
  function animate(nowMs = 0) {
    rafId = null;
    if (pageHidden) return;
    scheduleNextFrame();

    const needsFullRate =
      world.state.playing || isInteracting || bookAnim.active || Boolean(camAnim) || controls.autoRotate || world.state.themeAnimActive;
    if (!needsFullRate && nowMs - lastRenderTime < 31) return;
    lastRenderTime = nowMs;

    const dt = Math.min(clock.getDelta(), 0.06);
    const elapsed = clock.elapsedTime;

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
      }
    }

    if (camAnim) {
      camAnim.t += dt / camAnim.dur;
      const k = easeInOutCubic(Math.min(1, camAnim.t));
      camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
      controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, k);
      if (camAnim.t >= 1) camAnim = null;
    }

    controls.update();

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
    const atmo = lighting.getAtmosphereColors();
    book.updateDeskAtmosphere(elapsed, nightFactor, world.state.skyWeights, atmo.fogColor, atmo.horizonColor);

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
      syncThemeLighting();
      if (!world.state.themeAnimActive || nowMs - lastHudSync > 65) {
        lastHudSync = nowMs;
        ui.syncThemeUI(world.state.themeProgress, world.state.themeId, world.state.themeAnimActive);
      }
    }

    // 独显高画质档：每帧刷新 2048 柔阴影 + 启用暖光辉光后处理；核显流畅档：每 2 帧刷新 1024 阴影 + AgX 直出
    shadowFrameTick++;
    const shadowInterval = qualityTier === 'high' ? 1 : 2;
    if (shadowFrameTick >= shadowInterval) {
      shadowFrameTick = 0;
      renderer.shadowMap.needsUpdate = true;
    }

    if (qualityTier === 'high') {
      postfx.render();
    } else {
      renderer.render(scene, camera);
    }
    updateBeacons();

    if (audio.state.enabled) {
      const dist = camera.position.distanceTo(controls.target);
      audio.updateSpatial(dist);
    }
  }

  logger.info('全屏沉浸极简 UI 与云海圆桌场景初始化完成', {
    landmarks: LANDMARKS.length,
    themes: SCENE_THEMES.length,
    maxDist: CAM_MAX_DIST,
    glbLoaded: Boolean(glbAssets),
  });
  scheduleNextFrame();
}

bootstrap();
