/**
 * 模块职责：连续昼夜时间线（06:00 ~ 24:00）与多层级光照照明系统（对应设计图 Sheet [08/10]）。
 * 支持清晨、午后、黄昏、雪夜 4 档关键帧色温平滑插值，同步驱动天空背景渐变、太阳/月光阴影、
 * 环境半球光、木屋窗户/路灯/圣诞树彩灯自发光及雪夜星空点。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';

/** 4 档昼夜光照关键帧定义（定格动画工作室暖调，摆脱平淡发灰感） */
const KEYFRAMES = [
  {
    hour: 6.0, // 清晨：玫瑰暖金晨雾与柔和长阴影
    skyTop: new THREE.Color(0xc2cdda),
    skyBottom: new THREE.Color(0xf6d5b2),
    fog: new THREE.Color(0xe8ccb0),
    keyColor: new THREE.Color(0xffd79a),
    keyIntensity: 1.75,
    keyPos: new THREE.Vector3(-12, 9.5, 8.5),
    hemiSky: new THREE.Color(0xf6e4cb),
    hemiGround: new THREE.Color(0x7c5f46),
    hemiIntensity: 1.0,
    fillIntensity: 0.48,
    nightFactor: 0.2,
  },
  {
    hour: 13.0, // 午后：受光奶油暖金 + 背光清澈冰蓝微阴影，还原定格摄影棚冷暖反差
    skyTop: new THREE.Color(0x95b2c9),
    skyBottom: new THREE.Color(0xe9dcc9),
    fog: new THREE.Color(0xdccdb8),
    keyColor: new THREE.Color(0xfff1d6),
    keyIntensity: 1.82,
    keyPos: new THREE.Vector3(9.5, 16, 11.5),
    hemiSky: new THREE.Color(0xdce8f4),
    hemiGround: new THREE.Color(0x705846),
    hemiIntensity: 0.72,
    fillIntensity: 0.44,
    nightFactor: 0.05,
  },
  {
    hour: 17.5, // 黄昏：琥珀紫霞斜阳，窗灯温柔点亮
    skyTop: new THREE.Color(0x3a3052),
    skyBottom: new THREE.Color(0xd87f48),
    fog: new THREE.Color(0x64434b),
    keyColor: new THREE.Color(0xff984a),
    keyIntensity: 1.35,
    keyPos: new THREE.Vector3(14, 7.2, 6.5),
    hemiSky: new THREE.Color(0x7f5d6c),
    hemiGround: new THREE.Color(0x3c2920),
    hemiIntensity: 0.56,
    fillIntensity: 0.28,
    nightFactor: 0.7,
  },
  {
    hour: 22.0, // 雪夜：通透深邃童话暮夜靛蓝 + 冷银月光 + 金珀暖窗强反差
    skyTop: new THREE.Color(0x0c192c),
    skyBottom: new THREE.Color(0x1b3048),
    fog: new THREE.Color(0x16273b),
    keyColor: new THREE.Color(0x96bded),
    keyIntensity: 0.82,
    keyPos: new THREE.Vector3(-8, 13, 9),
    hemiSky: new THREE.Color(0x2f4d6e),
    hemiGround: new THREE.Color(0x181412),
    hemiIntensity: 0.38,
    fillIntensity: 0.24,
    nightFactor: 1.0,
  },
];

/**
 * 初始化昼夜灯光、渐变天空穹顶与雪夜星辰层。
 * @param {THREE.Scene} scene Three.js 场景
 */
export function createLightingAndTime(scene, softDotMap) {
  // 1. 主方向光（1024 软阴影 + 紧贴立体书视锥，兼顾清晰度与核显性能）
  const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.0);
  keyLight.position.set(10, 16, 11);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 36;
  const d = 9.8;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0006;
  keyLight.shadow.normalBias = 0.03;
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
   * 按连续时间线小时数（6.0 ~ 24.0）插值并刷新全场景灯光与天空。
   * @param {number} hour [6, 24]
   * @param {ReturnType<import('./dioramaWorld.js').createDioramaWorld>} world 场景世界引用
   * @returns {number} 当前夜晚权重 [0, 1]
   */
  function applyHour(hour, world) {
    const h = clamp(hour, 6, 24);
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
    skyUniforms.uTopColor.value.copy(tmpTop);
    skyUniforms.uBottomColor.value.copy(tmpBottom);

    fog.color.copy(a.fog).lerp(b.fog, t);
    scene.background = fog.color.clone();

    keyLight.color.copy(a.keyColor).lerp(b.keyColor, t);
    keyLight.intensity = lerp(a.keyIntensity, b.keyIntensity, t);
    keyLight.position.copy(a.keyPos).lerp(b.keyPos, t);

    hemiLight.color.copy(a.hemiSky).lerp(b.hemiSky, t);
    hemiLight.groundColor.copy(a.hemiGround).lerp(b.hemiGround, t);
    hemiLight.intensity = lerp(a.hemiIntensity, b.hemiIntensity, t);

    fillLight.intensity = lerp(a.fillIntensity, b.fillIntensity, t);
    currentNightFactor = lerp(a.nightFactor, b.nightFactor, t);

    // 星空仅在黄昏后期至雪夜渐现
    starMat.opacity = clamp((currentNightFactor - 0.35) / 0.65, 0, 0.95);

    // 同步点亮/调暗木屋窗户、路灯与圣诞树暖光点光源
    if (world) {
      for (const w of world.emissiveWindows) {
        w.mat.emissiveIntensity = lerp(w.day, w.night, currentNightFactor);
      }
      for (const l of world.localLights) {
        l.light.intensity = lerp(l.day, l.night, currentNightFactor);
      }
    }
    return currentNightFactor;
  }

  return {
    applyHour,
    getNightFactor: () => currentNightFactor,
    update(elapsed) {
      if (starMat.opacity > 0.05) {
        stars.rotation.y = elapsed * 0.008;
      }
    },
  };
}
