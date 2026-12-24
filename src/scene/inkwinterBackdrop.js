/**
 * 模块职责：1:1 对齐 sources/inkwinter_master_ref.jpg 的纯程序化 360° 东方水墨雪韵山水世界背景。
 * 核心组成：
 *   1. 360° 宋代青黛星夜/宣纸烟岚昼夜天球穹顶 + 细腻星点；
 *   2. 360° 三层千里江山错落险峻水墨山峦长卷（多频锐脊起伏，告别平缓土包，山脚自动晕入清雅宣纸/青岚云海）；
 *   3. 正面右上温润暖金满月（对齐 inkwinter_master_ref.jpg 满月站位）+ 360° 山腰流云岚雾 + 上升祈福孔明灯海 + 飘零红梅花瓣。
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

/** 构造真实国画峻拔山水峰岭带（使用锐利脊线叠加多频陡峰，底部自然过渡至云海留白） */
function buildInkMountainScroll360({ radius, segs, baseY, heightFn, mistRgb, midRgb, peakRgb }) {
  const pos = [];
  const col = [];
  const rows = 6;
  const ringPts = [];

  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const h = heightFn(a);
    const sx = Math.sin(a);
    const cz = -Math.cos(a);
    const colPts = [];
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      const y = baseY + h * v;
      const rad = radius + (1 - v) * 0.50;
      colPts.push([sx * rad, y, cz * rad, v]);
    }
    ringPts.push(colPts);
  }

  const pushTri = (p0, p1, p2, c0, c1, c2) => {
    pos.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
    col.push(c0[0], c0[1], c0[2], c1[0], c1[1], c1[2], c2[0], c2[1], c2[2]);
  };
  const sampleCol = (v) => {
    // 国画经典「脚淡顶浓」水墨晕染：v=0 为清透岚雾，v=0.55 为石青青绿，v=1 为浓墨峻脊
    if (v < 0.5) {
      const t = v / 0.5;
      const s = t * t * (3 - 2 * t);
      return [
        mistRgb[0] * (1 - s) + midRgb[0] * s,
        mistRgb[1] * (1 - s) + midRgb[1] * s,
        mistRgb[2] * (1 - s) + midRgb[2] * s,
      ];
    }
    const t = (v - 0.5) / 0.5;
    const s = t * t * (3 - 2 * t);
    return [
      midRgb[0] * (1 - s) + peakRgb[0] * s,
      midRgb[1] * (1 - s) + peakRgb[1] * s,
      midRgb[2] * (1 - s) + peakRgb[2] * s,
    ];
  };

  for (let i = 0; i < segs; i++) {
    for (let r = 0; r < rows; r++) {
      const a0 = ringPts[i][r];
      const a1 = ringPts[i + 1][r];
      const b0 = ringPts[i][r + 1];
      const b1 = ringPts[i + 1][r + 1];
      const ca = sampleCol(a0[3]);
      const cb = sampleCol(b0[3]);
      // 绕序严格朝向中心舞台，保证正面可见
      pushTri(a0, b1, b0, ca, cb, cb);
      pushTri(a0, a1, b1, ca, ca, cb);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

/** 温润暖金满月贴图（1:1 对齐 inkwinter_master_ref.jpg 右上满月） */
function createInkFullMoonTex() {
  if (typeof document === 'undefined') return null;
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;
  const halo = ctx.createRadialGradient(cx, cy, 45, cx, cy, 240);
  halo.addColorStop(0.0, 'rgba(255, 232, 178, 0.55)');
  halo.addColorStop(0.45, 'rgba(246, 198, 128, 0.20)');
  halo.addColorStop(1.0, 'rgba(240, 180, 110, 0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  const disc = ctx.createRadialGradient(cx - 20, cy - 16, 12, cx, cy, 108);
  disc.addColorStop(0.0, '#fff9e6');
  disc.addColorStop(0.70, '#fae0a8');
  disc.addColorStop(1.0, '#e6b872');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(cx, cy, 105, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 横卷柔滑水墨岚雾云带贴图 */
function createInkMistCloudTex() {
  if (typeof document === 'undefined') return null;
  const w = 512;
  const h = 160;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0.0, 'rgba(220, 230, 224, 0.0)');
  grad.addColorStop(0.28, 'rgba(218, 228, 224, 0.45)');
  grad.addColorStop(0.55, 'rgba(232, 238, 234, 0.62)');
  grad.addColorStop(0.82, 'rgba(212, 224, 220, 0.36)');
  grad.addColorStop(1.0, 'rgba(220, 230, 224, 0.0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(256, 86, 225, 32, 0, 0, Math.PI * 2);
  ctx.ellipse(185, 70, 125, 24, -0.05, 0, Math.PI * 2);
  ctx.ellipse(328, 74, 130, 22, 0.05, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildInkShanshuiRings360(skyRoot, markIgnore) {
  // 1:1 复刻 inkwinter_master_ref.jpg 峻拔错落的宋画山水主峰（用 pow(abs(sin)) 塑造陡峭峻峰 + 留出中央天空通道托起宫灯与圆月）
  const ridge = (x) => 1.0 - Math.abs(Math.sin(x));
  const farPeak = (a) => {
    // 正面偏中留出轻谷托起圣诞树与圆月，左右耸立主峰
    const valleyDip = 0.68 + 0.32 * Math.min(1.0, Math.abs(Math.sin(a * 1.5)) * 1.4);
    const raw = 2.8 + 3.4 * Math.pow(ridge(a * 3.0 + 0.65), 1.6) + 1.8 * Math.pow(ridge(a * 7.0 - 0.9), 1.8) + 0.85 * Math.sin(a * 13.0);
    return raw * valleyDip;
  };
  const midPeak = (a) =>
    2.1 + 2.2 * Math.pow(ridge(a * 4.0 + 1.8), 1.7) + 1.25 * Math.pow(ridge(a * 9.0 + 0.3), 1.9) + 0.45 * Math.cos(a * 15.0);
  const nearPeak = (a) =>
    1.15 + 1.35 * Math.pow(ridge(a * 5.0 - 0.5), 1.8) + 0.65 * Math.pow(ridge(a * 11.0 + 1.2), 1.9);

  const geos = [
    buildInkMountainScroll360({
      radius: 34.6,
      segs: 180,
      baseY: -3.6,
      heightFn: farPeak,
      mistRgb: [0.68, 0.76, 0.74],
      midRgb: [0.24, 0.37, 0.40],
      peakRgb: [0.16, 0.27, 0.31],
    }),
    buildInkMountainScroll360({
      radius: 31.4,
      segs: 168,
      baseY: -3.6,
      heightFn: midPeak,
      mistRgb: [0.60, 0.70, 0.67],
      midRgb: [0.16, 0.30, 0.31],
      peakRgb: [0.09, 0.19, 0.21],
    }),
    buildInkMountainScroll360({
      radius: 28.6,
      segs: 144,
      baseY: -3.6,
      heightFn: nearPeak,
      mistRgb: [0.54, 0.64, 0.61],
      midRgb: [0.12, 0.23, 0.24],
      peakRgb: [0.06, 0.13, 0.15],
    }),
  ];

  const mergedMt = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());

  const mtUniforms = {
    uOpacity: { value: 0.0 },
    uNight: { value: 0.65 },
  };
  const mtMat = new THREE.ShaderMaterial({
    uniforms: mtUniforms,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: true,
    fog: false,
    vertexShader: /* glsl */ `
      attribute vec3 color;
      varying vec3 vColor;
      varying float vY;
      void main() {
        vColor = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vY = wp.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uNight;
      varying vec3 vColor;
      varying float vY;
      void main() {
        vec3 dayCol = vColor * vec3(1.18, 1.16, 1.12) + vec3(0.08, 0.09, 0.08);
        vec3 nightCol = vColor * vec3(0.76, 0.84, 0.88);
        vec3 col = mix(dayCol, nightCol, uNight);

        // 山脚清透岚雾自然衔接书桌边缘
        float mistFactor = smoothstep(-3.6, -1.0, vY);
        vec3 valleyMist = mix(vec3(0.84, 0.85, 0.80), vec3(0.32, 0.42, 0.43), uNight);
        col = mix(valleyMist, col, clamp(mistFactor * 0.88 + 0.12, 0.0, 1.0));

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const mtMesh = new THREE.Mesh(mergedMt, mtMat);
  mtMesh.name = 'inkwinter-shanshui-360';
  mtMesh.renderOrder = -6;
  markIgnore(mtMesh);
  skyRoot.add(mtMesh);

  return { mtUniforms };
}

export function buildInkwinterBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'inkwinter-sky-360';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  // 1. 1:1 复刻 inkwinter_master_ref.jpg 深松烟星夜 / 宣纸烟岚昼夜天球穹顶
  const domeUniforms = {
    uOpacity: { value: 0.0 },
    uNight: { value: 0.65 },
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
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uNight;
      uniform float uTime;
      varying vec3 vDir;
      vec3 toLin(vec3 srgb) { return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.04; }
      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        vec3 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i), hash31(i + vec3(1,0,0)), u.x), mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), u.x), u.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), u.x), mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), u.x), u.y),
          u.z
        );
      }
      void main() {
        vec3 d = normalize(vDir);
        // 白昼：古卷熟宣素白 -> 淡石青天顶
        vec3 dTop = toLin(vec3(0.46, 0.58, 0.60));
        vec3 dMid = toLin(vec3(0.76, 0.80, 0.76));
        vec3 dBot = toLin(vec3(0.88, 0.88, 0.82));
        // 雪夜（对齐 inkwinter_master_ref.jpg）：深黛蓝夜空 -> 青岚云海地平
        vec3 nTop = toLin(vec3(0.05, 0.11, 0.16));
        vec3 nMid = toLin(vec3(0.14, 0.25, 0.29));
        vec3 nBot = toLin(vec3(0.42, 0.52, 0.50));

        vec3 cTop = mix(dTop, nTop, uNight);
        vec3 cMid = mix(dMid, nMid, uNight);
        vec3 cBot = mix(dBot, nBot, uNight);

        float t1 = smoothstep(-0.18, 0.04, d.y);
        float t2 = smoothstep(0.02, 0.38, d.y);
        vec3 col = mix(cBot, cMid, t1);
        col = mix(col, cTop, t2);

        float fiber = noise3(d * 26.0) * 0.6 + noise3(d * 72.0) * 0.4;
        col *= (0.95 + 0.10 * fiber);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(42, 44, 28), domeMat);
  domeMesh.name = 'inkwinter-sky-dome';
  domeMesh.renderOrder = -10;
  skyRoot.add(domeMesh);

  // 2. 细腻夜空星点 + 温润暖金满月（对齐 inkwinter_master_ref.jpg 右上满月）
  const starCount = 260;
  const starPos = new Float32Array(starCount * 3);
  const sRng = mulberry32(505111);
  for (let i = 0; i < starCount; i++) {
    const theta = sRng() * Math.PI * 2;
    const yDir = 0.04 + Math.pow(sRng(), 0.72) * 0.85;
    const rh = Math.sqrt(Math.max(0.001, 1 - yDir * yDir));
    const R = 38.0;
    starPos[i * 3] = Math.sin(theta) * rh * R;
    starPos[i * 3 + 1] = yDir * R;
    starPos[i * 3 + 2] = -Math.cos(theta) * rh * R;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xf4f8ff,
    map: glowHaloMap || null,
    size: 0.28,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const starPoints = new THREE.Points(starGeo, starMat);
  starPoints.name = 'inkwinter-stars';
  starPoints.renderOrder = -9;
  skyRoot.add(starPoints);

  const moonTex = createInkFullMoonTex();
  const mistTex = createInkMistCloudTex();
  const cardGeo = new THREE.PlaneGeometry(1, 1);
  let moonMat = null;
  if (moonTex) {
    moonMat = new THREE.MeshBasicMaterial({
      map: moonTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const moonMesh = new THREE.Mesh(cardGeo, moonMat);
    const a = (11.5 * Math.PI) / 180;
    moonMesh.position.set(Math.sin(a) * 35.8, 4.35, -Math.cos(a) * 35.8);
    moonMesh.lookAt(0, 4.35, 0);
    moonMesh.scale.set(4.8, 4.8, 1);
    moonMesh.renderOrder = -8;
    skyRoot.add(moonMesh);
  }

  // 360° 山腰流云岚雾（压低至山脚处，绝不浮在空中像灰饼）
  const mistCards = [];
  if (mistTex) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = 30.2 + (i % 2) * 1.4;
      const y = -1.65 + (i % 3) * 0.45;
      const mat = new THREE.MeshBasicMaterial({
        map: mistTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
      });
      const m = new THREE.Mesh(cardGeo, mat);
      m.position.set(Math.sin(a) * r, y, -Math.cos(a) * r);
      m.lookAt(0, y, 0);
      m.scale.set(12.5, 2.6, 1);
      m.renderOrder = -5;
      skyRoot.add(m);
      mistCards.push({ mesh: m, mat, a0: a, r, y, speed: (i % 2 === 0 ? 1 : -1) * 0.006, phase: i * 1.3 });
    }
  }

  // 3. 360° 上升暖金孔明灯海 + 飘零红梅花瓣
  const lanternCount = 84;
  const lanPos = new Float32Array(lanternCount * 3);
  const lanBaseY = new Float32Array(lanternCount);
  const lanSpeed = new Float32Array(lanternCount);
  const lRng = mulberry32(505888);
  for (let i = 0; i < lanternCount; i++) {
    const theta = lRng() * Math.PI * 2;
    const rad = 20 + lRng() * 16;
    lanPos[i * 3] = Math.sin(theta) * rad;
    lanBaseY[i] = -1.0 + lRng() * 13.0;
    lanPos[i * 3 + 1] = lanBaseY[i];
    lanPos[i * 3 + 2] = -Math.cos(theta) * rad;
    lanSpeed[i] = 0.14 + lRng() * 0.20;
  }
  const lanGeo = new THREE.BufferGeometry();
  lanGeo.setAttribute('position', new THREE.BufferAttribute(lanPos, 3));
  const lanMat = new THREE.PointsMaterial({
    color: 0xffa848,
    map: glowHaloMap || null,
    size: 0.65,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const lanPoints = new THREE.Points(lanGeo, lanMat);
  lanPoints.name = 'inkwinter-distant-lanterns';
  lanPoints.renderOrder = -4;
  skyRoot.add(lanPoints);

  const petalCount = 72;
  const petPos = new Float32Array(petalCount * 3);
  const petVel = new Float32Array(petalCount);
  for (let i = 0; i < petalCount; i++) {
    const theta = lRng() * Math.PI * 2;
    const rad = 10 + lRng() * 15;
    petPos[i * 3] = Math.sin(theta) * rad;
    petPos[i * 3 + 1] = lRng() * 10.0;
    petPos[i * 3 + 2] = -Math.cos(theta) * rad;
    petVel[i] = 0.22 + lRng() * 0.28;
  }
  const petGeo = new THREE.BufferGeometry();
  petGeo.setAttribute('position', new THREE.BufferAttribute(petPos, 3));
  const petMat = new THREE.PointsMaterial({
    color: 0xd9383c,
    map: glowHaloMap || null,
    size: 0.26,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const petPoints = new THREE.Points(petGeo, petMat);
  petPoints.name = 'inkwinter-plum-petals';
  petPoints.renderOrder = -4;
  skyRoot.add(petPoints);

  const shanshui = buildInkShanshuiRings360(skyRoot, markIgnore);

  return {
    skyRoot,
    update(active, weight, elapsed, nightFactor = 0.65) {
      const show = active && weight > 0.01;
      skyRoot.visible = show;
      if (!show) return;
      const w = Math.max(0, Math.min(1, weight));
      const nf = Math.max(0, Math.min(1, nightFactor));

      domeUniforms.uOpacity.value = w;
      domeUniforms.uNight.value = nf;
      domeUniforms.uTime.value = elapsed;

      shanshui.mtUniforms.uOpacity.value = w;
      shanshui.mtUniforms.uNight.value = nf;

      starMat.opacity = w * (0.28 + 0.65 * nf);
      if (moonMat) moonMat.opacity = w * (0.78 + 0.22 * nf);

      for (let i = 0; i < mistCards.length; i++) {
        const mc = mistCards[i];
        mc.mat.opacity = w * (0.40 - 0.10 * nf);
        const a = mc.a0 + Math.sin(elapsed * 0.10 + mc.phase) * 0.06 + elapsed * mc.speed * 0.14;
        mc.mesh.position.set(Math.sin(a) * mc.r, mc.y, -Math.cos(a) * mc.r);
        mc.mesh.lookAt(0, mc.y, 0);
      }

      const lpAttr = lanGeo.attributes.position;
      for (let i = 0; i < lanternCount; i++) {
        const y = ((lanBaseY[i] + elapsed * lanSpeed[i] + 1.0) % 13.0) - 1.0;
        lpAttr.setY(i, y);
      }
      lpAttr.needsUpdate = true;
      lanMat.opacity = w * (0.48 + 0.48 * nf);

      const ppAttr = petGeo.attributes.position;
      for (let i = 0; i < petalCount; i++) {
        const y = 10.0 - ((elapsed * petVel[i] + i * 0.37) % 10.5);
        ppAttr.setY(i, y);
      }
      ppAttr.needsUpdate = true;
      petPoints.rotation.y = elapsed * 0.028;
      petMat.opacity = w * 0.72;
    },
  };
}
