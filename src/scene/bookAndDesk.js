/**
 * 模块职责：构建「方案三：无护栏云海雾融圆形胡桃木手作桌」（镶古铜细边、厚实倒角桌裙、
 * 桌面手作叙事道具：复古黄铜剪刀/彩铅/折纸星/毛线球/冒烟热可可陶杯/发光玻璃蜡烛/木直尺/铅笔/卡纸碎页、
 * 以及 360° 环抱桌沿的发光云海薄雾与星屑光斑）和带真实书脊微弧曲线书页、圆角烫金封面、
 * 书脊容腔（H_PIVOT=0.16）与 V-Fold 角平分线铰链的精装立体书外壳（Layer 1）。
 */
import * as THREE from 'three';
import { clamp, computePopUpKinematics, lerp } from '../utils/math.js';
import { rbox } from './roundedGeo.js';

/** 立体书展开尺寸常量（左/右单页宽、书深、书页厚、封面厚、合拢空腔半高） */
export const BOOK_HALF_W = 7.6;
export const BOOK_DEPTH = 10.2;
export const PAGE_THICKNESS = 0.28;
export const COVER_THICKNESS = 0.14;
export const H_PIVOT = 0.16; // 合拢时两书页内表面留出 2 * H_PIVOT = 0.32 单位折叠收纳空腔
export const DESK_RADIUS = 13.8; // 圆形胡桃木手作桌外半径（360° 任意角度对称无切边穿帮）

/**
 * 构建圆形云海雾融手作桌面与零穿模精装立体书双页铰链结构。
 * @param {ReturnType<import('../textures/craftMaterials.js').createCraftMaterialLibrary>} lib 材质库
 * @param {THREE.Object3D[]} foldLinesOut 用于收集折痕蓝图边线
 */
