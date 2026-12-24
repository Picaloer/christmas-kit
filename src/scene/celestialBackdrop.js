/**
 * 模块职责：纯程序化 360° 真实 3D 星空世界场景（复刻方案 B「梦幻水彩银河童话风」，零平面贴图作弊）。
 * 核心组成（全部实时 GPU 着色器 + 3D 球面坐标，任意拖拽旋转 360° 均有完整无缝星穹与视差）：
 *   1. 360° 包围式水彩银河天球穹顶（SphereGeometry BackSide，真 3D 球面大圆斜向银河 + 双重域扭曲水彩晕染 + 颜料边缘沉淀 + 脊状暗尘裂隙 + 冷压纸纹肌理）
 *   2. 360° 立体闪烁星场球壳（1500 颗锐利凹弧四角菱形星钻 ✦，45% 沿银河大圆自然富集 + 55% 全天球散布，覆盖至地平线以下零空白断层）
 *   3. 真 3D 球面星座群：正面深普鲁士蓝暗域左右呼应双主角狮子座（♌）与天秤座（♎），发丝级香槟金/暖玫金星丝 + 宝石级凹弧四芒星钻，配合正面四角钢冰蓝配角与侧背面 4 组 360° 环绕星座
 *   4. 5 道纤细丝滑的 3D 球面动态流星（针尖星芒白芯 + 粉青/香槟金长锥细尾，正侧背面均有轨迹）
 */
import * as THREE from 'three';

/**
 * 主银河大圆法向量（右手世界坐标系，归一化）：
 * 精确穿过正面主视角左下树后 (u≈0.36, v≈0.37) -> 狮子座与天秤座正中通道 -> 右上天际 (u≈0.67, v≈0.02)，
 * 并沿 3D 大圆自然环绕整个 360° 天球，左右深普鲁士蓝暗域干净托出狮子座与天秤座。
 */
const MW_NORMAL = new THREE.Vector3(0.6614, -0.7466, 0.0719).normalize();

