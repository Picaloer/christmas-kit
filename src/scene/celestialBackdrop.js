/**
 * 模块职责：复刻方案 B「梦幻水彩银河童话风」（sources/constellation_sky_options/B_storybook_watercolor.jpg）。
 * 设计策略（高保真混合管线）：
 *   1. 弧形全景幕布直接载入高清优化水彩星空贴图 assets/env/zodiac_sky_b.jpg（306 KB，零拉伸裁除底部雪丘，四边羽化融入普鲁士深蓝天穹）。
 *   2. 按真实像素峰值坐标在狮子座（♌）与天秤座（♎）主星上精准叠加柔和实时闪烁十字星钻（绝不错位重影）。
 *   3. 叠加 120 颗极细微光闪烁星尘与 3 道纤细丝滑的粉青/香槟金动态流星，赋予画布“活起来的绘本夜空”呼吸感。
 */
import * as THREE from 'three';

/** 从 B_storybook_watercolor.jpg 自动提取的狮子座（♌）与天秤座（♎）主星精确归一化 UV（原点左下角） */
const HERO_STAR_UVS = [
  // 狮子座（左中）
  [0.3081, 0.8578, 1.0], [0.4085, 0.8393, 1.05], [0.3631, 0.8565, 0.9], [0.1935, 0.5192, 1.05],
  [0.3341, 0.7282, 1.0], [0.2396, 0.6594, 0.95], [0.3817, 0.6303, 1.0], [0.3289, 0.7811, 0.85],
  [0.2582, 0.5801, 0.85], [0.2210, 0.6105, 0.85],
  // 天秤座（右中）
  [0.7310, 0.7421, 1.1], [0.6357, 0.7752, 0.95], [0.8016, 0.6350, 1.05], [0.6476, 0.5940, 0.95],
  [0.7771, 0.4789, 0.95], [0.6342, 0.6337, 0.85], [0.7555, 0.6072, 0.85], [0.7168, 0.6971, 0.9],
  [0.7205, 0.4247, 0.85], [0.7079, 0.3837, 0.8],
];

/** 裁剪掉贴图底部深色雪丘（uv.y < 0.21），保留上方完整银河、双主角与四角淡蓝星群 */
const CROP_V_MIN = 0.21;
const CROP_V_MAX = 1.0;