export function createBookAndDesk(lib, foldLinesOut) {
  const m = lib.materials;
  const deskGroup = new THREE.Group();
  deskGroup.name = 'craft-desk';

  // ==================== 1. 圆形胡桃木手作桌（内圈实木 + 外圈 2.4m 径向五次羽化无缝融雾） ====================
  // 顶面严格落在 y = -0.42，内圈 r <= 12.6 为 100% 不透明实木（完整稳托立体书与全部手作道具），
  // 外圈 r = 12.5..14.9 用平滑径向羽化贴图自然融化进底层云海薄雾，彻底消除生硬的圆形木板切边！
  const solidR = DESK_RADIUS - 1.25; // 12.55m 实木主体
  const deskMesh = new THREE.Mesh(new THREE.CircleGeometry(solidR, 96), m.woodDesk);
  deskMesh.rotation.x = -Math.PI * 0.5;
  deskMesh.position.set(0, -0.42, 0);
  deskMesh.receiveShadow = true;
  deskGroup.add(deskMesh);

  // 外圈径向柔边羽化木纹裙环（与内圈木纹连续无缝，alpha 按五次平滑曲线 1.0 -> 0.0 渐隐进云海）
  const featherOuterR = DESK_RADIUS + 1.2; // 15.0m
  const featherGeo = new THREE.RingGeometry(solidR - 0.05, featherOuterR, 96, 4);
  // 用平面世界 XZ 映射 UV，保证外圈木纹与内圈 CircleGeometry 纹路 100% 连续无接缝
  const fPos = featherGeo.attributes.position;
  const fUv = featherGeo.attributes.uv;
  const uvScale = 0.5 / solidR;
  for (let i = 0; i < fPos.count; i++) {
    const px = fPos.getX(i);
    const py = fPos.getY(i);
    fUv.setXY(i, 0.5 + px * uvScale, 0.5 + py * uvScale);
  }
  const deskFeatherMat = m.woodDesk.clone();
  deskFeatherMat.transparent = true;
  deskFeatherMat.depthWrite = false;
  deskFeatherMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vDeskPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDeskPos = position.xy;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vDeskPos;`)
      .replace(
        '#include <opaque_fragment>',
        `float rDesk = length(vDeskPos);
         float tEdge = clamp((rDesk - ${(solidR - 0.02).toFixed(2)}) / ${(featherOuterR - solidR + 0.02).toFixed(2)}, 0.0, 1.0);
         float qFade = 1.0 - tEdge * tEdge * tEdge * (tEdge * (tEdge * 6.0 - 15.0) + 10.0);
         diffuseColor.a *= qFade;
         #include <opaque_fragment>`
      );
  };
  const deskFeather = new THREE.Mesh(featherGeo, deskFeatherMat);
  deskFeather.rotation.x = -Math.PI * 0.5;
  deskFeather.position.set(0, -0.421, 0);
  deskFeather.receiveShadow = true;
  deskFeather.userData.noBatch = true;
  deskGroup.add(deskFeather);

  // ==================== 2. 桌面手作叙事道具（沿圆桌左右留白有序排布，零压书角） ====================
  // 左侧手作区：复古黄铜剪刀 + 3 支彩铅 + 3 颗折纸小星 + 雪花剪纸与卡纸碎页
  addScissors(deskGroup, m, -9.65, -0.4, 2.55, 0.62);
  addCrayon(deskGroup, m, -9.35, -0.27, -1.45, 0xd9a04b, 0.34);
  addCrayon(deskGroup, m, -9.65, -0.27, -2.25, 0x3d6a53, 0.16);
  addCrayon(deskGroup, m, -9.2, -0.27, -0.68, 0x9e4a3b, 0.48);
  addOrigamiStar(deskGroup, m, -10.15, -0.395, 0.25, 0.48, 0.22);
  addOrigamiStar(deskGroup, m, -10.65, -0.395, 1.38, 0.38, -0.45);
  addOrigamiStar(deskGroup, m, -9.25, -0.395, 0.92, 0.32, 0.85);
  addSnowflakeCutout(deskGroup, m, -9.05, -0.396, 1.65, 0.42);

  // 右侧手作区：象牙白毛线球 + 冒热气手工热可可陶杯 + 暖光玻璃小蜡烛 + 木直尺 + 木铅笔 + 卡纸碎页
  addYarnBall(deskGroup, m, 9.25, 0.34, -1.95);
  const cocoaSteam = addCocoaMug(deskGroup, m, 10.12, -0.42, 0.18, lib.softDotMap);
  const candleCtrl = addVotiveCandle(deskGroup, m, 10.02, -0.42, 1.92, lib.softDotMap);
  addPencil(deskGroup, m, 9.45, -0.31, 2.68, -0.42);
  addWoodenRuler(deskGroup, m, 9.3, -0.402, 3.58, -0.54);
  addPaperScraps(deskGroup, m);

  // ==================== 3. 360° 发光云海薄雾环与星屑光斑（自然承托圆桌，融通 360° 世界景） ====================
  const cloudSea = buildCloudSeaRing(deskGroup, lib.softDotMap);

  // ==================== 4. 精装立体书根容器（0° 合拢时向左平移使整本书居中） ====================
  const bookRoot = new THREE.Group();
  bookRoot.name = 'layer-book-casing';

  // 右半本书（固定在 X >= 0 桌面侧，右页内表面精确落在世界 Y = 0）
  const rightWing = createBookWing(m, 'right', foldLinesOut);
  bookRoot.add(rightWing);

  // 右书页内容挂载锚点：所有右页 3D 场景直接作为它的子节点
  const rightPageSurface = new THREE.Group();
  rightPageSurface.name = 'right-page-surface';
  rightPageSurface.position.set(0, 0, 0);
  bookRoot.add(rightPageSurface);

  // 左半本书随动铰链（轴心在 (0, H_PIVOT, 0)，合拢 0° 时左页内表面精确位于世界 Y = +0.32）
  const leftHinge = new THREE.Group();
  leftHinge.name = 'left-page-hinge';
  leftHinge.position.set(0, H_PIVOT, 0);

  const leftWingOffset = new THREE.Group();
  leftWingOffset.position.set(0, -H_PIVOT, 0);
  const leftWing = createBookWing(m, 'left', foldLinesOut);
  leftWingOffset.add(leftWing);
  leftHinge.add(leftWingOffset);

  // 左书页内容挂载锚点：所有左页 3D 场景直接随左页一起翻转，绝不穿透书背！
  const leftPageSurface = new THREE.Group();
  leftPageSurface.name = 'left-page-surface';
  leftPageSurface.position.set(0, -H_PIVOT, 0);
  leftHinge.add(leftPageSurface);
  bookRoot.add(leftHinge);

  // 中央柔性布面书脊背（随合拢平滑抬起包覆 0.32 的容腔缝隙）
  const spineGroup = new THREE.Group();
  const spineCloth = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.14, BOOK_DEPTH + 0.62),
    m.bookCover
  );
  spineCloth.position.set(0, -PAGE_THICKNESS - COVER_THICKNESS * 0.5, 0);
  spineCloth.receiveShadow = true;
  spineCloth.castShadow = true;
  spineGroup.add(spineCloth);

  // 书脊烫金书脊筋装饰条
  for (const zOff of [-3.4, -1.1, 1.1, 3.4]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.15, 0.15), m.bookSpineGold);
    band.position.set(0, -PAGE_THICKNESS - COVER_THICKNESS * 0.5, zOff);
    spineGroup.add(band);
  }
  // 左侧闭合封边墙（合拢时包裹 0.32 书脊空腔外沿，形成完整厚壳精装书）
  const spineSideWall = new THREE.Mesh(
    new THREE.BoxGeometry(COVER_THICKNESS, H_PIVOT * 2 + PAGE_THICKNESS * 2 + COVER_THICKNESS, BOOK_DEPTH + 0.62),
    m.bookCover
  );
  spineSideWall.position.set(-0.08, H_PIVOT, 0);
  spineSideWall.visible = false;
  spineGroup.add(spineSideWall);
  bookRoot.add(spineGroup);

  // V-Fold 中央角平分线锚点（01 号手风琴圣诞树挂在其下，翻书时始终平分两页夹角）
  const spineCenterGroup = new THREE.Group();
  spineCenterGroup.name = 'spine-vfold-center';
  spineCenterGroup.position.set(0, H_PIVOT, 0);
  bookRoot.add(spineCenterGroup);

  // 书脊中缝压痕装饰条（紧贴书页表面低于枕木/铁轨，避免切断前侧铁轨视觉）
  const creaseStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.18, BOOK_DEPTH - 0.12), m.kraft);
  creaseStrip.rotation.x = -Math.PI / 2;
  creaseStrip.position.set(0, 0.002, 0);
  creaseStrip.receiveShadow = true;
  bookRoot.add(creaseStrip);

  const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.016, 1.38), m.crimson);
  ribbon.position.set(0.02, -0.26, BOOK_DEPTH * 0.5 + 0.56);
  ribbon.rotation.x = 0.16;
  ribbon.castShadow = true;
  bookRoot.add(ribbon);

  /**
   * 按立体书开合角（0°~180°）同步驱动左页铰链、V-Fold 角平分线与整体居中偏移。
   * @param {number} angleDeg [0, 180]
   * @returns {ReturnType<typeof computePopUpKinematics>}
   */
  function updateOpenAngle(angleDeg) {
    const k = computePopUpKinematics(angleDeg);
    leftHinge.rotation.z = k.leftHingeRotZ;
    spineCenterGroup.rotation.z = k.spineCenterRotZ;
    bookRoot.position.x = k.bookShiftX;
    spineSideWall.visible = angleDeg < 75;
    spineSideWall.position.x = angleDeg < 15 ? 0.0 : -0.14;
    return k;
  }

  /**
   * 每帧更新桌面烛火摇曳、热可可袅袅轻烟以及 360° 零棱角云海柔雾（直接同步当前时间线雾色与地平线天色）。
   * @param {number} elapsed 运行总时间（秒）
   * @param {number} nightFactor 昼夜因子 [0, 1]
   * @param {Record<string, number>} skyWeights 六大主题天空平滑混合权重
   * @param {THREE.Color} [fogColor] 当前时间线实时雾色
   * @param {THREE.Color} [horizonColor] 当前时间线实时天空地平线色
   */
  function updateDeskAtmosphere(elapsed, nightFactor, skyWeights, fogColor, horizonColor) {
    candleCtrl.update(elapsed, nightFactor);
    cocoaSteam.update(elapsed);
    cloudSea.update(elapsed, nightFactor, skyWeights, fogColor, horizonColor);
  }

  return {
    deskGroup,
    bookRoot,
    rightPageSurface,
    leftPageSurface,
    spineCenterGroup,
    leftHinge,
    updateOpenAngle,
    updateDeskAtmosphere,
  };
}

