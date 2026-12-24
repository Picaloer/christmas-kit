/**
 * 模块职责：1:1 对齐 sources/aurora_master_ref.jpg 的纯程序化 360° 北欧极光水晶冰宫世界背景。
 * 核心组成：
 *   1. 360° 北极深邃星夜 / 冰川蔚蓝昼夜天球穹顶 + 多层动态垂直 GLSL 极光光幕
 *      （精准校准至默认 25° 俯视视锥 elev ∈ [-0.14, +0.32]，翡翠绿 / 冰青 / 紫罗兰三色垂直光帘随时间舞动）；
 *   2. 360° 雄伟锐利切面北欧峡湾雪山（紧贴书桌后缘，正面中央留出低谷托起水晶树与极光，左右高耸雪峰，法线向内+DoubleSide）；
 *   3. 漫天轻盈闪烁的银白星尘冰晶粒子（随极光微风缓缓飘浮）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 构造 360° 锐利单脊北欧峡湾雪山环带（零水平折痕，干净刀削三角雪峰，严格向内绕序）。
 */
function buildFjordMountainRing360({ radius, segs, baseY, heightFn, snowBias = 0.52 }) {
  const pos = [];
  const col = [];
  const botPts = [];
  const topPts = [];

  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const h = heightFn(a);
    const sx = Math.sin(a);
    const cz = -Math.cos(a);
    // 顶部脊线保留自然锯齿深度起伏，营造真实山脊前后棱面（阳面雪白 / 阴面深蓝）
    const ridgeDepth = ((i % 2 === 0 ? 1 : -1) * 0.45 + Math.sin(a * 11.0) * 0.35);
    botPts.push([sx * (radius + 1.8), baseY, cz * (radius + 1.8), 0.0]);
    topPts.push([sx * (radius + ridgeDepth), baseY + h, cz * (radius + ridgeDepth), 1.0]);
  }

  const pushTri = (p0, p1, p2, c0, c1, c2) => {
    pos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
    col.push(c0[0], c0[1], c0[2], c1[0], c1[1], c1[2], c2[0], c2[1], c2[2]);
  };

  for (let i = 0; i < segs; i++) {
    const a0 = botPts[i];
    const a1 = botPts[i + 1];
    const b0 = topPts[i];
    const b1 = topPts[i + 1];
    const jitter = 0.5 + 0.5 * Math.sin(i * 2.1);
    const ca = [0.0, snowBias, jitter];
    const cb = [1.0, snowBias, jitter];
    // 严格向舞台中心绕序，正面朝内
    pushTri(a0, b1, b0, ca, cb, cb);
    pushTri(a0, a1, b1, ca, ca, cb);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

function buildNordicFjordPeaks360(skyRoot, markIgnore) {
  const ridge = (x) => 1.0 - Math.abs(Math.sin(x));
  // 1:1 对齐 aurora_master_ref.jpg 山体高度比例（所有三角频率严格使用整数倍，确保 0 与 2π 无缝闭合零断崖！）
  const farPeak = (a) => {
    const sideRise = 0.36 + 0.64 * Math.min(1.0, Math.pow(Math.abs(Math.sin(a)), 0.85) * 1.35);
    const raw =
      2.2 +
      2.2 * Math.pow(ridge(a * 3.0 + 0.55), 1.95) +
      1.25 * Math.pow(ridge(a * 7.0 - 0.7), 2.1) +
      0.55 * Math.pow(ridge(a * 13.0 + 1.0), 2.2);
    return raw * sideRise;
  };
  const midPeak = (a) => {
    const sideRise = 0.42 + 0.58 * Math.min(1.0, Math.abs(Math.sin(a)) * 1.25);
    const raw =
      1.65 +
      1.55 * Math.pow(ridge(a * 4.0 + 1.5), 2.0) +
      0.85 * Math.pow(ridge(a * 9.0 + 0.35), 2.1) +
      0.32 * Math.cos(a * 17.0);
    return raw * sideRise;
  };
  const nearPeak = (a) =>
    1.15 + 1.05 * Math.pow(ridge(a * 5.0 - 0.35), 2.05) + 0.48 * Math.pow(ridge(a * 11.0 + 0.85), 2.1);

  const geos = [
    buildFjordMountainRing360({ radius: 34.8, segs: 156, baseY: -5.8, heightFn: farPeak, snowBias: 0.48 }),
    buildFjordMountainRing360({ radius: 31.6, segs: 144, baseY: -5.8, heightFn: midPeak, snowBias: 0.55 }),
    buildFjordMountainRing360({ radius: 28.8, segs: 132, baseY: -5.8, heightFn: nearPeak, snowBias: 0.62 }),
  ];
  const mergedMt = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());

  const mtUniforms = {
    uOpacity: { value: 0.0 },
    uNight: { value: 0.80 },
    uTime: { value: 0.0 },
  };
  const mtMat = new THREE.ShaderMaterial({
    uniforms: mtUniforms,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: true,
    fog: false,
    vertexShader: /* glsl */ `
      attribute vec3 color;
      varying vec3 vMeta;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vMeta = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uNight;
      uniform float uTime;
      varying vec3 vMeta;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;

      void main() {
        float hNorm = vMeta.x;
        float snowBias = vMeta.y;
        float texNoise = vMeta.z;

        // 锐利多面极地斜光：阳面霜白冰雪，阴面深邃北极蓝岩（线性空间配色，避免 gamma 提亮发灰）
        vec3 sunDir = normalize(vec3(-0.68, 0.52, 0.52));
        float lit = clamp(dot(normalize(vNormalW), sunDir) * 0.5 + 0.5, 0.0, 1.0);
        float snowMask = smoothstep(snowBias - 0.18, snowBias + 0.14, hNorm + (lit - 0.50) * 0.55 + (texNoise - 0.5) * 0.12);

        vec3 dayRock = vec3(0.075, 0.135, 0.225);
        vec3 daySnow = vec3(0.68, 0.80, 0.92);
        vec3 nightRock = vec3(0.012, 0.030, 0.062);
        vec3 nightSnow = vec3(0.24, 0.40, 0.56);

        vec3 rockCol = mix(dayRock, nightRock, uNight) * (0.52 + 0.68 * lit);
        vec3 snowCol = mix(daySnow, nightSnow, uNight) * (0.64 + 0.48 * lit);
        vec3 col = mix(rockCol, snowCol, snowMask);

        // 山脊冷翠/冰青极光漫反射高光
        float angle = atan(vWorldPos.x, -vWorldPos.z);
        float aurWave = 0.5 + 0.5 * sin(angle * 3.0 + uTime * 0.35);
        vec3 aurTint = mix(vec3(0.08, 0.72, 0.46), vec3(0.14, 0.56, 0.86), aurWave);
        col += aurTint * smoothstep(0.40, 1.0, hNorm) * snowMask * (0.05 + 0.24 * uNight);

        // 山脚冷蓝峡湾冰雾自然衔接书桌边缘
        float mist = smoothstep(-5.6, -2.4, vWorldPos.y);
        vec3 valleyFog = mix(vec3(0.32, 0.48, 0.64), vec3(0.018, 0.048, 0.095), uNight);
        col = mix(valleyFog, col, clamp(mist * 0.88 + 0.12, 0.0, 1.0));

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const mtMesh = new THREE.Mesh(mergedMt, mtMat);
  mtMesh.name = 'aurora-fjord-mountains-360';
  mtMesh.renderOrder = -6;
  markIgnore(mtMesh);
  skyRoot.add(mtMesh);

  return { mtUniforms };
}

export function buildAuroraBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'aurora-sky-360';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  // 1. 360° 动态多层极光天球穹顶（翡翠绿 / 冰青 / 紫罗兰三色丝带光幕 + 璀璨北极星空）
  const domeUniforms = {
    uOpacity: { value: 0.0 },
    uNight: { value: 0.80 },
    uTime: { value: 0.0 },
  };
  const domeMat = new THREE.ShaderMaterial({
    uniforms: domeUniforms,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uNight;
      uniform float uTime;
      varying vec3 vDir;

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      /** 计算单层垂直飘带极光帘幕强度（精准校准在俯视与平视均可饱览的 elev ∈ [-0.14, +0.34]） */
      float auroraCurtain(float az, float elev, float t, float freq, float phase, float baseY, float heightSpan) {
        // 丝带水平蜿蜒曲线
        float wave =
          sin(az * freq + t * 0.22 + phase) * 0.028 +
          sin(az * (freq * 2.2) - t * 0.15 + phase * 1.4) * 0.014 +
          cos(az * (freq * 0.5) + t * 0.10) * 0.018;
        float yRel = (elev - (baseY + wave)) / heightSpan;
        // 底部锐利清亮丝带缘 + 向上修长柔和衰减
        float vert = smoothstep(0.0, 0.15, yRel) * exp(-max(yRel - 0.12, 0.0) * 2.15);
        // 细腻垂直极光光柱丝缕
        float rayCoord = az * (freq * 11.0) + sin(az * 4.0 + t * 0.18) * 2.4;
        float rays =
          0.54 +
          0.30 * sin(rayCoord + t * 0.62) +
          0.18 * sin(rayCoord * 2.1 - t * 0.88 + phase);
        // 宽幅团块明暗变化，让正面左右与中央形成错落有致的 3~4 道极光主幕
        float cluster = 0.28 + 0.72 * smoothstep(0.14, 0.84, 0.5 + 0.5 * sin(az * (freq * 1.15) - t * 0.12 + phase));
        return vert * clamp(rays, 0.16, 1.18) * cluster;
      }

      void main() {
        vec3 d = normalize(vDir);
        float elev = d.y;
        float az = atan(d.x, -d.z);

        // 线性光照空间精确配色：白昼清透冰川蔚蓝，雪夜深邃北极靛蓝（杜绝 gamma 后发灰）
        vec3 dayHor = vec3(0.28, 0.46, 0.66);
        vec3 dayZen = vec3(0.055, 0.155, 0.32);
        vec3 nightHor = vec3(0.016, 0.050, 0.105);
        vec3 nightZen = vec3(0.003, 0.011, 0.032);

        float grad = smoothstep(-0.18, 0.22, elev);
        vec3 skyDay = mix(dayHor, dayZen, grad);
        vec3 skyNight = mix(nightHor, nightZen, grad);
        vec3 col = mix(skyDay, skyNight, uNight);

        // 三层错落动态极光帘幕（在默认 25° 俯视窗口 elev ∈ [-0.14, +0.09] 内直击核心主幕，同时向上延伸至 +0.34）
        float c1 = auroraCurtain(az, elev, uTime, 2.5, 0.45, -0.075, 0.165);
        float c2 = auroraCurtain(az, elev, uTime * 1.12, 3.5, 2.35, -0.045, 0.195);
        float c3 = auroraCurtain(az, elev, uTime * 0.86, 2.0, 4.15, -0.015, 0.240);

        // 1:1 复刻 aurora_master_ref.jpg：底缘亮翡翠绿 + 中段极光青 + 上缘梦幻紫罗兰/玫紫
        vec3 emerald = vec3(0.06, 0.92, 0.46);
        vec3 arcticCyan = vec3(0.08, 0.74, 0.96);
        vec3 violet = vec3(0.46, 0.16, 0.88);
        vec3 magentaGlow = vec3(0.68, 0.20, 0.76);

        float topBlend = smoothstep(-0.04, 0.085, elev);
        vec3 aurCol =
          c1 * mix(emerald, arcticCyan, topBlend * 0.48) * 0.95 +
          c2 * mix(arcticCyan, violet, topBlend * 0.82) * 0.82 +
          c3 * mix(emerald * 0.55, magentaGlow, topBlend * 0.92) * 0.68;

        // 书桌后缘之上平滑绽放：白昼呈梦幻浅极光丝带，雪夜则绚烂夺目
        float aurStrength = mix(0.42, 1.38, uNight) * smoothstep(-0.15, -0.06, elev);
        col += aurCol * aurStrength;

        // 璀璨北极星野（抗锯齿细腻圆形星芒，零像素方块感）
        float starVis = smoothstep(-0.12, 0.01, elev) * mix(0.24, 1.0, uNight);
        vec3 sPosA = d * 175.0;
        vec3 cellA = floor(sPosA);
        vec3 fracA = fract(sPosA) - 0.5;
        float rA = hash31(cellA);
        if (rA > 0.986) {
          float dotA = smoothstep(0.22, 0.03, length(fracA));
          float tw = 0.65 + 0.35 * sin(uTime * 2.2 + rA * 100.0);
          col += vec3(0.84, 0.94, 1.0) * dotA * tw * 1.45 * starVis;
        }
        vec3 sPosB = d * 105.0 + 17.3;
        vec3 cellB = floor(sPosB);
        vec3 fracB = fract(sPosB) - 0.5;
        float rB = hash31(cellB);
        if (rB > 0.993) {
          float dotB = smoothstep(0.18, 0.02, length(fracB));
          float tw = 0.72 + 0.28 * cos(uTime * 1.6 + rB * 80.0);
          col += vec3(0.96, 0.99, 1.0) * dotB * tw * 1.85 * starVis;
        }

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(42, 48, 28), domeMat);
  domeMesh.name = 'aurora-sky-dome';
  domeMesh.renderOrder = -10;
  markIgnore(domeMesh);
  skyRoot.add(domeMesh);

  // 2. 360° 雄伟北欧峡湾雪山
  const { mtUniforms } = buildNordicFjordPeaks360(skyRoot, markIgnore);

  // 3. 漫天飘浮银白星尘冰晶粒子
  const rng = mulberry32(20261224);
  const sparkCount = 140;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkPhase = new Float32Array(sparkCount);
  const sparkBaseY = new Float32Array(sparkCount);
  for (let i = 0; i < sparkCount; i++) {
    const a = rng() * Math.PI * 2;
    const rad = 11.5 + rng() * 16.5;
    const y = 0.4 + rng() * 9.5;
    sparkPos[i * 3] = Math.cos(a) * rad;
    sparkPos[i * 3 + 1] = y;
    sparkPos[i * 3 + 2] = Math.sin(a) * rad;
    sparkBaseY[i] = y;
    sparkPhase[i] = rng() * Math.PI * 2;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xdaf8ff,
    map: glowHaloMap || undefined,
    size: 0.30,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.name = 'aurora-ice-sparkles';
  markIgnore(sparks);
  skyRoot.add(sparks);

  return {
    root: skyRoot,
    update(visible, opacity, elapsed, nightFactor) {
      const op = Math.max(0, Math.min(1, opacity));
      skyRoot.visible = visible && op > 0.01;
      if (!skyRoot.visible) return;
      // 白昼保留清透北欧冰川暮蓝与淡极光，雪夜则 100% 呈现深邃星夜极光
      const effNight = Math.min(1, Math.max(nightFactor, 0.32));
      domeUniforms.uOpacity.value = op;
      domeUniforms.uNight.value = effNight;
      domeUniforms.uTime.value = elapsed;

      mtUniforms.uOpacity.value = op;
      mtUniforms.uNight.value = effNight;
      mtUniforms.uTime.value = elapsed;

      sparkMat.opacity = op * (0.35 + 0.45 * effNight);
      const posArr = sparkGeo.attributes.position.array;
      for (let i = 0; i < sparkCount; i++) {
        posArr[i * 3 + 1] = sparkBaseY[i] + Math.sin(elapsed * 0.55 + sparkPhase[i]) * 0.42;
      }
      sparkGeo.attributes.position.needsUpdate = true;
    },
  };
}
