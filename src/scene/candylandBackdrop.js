/**
 * 模块职责：1:1 对齐 sources/candyland_master_ref.jpg 的纯程序化 360° 糖果姜饼仙境世界背景。
 * 核心组成（实时 GPU 着色器 + 立体折面焦糖雪山 + 远景姜饼童话城堡）：
 *   1. 360° 暮色靛紫→玫瑰桃金晚霞天空穹顶（带柔和星芒微星，联动昼夜时间轴）；
 *   2. 360° 立体折面焦糖姜饼阿尔卑斯雪峰（每座雪峰由受光面/背光面双三角组成 + 洁白奶油糖霜雪帽，彻底告别模糊团块）；
 *   3. 360° 远景多塔尖姜饼童话城堡（暖黄亮窗）+ 阿尔卑斯姜饼小木屋 + 霜白马卡龙小松林；
 *   4. 360° 高空暖桃粉棉花糖云朵与细腻糖晶星尘。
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

function makeTriGeo(p0, p1, p2, rgb) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2],
  ], 3));
  g.computeVertexNormals();
  g.setAttribute('color', new THREE.Float32BufferAttribute([
    rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2], rgb[0], rgb[1], rgb[2],
  ], 3));
  return g;
}

function prepColoredGeo(srcGeo, matrix, rgb) {
  const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
  g.applyMatrix4(matrix);
  if (!g.attributes.normal) g.computeVertexNormals();
  const count = g.attributes.position.count;
  const cols = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    cols[i * 3] = rgb[0];
    cols[i * 3 + 1] = rgb[1];
    cols[i * 3 + 2] = rgb[2];
  }
  for (const k of Object.keys(g.attributes)) {
    if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

/** 蓬松暖桃粉霞光棉花糖云朵贴图（对齐 candyland_master_ref.jpg 上空云朵） */
function createPeachCloudTex(variant = 0) {
  if (typeof document === 'undefined') return null;
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 48, 0, h - 24);
  if (variant === 0) {
    grad.addColorStop(0.0, 'rgba(255, 224, 218, 0.92)');
    grad.addColorStop(0.55, 'rgba(232, 168, 178, 0.85)');
    grad.addColorStop(1.0, 'rgba(176, 118, 148, 0.50)');
  } else {
    grad.addColorStop(0.0, 'rgba(255, 232, 212, 0.90)');
    grad.addColorStop(0.55, 'rgba(236, 178, 172, 0.82)');
    grad.addColorStop(1.0, 'rgba(182, 124, 146, 0.48)');
  }
  ctx.fillStyle = grad;
  const puffs = variant === 0
    ? [[132, 160, 48], [202, 128, 66], [284, 122, 70], [356, 150, 52], [244, 162, 60]]
    : [[150, 156, 44], [220, 128, 60], [304, 134, 62], [368, 160, 44], [258, 164, 54]];
  ctx.beginPath();
  for (const [px, py, pr] of puffs) {
    ctx.moveTo(px + pr, py);
    ctx.arc(px, py, pr, 0, Math.PI * 2);
  }
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 1:1 复刻 candyland_master_ref.jpg 远景焦糖雪山、多塔尖姜饼城堡、姜饼木屋与霜松环 */
function buildCandylandAlps360(skyRoot, markIgnore) {
  const rng = mulberry32(4042026);
  const alpineGeos = [];
  const winGeos = [];

  const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 10);
  const coneGeo = new THREE.ConeGeometry(1, 1, 10);
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const m4 = new THREE.Matrix4();
  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const scl = new THREE.Vector3();
  const eul = new THREE.Euler();

  const pushGeo = (baseGeo, p, rotY, s, rgb, target = alpineGeos) => {
    pos.set(p[0], p[1], p[2]);
    eul.set(0, rotY, 0);
    quat.setFromEuler(eul);
    scl.set(s[0], s[1], s[2]);
    m4.compose(pos, quat, scl);
    target.push(prepColoredGeo(baseGeo, m4, rgb));
  };

  /** 构造带真实中脊明暗分面与洁白糖霜雪顶的立体折纸姜饼雪峰 */
  const addGingerPeak = (a, r, baseY, halfSpanRad, height, litRgb, shadeRgb, snowRgb) => {
    const aL = a - halfSpanRad;
    const aR = a + halfSpanRad;
    const rPeak = r - 0.85;
    const pPeak = [Math.sin(a) * rPeak, baseY + height, -Math.cos(a) * rPeak];
    const pMidB = [Math.sin(a) * (rPeak - 0.35), baseY, -Math.cos(a) * (rPeak - 0.35)];
    const pL = [Math.sin(aL) * r, baseY, -Math.cos(aL) * r];
    const pR = [Math.sin(aR) * r, baseY, -Math.cos(aR) * r];
    alpineGeos.push(
      makeTriGeo(pL, pPeak, pMidB, litRgb),
      makeTriGeo(pMidB, pPeak, pR, shadeRgb)
    );
    // 顶部洁白糖霜覆雪帽（占峰高上 38%）
    const snowK = 0.38;
    const lerpP = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, u[2] + (v[2] - u[2]) * t];
    const sL = lerpP(pPeak, pL, snowK);
    const sM = lerpP(pPeak, pMidB, snowK * 1.15);
    const sR = lerpP(pPeak, pR, snowK);
    // 微朝内偏移 0.06m 杜绝 Z-fighting
    const nudge = (p) => [p[0] * 0.996, p[1], p[2] * 0.996];
    alpineGeos.push(
      makeTriGeo(nudge(sL), nudge(pPeak), nudge(sM), snowRgb),
      makeTriGeo(nudge(sM), nudge(pPeak), nudge(sR), [snowRgb[0] * 0.90, snowRgb[1] * 0.89, snowRgb[2] * 0.94])
    );
  };

  // 1. 远景与中景交错的焦糖姜饼折面雪峰（共 26 座环绕 360°）
  const baseY = -3.8;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.14;
    const h = 4.6 + (i % 3) * 1.1 + rng() * 0.8;
    addGingerPeak(a, 33.8, baseY, 0.24, h, [0.58, 0.40, 0.38], [0.42, 0.28, 0.32], [0.97, 0.92, 0.91]);
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 - 0.08;
    const h = 2.9 + (i % 4) * 0.65;
    addGingerPeak(a, 31.0, baseY, 0.19, h, [0.68, 0.44, 0.36], [0.50, 0.32, 0.30], [0.99, 0.95, 0.93]);
  }

  // 2. 底座连续柔和奶油雪原带（干净衔接书桌后沿，零缝隙）
  const groundStrip = new THREE.CylinderGeometry(28.5, 29.8, 2.2, 72, 1, true);
  pushGeo(groundStrip, [0, -3.55, 0], 0, [1, 1, 1], [0.94, 0.88, 0.88]);
  groundStrip.dispose();

  // 3. 多座标志性童话姜饼城堡（正面右上 θ=+21° 复刻 candyland_master_ref.jpg 城堡，另沿 360° 分布 3 座）
  const castleAngles = [21, 112, 205, 292].map((d) => (d * Math.PI) / 180);
  for (const ca of castleAngles) {
    const r = 30.0;
    const bx = Math.sin(ca) * r;
    const bz = -Math.cos(ca) * r;
    const y0 = -2.55;
    // 主堡 + 中央高尖塔 + 左右侧塔
    pushGeo(boxGeo, [bx, y0 + 1.0, bz], -ca, [1.8, 2.0, 1.1], [0.76, 0.48, 0.36]);
    pushGeo(cylGeo, [bx, y0 + 2.4, bz], ca, [0.46, 2.4, 0.46], [0.82, 0.54, 0.40]);
    pushGeo(coneGeo, [bx, y0 + 4.35, bz], ca, [0.64, 1.55, 0.64], [0.92, 0.56, 0.66]);
    for (const sgn of [-1, 1]) {
      const sa = ca + sgn * 0.036;
      const sx = Math.sin(sa) * (r - 0.15);
      const sz = -Math.cos(sa) * (r - 0.15);
      pushGeo(cylGeo, [sx, y0 + 1.65, sz], sa, [0.34, 1.9, 0.34], [0.74, 0.46, 0.36]);
      pushGeo(coneGeo, [sx, y0 + 3.10, sz], sa, [0.48, 1.15, 0.48], [0.96, 0.72, 0.76]);
      const wx = Math.sin(sa) * (r - 0.52);
      const wz = -Math.cos(sa) * (r - 0.52);
      pushGeo(boxGeo, [wx, y0 + 1.85, wz], -sa, [0.18, 0.28, 0.06], [1.0, 0.90, 0.58], winGeos);
    }
    const mwx = Math.sin(ca) * (r - 0.62);
    const mwz = -Math.cos(ca) * (r - 0.62);
    pushGeo(boxGeo, [mwx, y0 + 1.15, mwz], -ca, [0.28, 0.42, 0.06], [1.0, 0.90, 0.58], winGeos);
    pushGeo(boxGeo, [mwx, y0 + 2.55, mwz], -ca, [0.20, 0.32, 0.06], [1.0, 0.90, 0.58], winGeos);
  }

  // 4. 远景温馨阿尔卑斯姜饼小木屋（正面左上 θ=-22° 及 360° 对称 5 栋）
  const chaletAngles = [-22, 65, 148, 240, 322].map((d) => (d * Math.PI) / 180);
  for (const ha of chaletAngles) {
    const r = 29.4;
    const x = Math.sin(ha) * r;
    const z = -Math.cos(ha) * r;
    const y0 = -2.55;
    pushGeo(boxGeo, [x, y0 + 0.55, z], -ha, [1.35, 1.1, 0.95], [0.68, 0.42, 0.30]);
    pushGeo(coneGeo, [x, y0 + 1.52, z], ha + Math.PI * 0.25, [1.15, 1.0, 1.15], [0.98, 0.95, 0.93]);
    const wx = Math.sin(ha) * (r - 0.52);
    const wz = -Math.cos(ha) * (r - 0.52);
    pushGeo(boxGeo, [wx, y0 + 0.56, wz], -ha, [0.22, 0.28, 0.05], [1.0, 0.88, 0.52], winGeos);
  }

  // 5. 44 棵迷你霜白薄荷小松树点缀雪原（1:1 呼应 candyland_master_ref.jpg）
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2 + (rng() - 0.5) * 0.05;
    const r = 28.6 + (i % 3) * 0.55;
    const x = Math.sin(a) * r;
    const z = -Math.cos(a) * r;
    const s = 0.65 + rng() * 0.45;
    const col = i % 3 === 0 ? [0.56, 0.78, 0.72] : i % 3 === 1 ? [0.88, 0.74, 0.78] : [0.96, 0.93, 0.92];
    pushGeo(coneGeo, [x, -2.55 + 0.72 * s, z], a, [0.52 * s, 1.45 * s, 0.52 * s], col);
    pushGeo(coneGeo, [x, -2.55 + 1.18 * s, z], a, [0.34 * s, 0.85 * s, 0.34 * s], [0.99, 0.96, 0.95]);
  }

  const mergedAlps = mergeGeometries(alpineGeos, false);
  alpineGeos.forEach((g) => g.dispose());
  const mergedWin = mergeGeometries(winGeos, false);
  winGeos.forEach((g) => g.dispose());
  cylGeo.dispose();
  coneGeo.dispose();
  boxGeo.dispose();

  const horizonUniforms = {
    uOpacity: { value: 0.0 },
    uNight: { value: 0.5 },
  };
  const horizonMat = new THREE.ShaderMaterial({
    uniforms: horizonUniforms,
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
        vec3 dayCol = vColor * 1.02;
        vec3 nightCol = vColor * vec3(0.76, 0.64, 0.78) + vec3(0.04, 0.02, 0.05);
        vec3 col = mix(dayCol, nightCol, uNight);
        // 底部柔和桃金薄雾贴合桌沿
        float mist = smoothstep(-3.8, -1.8, vY);
        vec3 mistCol = mix(vec3(0.95, 0.84, 0.84), vec3(0.42, 0.28, 0.38), uNight);
        col = mix(mistCol, col, mist);
        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const horizonMesh = new THREE.Mesh(mergedAlps, horizonMat);
  horizonMesh.name = 'candyland-horizon-360';
  horizonMesh.renderOrder = -6;
  markIgnore(horizonMesh);
  skyRoot.add(horizonMesh);

  const winMat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    fog: false,
  });
  const winMesh = new THREE.Mesh(mergedWin, winMat);
  winMesh.name = 'candyland-castle-windows';
  winMesh.renderOrder = -5;
  markIgnore(winMesh);
  skyRoot.add(winMesh);

  return { horizonUniforms, winMat };
}