/**
 * 构建极轻量、零棱角 360° 柔雾过渡环（1 个曲面 Mesh + 1 张预烘焙柔云贴图 + 实时时间线天色同步）。
 * 彻底删除原先 36 个大 Sprite 与 8 阶 FBM 片元计算：
 *   - 零 Z-buffer 硬切棱角（位于圆桌羽化面下方 y=-0.46 并缓缓下垂至远山脚 y=-1.35，绝不穿切桌面或山体）；
 *   - 颜色直接实时跟踪 scene.fog 与天空地平线色，清晨/午后/黄昏/雪夜切换时间轴时 100% 浑然一体；
 *   - GPU 片元开销较原先直降 ~98%。
 */
function buildCloudSeaRing(parent, softDotMap) {
  const group = new THREE.Group();
  group.name = 'desk-cloud-sea';
  group.userData.noBatch = true;
  group.userData.clipIgnore = true;

  // 一次性预烘焙 512x512 丝滑无缝云雾纹理（零每帧 FBM 噪声循环）
  const mistTex = createSeamlessMistTexture();

  // 构造平滑下倾圆环曲面（r=11.4 -> 30.5，由 y=-0.46 平缓沉降至 y=-1.35，彻底避开远山硬交线）
  const innerR = 11.4;
  const outerR = 30.5;
  const segR = 12;
  const segT = 96;
  const ringGeo = new THREE.RingGeometry(innerR, outerR, segT, segR);
  const posAttr = ringGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const r = Math.hypot(x, y);
    const t = clamp((r - innerR) / (outerR - innerR), 0, 1);
    // 转为水平 XZ 平面并赋予丝滑抛物线微沉弧度
    const worldY = -0.45 - t * t * 0.92;
    posAttr.setXYZ(i, x, worldY, -y);
  }
  ringGeo.computeVertexNormals();

  const mistMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uTime: { value: 0 },
      uMistTex: { value: mistTex },
      uInnerColor: { value: new THREE.Color(0xc8d8ea) },
      uOuterColor: { value: new THREE.Color(0x3a4d66) },
      uOpacity: { value: 0.92 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vXZ;
      void main() {
        vXZ = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uMistTex;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      uniform float uOpacity;
      varying vec2 vXZ;

      float quintic(float edge0, float edge1, float x) {
        float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
        return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
      }

      void main() {
        float r = length(vXZ);
        // 五次平滑包络：在实木圆桌边缘内侧温柔淡入，向外铺展至远景山脚完全羽化为零（零任何棱角！）
        float fadeIn = quintic(11.6, 14.8, r);
        float fadeOut = 1.0 - quintic(20.5, 30.2, r);
        float mask = fadeIn * fadeOut;
        if (mask < 0.002) discard;

        // 仅 2 次低成本硬件双线性纹理采样实现缓慢卷云流动
        vec2 uvA = vXZ * 0.032 + vec2(uTime * 0.006, -uTime * 0.004);
        vec2 uvB = vXZ * 0.052 + vec2(-uTime * 0.004, uTime * 0.005);
        float mA = texture2D(uMistTex, uvA).r;
        float mB = texture2D(uMistTex, uvB).r;
        float cloud = clamp(0.35 + (mA * 0.6 + mB * 0.4) * 0.65, 0.0, 1.0);

        float radGrad = quintic(12.8, 25.5, r);
        vec3 col = mix(uInnerColor, uOuterColor, radGrad);
        // 细腻云层明暗起伏，绝不刺眼发白
        col *= 0.88 + 0.16 * cloud;

        gl_FragColor = vec4(col, mask * (0.68 + 0.32 * cloud) * uOpacity);
      }
    `,
  });

  const mistMesh = new THREE.Mesh(ringGeo, mistMat);
  group.add(mistMesh);

  // 轻盈环桌星屑光点（精简至 32 颗极低开销 Points，保留梦幻呼吸感）
  const moteCount = 32;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeeds = [];
  for (let i = 0; i < moteCount; i++) {
    const a = (i / moteCount) * Math.PI * 2 + (i % 5) * 0.21;
    const rad = DESK_RADIUS - 0.8 + ((i * 37) % 100) / 100 * 3.6;
    motePos[i * 3] = Math.cos(a) * rad;
    motePos[i * 3 + 1] = -0.35;
    motePos[i * 3 + 2] = Math.sin(a) * rad;
    moteSeeds.push({ a, rad, phase: i * 0.71, speed: 0.12 + (i % 4) * 0.035 });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    size: 0.28,
    map: softDotMap || null,
    color: 0xffe4b4,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  group.add(new THREE.Points(moteGeo, moteMat));
  parent.add(group);

  const tmpInner = new THREE.Color();
  const tmpOuter = new THREE.Color();
  const tmpPaperInner = new THREE.Color();
  const tmpPaperOuter = new THREE.Color();
  const tmpTint = new THREE.Color();
  const cLightLift = new THREE.Color(0xf6f8fc);
  // 童话纸艺 360° 剪纸雪山背景专用亮雪雾色板（消除午后/清晨旧版深棕影棚雾造成的暗褐环带）
  const cPaperDayIn = new THREE.Color(0xdce6f0);
  const cPaperDayOut = new THREE.Color(0xb8cade);
  const cPaperNightIn = new THREE.Color(0x4a668a);
  const cPaperNightOut = new THREE.Color(0x21354f);

  return {
    update(elapsed, nightFactor, skyWeights, fogColor, horizonColor) {
      mistMat.uniforms.uTime.value = elapsed;
      const nf = clamp(nightFactor || 0, 0, 1);
      const wPaper = clamp(skyWeights?.papercraft ?? 1, 0, 1);
      // 直接以当前时间线真实雾色与天空地平线色为基底，童话纸艺态则自动对齐雪山浅雪雾色板！
      if (fogColor && horizonColor) {
        tmpOuter.copy(fogColor).lerp(horizonColor, 0.32);
        tmpInner.copy(horizonColor).lerp(cLightLift, lerp(0.28, 0.14, nf));
        if (wPaper > 0.01) {
          tmpPaperInner.copy(cPaperDayIn).lerp(cPaperNightIn, nf);
          tmpPaperOuter.copy(cPaperDayOut).lerp(cPaperNightOut, nf);
          tmpInner.lerp(tmpPaperInner, wPaper);
          tmpOuter.lerp(tmpPaperOuter, wPaper);
        }
        if (skyWeights?.aurora > 0.05) {
          tmpInner.lerp(tmpTint.setHex(0x88d4e8), skyWeights.aurora * 0.28);
        } else if (skyWeights?.candyland > 0.05) {
          tmpInner.lerp(tmpTint.setHex(0xf6dbe8), skyWeights.candyland * 0.34);
          tmpOuter.lerp(tmpTint.setHex(0xdcb8cc), skyWeights.candyland * 0.26);
        } else if (skyWeights?.inkwinter > 0.05) {
          tmpInner.lerp(tmpTint.setHex(0xdce6e4), skyWeights.inkwinter * 0.24);
        }
        mistMat.uniforms.uInnerColor.value.copy(tmpInner);
        mistMat.uniforms.uOuterColor.value.copy(tmpOuter);
      }

      moteMat.opacity = lerp(0.18, 0.42, nf);
      const posAttrM = moteGeo.attributes.position;
      for (let i = 0; i < moteCount; i++) {
        const s = moteSeeds[i];
        const cycle = (elapsed * s.speed + s.phase) % 1;
        const ang = s.a + Math.sin(elapsed * 0.22 + s.phase) * 0.06;
        posAttrM.setXYZ(i, Math.cos(ang) * s.rad, -0.38 + cycle * 1.85, Math.sin(ang) * s.rad);
      }
      posAttrM.needsUpdate = true;
    },
  };
}

/** 一次性预烘焙 512x512 可无缝平铺的柔和云雾灰度贴图（替代每帧 8 阶 GPU FBM） */
function createSeamlessMistTexture() {
  if (typeof document === 'undefined') return null;
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#555555';
  ctx.fillRect(0, 0, size, size);
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  // 绘制带 3x3 周期环绕的柔和径向云团，保证任意 UV 平铺 100% 无缝隙
  for (let i = 0; i < 42; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const r = 56 + rand() * 98;
    const bright = rand() > 0.35;
    const alpha = 0.06 + rand() * 0.09;
    const col = bright ? `255,255,255` : `24,24,24`;
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const x = cx + ox * size;
        const y = cy + oy * size;
        const g = ctx.createRadialGradient(x, y, r * 0.05, x, y, r);
        g.addColorStop(0, `rgba(${col},${alpha})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/** 创建带书脊微弧过渡曲线、烫金护角与外封面徽章的单侧精装书翼 */
function createBookWing(m, side, foldLinesOut) {
  const wing = new THREE.Group();
  const sign = side === 'right' ? 1 : -1;
  const coverW = BOOK_HALF_W + 0.36;
  const coverD = BOOK_DEPTH + 0.6;
  const coverCenterX = sign * (coverW * 0.5 + 0.04);

  // 1. 森林绿圆角精装硬壳封面底板
  const cover = new THREE.Mesh(rbox(coverW, COVER_THICKNESS, coverD, 0.055, 2), m.bookCover);
  cover.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS * 0.5, 0);
  cover.castShadow = true;
  cover.receiveShadow = true;
  wing.add(cover);

  // 2. 外壳烫金细边框与四角圆润金属护角
  const trim = new THREE.Mesh(rbox(coverW + 0.03, 0.032, coverD + 0.03, 0.014, 2), m.bookSpineGold);
  trim.position.set(coverCenterX, -PAGE_THICKNESS - 0.014, 0);
  wing.add(trim);

  // 左封面外侧（合拢时朝上作为书本正面封面）烫金边框、书纹星徽与四角花饰
  if (side === 'left') {
    const outerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(coverW - 1.15, 0.024, coverD - 1.35),
      m.bookSpineGold
    );
    outerFrame.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.008, 0);
    wing.add(outerFrame);

    const innerCloth = new THREE.Mesh(
      new THREE.BoxGeometry(coverW - 1.38, 0.03, coverD - 1.58),
      m.bookCover
    );
    innerCloth.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.01, 0);
    wing.add(innerCloth);

    const emblem = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.05, 0.036, 28),
      m.bookSpineGold
    );
    emblem.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.014, -0.35);
    wing.add(emblem);

    const emblemInner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.84, 0.04, 24),
      m.crimson
    );
    emblemInner.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.015, -0.35);
    wing.add(emblemInner);
  }

  for (const cz of [-1, 1]) {
    const corner = new THREE.Mesh(rbox(0.68, COVER_THICKNESS + 0.025, 0.68, 0.04, 2), m.bookSpineGold);
    corner.position.set(
      sign * (coverW - 0.24),
      -PAGE_THICKNESS - COVER_THICKNESS * 0.5,
      cz * (coverD * 0.5 - 0.26)
    );
    wing.add(corner);
  }

  // 3. 叠层弧面书页主体（侧面使用层叠横纹贴图，靠近书脊带微弧下沉坡度模拟真实精装摊开感）
  const pageTopMat = side === 'left' ? m.pageTopLeft : m.pageTopRight;
  const pageMats = [m.pageEdge, m.pageEdge, pageTopMat, m.pageLinen, m.pageEdge, m.pageEdge];
  const pageW = BOOK_HALF_W - 0.08;
  const pageBlock = new THREE.Mesh(new THREE.BoxGeometry(pageW, PAGE_THICKNESS, BOOK_DEPTH), pageMats);
  pageBlock.position.set(sign * (pageW * 0.5 + 0.08), -PAGE_THICKNESS * 0.5, 0);
  pageBlock.castShadow = true;
  pageBlock.receiveShadow = true;
  wing.add(pageBlock);

  // 前/后侧面贴附薄弧形装饰页层（增强“厚厚一叠手工书页”的立体层次）
  for (const step of [0.05, 0.11]) {
    const sheet = new THREE.Mesh(
      new THREE.BoxGeometry(pageW - step * 0.9, 0.028, BOOK_DEPTH - step * 0.5),
      m.paperSnow
    );
    sheet.position.set(sign * (pageW * 0.5 + 0.08), -step * 1.4, 0);
    sheet.receiveShadow = true;
    wing.add(sheet);
  }

  // 书页顶面折痕蓝图边线
  const wire = new THREE.LineSegments(
    new THREE.EdgesGeometry(pageBlock.geometry, 30),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.55 })
  );
  wire.visible = false;
  pageBlock.add(wire);
  foldLinesOut.push(wire);

  return wing;
}

