/**
 * 模块职责：连续昼夜时间线（06:00 ~ 24:00）与多层级光照照明系统（对应设计图 Sheet [08/10]）。
 * 支持清晨、午后、黄昏、雪夜 4 档关键帧色温平滑插值，同步驱动天空背景渐变、太阳/月光阴影、
 * 环境半球光、木屋窗户/路灯/圣诞树彩灯自发光及雪夜星空点。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';

/** 4 档昼夜光照关键帧定义（定格动画深胡桃木影棚暖调，强化明暗层次与微缩抓地质感） */
const KEYFRAMES = [
  {
    hour: 6.0, // 清晨：柔和玫瑰琥珀晨光与温暖影棚远景
    skyTop: new THREE.Color(0x523f48),
    skyBottom: new THREE.Color(0x9e7458),
    fog: new THREE.Color(0x7d5a46),
    keyColor: new THREE.Color(0xffd092),
    keyIntensity: 1.92,
    keyPos: new THREE.Vector3(-12, 9.2, 8.5),
    hemiSky: new THREE.Color(0xe8d5c2),
    hemiGround: new THREE.Color(0x563c2b),
    hemiIntensity: 0.58,
    fillIntensity: 0.28,
    fogDensity: 0.009,
    nightFactor: 0.22,
  },
  {
    hour: 13.0, // 午后：深暖胡桃木影棚背景 + 立体斜阳高反差（彻底告别浅灰发平感）
    skyTop: new THREE.Color(0x322118),
    skyBottom: new THREE.Color(0x5b3d2a),
    fog: new THREE.Color(0x493122),
    keyColor: new THREE.Color(0xffe1b5),
    keyIntensity: 2.05,
    keyPos: new THREE.Vector3(12.5, 11.6, 9.5),
    hemiSky: new THREE.Color(0xc2d8ee),
    hemiGround: new THREE.Color(0x4a3120),
    hemiIntensity: 0.42,
    fillIntensity: 0.22,
    fogDensity: 0.0072,
    nightFactor: 0.08,
  },
  {
    hour: 17.5, // 黄昏：深琥珀紫霞斜阳，窗灯与路灯温柔点亮
    skyTop: new THREE.Color(0x281e38),
    skyBottom: new THREE.Color(0xb25f36),
    fog: new THREE.Color(0x4d3038),
    keyColor: new THREE.Color(0xff9244),
    keyIntensity: 1.55,
    keyPos: new THREE.Vector3(14, 6.8, 6.5),
    hemiSky: new THREE.Color(0x6e4f62),
    hemiGround: new THREE.Color(0x302018),
    hemiIntensity: 0.36,
    fillIntensity: 0.18,
    fogDensity: 0.011,
    nightFactor: 0.72,
  },
  {
    hour: 22.0, // 雪夜：深邃童话午夜靛蓝 + 冷银月光 + 金珀暖窗/火车实时聚光强反差
    skyTop: new THREE.Color(0x07101e),
    skyBottom: new THREE.Color(0x13243b),
    fog: new THREE.Color(0x0e1c2f),
    keyColor: new THREE.Color(0x84b2ed),
    keyIntensity: 0.66,
    keyPos: new THREE.Vector3(-8.5, 12.5, 9),
    hemiSky: new THREE.Color(0x254266),
    hemiGround: new THREE.Color(0x140f0c),
    hemiIntensity: 0.22,
    fillIntensity: 0.13,
    fogDensity: 0.014,
    nightFactor: 1.0,
  },
];

/**
 * 初始化昼夜灯光、渐变天空穹顶与雪夜星辰层。
 * @param {THREE.Scene} scene Three.js 场景
 * @param {THREE.Texture} softDotMap 软点贴图
 * @param {{ isMobile?: boolean }} [opts] 设备分级配置
 */