/** 生成 192×192 柔和精致十字星钻贴图（仅作叠层闪烁呼吸，不喧宾夺主） */
function createDelicateSparkleTexture() {
  if (typeof document === 'undefined') return null;
  const size = 192;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  halo.addColorStop(0.0, 'rgba(255,253,245,1.0)');
  halo.addColorStop(0.10, 'rgba(255,244,218,0.75)');
  halo.addColorStop(0.28, 'rgba(210,228,255,0.22)');
  halo.addColorStop(1.0, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  const drawRay = (angle, len, w) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(-len, 0, len, 0);
    g.addColorStop(0.0, 'rgba(255,255,255,0.0)');
    g.addColorStop(0.42, 'rgba(255,248,230,0.35)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.58, 'rgba(255,248,230,0.35)');
    g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(-len, -w * 0.5, len * 2, w);
    ctx.restore();
  };
  drawRay(0, cx * 0.92, 2.4);
  drawRay(Math.PI * 0.5, cx * 0.92, 2.4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 根据曲面平面参数计算 3D 顶点位置（向两侧柔和弯曲成绘本天幕，避免硬直边） */
function curvedBackdropZ(x) {
  return (x * x) * 0.011;
}

/** 将贴图归一化坐标 (u, v) 精确映射到弧形幕布世界坐标 */
function mapUvToBackdrop(u, v, planeW, planeH, centerY, baseZ) {
  const vx = (u - 0.5) * planeW;
  const localV = (v - CROP_V_MIN) / (CROP_V_MAX - CROP_V_MIN);
  const vy = centerY + (localV - 0.5) * planeH;
  const vz = baseZ + curvedBackdropZ(vx) + 0.06;
  return [vx, vy, vz];
}

/** 创建纤细丝滑的绘本风动态流星（尖锐光点彗头 + 柔和渐变细尾，贴合方案 B 笔触） */
function createFineMeteor(colorHex, length, width) {
  const geo = new THREE.PlaneGeometry(length, width);
  geo.translate(length * 0.5, 0, 0);
  const uniforms = {
    uColor: { value: new THREE.Color(colorHex) },
    uOpacity: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float tail = pow(max(0.0, 1.0 - vUv.x), 2.5);
        float y = abs(vUv.y - 0.5) * 2.0;
        float w = mix(0.18, 0.02, vUv.x);
        float beam = exp(-(y * y) / (w * w + 1e-4));
        vec2 hp = vec2(vUv.x * 6.5, (vUv.y - 0.5) * 2.0);
        float head = exp(-dot(hp, hp) * 18.0);
        float a = (beam * tail * 0.85 + head * 1.1) * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.99, 0.94), clamp(head * 0.9 + beam * tail * 0.35, 0.0, 1.0));
        gl_FragColor = vec4(col * a * 0.92, a);
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.visible = false;
  return { mesh, uniforms };
}

/**
 * 构建复刻方案 B 的水彩银河星空背景层，挂载至 fxRoot。
 */
export function buildCelestialBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'zodiac-celestial-sky';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  // 严格接近裁剪后贴图宽高比（1344 / (756*0.79) ≈ 2.25），四周柔和羽化融入普鲁士深蓝底色
  const PLANE_W = 24.4;
  const PLANE_H = 10.6;
  const CENTER_Y = 2.05;
  const BASE_Z = -15.2;

  const geo = new THREE.PlaneGeometry(PLANE_W, PLANE_H, 40, 1);
  const posAttr = geo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    posAttr.setZ(i, curvedBackdropZ(posAttr.getX(i)));
  }
  geo.computeVertexNormals();

  const skyUniforms = {
    uMap: { value: null },
    uHasMap: { value: 0 },
    uOpacity: { value: 0 }, // 主题渐显权重 [0, 1]
    uCropMin: { value: CROP_V_MIN }, // 裁剪底部雪丘下界 UV
    uCropMax: { value: CROP_V_MAX }, // 保留上界 UV
    uDim: { value: 0.92 }, // 轻微压稳亮度防止与前景立体书抢对比
  };

  // Node 无头自检跳过纹理加载，浏览器端异步载入 assets/env/zodiac_sky_b.jpg
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const loader = new THREE.TextureLoader();
    loader.load(
      './assets/env/zodiac_sky_b.jpg?v=41',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        skyUniforms.uMap.value = tex;
        skyUniforms.uHasMap.value = 1;
      },
      undefined,
      (err) => {
        console.warn('[星空背景] 水彩底图加载失败:', err?.message || err);
      }
    );
  }

  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    transparent: true,
    depthWrite: false,
    toneMapped: false, // 关键：保留方案 B 原汁原味的水彩蓝紫与香槟金饱和度，不被 AgX 洗灰！
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform float uOpacity;
      uniform float uCropMin;
      uniform float uCropMax;
      uniform float uDim;
      varying vec2 vUv;
      void main() {
        // 四边柔和羽化，完全融进深普鲁士蓝天空穹顶与木桌地平线
        float ex = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
        float ey = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.96, vUv.y);
        float mask = ex * ey * uOpacity;
        if (uHasMap < 0.5 || mask < 0.005) discard;

        vec2 tuv = vec2(vUv.x, mix(uCropMin, uCropMax, vUv.y));
        vec3 col = texture2D(uMap, tuv).rgb * uDim;
        gl_FragColor = vec4(col, mask);
      }
    `,
  });
  const skyPlane = new THREE.Mesh(geo, skyMat);
  skyPlane.position.set(0, CENTER_Y, BASE_Z);
  skyRoot.add(skyPlane);

  // 2. 精准对齐狮子座（♌）与天秤座（♎）主星的实时闪烁十字星钻
  const sparkleTex = createDelicateSparkleTexture() || glowHaloMap;
  const hCount = HERO_STAR_UVS.length;
  const hPos = new Float32Array(hCount * 3);
  const hSize = new Float32Array(hCount);
  const hPhase = new Float32Array(hCount);
  HERO_STAR_UVS.forEach(([u, v, mag], idx) => {
    const [wx, wy, wz] = mapUvToBackdrop(u, v, PLANE_W, PLANE_H, CENTER_Y, BASE_Z);
    hPos[idx * 3] = wx;
    hPos[idx * 3 + 1] = wy;
    hPos[idx * 3 + 2] = wz;
    hSize[idx] = 0.72 * mag;
    hPhase[idx] = idx * 1.43;
  });
  const hGeo = new THREE.BufferGeometry();
  hGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3));
  hGeo.setAttribute('aSize', new THREE.BufferAttribute(hSize, 1));
  hGeo.setAttribute('aPhase', new THREE.BufferAttribute(hPhase, 1));
  const pixelRatio = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  const hUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uMap: { value: sparkleTex },
    uPixelRatio: { value: pixelRatio },
  };
  const hMat = new THREE.ShaderMaterial({
    uniforms: hUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      void main() {
        vTwinkle = 0.28 + 0.72 * pow(0.5 + 0.5 * sin(uTime * (1.7 + fract(aPhase * 1.9) * 1.2) + aPhase), 2.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * 460.0 * uPixelRatio / max(1.0, -mv.z), 8.0, 44.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying float vTwinkle;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float a = tex.a * vTwinkle * uOpacity * 0.82;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(1.0, 0.96, 0.86) * tex.rgb * a, a);
      }
    `,
  });
  skyRoot.add(new THREE.Points(hGeo, hMat));

  // 3. 120 颗极细轻柔漂浮闪烁微星尘（覆盖整个天幕含左右羽化翼区）
  const dCount = 120;
  const dPos = new Float32Array(dCount * 3);
  const dSize = new Float32Array(dCount);
  const dPhase = new Float32Array(dCount);
  let seed = 20260723;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < dCount; i++) {
    const x = (rand() - 0.5) * 34;
    const y = -0.8 + rand() * 8.2;
    dPos[i * 3] = x;
    dPos[i * 3 + 1] = y;
    dPos[i * 3 + 2] = BASE_Z + curvedBackdropZ(x) + 0.08;
    dSize[i] = 0.14 + Math.pow(rand(), 2.0) * 0.24;
    dPhase[i] = rand() * Math.PI * 2;
  }
  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  dGeo.setAttribute('aSize', new THREE.BufferAttribute(dSize, 1));
  dGeo.setAttribute('aPhase', new THREE.BufferAttribute(dPhase, 1));
  const dUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uMap: { value: sparkleTex },
    uPixelRatio: { value: pixelRatio },
  };
  const dMat = new THREE.ShaderMaterial({
    uniforms: dUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      void main() {
        vTwinkle = 0.2 + 0.8 * pow(0.5 + 0.5 * sin(uTime * (1.2 + fract(aPhase * 2.3) * 1.5) + aPhase), 3.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * 260.0 * uPixelRatio / max(1.0, -mv.z), 2.0, 14.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying float vTwinkle;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float a = tex.a * vTwinkle * uOpacity * 0.72;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(0.92, 0.96, 1.0) * tex.rgb * a, a);
      }
    `,
  });
  skyRoot.add(new THREE.Points(dGeo, dMat));

  // 4. 3 道纤细丝滑的动态流星（粉青/香槟金柔和笔触，轻盈呼应方案 B）
  const meteorSpecs = [
    { startX: 11.8, startY: 5.8, vx: -8.6, vy: -3.7, z: BASE_Z + 0.4, col: 0x9ce8ff, len: 2.8, w: 0.22, period: 6.4, phase: 0.8 },
    { startX: 2.2, startY: 6.4, vx: -7.8, vy: -3.5, z: BASE_Z + 0.45, col: 0xffe4aa, len: 2.5, w: 0.20, period: 7.8, phase: 3.1 },
    { startX: -4.2, startY: 5.9, vx: -8.2, vy: -3.4, z: BASE_Z + 0.5, col: 0xd8f0ff, len: 2.4, w: 0.19, period: 7.1, phase: 5.0 },
  ];
  const meteors = meteorSpecs.map((spec) => {
    const m = createFineMeteor(spec.col, spec.len, spec.w);
    m.mesh.rotation.z = Math.atan2(-spec.vy, -spec.vx);
    skyRoot.add(m.mesh);
    return { ...spec, ...m };
  });

  const noop = { opacity: 0 };
  return {
    skyRoot,
    flareTex: sparkleTex,
    update(skyOn, s, elapsed) {
      skyRoot.visible = skyOn;
      if (!skyOn) return;
      skyUniforms.uOpacity.value = s;
      hUniforms.uTime.value = elapsed;
      hUniforms.uOpacity.value = s;
      dUniforms.uTime.value = elapsed;
      dUniforms.uOpacity.value = s;

      meteors.forEach((m) => {
        const dur = 1.5;
        const cycle = (elapsed + m.phase) % m.period;
        if (cycle < dur) {
          const u = cycle / dur;
          m.mesh.position.set(m.startX + m.vx * u, m.startY + m.vy * u, m.z);
          m.uniforms.uOpacity.value = s * Math.sin(u * Math.PI) * 0.88;
          m.mesh.visible = true;
        } else {
          m.mesh.visible = false;
        }
      });
    },
    haloRing: { rotation: { z: 0 } },
    haloRingMat: noop,
    hsMat: noop,
    lineMats: [],
    starMats: [],
    nebulaMats: [],
    meteors: [],
  };
}