/** 前后环绕 360° 分布的 3D 星座数据（正面复刻方案 B 构图，侧背面补齐完整 360° 星穹） */
const CONSTELLATION_PATTERNS = [
  // === 正面 C 位双主角：狮子座（♌，左深蓝暗域）与天秤座（♎，右深蓝暗域）===
  {
    glyph: '♌',
    glyphPos: [-0.56, 0.66],
    glyphColor: '#f7d282',
    x: -5.75, y: 3.10, z: -14.0, s: 1.24, hero: true,
    lineColor: 0xf5c874, starColor: 0xfff8e4,
    // 复刻方案 B 经典卧狮剪影：左尾尖 Denebola -> 拱背与后腿垂刺 -> 轩辕十四 Regulus 胸星 -> 舒展镰刀狮头
    pts: [
      [-1.62, -0.74, 1.28], // 0: 尾尖（主亮星）
      [-0.98, 0.04, 1.06],  // 1: 狮臀上背
      [-0.66, -0.46, 0.90], // 2: 腹腰衔接
      [-0.78, -0.92, 0.74], // 3: 后膝
      [-0.46, -1.32, 0.78], // 4: 后爪尖
      [0.24, 0.42, 1.18],   // 5: 肩颈交汇（Algieba 亮星）
      [0.68, 0.24, 0.80],   // 6: 前胸上沿
      [0.88, -0.20, 1.34],  // 7: 轩辕十四 Regulus（主亮星）
      [0.14, 0.82, 0.84],   // 8: 颈弯
      [0.58, 1.26, 1.04],   // 9: 狮额（亮星）
      [1.36, 1.56, 0.76],   // 10: 狮冠顶
      [1.32, 1.12, 0.68],   // 11: 鼻尖
      [0.94, 1.02, 0.72],   // 12: 下颌收口
    ],
    edges: [
      [0, 1], [1, 5], [5, 6], [6, 7], [7, 2], [2, 0],
      [2, 3], [3, 4],
      [5, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 9],
    ],
  },
  {
    glyph: '♎',
    glyphPos: [-0.08, -0.02],
    glyphColor: '#f5c28e',
    x: 6.15, y: 2.95, z: -14.0, s: 1.22, hero: true,
    lineColor: 0xf2b886, starColor: 0xfff6e8,
    // 复刻方案 B 优雅斜倾天秤剪影：顶端氐宿四亮星 + 左右横梁 + 左盘弯弧 + 修长主轴脊线 + 底部垂悬星链
    pts: [
      [0.02, 1.20, 1.34],   // 0: 天秤顶星 Zubeneschamali（主亮星）
      [1.06, 0.48, 1.18],   // 1: 右梁亮星 Zubenelgenubi
      [-0.54, 0.46, 0.84],  // 2: 左臂折点
      [-1.12, 0.16, 1.06],  // 3: 左秤盘底（亮星）
      [-1.40, 0.48, 0.72],  // 4: 左秤盘外翘星
      [0.72, -0.48, 1.14],  // 5: 下右主枢星（亮星）
      [-0.22, -0.84, 0.92], // 6: 下左垂星
      [-0.32, -1.20, 0.74], // 7: 垂链尾尖
    ],
    edges: [
      [0, 1], [0, 2], [2, 3], [3, 4],
      [0, 5], [1, 5], [5, 6], [6, 7],
    ],
  },
  // === 正面四角柔和钢冰蓝配角星座（与方案 B 四角冷调星图层次呼应）===
  {
    x: -11.4, y: 3.95, z: -13.0, s: 0.82, hero: false,
    lineColor: 0x7db2e8, starColor: 0xdcf2ff,
    pts: [[-1.35, 0.25, 0.92], [-0.45, 0.05, 1.18], [0.42, 0.35, 0.96], [1.15, -0.25, 0.84], [-0.85, -0.58, 0.88]],
    edges: [[0, 1], [1, 2], [2, 3], [1, 4]],
  },
  {
    x: -10.8, y: 1.35, z: -13.6, s: 0.76, hero: false,
    lineColor: 0x72a6de, starColor: 0xd4eeff,
    pts: [[-0.95, 0.45, 0.96], [-0.25, 0.75, 1.08], [0.55, 0.38, 0.92], [0.15, -0.42, 1.02], [-0.68, -0.52, 0.86], [0.95, -0.25, 0.82]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [2, 5]],
  },
  {
    x: 11.4, y: 4.00, z: -13.0, s: 0.80, hero: false,
    lineColor: 0x7db2e8, starColor: 0xdcf2ff,
    pts: [[-0.85, 0.55, 0.92], [-0.08, 0.12, 1.20], [0.82, 0.62, 1.06], [0.18, -0.68, 0.92], [0.95, -0.45, 0.84]],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4]],
  },
  {
    x: 10.9, y: 1.45, z: -13.6, s: 0.76, hero: false,
    lineColor: 0x72a6de, starColor: 0xd4eeff,
    pts: [[-0.92, -0.42, 0.88], [-0.28, 0.12, 0.96], [0.26, -0.06, 1.16], [0.76, 0.52, 0.94], [1.15, 0.22, 0.82], [0.55, -0.68, 0.86]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]],
  },
  // === 侧面与背面环绕星群（拖拽 360° 环游时正处主天空视野带 y≈2.6..3.3）===
  {
    x: -16.0, y: 2.85, z: 0.8, s: 0.92, hero: false,
    lineColor: 0x84b6ec, starColor: 0xe4f4ff,
    pts: [[-1.05, -0.38, 0.96], [-0.15, 0.22, 1.24], [0.88, 0.62, 1.05], [0.35, -0.42, 0.94], [-0.22, -0.88, 0.85]],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4], [0, 3]],
  },
  {
    x: 16.0, y: 2.95, z: 0.8, s: 0.92, hero: false,
    lineColor: 0x84b6ec, starColor: 0xe4f4ff,
    pts: [[-1.08, 0.32, 1.02], [-0.28, 0.58, 1.20], [0.42, 0.12, 0.98], [1.05, -0.35, 0.90], [0.22, -0.72, 0.92]],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4]],
  },
  {
    x: -6.2, y: 3.15, z: 14.4, s: 0.92, hero: false,
    lineColor: 0x88b8ee, starColor: 0xe6f5ff,
    pts: [[-1.02, 0.28, 0.98], [-0.22, 0.65, 1.22], [0.48, 0.16, 1.04], [1.08, -0.28, 0.88], [0.12, -0.58, 0.92]],
    edges: [[0, 1], [1, 2], [2, 3], [1, 4], [4, 2]],
  },
  {
    x: 6.4, y: 3.05, z: 14.4, s: 0.92, hero: false,
    lineColor: 0x88b8ee, starColor: 0xe6f5ff,
    pts: [[-0.92, -0.28, 0.94], [-0.18, 0.56, 1.24], [0.62, 0.42, 1.06], [0.92, -0.36, 0.92], [-0.08, -0.74, 0.88]],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4]],
  },
];

/**
 * 生成 256×256 宝石级锐利凹弧四角菱形星钻贴图（✦）：
 * 纵芒略长于横芒，极细内凹弧尖 + 纯珍珠白针尖核心 + 极轻柔外光晕，还原方案 B 童话手绘星钻质感。
 */