export function buildCandylandBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'candyland-sky-360';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  // 1. 1:1 复刻 candyland_master_ref.jpg 暮色靛蓝 -> 薰衣草紫 -> 玫瑰桃金晚霞天球穹顶
  const domeUniforms = {
    uOpacity: { value: 0.0 },
    uNight: { value: 0.5 },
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
      void main() {
        vec3 d = normalize(vDir);
        // 白昼：清澈蓝紫糖霜天顶 -> 粉桃暖云霞 -> 奶油杏仁地平线
        vec3 dTop = toLin(vec3(0.28, 0.34, 0.56));
        vec3 dMid = toLin(vec3(0.72, 0.54, 0.68));
        vec3 dBot = toLin(vec3(0.96, 0.78, 0.72));
        // 暮夜（严格复刻 candyland_master_ref.jpg）：深邃靛蓝夜空 -> 暮紫玫瑰 -> 暖桃金地平霞光
        vec3 nTop = toLin(vec3(0.11, 0.14, 0.28));
        vec3 nMid = toLin(vec3(0.42, 0.30, 0.48));
        vec3 nBot = toLin(vec3(0.86, 0.56, 0.54));

        vec3 cTop = mix(dTop, nTop, uNight);
        vec3 cMid = mix(dMid, nMid, uNight);
        vec3 cBot = mix(dBot, nBot, uNight);

        float t1 = smoothstep(-0.18, 0.02, d.y);
        float t2 = smoothstep(0.00, 0.34, d.y);
        vec3 col = mix(cBot, cMid, t1);
        col = mix(col, cTop, t2);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(42, 44, 28), domeMat);
  domeMesh.name = 'candyland-sky-dome';
  domeMesh.renderOrder = -10;
  skyRoot.add(domeMesh);

  // 2. 360° 高空暖桃粉棉花糖云朵（高悬不遮挡雪峰与城堡）
  const cloudTexA = createPeachCloudTex(0);
  const cloudTexB = createPeachCloudTex(1);
  const cardGeo = new THREE.PlaneGeometry(1, 1);
  const skyCards = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.24;
    const r = 35.6 + (i % 3) * 0.5;
    const y = 3.2 + (i % 3) * 1.1;
    const tex = i % 2 === 0 ? cloudTexA : cloudTexB;
    if (!tex) continue;
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const m = new THREE.Mesh(cardGeo, mat);
    m.position.set(Math.sin(a) * r, y, -Math.cos(a) * r);
    m.lookAt(0, y, 0);
    m.scale.set(5.4, 2.7, 1);
    m.renderOrder = -8;
    skyRoot.add(m);
    skyCards.push({ mesh: m, mat, a0: a, r, y, drift: (i % 2 === 0 ? 1 : -1) * 0.0020, bob: 0.10, phase: i * 1.2 });
  }

  // 3. 360° 细腻繁星与暖金糖晶星芒
  const sparkCount = 340;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkCol = new Float32Array(sparkCount * 3);
  const sRng = mulberry32(404999);
  const sPal = [
    [1.0, 0.96, 0.84],
    [1.0, 0.86, 0.90],
    [0.92, 0.96, 1.0],
    [1.0, 0.90, 0.66],
  ];
  for (let i = 0; i < sparkCount; i++) {
    const theta = sRng() * Math.PI * 2;
    const rad = 36.5;
    const yDir = -0.02 + Math.pow(sRng(), 0.72) * 0.85;
    const rh = Math.sqrt(Math.max(0.001, 1 - yDir * yDir));
    sparkPos[i * 3] = Math.sin(theta) * rh * rad;
    sparkPos[i * 3 + 1] = yDir * rad;
    sparkPos[i * 3 + 2] = -Math.cos(theta) * rh * rad;
    const c = sPal[i % sPal.length];
    sparkCol[i * 3] = c[0];
    sparkCol[i * 3 + 1] = c[1];
    sparkCol[i * 3 + 2] = c[2];
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
  const sparkMat = new THREE.PointsMaterial({
    vertexColors: true,
    map: glowHaloMap || null,
    size: 0.36,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
  sparkPoints.name = 'candyland-sugar-sparkles';
  sparkPoints.renderOrder = -9;
  skyRoot.add(sparkPoints);

  const horizon = buildCandylandAlps360(skyRoot, markIgnore);

  return {
    skyRoot,
    update(active, weight, elapsed, nightFactor = 0.5) {
      const show = active && weight > 0.01;
      skyRoot.visible = show;
      if (!show) return;
      const w = Math.max(0, Math.min(1, weight));
      const nf = Math.max(0, Math.min(1, nightFactor));

      domeUniforms.uOpacity.value = w;
      domeUniforms.uNight.value = nf;
      domeUniforms.uTime.value = elapsed;

      horizon.horizonUniforms.uOpacity.value = w;
      horizon.horizonUniforms.uNight.value = nf;
      horizon.winMat.opacity = w * (0.55 + 0.45 * nf) * (0.93 + Math.sin(elapsed * 2.1) * 0.07);

      sparkMat.opacity = w * (0.45 + 0.50 * nf);
      sparkPoints.rotation.y = elapsed * 0.008;

      for (let i = 0; i < skyCards.length; i++) {
        const c = skyCards[i];
        c.mat.opacity = w * (0.82 - 0.14 * nf);
        const a = c.a0 + Math.sin(elapsed * 0.12 + c.phase) * c.drift * 8.0;
        const y = c.y + Math.sin(elapsed * 0.42 + c.phase) * c.bob;
        c.mesh.position.set(Math.sin(a) * c.r, y, -Math.cos(a) * c.r);
        c.mesh.lookAt(0, y, 0);
      }
    },
  };
}