/** 复古黄铜手工剪刀（呼应方案三桌面温润手作氛围） */
function addScissors(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const bladeGeo = new THREE.BoxGeometry(0.15, 0.036, 2.35);
  const b1 = new THREE.Mesh(bladeGeo, m.metalDark);
  b1.position.set(0.075, 0.02, 0.62);
  b1.rotation.y = -0.13;
  b1.castShadow = true;
  const b2 = new THREE.Mesh(bladeGeo, m.metalDark);
  b2.position.set(-0.075, 0.052, 0.62);
  b2.rotation.y = 0.13;
  b2.castShadow = true;

  const handleGeo = new THREE.TorusGeometry(0.36, 0.075, 10, 22);
  const h1 = new THREE.Mesh(handleGeo, m.brass);
  h1.rotation.x = Math.PI / 2;
  h1.scale.set(1.0, 1.18, 1.0);
  h1.position.set(-0.34, 0.072, -0.78);
  h1.castShadow = true;
  const h2 = new THREE.Mesh(handleGeo, m.brass);
  h2.rotation.x = Math.PI / 2;
  h2.scale.set(1.0, 1.18, 1.0);
  h2.position.set(0.34, 0.072, -0.78);
  h2.castShadow = true;

  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 12), m.brass);
  pivot.position.set(0, 0.048, 0.12);

  g.add(b1, b2, h1, h2, pivot);
  parent.add(g);
}