function createDiamondStarTexture() {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  // 1. 克制的柔和暖白-冰蓝外光晕（保持中心锐利不发糊）
  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx * 0.72);
  halo.addColorStop(0.0, 'rgba(255,255,252,0.88)');
  halo.addColorStop(0.14, 'rgba(255,244,218,0.44)');
  halo.addColorStop(0.38, 'rgba(204,224,255,0.11)');
  halo.addColorStop(1.0, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // 2. 锐利内凹四角菱形星钻主体（纵芒 0.95 / 横芒 0.86 / 内凹腰 0.095）
  const rV = cx * 0.95;
  const rH = cx * 0.86;
  const rIn = cx * 0.095;
  ctx.beginPath();
  ctx.moveTo(cx, cy - rV);
  ctx.quadraticCurveTo(cx + rIn, cy - rIn, cx + rH, cy);
  ctx.quadraticCurveTo(cx + rIn, cy + rIn, cx, cy + rV);
  ctx.quadraticCurveTo(cx - rIn, cy + rIn, cx - rH, cy);
  ctx.quadraticCurveTo(cx - rIn, cy - rIn, cx, cy - rV);
  ctx.closePath();

  const starGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rV);
  starGrad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  starGrad.addColorStop(0.24, 'rgba(255,252,244,0.98)');
  starGrad.addColorStop(0.68, 'rgba(255,238,205,0.72)');
  starGrad.addColorStop(1.0, 'rgba(255,230,192,0.0)');
  ctx.fillStyle = starGrad;
  ctx.fill();

  // 3. 针尖珍珠白高光核
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx * 0.16);
  core.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  core.addColorStop(0.55, 'rgba(255,254,248,0.92)');
  core.addColorStop(1.0, 'rgba(255,250,235,0.0)');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(cx, cy, cx * 0.16, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 生成精致纤细的十二宫烫金符号贴图（♌ / ♎），在深普鲁士蓝暗域上清透可读 */
function createRefinedGlyphTexture(glyph, colorHex = '#f8dc9e') {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const txt = `${glyph}\uFE0E`;
  ctx.font = '300 132px "Segoe UI Symbol", "Apple Symbols", "Cambria Math", Georgia, serif';

  ctx.shadowColor = colorHex;
  ctx.shadowBlur = 22;
  ctx.fillStyle = colorHex;
  ctx.globalAlpha = 0.88;
  ctx.fillText(txt, size * 0.5, size * 0.52);

  ctx.shadowBlur = 6;
  ctx.fillStyle = '#fff9ee';
  ctx.globalAlpha = 0.96;
  ctx.fillText(txt, size * 0.5, size * 0.52);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 构造 360° 包围式水彩银河天球穹顶（纯 GPU 程序化 GLSL，零平面贴图）。
 * 视觉结构（对应方案 B）：
 *   - 基底：深普鲁士蓝-午夜靛蓝湿画法水彩晕底（确保左右狮子/天秤区域深邃对比高）
 *   - 主体：沿真 3D 球面大圆 MW_NORMAL 斜向奔涌的银河水彩河（左下树后 -> 双星之间 -> 右上）
 *   - 颜料层次：兰紫外晕 + 靛蓝边缘颜料沉淀（backrun）+ 烟粉玫瑰团 + 孔雀青绿流带 + 局部暖奶油金星核
 *   - 暗尘裂隙：脊状分形噪声在银河脊背刻出羽毛状暗紫靛宇宙尘埃裂隙
 *   - 肌理：细腻冷压水彩纸颗粒（平滑 3D 插值噪声，零马赛克方格）
 */
function createWatercolorSkyDome() {
  const geo = new THREE.SphereGeometry(42, 64, 48);
  const uniforms = {
    uTime: { value: 0 }, // 运行时间（秒），驱动极慢星云呼吸漂移
    uOpacity: { value: 0 }, // 星空主题显示权重 [0, 1]
    uMwNormal: { value: MW_NORMAL.clone() }, // 银河大圆平面法向量（单位球面）
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    toneMapped: false, // 避免局部直出被双重色调映射压灰；EffectComposer 管线由 OutputPass 统一编码
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uMwNormal;
      varying vec3 vDir;

      // sRGB -> Linear（乘以 1.08 轻度补偿渲染器 exposure=0.94，精确对齐方案 B 采样色板）
      vec3 toLin(vec3 srgb) {
        return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.08;
      }

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      // 平滑三线性值噪声（无锯齿方块，适配球面任意 360° 无缝采样）
      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        vec3 u = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
        float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
        float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
        float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
        float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
        float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
        float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
        float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
        return mix(
          mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
          mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
          u.z
        );
      }

      // 5 层分形布朗运动（构造水彩花椰菜云团与流淌晕边）
      float fbm3(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise3(p);
          p = p * 2.06 + vec3(3.1, 1.7, 2.3);
          a *= 0.5;
        }
        return v;
      }

      // 4 层脊状分形（构造银河中央丝状暗尘裂隙 Great Rift）
      float ridged3(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 4; i++) {
          float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
          v += a * n * n;
          p = p * 2.12 + vec3(1.9, 4.3, -2.7);
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);

        // 1. 银河正交 3D 局部基底：让云斑顺着银河河流斜向流动、横向细腻起伏
        vec3 mwN = normalize(uMwNormal);
        vec3 mwU = normalize(cross(vec3(0.0, 0.0, 1.0), mwN));
        vec3 mwV = normalize(cross(mwN, mwU));
        float gDist = dot(d, mwN);
        vec3 flowCoord = vec3(dot(d, mwU) * 3.1, gDist * 5.2, dot(d, mwV) * 3.1);

        // 2. 深普鲁士蓝 -> 午夜靛蓝湿画法水彩天幕基底（压深约 20%，增强星钻与银河暗裂隙戏剧反差）
        float skyGrad = smoothstep(-0.28, 0.20, d.y);
        vec3 cHorizon = toLin(vec3(0.098, 0.148, 0.268));
        vec3 cMidVoid = toLin(vec3(0.058, 0.096, 0.198));
        vec3 cZenith  = toLin(vec3(0.028, 0.050, 0.122));
        vec3 skyBase = mix(cHorizon, cMidVoid, smoothstep(0.0, 0.50, skyGrad));
        skyBase = mix(skyBase, cZenith, smoothstep(0.42, 1.0, skyGrad));

        // 柔和全天空湿画法靛蓝水痕（破除数码纯色死板感，左右暗域保留棉纸水彩透气感）
        float skyWash = fbm3(d * 3.4 + vec3(1.2, -0.7, 2.4));
        float skyWashFine = fbm3(d * 7.8 + vec3(skyWash * 1.1));
        vec3 washTint = mix(toLin(vec3(0.054, 0.086, 0.182)), toLin(vec3(0.138, 0.194, 0.324)), skyWash);
        skyBase = mix(skyBase, washTint, 0.38) * (0.90 + 0.18 * skyWashFine);

        // 3. 双重域扭曲水彩银河花团（避免平滑雾带，呈现真实水彩晕开与花瓣边界）
        vec3 drift = vec3(uTime * 0.0022, -uTime * 0.0014, 0.0);
        float w1 = fbm3(flowCoord * 0.94 + drift);
        float w2 = fbm3(flowCoord * 1.72 + vec3(w1 * 1.80, -w1 * 1.50, w1 * 1.18));
        float fineCloud = fbm3(flowCoord * 3.65 + vec3(w2 * 1.35, w1 * 0.88, -w2 * 0.98));

        float distW = gDist + (w1 - 0.5) * 0.145 + (w2 - 0.5) * 0.070;

        // 精准收束银河河宽：左右 |distW|≈0.18..0.22 处干净回落至深普鲁士蓝，绝不冲淡狮子座/天秤座
        float bandOuter = exp(-distW * distW * 40.0);
        float bandMid   = exp(-distW * distW * 106.0);
        float bandCore  = exp(-distW * distW * 275.0);

        // 水彩花团遮罩 + 颜料边缘沉淀（backrun：水彩湿边色素略微堆积形成手绘轮廓）
        float cloudField = w2 * 0.60 + fineCloud * 0.40;
        float bloomLobe = smoothstep(0.31, 0.69, cloudField);
        float bloomRim  = bloomLobe * (1.0 - bloomLobe) * 4.0;

        // 4. 方案 B 五色水彩星河色板（按区域独立噪声分块，呈现出青绿、兰紫、烟粉与奶油金交织）
        vec3 cOuterIndigo = toLin(vec3(0.21, 0.22, 0.44));
        vec3 cOrchid      = toLin(vec3(0.47, 0.33, 0.66));
        vec3 cDustyRose   = toLin(vec3(0.68, 0.31, 0.50));
        vec3 cTeal        = toLin(vec3(0.20, 0.64, 0.68));
        vec3 cCreamGold   = toLin(vec3(0.86, 0.74, 0.57));
        vec3 cRiftDark    = toLin(vec3(0.050, 0.064, 0.155));
        vec3 cEdgePool    = toLin(vec3(0.12, 0.11, 0.29));

        float tealPatch = smoothstep(0.38, 0.72, fbm3(flowCoord * 1.22 + vec3(2.8, -0.9, 1.4)));
        float rosePatch = smoothstep(0.42, 0.74, fbm3(flowCoord * 1.28 + vec3(-3.3, 1.4, 2.7)));
        float goldPocket = smoothstep(0.50, 0.78, fbm3(flowCoord * 1.92 + vec3(0.7, 2.9, -1.6)));

        vec3 nebCol = mix(cOuterIndigo, cOrchid, smoothstep(0.20, 0.70, bloomLobe));
        nebCol = mix(nebCol, cTeal, tealPatch * 0.80);
        nebCol = mix(nebCol, cDustyRose, rosePatch * 0.68);
        // 奶油暖金仅点缀于银河核心局部光袋，拒绝大面积发黄发灰
        nebCol = mix(nebCol, cCreamGold, bandCore * goldPocket * 0.90);

        // 水彩晕边颜料沉淀压暗，勾出有机湿画法层次
        nebCol = mix(nebCol, cEdgePool, bloomRim * 0.34);

        // 5. 银河中脊羽毛状宇宙暗尘裂隙（Great Rift），加深加宽拉出参考图级暗脉对比
        float riftNoise = ridged3(flowCoord * 2.45 + vec3(w1 * 1.25, 3.6, -2.2));
        float darkRift = smoothstep(0.42, 0.80, riftNoise) * exp(-distW * distW * 105.0);

        float nebAlpha = clamp(
          bandOuter * (0.22 + bloomLobe * 0.66) + bandMid * (0.30 + fineCloud * 0.56),
          0.0,
          0.95
        );

        vec3 col = mix(skyBase, skyBase * 0.32 + nebCol, nebAlpha);
        // 压入暗尘裂隙（深靛暗脉而非死黑）
        col = mix(col, cRiftDark, darkRift * 0.88);
        // 核心极细微局部提亮（保持克制，不触发大面积过曝泛白）
        col += cCreamGold * (bandCore * goldPocket * (1.0 - darkRift * 0.88) * 0.28);

        // 6. 细腻冷压水彩纸纹颗粒（全 3D 平滑噪声，在星云颜料区更富手感，零方形噪点）
        float paper = (noise3(d * 115.0) * 0.62 + noise3(d * 215.0) * 0.38 - 0.5);
        col += paper * mix(0.0045, 0.011, nebAlpha);

        // 极低地平线下平滑沉入深午夜普鲁士蓝，保留完整 alpha（360° 环绕零透明接缝）
        float deepSub = smoothstep(-0.52, -0.24, d.y);
        col = mix(toLin(vec3(0.036, 0.062, 0.145)), col, deepSub);

        gl_FragColor = vec4(max(col, vec3(0.0)), uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });

  return { mesh: new THREE.Mesh(geo, mat), uniforms };
}

