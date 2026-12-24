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

  // ==================== 1. 圆形胡桃木手作桌 + 古铜细镶边 + 厚实倒角桌裙 ====================
  // 顶面严格落在 y = -0.42，确保精装立体书封底（y = -0.28 - 0.14 = -0.42）零缝隙稳落桌面
  const deskTopGeo = new THREE.CylinderGeometry(DESK_RADIUS - 0.04, DESK_RADIUS + 0.08, 0.38, 84);
  const deskMesh = new THREE.Mesh(deskTopGeo, m.woodDesk);
  deskMesh.position.set(0, -0.61, 0);
  deskMesh.receiveShadow = true;
  deskGroup.add(deskMesh);

  // 桌沿纤细古铜装饰镶边（呼应概念稿桌面精致镶铜收口）
  const brassRim = new THREE.Mesh(
    new THREE.TorusGeometry(DESK_RADIUS - 0.16, 0.042, 10, 96),
    m.brass
  );
  brassRim.rotation.x = Math.PI * 0.5;
  brassRim.position.set(0, -0.416, 0);
  brassRim.receiveShadow = true;
  deskGroup.add(brassRim);

  // 厚实深胡桃木倒角桌裙与承托底柱（防止低俯角透过云海看到薄片桌底）
  const darkWalnutMat = new THREE.MeshStandardMaterial({
    color: 0x3b2416,
    roughness: 0.72,
    metalness: 0.04,
  });
  const apron = new THREE.Mesh(
    new THREE.CylinderGeometry(DESK_RADIUS - 0.25, DESK_RADIUS - 1.1, 0.72, 64),
    darkWalnutMat
  );
  apron.position.set(0, -1.16, 0);
  deskGroup.add(apron);

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(DESK_RADIUS - 1.9, DESK_RADIUS - 3.2, 2.2, 48),
    darkWalnutMat
  );
  pedestal.position.set(0, -2.6, 0);
  deskGroup.add(pedestal);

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
  const candleCtrl = addVotiveCandle(deskGroup, m, 10.02, -0.42, 1.92);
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
   * 每帧更新桌面烛火摇曳、热可可袅袅轻烟以及 360° 环桌云海薄雾配色与流动。
   * @param {number} elapsed 运行总时间（秒）
   * @param {number} nightFactor 昼夜因子 [0, 1]
   * @param {Record<string, number>} skyWeights 六大主题天空平滑混合权重
   */
  function updateDeskAtmosphere(elapsed, nightFactor, skyWeights) {
    candleCtrl.update(elapsed, nightFactor);
    cocoaSteam.update(elapsed);
    cloudSea.update(elapsed, nightFactor, skyWeights);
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
 * 构建 360° 无护栏云海薄雾环：双层 GLSL 动态卷云薄雾 + 环桌上升暖金星屑光斑。
 * 类比摄影布光：利用柔雾环无缝承托圆桌边缘，令现实胡桃木手作桌自然融进 6 大主题远景世界。
 */
function buildCloudSeaRing(parent, softDotMap) {
  const group = new THREE.Group();
  group.name = 'desk-cloud-sea';
  // 禁止被静态合批器吞并，确保 ShaderMaterial 与粒子每帧流畅驱动
  group.userData.noBatch = true;
  group.userData.clipIgnore = true;

  const vertShader = /* glsl */ `
    varying vec3 vWorldPos;
    varying vec2 vLocalXZ;
    void main() {
      vLocalXZ = position.xy;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  // 共享 FBM 噪声片元：生成丝滑流动的多层云海，径向平滑羽化杜绝一切硬切边
  const makeMistShader = ({ innerR, peakR, outerR, baseAlpha, speed, scale }) =>
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Color(0xdce8f6) },
        uColorOuter: { value: new THREE.Color(0x526e94) },
        uGlowColor: { value: new THREE.Color(0xffdfa8) },
        uOpacity: { value: baseAlpha },
        uInnerR: { value: innerR },
        uPeakR: { value: peakR },
        uOuterR: { value: outerR },
        uSpeed: { value: speed },
        uScale: { value: scale },
      },
      vertexShader: vertShader,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColorCore;
        uniform vec3 uColorOuter;
        uniform vec3 uGlowColor;
        uniform float uOpacity;
        uniform float uInnerR;
        uniform float uPeakR;
        uniform float uOuterR;
        uniform float uSpeed;
        uniform float uScale;
        varying vec2 vLocalXZ;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.04 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          float r = length(vLocalXZ);
          float ang = atan(vLocalXZ.y, vLocalXZ.x);
          // 柔和径向包络：紧贴圆桌边缘内侧平滑淡入，向外铺开至远景山脚柔化消隐
          float fadeIn = smoothstep(uInnerR, uPeakR, r);
          float fadeOut = 1.0 - smoothstep(uPeakR + 1.2, uOuterR, r);
          float radialMask = fadeIn * fadeOut;
          if (radialMask < 0.002) discard;

          vec2 flowA = vLocalXZ * uScale + vec2(uTime * uSpeed, -uTime * uSpeed * 0.62);
          vec2 flowB = vLocalXZ * (uScale * 1.75) + vec2(-uTime * uSpeed * 0.55, uTime * uSpeed * 0.48);
          float n1 = fbm(flowA);
          float n2 = fbm(flowB + vec2(sin(ang * 3.0) * 0.35, cos(ang * 3.0) * 0.35));
          float cloud = smoothstep(0.24, 0.82, n1 * 0.65 + n2 * 0.45);

          float rimProximity = 1.0 - smoothstep(uInnerR, uPeakR + 3.2, r);
          vec3 col = mix(uColorOuter, uColorCore, clamp(cloud * 0.85 + rimProximity * 0.35, 0.0, 1.0));
          // 桌沿处轻度承接立体书与桌面烛光的暖色散射，实现光影统一
          col = mix(col, uGlowColor, rimProximity * 0.24 * cloud);

          float alpha = radialMask * (0.28 + 0.72 * cloud) * uOpacity;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

  // 底层厚云海裙环（y = -0.86，半径 11.4 -> 31.0，严密托住圆桌下方杜绝深渊穿帮）
  const baseMistMat = makeMistShader({
    innerR: 11.4,
    peakR: 14.3,
    outerR: 31.0,
    baseAlpha: 0.92,
    speed: 0.08,
    scale: 0.125,
  });
  const baseRingGeo = new THREE.RingGeometry(11.2, 31.2, 96, 10);
  const baseRing = new THREE.Mesh(baseRingGeo, baseMistMat);
  baseRing.rotation.x = -Math.PI * 0.5;
  baseRing.position.y = -0.84;
  group.add(baseRing);

  // 上层轻盈贴沿雾缕（y = -0.32，轻轻拂过古铜圆桌外沿 r=12.2..21.5，柔化硬木切边）
  const rimMistMat = makeMistShader({
    innerR: 12.15,
    peakR: 13.9,
    outerR: 22.0,
    baseAlpha: 0.78,
    speed: 0.13,
    scale: 0.17,
  });
  const rimRingGeo = new THREE.RingGeometry(12.0, 22.2, 96, 6);
  const rimRing = new THREE.Mesh(rimRingGeo, rimMistMat);
  rimRing.rotation.x = -Math.PI * 0.5;
  rimRing.position.y = -0.32;
  group.add(rimRing);

  // 立体云团柔雾环（36 朵面向相机的蓬松程序化云朵 Sprite 紧贴圆桌外沿 r=13.2..16.2 缓慢流动，
  // 从任意 360° 俯仰角彻底柔化胡桃木圆桌外圈切边，1:1 还原方案三「云海抱桌」绘本氛围）
  const cloudPuffTex = createCloudPuffTexture();
  const cloudPuffs = [];
  const puffCount = 36;
  for (let i = 0; i < puffCount; i++) {
    const a = (i / puffCount) * Math.PI * 2 + (i % 3) * 0.05;
    const isOuter = i % 2 === 1;
    const rad = isOuter ? DESK_RADIUS + 1.55 + (i % 5) * 0.32 : DESK_RADIUS - 0.15 + (i % 4) * 0.28;
    const baseY = isOuter ? -0.38 + (i % 3) * 0.24 : -0.48 + (i % 3) * 0.18;
    const scaleX = isOuter ? 7.6 + (i % 4) * 1.1 : 5.4 + (i % 3) * 0.85;
    const scaleY = scaleX * (isOuter ? 0.44 : 0.36);
    const spMat = new THREE.SpriteMaterial({
      map: cloudPuffTex || softDotMap || null,
      color: 0xdce8f6,
      transparent: true,
      opacity: isOuter ? 0.36 : 0.44,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(spMat);
    sp.position.set(Math.cos(a) * rad, baseY, Math.sin(a) * rad);
    sp.scale.set(scaleX, scaleY, 1);
    group.add(sp);
    cloudPuffs.push({ sp, mat: spMat, a, rad, baseY, baseOpacity: isOuter ? 0.34 : 0.42, phase: i * 0.67, speed: (isOuter ? 0.012 : 0.018) * (i % 2 === 0 ? 1 : -1) });
  }

  // 环桌漂浮的柔光星屑 / 暖金散景微粒（56 颗轻柔缓缓上升）
  const moteCount = 56;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeeds = [];
  for (let i = 0; i < moteCount; i++) {
    const a = (i / moteCount) * Math.PI * 2 + (i % 7) * 0.19;
    const rad = DESK_RADIUS - 0.4 + ((i * 37) % 100) / 100 * 4.4;
    const y0 = -0.45 + ((i * 53) % 100) / 100 * 1.9;
    motePos[i * 3] = Math.cos(a) * rad;
    motePos[i * 3 + 1] = y0;
    motePos[i * 3 + 2] = Math.sin(a) * rad;
    moteSeeds.push({ a, rad, phase: i * 0.71, speed: 0.14 + (i % 5) * 0.04 });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    size: 0.34,
    map: softDotMap || null,
    color: 0xffe4b4,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  group.add(motes);

  parent.add(group);

  // 预分配 6 大主题云海配色（昼/夜与六主题全平滑过渡，零每帧对象分配）
  const THEME_KEYS = ['papercraft', 'steampunk', 'constellation', 'candyland', 'inkwinter', 'aurora'];
  const coreDay = {
    papercraft: new THREE.Color(0xeef3f9),
    steampunk: new THREE.Color(0xe5cfa8),
    constellation: new THREE.Color(0x9fb8e8),
    candyland: new THREE.Color(0xfae5ee),
    inkwinter: new THREE.Color(0xe6ecea),
    aurora: new THREE.Color(0xd2eef8),
  };
  const coreNight = {
    papercraft: new THREE.Color(0x88a8cc),
    steampunk: new THREE.Color(0xb68b5a),
    constellation: new THREE.Color(0x637db8),
    candyland: new THREE.Color(0xc899ba),
    inkwinter: new THREE.Color(0x8fa8ad),
    aurora: new THREE.Color(0x7cc8de),
  };
  const outerDay = {
    papercraft: new THREE.Color(0xb4cae0),
    steampunk: new THREE.Color(0x9e7448),
    constellation: new THREE.Color(0x3a528a),
    candyland: new THREE.Color(0xddb8d0),
    inkwinter: new THREE.Color(0xa6b9bc),
    aurora: new THREE.Color(0x6d9bb8),
  };
  const outerNight = {
    papercraft: new THREE.Color(0x283e5c),
    steampunk: new THREE.Color(0x4a2f1d),
    constellation: new THREE.Color(0x162246),
    candyland: new THREE.Color(0x523454),
    inkwinter: new THREE.Color(0x263940),
    aurora: new THREE.Color(0x1e4a5e),
  };
  const glowPalette = {
    papercraft: new THREE.Color(0xffdfa6),
    steampunk: new THREE.Color(0xffc978),
    constellation: new THREE.Color(0xc7dcff),
    candyland: new THREE.Color(0xffd8ea),
    inkwinter: new THREE.Color(0xf6e6c8),
    aurora: new THREE.Color(0x92f0e4),
  };

  const tmpDay = new THREE.Color();
  const tmpNight = new THREE.Color();
  const blendPal = (out, pal, w) => {
    let sum = 0;
    for (const k of THEME_KEYS) sum += w[k] || 0;
    const inv = sum > 1e-5 ? 1 / sum : 1;
    out.setRGB(0, 0, 0);
    for (const k of THEME_KEYS) {
      const wk = (w[k] || 0) * inv;
      if (wk > 1e-5) {
        const c = pal[k];
        out.r += c.r * wk;
        out.g += c.g * wk;
        out.b += c.b * wk;
      }
    }
  };

  return {
    update(elapsed, nightFactor, skyWeights) {
      baseMistMat.uniforms.uTime.value = elapsed;
      rimMistMat.uniforms.uTime.value = elapsed * 1.15;

      const w = skyWeights || { papercraft: 1 };
      const nf = clamp(nightFactor || 0, 0, 1);

      blendPal(tmpDay, coreDay, w);
      blendPal(tmpNight, coreNight, w);
      baseMistMat.uniforms.uColorCore.value.copy(tmpDay).lerp(tmpNight, nf);
      rimMistMat.uniforms.uColorCore.value.copy(baseMistMat.uniforms.uColorCore.value);

      blendPal(tmpDay, outerDay, w);
      blendPal(tmpNight, outerNight, w);
      baseMistMat.uniforms.uColorOuter.value.copy(tmpDay).lerp(tmpNight, nf);
      rimMistMat.uniforms.uColorOuter.value.copy(baseMistMat.uniforms.uColorOuter.value);

      blendPal(baseMistMat.uniforms.uGlowColor.value, glowPalette, w);
      rimMistMat.uniforms.uGlowColor.value.copy(baseMistMat.uniforms.uGlowColor.value);
      moteMat.color.copy(baseMistMat.uniforms.uGlowColor.value);
      moteMat.opacity = lerp(0.28, 0.56, nf);

      // 同步 36 朵环桌云团 Sprite 的主题氛围色与轻柔漂浮
      for (let i = 0; i < cloudPuffs.length; i++) {
        const cp = cloudPuffs[i];
        const ang = cp.a + elapsed * cp.speed;
        cp.sp.position.set(
          Math.cos(ang) * cp.rad,
          cp.baseY + Math.sin(elapsed * 0.45 + cp.phase) * 0.12,
          Math.sin(ang) * cp.rad
        );
        cp.mat.color.copy(baseMistMat.uniforms.uColorCore.value);
        cp.mat.opacity = cp.baseOpacity * (0.86 + Math.sin(elapsed * 0.6 + cp.phase) * 0.14);
      }

      const posAttr = moteGeo.attributes.position;
      for (let i = 0; i < moteCount; i++) {
        const s = moteSeeds[i];
        const cycle = (elapsed * s.speed + s.phase) % 1;
        const ang = s.a + Math.sin(elapsed * 0.25 + s.phase) * 0.08;
        posAttr.setXYZ(i, Math.cos(ang) * s.rad, -0.42 + cycle * 2.1, Math.sin(ang) * s.rad);
      }
      posAttr.needsUpdate = true;
    },
  };
}

/** 程序化生成多团叠加蓬松云雾贴图（边缘 100% 羽化为零，杜绝矩形边界） */
function createCloudPuffTexture() {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  const blobs = [
    [128, 134, 96, 0.52],
    [82, 142, 68, 0.42],
    [174, 140, 68, 0.42],
    [108, 108, 62, 0.38],
    [152, 112, 58, 0.36],
  ];
  for (const [bx, by, br, alpha] of blobs) {
    const g = ctx.createRadialGradient(bx, by, br * 0.08, bx, by, br);
    g.addColorStop(0.0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.55, `rgba(255,255,255,${alpha * 0.45})`);
    g.addColorStop(1.0, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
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

/** 桌面暖光玻璃小蜡烛（含跳动火苗与真实暖黄木纹反光点光源） */
function addVotiveCandle(parent, m, x, y, z) {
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

  const light = new THREE.PointLight(0xffb450, 1.35, 8.8, 1.75);
  light.position.set(0, 0.72, 0);
  g.add(light);

  parent.add(g);
  return {
    update(elapsed, nightFactor) {
      const flick = 0.92 + Math.sin(elapsed * 11.5) * 0.06 + Math.cos(elapsed * 18.3) * 0.04;
      flame.scale.set(0.62, 1.55 * flick, 0.62);
      flame.position.x = Math.sin(elapsed * 9.2) * 0.008;
      light.intensity = lerp(0.55, 2.15, clamp(nightFactor || 0, 0, 1)) * flick;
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