/** 立体折纸小星星（奶油卡纸手工折叠感） */
function addOrigamiStar(parent, m, x, y, z, radius, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.34, radius, 4), m.kraft);
    spike.rotation.z = -Math.PI * 0.5;
    spike.rotation.y = a;
    spike.position.set(Math.cos(a) * radius * 0.42, 0.08, -Math.sin(a) * radius * 0.42);
    spike.scale.set(1, 1, 0.42);
    spike.castShadow = true;
    g.add(spike);
  }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.2, radius * 0.32, 0.14, 5), m.paperSnow);
  cap.position.y = 0.08;
  g.add(cap);
  parent.add(g);
}

/** 手工窑变陶杯热可可 + 柔和上升的半透明热气 */
function addCocoaMug(parent, m, x, y, z, softDotMap) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.userData.noBatch = true;

  const ceramicMat = new THREE.MeshStandardMaterial({
    color: 0xd9cbb8,
    roughness: 0.58,
    metalness: 0.04,
  });
  const cocoaMat = new THREE.MeshStandardMaterial({
    color: 0x4b2b1a,
    roughness: 0.24,
    metalness: 0.08,
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.5, 0.92, 24), ceramicMat);
  body.position.y = 0.46;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.04, 8, 24), ceramicMat);
  rim.rotation.x = Math.PI * 0.5;
  rim.position.y = 0.91;
  g.add(rim);

  const liquid = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), cocoaMat);
  liquid.rotation.x = -Math.PI * 0.5;
  liquid.position.y = 0.85;
  g.add(liquid);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.065, 8, 18, Math.PI * 1.15), ceramicMat);
  handle.rotation.z = -Math.PI * 0.57;
  handle.position.set(0.52, 0.48, 0);
  handle.castShadow = true;
  g.add(handle);

  // 3 缕极淡柔和热气 Sprite
  const puffs = [];
  for (let i = 0; i < 3; i++) {
    const spMat = new THREE.SpriteMaterial({
      map: softDotMap || null,
      color: 0xfff4e6,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(spMat);
    sp.scale.set(0.55, 0.72, 1);
    g.add(sp);
    puffs.push({ sp, mat: spMat, phase: i / 3 });
  }

  parent.add(g);
  return {
    update(elapsed) {
      for (const p of puffs) {
        const t = (elapsed * 0.26 + p.phase) % 1;
        p.sp.position.set(
          Math.sin(elapsed * 1.4 + p.phase * 6.28) * 0.14 * t,
          0.95 + t * 1.15,
          Math.cos(elapsed * 1.1 + p.phase * 6.28) * 0.1 * t
        );
        const s = lerp(0.38, 0.95, t);
        p.sp.scale.set(s, s * 1.25, 1);
        p.mat.opacity = Math.sin(t * Math.PI) * 0.2;
      }
    },
  };
}

/** 桌面暖光玻璃小蜡烛（零动态 PointLight 开销：用贴地暖金加法光池替代全场景逐像素点光计算） */
function addVotiveCandle(parent, m, x, y, z, softDotMap) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.userData.noBatch = true;

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffd298,
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.31, 0.56, 20), glassMat);
  glass.position.y = 0.28;
  g.add(glass);

  const wax = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.28, 0.36, 18),
    new THREE.MeshStandardMaterial({ color: 0xfff0d4, roughness: 0.82 })
  );
  wax.position.y = 0.2;
  g.add(wax);

  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xfff4c2,
    emissive: 0xffa638,
    emissiveIntensity: 3.2,
    roughness: 0.2,
  });
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), flameMat);
  flame.scale.set(0.62, 1.55, 0.62);
  flame.position.y = 0.51;
  g.add(flame);

  // 贴在木桌表面的柔和暖光晕光池（几乎零 GPU 开销，替代全场景 PointLight 着色负担）
  const poolMat = new THREE.MeshBasicMaterial({
    map: softDotMap || null,
    color: 0xffb858,
    transparent: true,
    opacity: 0.38,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), poolMat);
  pool.rotation.x = -Math.PI * 0.5;
  pool.position.y = 0.008;
  g.add(pool);

  parent.add(g);
  return {
    update(elapsed, nightFactor) {
      const flick = 0.92 + Math.sin(elapsed * 11.5) * 0.06 + Math.cos(elapsed * 18.3) * 0.04;
      flame.scale.set(0.62, 1.55 * flick, 0.62);
      flame.position.x = Math.sin(elapsed * 9.2) * 0.008;
      poolMat.opacity = lerp(0.18, 0.54, clamp(nightFactor || 0, 0, 1)) * flick;
      flameMat.emissiveIntensity = lerp(2.2, 3.8, clamp(nightFactor || 0, 0, 1)) * flick;
    },
  };
}