/**
 * 构造发丝级纤细发光星座星丝（采用 1.2px 珍珠白金芯 + 柔和香槟金微晕，避免过细亚像素断续或粗灯管感）。
 */
function createDelicateConstellationLines(lineColor, segs, halfW = 0.092, hdrBoost = 1.56) {
  const positions = [];
  const uvs = [];
  const indices = [];
  let vBase = 0;

  for (const [p0, p1] of segs) {
    const dx = p1[0] - p0[0];
    const dy = p1[1] - p0[1];
    const len = Math.hypot(dx, dy) + 1e-6;
    const nx = (-dy / len) * halfW;
    const ny = (dx / len) * halfW;

    positions.push(
      p0[0] - nx, p0[1] - ny, 0,
      p0[0] + nx, p0[1] + ny, 0,
      p1[0] + nx, p1[1] + ny, 0,
      p1[0] - nx, p1[1] - ny, 0
    );
    uvs.push(0, 0, 0, 1, 1, 1, 1, 0);
    indices.push(vBase, vBase + 1, vBase + 2, vBase, vBase + 2, vBase + 3);
    vBase += 4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  const uniforms = {
    uColor: { value: new THREE.Color(lineColor) },
    uOpacity: { value: 0 },
    uBoost: { value: hdrBoost },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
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
      uniform float uBoost;
      varying vec2 vUv;
      void main() {
        float across = abs(vUv.y - 0.5) * 2.0;
        // 纤细连续的针尖香槟金丝芯 + 温柔暖金微晕（保留纯正烫金暖度不过度漂白）
        float core = exp(-across * across * 26.0);
        float halo = exp(-across * across * 4.4);
        // 端点微收口自然融入四角星钻中心
        float endFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
        vec3 col = mix(uColor, vec3(1.0, 0.975, 0.89), core * 0.52) * uBoost;
        float a = (core * 0.96 + halo * 0.30) * endFade * uOpacity;
        gl_FragColor = vec4(col * a, a);
      }
    `,
  });

  return { mesh: new THREE.Mesh(geo, mat), uniforms };
}

/**
 * 创建 3D 球面纤细丝滑动态流星：
 * 头部自带针尖星芒白芯（微十字耀斑），尾部沿 +X 方向丝滑收尖渐隐，贴合方案 B 手绘流星笔触。
 */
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
    toneMapped: false,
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
        // 极细丝滑长锥拖尾（沿 vUv.x: 0 彗头 -> 1 尾尖）
        float tail = pow(max(0.0, 1.0 - vUv.x), 2.15);
        float y = abs(vUv.y - 0.5) * 2.0;
        float halfThick = mix(0.18, 0.018, pow(vUv.x, 0.75));
        float beamCore = exp(-(y * y) / (halfThick * halfThick * 0.32 + 1e-4));
        float beamHalo = exp(-(y * y) / (halfThick * halfThick * 2.4 + 1e-4));

        // 彗头针尖亮核 + 微四芒星芒（提升头部宝石亮度，让丝滑尾迹更有视觉引导力）
        vec2 hp = vec2((vUv.x - 0.028) * 13.5, (vUv.y - 0.5) * 2.3);
        float headCore = exp(-dot(hp, hp) * 11.5);
        float headGlint = exp(-abs(hp.x) * 9.0 - abs(hp.y) * 2.0) * 0.55 + exp(-abs(hp.y) * 9.0 - abs(hp.x) * 2.0) * 0.55;
        float head = clamp(headCore * 1.85 + headGlint * exp(-dot(hp, hp) * 2.2), 0.0, 1.9);

        float a = (beamCore * tail * 1.08 + beamHalo * tail * 0.38 + head) * uOpacity;
        vec3 col = mix(uColor, vec3(1.0, 0.995, 0.95), clamp(head * 0.85 + beamCore * tail * 0.44, 0.0, 1.0)) * 1.42;
        gl_FragColor = vec4(col * a, min(a, 1.0));
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.visible = false;
  return { mesh, uniforms };
}

/**
 * 构建 100% 程序化 360° 真实 3D 星空世界并挂载至 fxRoot。
 */
export function buildCelestialBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'zodiac-celestial-sky';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  const diamondTex = createDiamondStarTexture() || glowHaloMap;
  /** 按实际 WebGL 绘图缓冲区短边相对 860px 的比例缩放星点像素，杜绝手机竖屏 DPR 错配导致星星异常巨大 */
  const computeViewportScale = () => {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return 1.0;
    const cv = document.getElementById('scene-canvas');
    if (cv && cv.width > 0 && cv.height > 0) {
      return Math.max(0.28, Math.min(2.2, Math.min(cv.width, cv.height) / 860.0));
    }
    if (typeof window !== 'undefined') {
      return Math.max(0.28, Math.min(2.2, Math.min(window.innerWidth, window.innerHeight) / 860.0));
    }
    return 1.0;
  };
  const initViewScale = computeViewportScale();

  // 1. 360° 水彩银河天球穹顶（显式 renderOrder=-10 保证始终先于星场/星座/流星绘制，避免透明按原点距离倒序遮挡）
  const dome = createWatercolorSkyDome();
  dome.mesh.renderOrder = -10;
  skyRoot.add(dome.mesh);

  // 2. 360° 立体闪烁星场球壳（1500 颗锐利凹弧星钻，45% 沿银河大圆富集 + 55% 覆盖全可见球壳至 y=-13m）
  const starCount = 1500;
  const sPos = new Float32Array(starCount * 3);
  const sCol = new Float32Array(starCount * 3);
  const sSize = new Float32Array(starCount);
  const sPhase = new Float32Array(starCount);
  let seed = 20261223;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const allSkyPalette = [
    new THREE.Color(0xfffaf0), // 珍珠暖白
    new THREE.Color(0xd6eeff), // 冰川浅蓝
    new THREE.Color(0xfce0ae), // 香槟淡金
    new THREE.Color(0xe9d8ff), // 淡兰紫白
  ];
  const mwPalette = [
    new THREE.Color(0xfffdf6), // 亮雪白
    new THREE.Color(0xa6f2ff), // 童话粉青星闪
    new THREE.Color(0xffe6b8), // 暖奶油金
    new THREE.Color(0xf6d4ff), // 玫瑰兰星尘
  ];

  // 构造银河大圆正交基底，方便在 3D 球面上直接沿银河大圆富集星尘
  const mwU = new THREE.Vector3(0, 0, 1).cross(MW_NORMAL).normalize();
  const mwV = new THREE.Vector3().crossVectors(MW_NORMAL, mwU).normalize();
  const tmpDir = new THREE.Vector3();

  for (let i = 0; i < starCount; i++) {
    const isMwDust = i < Math.floor(starCount * 0.45);
    const isHeroSparkle = i < 16 || (i >= 675 && i < 697);

    if (isMwDust) {
      // 沿银河大圆周向均匀、法向高斯聚集分布（剔除深埋地下的半区）
      let tries = 0;
      do {
        const ang = rand() * Math.PI * 2;
        // Box-Muller 近似高斯偏移，让银河核心星尘密集、边缘自然稀疏
        const spread = (rand() + rand() + rand() - 1.5) * 0.16;
        tmpDir
          .copy(mwU)
          .multiplyScalar(Math.cos(ang))
          .addScaledVector(mwV, Math.sin(ang))
          .addScaledVector(MW_NORMAL, spread)
          .normalize();
        tries++;
      } while (tmpDir.y < -0.34 && tries < 8);
    } else {
      // 全 360° 球壳均匀分布，垂直方向下探至 yDir = -0.34（覆盖全景小屋背后整片天幕！）
      const theta = rand() * Math.PI * 2;
      const yDir = -0.34 + rand() * 1.32;
      const xz = Math.sqrt(Math.max(0, 1 - yDir * yDir));
      tmpDir.set(xz * Math.cos(theta), yDir, xz * Math.sin(theta));
    }

    const r = 32 + rand() * 7;
    sPos[i * 3] = tmpDir.x * r;
    sPos[i * 3 + 1] = tmpDir.y * r;
    sPos[i * 3 + 2] = tmpDir.z * r;

    const pal = isMwDust ? mwPalette : allSkyPalette;
    const c = isHeroSparkle && isMwDust ? (i % 2 === 0 ? mwPalette[1] : mwPalette[2]) : pal[Math.floor(rand() * pal.length)];
    sCol[i * 3] = c.r;
    sCol[i * 3 + 1] = c.g;
    sCol[i * 3 + 2] = c.b;

    if (isHeroSparkle) {
      sSize[i] = 1.05 + rand() * 0.65; // 银河与全天亮四芒闪耀星
    } else if (isMwDust) {
      sSize[i] = 0.14 + Math.pow(rand(), 2.6) * 0.34; // 银河微细针尖星尘
    } else {
      sSize[i] = 0.16 + Math.pow(rand(), 2.4) * 0.38; // 全天多星等细星
    }
    sPhase[i] = rand() * Math.PI * 2;
  }

  // 在正面银河河道中精准嵌置 7 颗冰青/珍珠金四芒亮星（呼应方案 B 银河核心璀璨主闪星）
  const mwHeroSparkles = [
    { x: -1.4, y: 1.5, z: -26.0, col: 0xa4f4ff, size: 1.75 },
    { x: 0.4, y: 3.1, z: -26.5, col: 0xfff7dc, size: 1.85 },
    { x: 2.1, y: 4.9, z: -25.8, col: 0x9ef0ff, size: 1.95 },
    { x: 1.5, y: 2.0, z: -26.2, col: 0xffe4ae, size: 1.55 },
    { x: -3.2, y: -0.2, z: -26.4, col: 0xffe8ba, size: 1.60 },
    { x: 3.8, y: 6.4, z: -25.5, col: 0xb6f4ff, size: 1.65 },
    { x: -0.6, y: 5.3, z: -26.8, col: 0xfff9e6, size: 1.45 },
  ];
  mwHeroSparkles.forEach((sp, k) => {
    const idx = starCount - 1 - k;
    sPos[idx * 3] = sp.x;
    sPos[idx * 3 + 1] = sp.y;
    sPos[idx * 3 + 2] = sp.z;
    const c = new THREE.Color(sp.col);
    sCol[idx * 3] = c.r;
    sCol[idx * 3 + 1] = c.g;
    sCol[idx * 3 + 2] = c.b;
    sSize[idx] = sp.size;
    sPhase[idx] = k * 1.15;
  });

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute('aColor', new THREE.BufferAttribute(sCol, 3));
  starGeo.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1));
  starGeo.setAttribute('aPhase', new THREE.BufferAttribute(sPhase, 1));
  const starFieldUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uMap: { value: diamondTex },
    uViewportScale: { value: initViewScale },
  };
  const starFieldMat = new THREE.ShaderMaterial({
    uniforms: starFieldUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uViewportScale;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vColor = aColor;
        vTwinkle = 0.48 + 0.52 * sin(uTime * (1.1 + fract(aPhase * 2.9) * 1.8) + aPhase);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        // 同步相机 FOV（projectionMatrix[1][1] / cot(18°)）与画布实际像素尺度，手机竖屏与桌面端保持严格同比例
        float fovScale = projectionMatrix[1][1] / 3.0777;
        float pxScale = uViewportScale * fovScale;
        gl_PointSize = clamp(aSize * 500.0 * pxScale / max(1.0, -mv.z), max(1.2, 1.8 * uViewportScale), 32.0 * uViewportScale);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying vec3 vColor;
      varying float vTwinkle;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float a = tex.a * vTwinkle * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vColor * tex.rgb * a * 1.18, a);
      }
    `,
  });
  const starPoints = new THREE.Points(starGeo, starFieldMat);
  starPoints.renderOrder = -5;
  skyRoot.add(starPoints);

  // 3. 360° 真实 3D 星座群（正面 C 位狮子座 ♌ / 天秤座 ♎ + 四角钢冰蓝配角 + 侧背环绕星座）
  const lineUniforms = [];
  const starUniforms = [];
  const glyphMats = [];
  CONSTELLATION_PATTERNS.forEach((pat) => {
    const cg = new THREE.Group();
    cg.position.set(pat.x, pat.y, pat.z);
    cg.lookAt(0, pat.y * 0.45, 0);

    const segs = pat.edges.map(([a, b]) => [
      [pat.pts[a][0] * pat.s, pat.pts[a][1] * pat.s],
      [pat.pts[b][0] * pat.s, pat.pts[b][1] * pat.s],
    ]);
    // 发丝级星线：主角香槟金/玫金纤细透亮，配角钢冰蓝轻柔克制
    const glowLines = createDelicateConstellationLines(
      pat.lineColor,
      segs,
      pat.hero ? 0.078 : 0.052,
      pat.hero ? 1.42 : 1.05
    );
    glowLines.mesh.renderOrder = -2;
    cg.add(glowLines.mesh);
    lineUniforms.push({ u: glowLines.uniforms, hero: Boolean(pat.hero) });

    // 宝石级凹弧四角星钻顶点（严格按星等区分大小，主角亮星带轻微 HDR 闪耀且不互相粘连）
    const pCount = pat.pts.length;
    const pPos = new Float32Array(pCount * 3);
    const pSize = new Float32Array(pCount);
    const pPhase = new Float32Array(pCount);
    pat.pts.forEach(([px, py, mag = 1.0], idx) => {
      pPos[idx * 3] = px * pat.s;
      pPos[idx * 3 + 1] = py * pat.s;
      pPos[idx * 3 + 2] = 0.03;
      pSize[idx] = (pat.hero ? 1.14 : 0.68) * mag;
      pPhase[idx] = idx * 1.53 + pat.x * 0.3;
    });
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
    pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
    const pUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color(pat.starColor) },
      uMap: { value: diamondTex },
      uViewportScale: { value: initViewScale },
      uBoost: { value: pat.hero ? 1.52 : 1.08 },
    };
    const pMat = new THREE.ShaderMaterial({
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uViewportScale;
        varying float vTwinkle;
        void main() {
          vTwinkle = 0.84 + 0.16 * sin(uTime * 2.0 + aPhase);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float fovScale = projectionMatrix[1][1] / 3.0777;
          float pxScale = uViewportScale * fovScale;
          gl_PointSize = clamp(aSize * 545.0 * pxScale / max(1.0, -mv.z), max(3.0, 7.5 * uViewportScale), 36.0 * uViewportScale);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uBoost;
        varying float vTwinkle;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vTwinkle * uOpacity;
          if (a < 0.01) discard;
          gl_FragColor = vec4(uColor * tex.rgb * a * uBoost, a);
        }
      `,
    });
    const patStars = new THREE.Points(pGeo, pMat);
    patStars.renderOrder = -1;
    cg.add(patStars);
    starUniforms.push({ u: pUniforms, hero: Boolean(pat.hero) });

    if (pat.glyph) {
      const gTex = createRefinedGlyphTexture(pat.glyph, pat.glyphColor);
      if (gTex) {
        const gMat = new THREE.SpriteMaterial({
          map: gTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          toneMapped: false,
          fog: false, // 避免远景雾冲淡十二宫烫金符号
        });
        const sp = new THREE.Sprite(gMat);
        sp.position.set(pat.glyphPos[0] * pat.s, pat.glyphPos[1] * pat.s, 0.06);
        sp.scale.set(1.36, 1.36, 1);
        sp.renderOrder = 0;
        cg.add(sp);
        glyphMats.push({ mat: gMat, hero: Boolean(pat.hero) });
      }
    }

    skyRoot.add(cg);
  });

  // 4. 5 道 3D 球面纤细丝滑动态流星（精准落于主视角可见上空带 y=2.0..4.5，含侧背 360° 轨迹）
  const meteorSpecs = [
    // 正面左下冰青流星（方案 B 狮子座左下方经典粉青流星）
    { startX: -7.8, startY: 3.15, vx: -3.2, vy: -1.55, z: -13.8, col: 0x8ef2ff, len: 3.5, w: 0.30, dur: 3.0, period: 4.4, phase: 0.9 },
    // 正面上中香槟金流星（方案 B 银河上方经典暖金流星）
    { startX: 2.6, startY: 4.45, vx: -3.4, vy: -1.60, z: -13.8, col: 0xffe09c, len: 3.6, w: 0.29, dur: 3.1, period: 4.6, phase: 2.1 },
    // 正面右侧香槟金流星（方案 B 天秤座右侧经典暖金流星）
    { startX: 11.0, startY: 3.05, vx: -3.1, vy: -1.45, z: -13.6, col: 0xffdca2, len: 3.3, w: 0.28, dur: 3.0, period: 4.5, phase: 1.7 },
    // 侧面 360° 冰青流星（侧方环绕视角可见，切向贴合 -X/+Z 穹顶）
    { startX: -14.8, startY: 3.65, vx: 0.6, vy: -1.45, vz: 3.1, z: -1.2, col: 0x9af0ff, len: 3.4, w: 0.29, dur: 3.0, period: 4.6, phase: 1.5, side: true },
    // 背面 360° 香槟金流星（后方环绕视角可见）
    { startX: 7.4, startY: 3.75, vx: 3.2, vy: -1.48, z: 13.8, col: 0xffe2a8, len: 3.4, w: 0.29, dur: 3.0, period: 4.7, phase: 2.7 },
  ];
  const meteors = meteorSpecs.map((spec) => {
    const m = createFineMeteor(spec.col, spec.len, spec.w);
    if (spec.side) {
      // 侧面流星：朝向世界中心，按切向速度倾斜
      m.mesh.rotation.y = Math.PI * 0.5;
      m.mesh.rotation.z = Math.atan2(-spec.vy, Math.hypot(spec.vx, spec.vz || 0));
    } else {
      m.mesh.rotation.z = Math.atan2(-spec.vy, -spec.vx);
      if (spec.z > 0) m.mesh.rotation.y = Math.PI;
    }
    m.mesh.renderOrder = 1;
    skyRoot.add(m.mesh);
    return { ...spec, ...m };
  });

  const noop = { opacity: 0 };
  return {
    skyRoot,
    flareTex: diamondTex,
    update(skyOn, s, elapsed) {
      skyRoot.visible = skyOn;
      if (!skyOn) return;

      dome.uniforms.uTime.value = elapsed;
      dome.uniforms.uOpacity.value = s;

      const vs = computeViewportScale();
      starFieldUniforms.uTime.value = elapsed;
      starFieldUniforms.uOpacity.value = s * 0.96;
      starFieldUniforms.uViewportScale.value = vs;

      lineUniforms.forEach((it, idx) => {
        const pulse = 0.90 + Math.sin(elapsed * 1.45 + idx * 1.2) * 0.10;
        it.u.uOpacity.value = s * (it.hero ? 0.95 : 0.54) * pulse;
      });
      starUniforms.forEach((it) => {
        it.u.uTime.value = elapsed;
        it.u.uOpacity.value = s * (it.hero ? 1.0 : 0.64);
        it.u.uViewportScale.value = vs;
      });
      glyphMats.forEach((it, idx) => {
        it.mat.opacity = s * (it.hero ? 0.96 : 0.62) * (0.92 + Math.sin(elapsed * 1.3 + idx) * 0.08);
      });

      meteors.forEach((m) => {
        const cycle = (elapsed + m.phase) % m.period;
        if (cycle < m.dur) {
          const u = cycle / m.dur;
          const vz = m.vz || 0;
          m.mesh.position.set(m.startX + m.vx * u, m.startY + m.vy * u, m.z + vz * u);
          // 快速亮起 + 平滑拖尾淡出，确保任意帧抓拍都能看到清晰灵动的流星
          const env = Math.sin(Math.pow(u, 0.85) * Math.PI);
          m.uniforms.uOpacity.value = s * env * 0.96;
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