export function createLightingAndTime(scene, softDotMap, opts = {}) {
  const isHighQuality = opts.qualityTier === 'high';
  // 1. 主方向光：独显/Apple Silicon 满血高画质档启用 2048 柔阴影，核显/移动端使用 1024 高效阴影
  const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.0);
  keyLight.position.set(10, 16, 11);
  keyLight.castShadow = true;
  const shadowSize = isHighQuality ? 2048 : 1024;
  keyLight.shadow.mapSize.set(shadowSize, shadowSize);
  if (isHighQuality) {
    keyLight.shadow.radius = 2.2;
  }
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 36;
  const d = 9.4;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0012;
  keyLight.shadow.normalBias = 0.05;
  scene.add(keyLight);

  // 2. 半球环境光（模拟天空漫反射与木桌面暖色反弹光，避免背光面死黑）
  const hemiLight = new THREE.HemisphereLight(0xfbf7f0, 0x8f745c, 1.2);
  scene.add(hemiLight);

  // 3. 柔和冷色补光（勾勒雪坡与折纸褶皱的冷暖反差棱线）
  const fillLight = new THREE.DirectionalLight(0xb6d4ee, 0.55);
  fillLight.position.set(-11, 7, -9);
  scene.add(fillLight);

  // 4. 远景柔和雾效，使工作台边缘自然融入天空色调
  const fog = new THREE.FogExp2(0xede6da, 0.021);
  scene.fog = fog;

  // 5. 垂直渐变天空穹顶（自定义轻量 GLSL Shader）
  const skyUniforms = {
    uTopColor: { value: new THREE.Color(0xb6cedd) }, // 天顶色（linear）
    uBottomColor: { value: new THREE.Color(0xf2ebe0) }, // 地平线色（linear）
  };
  const skyGeo = new THREE.SphereGeometry(56, 28, 18);
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      varying vec3 vWorldPos;
      void main() {
        // 将高度归一化到 [0, 1]，使用幂次使地平线暖光区域更宽阔柔和
        float h = clamp((normalize(vWorldPos).y + 0.12) / 0.88, 0.0, 1.0);
        vec3 col = mix(uBottomColor, uTopColor, pow(h, 0.72));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyDome);

  // 6. 雪夜闪烁星空粒子
  const starCount = 240;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.25 + Math.random() * 0.75);
    const r = 42;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xfff3c8,
    map: softDotMap,
    size: 0.42,
    transparent: true,
    opacity: 0,
    alphaTest: 0.04,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  let currentNightFactor = 0;
  const tmpTop = new THREE.Color();
  const tmpBottom = new THREE.Color();

  /**
   * 按连续时间线小时数（6.0 ~ 24.0）与风格融合权重（0=纸艺, 1=蒸汽朋克）插值并刷新全场景灯光与天空。
   * @param {number} hour [6, 24]
   * @param {ReturnType<import('./dioramaWorld.js').createDioramaWorld>} world 场景世界引用
   * @param {number} [styleBlend=0] 蒸汽朋克风格光影权重 [0, 1]
   * @returns {number} 当前夜晚权重 [0, 1]
   */
  const spSkyTop = new THREE.Color(0x071324);
  const spSkyBottom = new THREE.Color(0x3a261c);
  const spFog = new THREE.Color(0x161722);
  const spKeyTint = new THREE.Color(0xffb45c);
  const spHemiSky = new THREE.Color(0x3e6298);
  const spHemiGround = new THREE.Color(0x6b3e1a);
  const paperFillColor = new THREE.Color(0xb6d4ee);
  const spFillTint = new THREE.Color(0x5e8ec9);

  // 星空星座主题：清冷蓝紫星月光染雪地，与树体/路灯/木屋/火车暖金光池形成电影级冷暖反差
  const zodSkyTop = new THREE.Color(0x030714);
  const zodSkyBottom = new THREE.Color(0x0b1838);
  const zodFog = new THREE.Color(0x060d24);
  const zodKeyTint = new THREE.Color(0xcfe0ff);
  const zodHemiSky = new THREE.Color(0x4b68c4);
  const zodHemiGround = new THREE.Color(0x1e183c);
  const zodFillTint = new THREE.Color(0x8eaaff);

  // 糖果姜饼仙境：草莓奶油暖粉霞光与焦糖烘焙暖光，清甜通透不发灰
  const cndSkyTop = new THREE.Color(0x3a203e);
  const cndSkyBottom = new THREE.Color(0xc46e82);
  const cndFog = new THREE.Color(0x522e42);
  const cndKeyTint = new THREE.Color(0xffe0d0);
  const cndHemiSky = new THREE.Color(0xf6bdd0);
  const cndHemiGround = new THREE.Color(0x744234);
  const cndFillTint = new THREE.Color(0xa6e8d4);

  // 水墨雪韵冬景：宣纸清雅青岚与朱砂宫灯暖辉冷暖相衬
  const inkSkyTop = new THREE.Color(0x142228);
  const inkSkyBottom = new THREE.Color(0x586b68);
  const inkFog = new THREE.Color(0x28383a);
  const inkKeyTint = new THREE.Color(0xffecd0);
  const inkHemiSky = new THREE.Color(0x9ac0b8);
  const inkHemiGround = new THREE.Color(0x3a2c24);
  const inkFillTint = new THREE.Color(0x78b0a8);

  // 北欧极光水晶冰宫：清冽北极星月银光 + 极光冰青补光，令拉丝铂银与切面冰晶剔透闪耀
  const aurSkyTop = new THREE.Color(0x061326);
  const aurSkyBottom = new THREE.Color(0x16324d);
  const aurFog = new THREE.Color(0x0e2136);
  const aurKeyTint = new THREE.Color(0xeaf5ff);
  const aurHemiSky = new THREE.Color(0x88d4f0);
  const aurHemiGround = new THREE.Color(0x26384e);
  const aurFillTint = new THREE.Color(0x72f0dc);

  function applyHour(hour, world, styleBlend = 0, zodiacBlend = 0, candyBlend = 0, inkBlend = 0, auroraBlend = 0) {
    const h = clamp(hour, 6, 24);
    const sb = clamp(styleBlend, 0, 1);
    const zb = clamp(zodiacBlend, 0, 1);
    const cb = clamp(candyBlend, 0, 1);
    const ib = clamp(inkBlend, 0, 1);
    const ab = clamp(auroraBlend, 0, 1);
    const anyStyle = Math.max(sb, zb, cb, ib, ab);
    let a = KEYFRAMES[0];
    let b = KEYFRAMES[KEYFRAMES.length - 1];
    let t = 0;

    if (h >= KEYFRAMES[KEYFRAMES.length - 1].hour) {
      a = b = KEYFRAMES[KEYFRAMES.length - 1];
      t = 0;
    } else {
      for (let i = 0; i < KEYFRAMES.length - 1; i++) {
        if (h >= KEYFRAMES[i].hour && h <= KEYFRAMES[i + 1].hour) {
          a = KEYFRAMES[i];
          b = KEYFRAMES[i + 1];
          t = (h - a.hour) / (b.hour - a.hour);
          break;
        }
      }
    }

    tmpTop.copy(a.skyTop).lerp(b.skyTop, t);
    tmpBottom.copy(a.skyBottom).lerp(b.skyBottom, t);
    tmpTop
      .lerp(spSkyTop, sb * 0.92)
      .lerp(zodSkyTop, zb * 0.96)
      .lerp(cndSkyTop, cb * 0.85)
      .lerp(inkSkyTop, ib * 0.82)
      .lerp(aurSkyTop, ab * 0.92);
    tmpBottom
      .lerp(spSkyBottom, sb * 0.92)
      .lerp(zodSkyBottom, zb * 0.94)
      .lerp(cndSkyBottom, cb * 0.85)
      .lerp(inkSkyBottom, ib * 0.82)
      .lerp(aurSkyBottom, ab * 0.90);
    skyUniforms.uTopColor.value.copy(tmpTop);
    skyUniforms.uBottomColor.value.copy(tmpBottom);

    fog.color
      .copy(a.fog)
      .lerp(b.fog, t)
      .lerp(spFog, sb * 0.85)
      .lerp(zodFog, zb * 0.92)
      .lerp(cndFog, cb * 0.72)
      .lerp(inkFog, ib * 0.72)
      .lerp(aurFog, ab * 0.86);
    // 主题态降低雾密度，保持糖霜/金属/朱砂漆面/深蓝珐琅与剔透水晶清澈通透
    fog.density =
      lerp(a.fogDensity ?? 0.012, b.fogDensity ?? 0.012, t) *
      lerp(1.0, 0.56, zb) *
      lerp(1.0, 0.62, sb) *
      lerp(1.0, 0.66, cb) *
      lerp(1.0, 0.70, ib) *
      lerp(1.0, 0.58, ab);
    if (scene.background && scene.background.isColor) scene.background.copy(fog.color);
    else scene.background = fog.color.clone();

    keyLight.color
      .copy(a.keyColor)
      .lerp(b.keyColor, t)
      .lerp(spKeyTint, sb * 0.72)
      .lerp(zodKeyTint, zb * 0.65)
      .lerp(cndKeyTint, cb * 0.68)
      .lerp(inkKeyTint, ib * 0.55)
      .lerp(aurKeyTint, ab * 0.76);
    const baseKeyI = lerp(a.keyIntensity, b.keyIntensity, t);
    // 糖果与水墨、极光保留清晰通透的冷白/暖白高光，朋克与星座偏戏剧夜景压暗
    const darkStyle = Math.max(sb, zb);
    keyLight.intensity =
      lerp(baseKeyI, Math.min(baseKeyI, 1.38), darkStyle * 0.76) *
      lerp(1.0, 1.06, cb) *
      lerp(1.0, 0.96, ib) *
      lerp(1.0, 1.02, ab);
    keyLight.position.copy(a.keyPos).lerp(b.keyPos, t);
    keyLight.position.y = lerp(keyLight.position.y, Math.min(keyLight.position.y, 9.2), anyStyle * 0.45);

    hemiLight.color
      .copy(a.hemiSky)
      .lerp(b.hemiSky, t)
      .lerp(spHemiSky, sb * 0.72)
      .lerp(zodHemiSky, zb * 0.80)
      .lerp(cndHemiSky, cb * 0.72)
      .lerp(inkHemiSky, ib * 0.74)
      .lerp(aurHemiSky, ab * 0.80);
    hemiLight.groundColor
      .copy(a.hemiGround)
      .lerp(b.hemiGround, t)
      .lerp(spHemiGround, sb * 0.72)
      .lerp(zodHemiGround, zb * 0.82)
      .lerp(cndHemiGround, cb * 0.68)
      .lerp(inkHemiGround, ib * 0.70)
      .lerp(aurHemiGround, ab * 0.76);
    hemiLight.intensity =
      lerp(lerp(a.hemiIntensity, b.hemiIntensity, t), 0.34, zb * 0.88) *
      lerp(1.0, 0.82, sb) *
      lerp(1.0, 1.18, cb) *
      lerp(1.0, 1.05, ib) *
      lerp(1.0, 1.04, ab);

    fillLight.color
      .copy(paperFillColor)
      .lerp(spFillTint, sb * 0.65)
      .lerp(zodFillTint, zb * 0.85)
      .lerp(cndFillTint, cb * 0.72)
      .lerp(inkFillTint, ib * 0.75)
      .lerp(aurFillTint, ab * 0.82);
    fillLight.intensity =
      lerp(lerp(a.fillIntensity, b.fillIntensity, t), 0.54, zb * 0.86) +
      sb * 0.08 +
      cb * 0.14 +
      ib * 0.12 +
      ab * 0.18;
    currentNightFactor = lerp(a.nightFactor, b.nightFactor, t);
    const effectiveGlow = clamp(Math.max(currentNightFactor, sb * 0.78, zb * 0.88, cb * 0.48, ib * 0.62, ab * 0.70), 0, 1);

    scene.environmentIntensity =
      lerp(0.24, 0.14, currentNightFactor) +
      sb * lerp(0.22, 0.16, currentNightFactor) +
      zb * lerp(0.42, 0.34, currentNightFactor) +
      cb * lerp(0.24, 0.18, currentNightFactor) +
      ib * lerp(0.28, 0.22, currentNightFactor) +
      ab * lerp(0.48, 0.42, currentNightFactor);

    // 三大主题（童话纸艺 / 蒸汽朋克 / 星空星座）均已拥有专属 360° 定制星穹，关闭旧版大圆点通用星场避免叠加
    void currentNightFactor;
    starMat.opacity = 0;

    // 同步点亮/调暗木屋窗户、路灯、圣诞树与火车暖光点光源
    if (world) {
      for (const w of world.emissiveWindows) {
        w.mat.emissiveIntensity = lerp(w.day, w.night, effectiveGlow);
      }
      for (const l of world.localLights) {
        l.light.intensity = lerp(l.day, l.night, effectiveGlow) * lerp(1.0, l.zodMult ?? 1.0, zb);
      }
    }
    return effectiveGlow;
  }

  return {
    applyHour,
    getNightFactor: () => currentNightFactor,
    getAtmosphereColors: () => ({
      fogColor: fog.color,
      horizonColor: skyUniforms.uBottomColor.value,
      topColor: skyUniforms.uTopColor.value,
    }),
    update(elapsed) {
      if (starMat.opacity > 0.05) {
        stars.rotation.y = elapsed * 0.008;
      }
    },
  };
}