/** 手工木直尺（置于右侧铅笔旁，带刻度装饰线） */
function addWoodenRuler(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  const bar = new THREE.Mesh(rbox(2.85, 0.045, 0.42, 0.01, 1), m.cottageWood);
  bar.castShadow = true;
  bar.receiveShadow = true;
  g.add(bar);
  for (let i = -5; i <= 5; i++) {
    const tick = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.048, i % 2 === 0 ? 0.14 : 0.08),
      m.barkDark
    );
    tick.position.set(i * 0.24, 0.002, -0.14);
    g.add(tick);
  }
  parent.add(g);
}

/** 六角雪花剪纸模版道具 */
function addSnowflakeCutout(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  for (let i = 0; i < 3; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.024, 0.1), m.paperSnow);
    bar.rotation.y = (i * Math.PI) / 3;
    bar.castShadow = true;
    bar.receiveShadow = true;
    g.add(bar);
  }
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.026, 6), m.paperSnow);
  g.add(core);
  parent.add(g);
}

/** 蜡笔道具 */
function addCrayon(parent, m, x, y, z, color, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.set(0, rotY, Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.72 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.98, 12), mat);
  body.castShadow = true;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 12), mat);
  tip.position.y = 1.17;
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 1.2, 12), m.kraft);
  g.add(body, tip, wrap);
  parent.add(g);
}

/** 六角木杆削尖铅笔 */
function addPencil(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.set(0, rotY, Math.PI / 2);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.85, 6), m.kraft);
  body.castShadow = true;
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 8), m.cottageWood);
  wood.position.y = 1.6;
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.13, 8), m.metalDark);
  lead.position.y = 1.73;
  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.2, 10), m.brass);
  ferrule.position.y = -1.44;
  const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 10), m.crimson);
  eraser.position.y = -1.62;
  g.add(body, wood, lead, ferrule, eraser);
  parent.add(g);
}

/** 蓬松象牙白毛线球 */
function addYarnBall(parent, m, x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.74, 18, 14), m.cotton);
  core.castShadow = true;
  core.receiveShadow = true;
  g.add(core);

  const torusGeo = new THREE.TorusGeometry(0.75, 0.046, 8, 28);
  for (let i = 0; i < 6; i++) {
    const ring = new THREE.Mesh(torusGeo, i % 2 === 0 ? m.paperSnow : m.cotton);
    ring.rotation.set(i * 0.72, i * 0.58, 0.35 + i * 0.18);
    g.add(ring);
  }
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.4, -0.5, 0.45),
    new THREE.Vector3(0.9, -0.68, 0.85),
    new THREE.Vector3(1.22, -0.72, 1.25),
    new THREE.Vector3(0.95, -0.72, 1.72),
  ]);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 18, 0.034, 6, false), m.paperSnow);
  g.add(tail);
  parent.add(g);
}

/** 散落的牛皮卡纸碎纸片 */
function addPaperScraps(parent, m) {
  const scraps = [
    { x: 9.25, z: -0.55, w: 1.85, d: 1.45, r: 0.24, mat: m.kraft },
    { x: 9.35, z: 0.75, w: 1.35, d: 1.0, r: -0.34, mat: m.paperSnow },
    { x: -9.5, z: 0.95, w: 1.55, d: 1.15, r: -0.26, mat: m.kraft },
    { x: -9.85, z: -0.35, w: 1.1, d: 0.82, r: 0.48, mat: m.paperSnow },
    { x: 1.85, z: 6.25, w: 1.38, d: 0.82, r: 0.18, mat: m.kraft },
  ];
  for (const s of scraps) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, 0.03, s.d), s.mat);
    mesh.position.set(s.x, -0.402, s.z);
    mesh.rotation.y = s.r;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    parent.add(mesh);
  }
}
