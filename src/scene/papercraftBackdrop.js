/**
 * 模块职责：纯程序化 360° 真实 3D 童话纸艺剪纸雪山灯箱世界背景（零平面背景图作弊，360° 环绕无截断）。
 * 对齐参考图 sources/papercraft_sky_options/A_layered_papercraft_alps_ref.jpg，全部基于实时 GPU 着色器 + 3D 折纸几何：
 *   1. 360° 手作卡纸夜空/昼夜渐变天球穹顶（SphereGeometry BackSide，带细腻棉纸纤维肌理与山脊背光灯箱暖辉，平滑联动昼夜时间轴）；
 *   2. 360° 三层同心退远折纸雪山灯箱环（r=33.2m 高耸折痕雪峰 + r=30.4m 中景雪坡/折纸松林/暖窗小木屋 + r=27.6m 近景起伏纸雪坡与双色折纸松树，严格 r>25.8m 避开书桌四角零穿模）：
 *      - 每座雪山均由左右两面带真实中脊折痕的 3D 三角折纸体组成，并叠加锯齿状白纸雪顶，呈现出鲜明的手工折纸受光分面；
 *      - 中景雪坡点缀暖黄镂空透光窗格的剪纸小木屋（连同屋顶厚雪与地面暖光晕），如北欧圣诞纸雕灯箱般温馨；
 *   3. 360° 悬挂纸艺装饰天空：唯一一轮带暖奶油光晕的剪纸弦月、16 朵双层浮雕剪纸白云、24 枚六瓣对称北欧剪纸雪花与 26 颗立体折纸金色小五角星，随视角 360° 完整环绕。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** 确定性伪随机生成器（保证 360° 雪峰、松树、小屋、雪花排布稳定可复现） */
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

/** 统一规范几何属性用于安全合批（保留 position / normal / color） */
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

/** 直接构造一个三角形面（用于真实折纸雪山/雪顶/折纸松树切面，自带锐利中脊折痕） */
function makeTriGeo(p0, p1, p2, rgb) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array([
    p0[0], p0[1], p0[2],
    p1[0], p1[1], p1[2],
    p2[0], p2[1], p2[2],
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  const cols = new Float32Array([
    rgb[0], rgb[1], rgb[2],
    rgb[0], rgb[1], rgb[2],
    rgb[0], rgb[1], rgb[2],
  ]);
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

/** 直接构造一个四边形（拆为 2 个三角形） */
function makeQuadGeo(p0, p1, p2, p3, rgb) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array([
    p0[0], p0[1], p0[2],
    p1[0], p1[1], p1[2],
    p2[0], p2[1], p2[2],
    p0[0], p0[1], p0[2],
    p2[0], p2[1], p2[2],
    p3[0], p3[1], p3[2],
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  const cols = new Float32Array(18);
  for (let i = 0; i < 6; i++) {
    cols[i * 3] = rgb[0];
    cols[i * 3 + 1] = rgb[1];
    cols[i * 3 + 2] = rgb[2];
  }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

/** 贴图 1：暖奶油发光剪纸弦月（512×512，带微立体卡纸边沿与柔光） */
function createPaperMoonTexture() {
  if (typeof document === 'undefined') return null;
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  // 柔和暖奶油光晕
  const glow = ctx.createRadialGradient(cx - 10, cy, 35, cx, cy, 245);
  glow.addColorStop(0.0, 'rgba(255,244,200,0.48)');
  glow.addColorStop(0.45, 'rgba(255,228,162,0.16)');
  glow.addColorStop(1.0, 'rgba(255,220,150,0.0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // 用离屏画布切出干净利落的厚卡纸弦月轮廓
  const off = document.createElement('canvas');
  off.width = off.height = size;
  const octx = off.getContext('2d');
  const grad = octx.createLinearGradient(cx - 120, cy - 120, cx + 110, cy + 120);
  grad.addColorStop(0.0, '#fff9e2');
  grad.addColorStop(0.55, '#fce4a6');
  grad.addColorStop(1.0, '#edd086');
  octx.fillStyle = grad;
  octx.beginPath();
  octx.arc(cx, cy, 134, 0, Math.PI * 2);
  octx.fill();

  octx.globalCompositeOperation = 'destination-out';
  octx.beginPath();
  octx.arc(cx + 58, cy - 34, 118, 0, Math.PI * 2);
  octx.fill();

  // 叠加轻微纸艺投射柔影再绘主月体
  ctx.save();
  ctx.shadowColor = 'rgba(18, 28, 48, 0.42)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 9;
  ctx.drawImage(off, 0, 0);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 贴图 2：双层浮雕剪纸白云（512×256，复刻参考图奶油白层叠卡纸云 + 轻微暖底边） */
function createPaperCloudTexture(variant = 0) {
  if (typeof document === 'undefined') return null;
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');

  const drawCloudPath = (ox, oy, scale) => {
    ctx.beginPath();
    const baseY = oy + 52 * scale;
    const puffs =
      variant === 0
        ? [
            [-145, 24, 46],
            [-82, -2, 62],
            [6, -24, 78],
            [92, 2, 58],
            [150, 26, 42],
          ]
        : [
            [-130, 26, 44],
            [-54, -14, 68],
            [38, -8, 64],
            [118, 22, 46],
          ];
    ctx.moveTo(ox + puffs[0][0] - puffs[0][2] * 0.78, baseY);
    for (const [px, py, pr] of puffs) {
      ctx.arc(ox + px * scale, oy + py * scale, pr * scale, Math.PI, 0, false);
    }
    const last = puffs[puffs.length - 1];
    ctx.lineTo(ox + last[0] * scale + last[2] * scale * 0.85, baseY);
    ctx.closePath();
  };

  // 后层偏冷灰蓝阴影剪纸云（营造手工双层叠纸错位感）
  ctx.save();
  ctx.shadowColor = 'rgba(10, 20, 38, 0.40)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 12;
  drawCloudPath(w * 0.5 + 14, h * 0.54 - 6, 0.96);
  ctx.fillStyle = '#c8d2de';
  ctx.fill();
  ctx.restore();

  // 前层主暖奶油白厚卡纸云（下沿轻微承接灯箱暖光）
  ctx.save();
  ctx.shadowColor = 'rgba(14, 24, 42, 0.32)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 8;
  drawCloudPath(w * 0.5 - 6, h * 0.56, 0.92);
  const g = ctx.createLinearGradient(0, h * 0.25, 0, h * 0.82);
  g.addColorStop(0.0, '#f5f6f7');
  g.addColorStop(0.70, '#ebe7de');
  g.addColorStop(1.0, '#dfcfb8');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 贴图 3：六瓣对称北欧剪纸雪花（256×256，干净几何枝杈 + 纸艺微影） */
function createPaperSnowflakeTexture() {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#f5f7fb';
  ctx.fillStyle = '#f5f7fb';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(10, 20, 40, 0.45)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 5;

  // 中心小六角星环
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 24;
    const y = Math.sin(a) * 24;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // 6 根对称晶枝 + 双层人字副枝 + 末梢菱形花结
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2);
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -104);
    ctx.stroke();

    // 内外两对 V 形副枝
    ctx.lineWidth = 6.0;
    for (const [yOff, len] of [[-46, 26], [-74, 22]]) {
      ctx.beginPath();
      ctx.moveTo(-len * 0.72, yOff - len * 0.68);
      ctx.lineTo(0, yOff);
      ctx.lineTo(len * 0.72, yOff - len * 0.68);
      ctx.stroke();
    }
    // 末梢小菱形饰尖
    ctx.beginPath();
    ctx.moveTo(0, -114);
    ctx.lineTo(7, -102);
    ctx.lineTo(0, -90);
    ctx.lineTo(-7, -102);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** 贴图 4：立体折纸金色五角星（256×256，五角明暗双折面，还原参考图折纸金星） */
function createOrigamiStarTexture() {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  // 轻微暖金微光
  const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 118);
  glow.addColorStop(0.0, 'rgba(255,228,150,0.42)');
  glow.addColorStop(1.0, 'rgba(255,210,120,0.0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  const rOut = 92;
  const rIn = 38;
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI * 0.5;
    const r = i % 2 === 0 ? rOut : rIn;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  // 交替填充亮金与暗金折纸三角面，呈现手工立体压折感
  for (let i = 0; i < 10; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % 10];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#fde39b' : '#d2a24c';
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 贴图 5：细小圆润白卡纸星点（64×64） */
function createPaperDotTexture() {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const g = ctx.createRadialGradient(cx, cx, 0, cx, cx, cx * 0.85);
  g.addColorStop(0.0, 'rgba(255,254,248,1.0)');
  g.addColorStop(0.45, 'rgba(248,250,255,0.88)');
  g.addColorStop(0.75, 'rgba(230,238,250,0.20)');
  g.addColorStop(1.0, 'rgba(230,238,250,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 构建 360° 三层折纸雪山、双色折纸松林与暖窗剪纸小木屋（全部合批为 3 个静态 Draw Call）。
 * 严格位于 r >= 27.6m，彻底在书桌四角（r = 25.78m）之外，360° 零穿模、无底缝。
 */
function buildPapercraftDioramaRings360(skyRoot, markIgnore) {
  const rng = mulberry32(20261225);
  const paperGeos = [];
  const winGeos = [];
  const snowRibbonGeos = [];

  const BASE_Y = -12.4;
  const deg = (d) => (d * Math.PI) / 180;

  /** 将柱面局部点 (theta, radius, localX, y, localIn) 转为世界 3D 坐标（theta=0 为 -Z 正后方） */
  const cylPt = (theta, radius, lx, y, lIn = 0) => {
    const s = Math.sin(theta);
    const c = Math.cos(theta);
    return [
      s * (radius - lIn) + c * lx,
      y,
      -c * (radius - lIn) + s * lx,
    ];
  };

  /**
   * 构造一座双折面立体折纸雪山（左亮折面 + 右暗折面 + 锯齿状白纸雪顶）：
   * 严格还原参考图 A_layered_papercraft_alps_ref.jpg 中“中间带硬折痕的折纸雪峰”。
   */
  const addOrigamiMountain = (theta, radius, peakY, halfW, snowFrac = 0.44, ridgePop = 1.15) => {
    const baseY = BASE_Y;
    const pPeak = cylPt(theta, radius, 0, peakY, ridgePop);
    const pLeft = cylPt(theta, radius, -halfW, baseY, 0);
    const pRight = cylPt(theta, radius, halfW, baseY, 0);
    const pMidBot = cylPt(theta, radius, 0, baseY, ridgePop * 0.45);

    // 山体主折面（左受光浅灰蓝 / 右背光中灰蓝，模拟卡纸 3D 硬折痕）
    const cLeft = [0.64, 0.75, 0.85];
    const cRight = [0.46, 0.59, 0.72];
    paperGeos.push(makeTriGeo(pLeft, pMidBot, pPeak, cLeft));
    paperGeos.push(makeTriGeo(pMidBot, pRight, pPeak, cRight));

    // 锯齿状白卡纸雪顶（宽阔三齿锯齿雪冠，略微朝内浮出 +0.16m 呈现手工叠纸层次）
    const ySnow = peakY - (peakY - (-6.8)) * snowFrac;
    const tSnow = (peakY - ySnow) / (peakY - baseY);
    const wSnow = halfW * tSnow;
    const pSPeak = cylPt(theta, radius, 0, peakY + 0.03, ridgePop + 0.16);
    const pSL = cylPt(theta, radius, -wSnow, ySnow, 0.14);
    const pSR = cylPt(theta, radius, wSnow, ySnow, 0.14);
    const pSMid = cylPt(theta, radius, 0, ySnow - 0.72, ridgePop * 0.78 + 0.18);
    const pSLJ = cylPt(theta, radius, -wSnow * 0.46, ySnow + 0.42, ridgePop * 0.44 + 0.17);
    const pSRJ = cylPt(theta, radius, wSnow * 0.46, ySnow + 0.38, ridgePop * 0.44 + 0.17);

    const cSnowL = [0.95, 0.96, 0.98];
    const cSnowR = [0.83, 0.88, 0.93];
    paperGeos.push(makeTriGeo(pSL, pSLJ, pSPeak, cSnowL));
    paperGeos.push(makeTriGeo(pSLJ, pSMid, pSPeak, cSnowL));
    paperGeos.push(makeTriGeo(pSMid, pSRJ, pSPeak, cSnowR));
    paperGeos.push(makeTriGeo(pSRJ, pSR, pSPeak, cSnowR));
  };

  /**
   * 构造一棵三层双折面剪纸圣诞松树（绿松带白雪尖，或纯白折纸雪松），带清晰中脊立体折痕。
   */
  const addOrigamiPine = (theta, radius, baseY, height, maxW, isWhite = false) => {
    const cL = isWhite ? [0.93, 0.95, 0.97] : [0.27, 0.47, 0.45];
    const cR = isWhite ? [0.79, 0.85, 0.90] : [0.16, 0.32, 0.34];
    const cSnowL = [0.95, 0.96, 0.98];
    const cSnowR = [0.84, 0.89, 0.93];

    const tiers = [
      { y0: 0.0, y1: 0.44, w: maxW },
      { y0: 0.28, y1: 0.74, w: maxW * 0.76 },
      { y0: 0.56, y1: 1.0, w: maxW * 0.52 },
    ];
    for (const tr of tiers) {
      const yB = baseY + tr.y0 * height;
      const yT = baseY + tr.y1 * height;
      const pop = tr.w * 0.28;
      const pTop = cylPt(theta, radius, 0, yT, pop);
      const pL = cylPt(theta, radius, -tr.w, yB, 0);
      const pR = cylPt(theta, radius, tr.w, yB, 0);
      const pM = cylPt(theta, radius, 0, yB - 0.08, pop);
      paperGeos.push(makeTriGeo(pL, pM, pTop, cL));
      paperGeos.push(makeTriGeo(pM, pR, pTop, cR));

      // 绿色纸松每层顶尖叠一小片白卡纸雪尖（对齐参考图左右两侧绿松）
      if (!isWhite) {
        const yS = yT - (yT - yB) * 0.38;
        const wS = tr.w * 0.38;
        const pST = cylPt(theta, radius, 0, yT + 0.02, pop + 0.08);
        const pSL = cylPt(theta, radius, -wS, yS, 0.06);
        const pSR = cylPt(theta, radius, wS, yS, 0.06);
        const pSM = cylPt(theta, radius, 0, yS - 0.06, pop + 0.09);
        paperGeos.push(makeTriGeo(pSL, pSM, pST, cSnowL));
        paperGeos.push(makeTriGeo(pSM, pSR, pST, cSnowR));
      }
    }
  };

  /**
   * 构造一座剪纸童话小木屋（立于中景雪坡上，带厚雪坡屋顶、小烟囱与温暖发光镂空窗格）。
   */
  const addPaperChalet = (theta, radius, baseY, scale = 1.0) => {
    const w = 1.85 * scale;
    const h = 1.25 * scale;
    const d = 1.05 * scale;
    const box = new THREE.BoxGeometry(1, 1, 1);
    const tmpM = new THREE.Matrix4();
    const tmpQ = new THREE.Quaternion();
    const tmpP = new THREE.Vector3();
    const tmpS = new THREE.Vector3();

    const place = (bucket, geo, lx, ly, lIn, sx, sy, sz, colRgb, rotZ = 0) => {
      const pt = cylPt(theta, radius, lx, ly, lIn);
      tmpP.set(pt[0], pt[1], pt[2]);
      tmpQ.setFromEuler(new THREE.Euler(0, -theta, rotZ, 'YXZ'));
      tmpS.set(sx, sy, sz);
      tmpM.compose(tmpP, tmpQ, tmpS);
      bucket.push(prepColoredGeo(geo, tmpM, colRgb));
    };

    // 暖胡桃木剪纸墙体
    place(paperGeos, box, 0, baseY + h * 0.5, 0.25, w, h, d, [0.46, 0.31, 0.22]);
    // 两侧人字斜屋顶厚雪卡纸板
    const roofH = 0.85 * scale;
    const pPeakF = cylPt(theta, radius, 0, baseY + h + roofH, 0.25 + d * 0.55);
    const pLF = cylPt(theta, radius, -w * 0.64, baseY + h - 0.06, 0.25 + d * 0.55);
    const pRF = cylPt(theta, radius, w * 0.64, baseY + h - 0.06, 0.25 + d * 0.55);
    // 山墙三角填充
    paperGeos.push(makeTriGeo(pLF, pRF, pPeakF, [0.44, 0.29, 0.20]));
    // 厚雪屋檐（左右两片折纸雪板）
    const pPeakTop = cylPt(theta, radius, 0, baseY + h + roofH + 0.22 * scale, 0.25 + d * 0.62);
    const pLTop = cylPt(theta, radius, -w * 0.68, baseY + h + 0.14 * scale, 0.25 + d * 0.62);
    const pRTop = cylPt(theta, radius, w * 0.68, baseY + h + 0.14 * scale, 0.25 + d * 0.62);
    paperGeos.push(makeQuadGeo(pLF, pPeakF, pPeakTop, pLTop, [0.95, 0.96, 0.98]));
    paperGeos.push(makeQuadGeo(pPeakF, pRF, pRTop, pPeakTop, [0.85, 0.89, 0.94]));
    // 小砖烟囱
    place(paperGeos, box, -w * 0.28, baseY + h + roofH * 0.72, 0.22, 0.22 * scale, 0.62 * scale, 0.22 * scale, [0.56, 0.43, 0.36]);

    // 温暖发光镂空小窗（前墙 3 扇 + 门洞）
    for (const wx of [-0.52 * scale, 0.0, 0.52 * scale]) {
      place(winGeos, box, wx, baseY + h * 0.46, 0.25 + d * 0.52, 0.26 * scale, 0.32 * scale, 0.08, [1.0, 0.84, 0.52]);
    }
    // 阁楼山墙圆/方暖窗
    place(winGeos, box, 0, baseY + h + roofH * 0.34, 0.25 + d * 0.56, 0.22 * scale, 0.24 * scale, 0.08, [1.0, 0.87, 0.58]);
    box.dispose();
  };

  /**
   * 构造一圈无缝 360° 柔和起伏的厚卡纸雪坡带（顶部自然波浪起伏，底部延伸至 -24 封堵俯视桌缘下沿）。
   */
  const addSnowWaveRing = (radius, baseMeanY, waveFn, colTopRgb, colBotRgb) => {
    const segs = 144;
    const skirtY = -24.0;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const y0 = baseMeanY + waveFn(a0);
      const y1 = baseMeanY + waveFn(a1);
      const p0T = cylPt(a0, radius, 0, y0, 0);
      const p1T = cylPt(a1, radius, 0, y1, 0);
      const p0M = cylPt(a0, radius, 0, y0 - 1.35, 0);
      const p1M = cylPt(a1, radius, 0, y1 - 1.35, 0);
      const p0B = cylPt(a0, radius, 0, skirtY, 0);
      const p1B = cylPt(a1, radius, 0, skirtY, 0);
      // 上沿明亮卡纸雪坡 + 下部柔和阴影渐变面
      snowRibbonGeos.push(makeQuadGeo(p0M, p1M, p1T, p0T, colTopRgb));
      snowRibbonGeos.push(makeQuadGeo(p0B, p1B, p1M, p0M, colBotRgb));
    }
  };

  // ==================== 1. 远景宽幅交叠折纸雪山主环（r = 33.2m）====================
  // 宽厚 40°~50° 折纸金字塔山脉彼此交叠，彻底消除细刺感；正面左右大雪峰（-34°, +34°），中央轻缓山脊托起圣诞树与弦月
  const mountainSpecs = [
    // 正面主构图（对齐 media_1798035717593_9e80ae2a.jpg）
    { a: deg(-36), y: 2.05, w: 12.2, sf: 0.46 },
    { a: deg(-22), y: 0.05, w: 10.4, sf: 0.40 },
    { a: deg(-9), y: -1.65, w: 9.8, sf: 0.34 },
    { a: deg(6), y: -1.75, w: 10.2, sf: 0.34 },
    { a: deg(21), y: 0.00, w: 10.4, sf: 0.40 },
    { a: deg(35), y: 2.00, w: 12.2, sf: 0.46 },
    // 右侧 / 背面 / 左侧 360° 宽幅连续折纸阿尔卑斯雪峰群
    { a: deg(56), y: 1.05, w: 11.4, sf: 0.42 },
    { a: deg(76), y: 2.10, w: 12.0, sf: 0.46 },
    { a: deg(96), y: 0.05, w: 10.6, sf: 0.38 },
    { a: deg(118), y: 1.75, w: 11.8, sf: 0.44 },
    { a: deg(140), y: -0.15, w: 10.4, sf: 0.38 },
    { a: deg(162), y: 1.95, w: 12.0, sf: 0.46 },
    { a: deg(182), y: -0.25, w: 10.6, sf: 0.36 },
    { a: deg(-156), y: 1.85, w: 11.8, sf: 0.45 },
    { a: deg(-134), y: -0.05, w: 10.6, sf: 0.38 },
    { a: deg(-110), y: 2.05, w: 12.0, sf: 0.46 },
    { a: deg(-88), y: 0.05, w: 10.6, sf: 0.38 },
    { a: deg(-66), y: 1.65, w: 11.6, sf: 0.44 },
    { a: deg(-50), y: 0.15, w: 10.0, sf: 0.40 },
  ];
  for (let i = 0; i < mountainSpecs.length; i++) {
    const m = mountainSpecs[i];
    // 奇数/偶数峰错开 0.45m 径向深度，使相邻山坡自然前后叠压无 Z-fighting
    addOrigamiMountain(m.a, 33.2 + (i % 2) * 0.55, m.y, m.w, m.sf, 1.45);
  }

  // ==================== 2. 中景起伏雪坡带 + 剪纸小木屋 + 双色折纸松林（r = 30.2m）====================
  const midWave = (a) => Math.sin(a * 4.0 + 0.5) * 0.52 + Math.cos(a * 7.0 - 0.8) * 0.28;
  addSnowWaveRing(30.2, -4.65, midWave, [0.85, 0.90, 0.95], [0.68, 0.76, 0.84]);

  // 中景远方发光剪纸小木屋（正面左右对称呼应参考图：左侧 -31°、右侧 +28° / +33°，四周 360° 均匀点缀）
  const chaletAngles = [
    { a: deg(-31.5), s: 0.96 },
    { a: deg(28.5), s: 0.86 },
    { a: deg(33.5), s: 1.00 },
    { a: deg(72), s: 0.94 },
    { a: deg(108), s: 0.90 },
    { a: deg(148), s: 0.96 },
    { a: deg(-164), s: 0.92 },
    { a: deg(-126), s: 0.96 },
    { a: deg(-82), s: 0.92 },
  ];
  for (const ch of chaletAngles) {
    const by = -4.65 + midWave(ch.a) - 0.15;
    addPaperChalet(ch.a, 29.85, by, ch.s);
  }

  // 中景松树带（80 棵错落折纸绿松与白雪松，避开小木屋正前方）
  const midPineCount = 78;
  for (let i = 0; i < midPineCount; i++) {
    const a = (i / midPineCount) * Math.PI * 2 + (rng() - 0.5) * 0.04;
    // 避让小木屋位置
    let nearChalet = false;
    for (const ch of chaletAngles) {
      const da = Math.abs(Math.atan2(Math.sin(a - ch.a), Math.cos(a - ch.a)));
      if (da < deg(3.6)) {
        nearChalet = true;
        break;
      }
    }
    if (nearChalet) continue;
    const by = -4.65 + midWave(a) - 0.28;
    const aNorm = Math.atan2(Math.sin(a), Math.cos(a));
    const nearCenter = Math.abs(aNorm) < deg(14);
    const h = nearCenter ? 1.85 + rng() * 0.85 : 2.25 + rng() * 1.45;
    const w = h * (0.36 + rng() * 0.08);
    addOrigamiPine(a, 29.6 + (rng() - 0.5) * 0.5, by, h, w, rng() > 0.72);
  }

  // ==================== 3. 近景厚卡纸波浪雪坡 + 两侧剪纸松簇（r = 27.6m）====================
  const nearWave = (a) => Math.cos(a * 5.0 - 0.4) * 0.46 + Math.sin(a * 9.0 + 1.1) * 0.22;
  addSnowWaveRing(27.6, -6.15, nearWave, [0.91, 0.93, 0.96], [0.76, 0.81, 0.87]);

  // 近景成簇折纸绿松与白松（正面左右两侧密集压边呼应参考图，中央留通透视野，四周 360° 节奏错落）
  const nearPineAngles = [
    // 正面左侧松簇（-44°..-34°）与右侧松簇（+36°..+45°）
    { a: deg(-43.5), h: 3.6, white: false },
    { a: deg(-40.5), h: 3.1, white: false },
    { a: deg(-37.8), h: 2.5, white: true },
    { a: deg(-35.2), h: 2.9, white: false },
    { a: deg(36.2), h: 2.8, white: false },
    { a: deg(39.0), h: 3.3, white: false },
    { a: deg(41.8), h: 2.7, white: true },
    { a: deg(44.6), h: 3.5, white: false },
  ];
  // 补齐其余 360° 近景松簇
  for (let d = 56; d < 312; d += 12) {
    const a = deg(d);
    if (rng() > 0.68) continue;
    nearPineAngles.push({ a, h: 2.4 + rng() * 1.35, white: rng() > 0.72 });
  }
  for (const p of nearPineAngles) {
    const by = -6.15 + nearWave(p.a) - 0.25;
    addOrigamiPine(p.a, 27.35, by, p.h, p.h * 0.37, p.white);
  }

  // ==================== 材质：纸艺灯箱受光着色器（支持昼夜柔和明暗 + 暖金灯箱背光边缘） ====================
  const paperUniforms = {
    uOpacity: { value: 1.0 },
    uNight: { value: 1.0 },
  };
  const paperMat = new THREE.ShaderMaterial({
    uniforms: paperUniforms,
    transparent: true,
    depthWrite: true,
    fog: false,
    vertexColors: true,
    vertexShader: /* glsl */ `
      varying vec3 vColor;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      void main() {
        vColor = color;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uNight;
      varying vec3 vColor;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;

      vec3 toLin(vec3 c) {
        return pow(max(c, vec3(0.0)), vec3(2.2));
      }

      void main() {
        // 轻柔定向漫反射 + 纸艺灯箱底层柔和暖光反弹，保留清晰的折纸明暗立体感
        vec3 n = normalize(vNormalW);
        float key = 0.78 + 0.22 * dot(n, normalize(vec3(-0.45, 0.75, 0.50)));
        // 昼夜色温：雪夜清冷靛灰蓝 + 底部暖灯箱辉光，白昼温暖奶油纸色
        vec3 baseCol = toLin(vColor) * key;
        vec3 nightTint = mix(vec3(1.02, 0.98, 0.94), vec3(0.76, 0.84, 0.96), uNight);
        vec3 col = baseCol * nightTint;

        // 模拟圣诞纸雕灯箱从山谷后方透出的微妙暖奶油底光（仅贴近中低山谷）
        float valleyGlow = exp(-pow((vWorldPos.y + 4.4) / 2.6, 2.0)) * (0.20 + 0.24 * uNight);
        col += toLin(vec3(0.96, 0.74, 0.46)) * valleyGlow * 0.26;

        // 细腻纸面肌理（极轻量程序化微粒）
        float grain = fract(sin(dot(floor(vWorldPos.xz * 22.0), vec2(12.9898, 78.233))) * 43758.5453);
        col *= (0.975 + 0.05 * grain);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });

  const paperMesh = new THREE.Mesh(mergeGeometries(paperGeos, false), paperMat);
  paperMesh.name = 'papercraft-alps-and-pines';
  paperMesh.renderOrder = -6;
  paperGeos.forEach((g) => g.dispose());

  const snowMesh = new THREE.Mesh(mergeGeometries(snowRibbonGeos, false), paperMat);
  snowMesh.name = 'papercraft-snow-ribbons';
  snowMesh.renderOrder = -5;
  snowRibbonGeos.forEach((g) => g.dispose());

  const winMat = new THREE.MeshBasicMaterial({
    color: 0xffd97e,
    transparent: true,
    opacity: 1.0,
    fog: false,
    toneMapped: false,
  });
  const winMesh = new THREE.Mesh(mergeGeometries(winGeos, false), winMat);
  winMesh.name = 'papercraft-chalet-windows';
  winMesh.renderOrder = -4;
  winGeos.forEach((g) => g.dispose());

  markIgnore(paperMesh);
  markIgnore(snowMesh);
  markIgnore(winMesh);
  skyRoot.add(paperMesh, snowMesh, winMesh);

  return { paperUniforms, winMat };
}

/**
 * 构建完整的 360° 童话纸艺雪山灯箱世界背景。
 * @param {THREE.Object3D} fxRoot 全局远景容器
 * @param {THREE.Texture | null} glowHaloMap 软光晕贴图
 * @param {(obj: THREE.Object3D) => void} markIgnore 穿模检测忽略标记函数
 */
export function buildPapercraftBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'papercraft-sky-360';
  skyRoot.visible = true;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  // ==================== 1. 360° 卡纸质感昼夜天空穹顶（带山脊后暖灯箱背光） ====================
  const domeUniforms = {
    uOpacity: { value: 1.0 },
    uNight: { value: 1.0 },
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

      vec3 toLin(vec3 srgb) {
        return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.04;
      }

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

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

      void main() {
        vec3 d = normalize(vDir);

        // 雪夜：纯净深邃北欧普鲁士卡纸蓝（避免暖光上溢变灰褐），仅贴近山谷处透出精致暖灯箱光边
        vec3 nZenith  = toLin(vec3(0.056, 0.122, 0.222));
        vec3 nMid     = toLin(vec3(0.112, 0.208, 0.332));
        vec3 nBacklit = toLin(vec3(0.840, 0.650, 0.410));

        // 午后/清晨：柔和暖灰蓝绘本纸空 -> 奶油杏仁地平光
        vec3 dZenith  = toLin(vec3(0.225, 0.325, 0.455));
        vec3 dMid     = toLin(vec3(0.395, 0.478, 0.578));
        vec3 dBacklit = toLin(vec3(0.920, 0.785, 0.615));

        vec3 cZenith  = mix(dZenith, nZenith, uNight);
        vec3 cMid     = mix(dMid, nMid, uNight);
        vec3 cBacklit = mix(dBacklit, nBacklit, uNight);

        float toMid = smoothstep(-0.28, -0.14, d.y);
        float toTop = smoothstep(-0.10, 0.12, d.y);
        vec3 col = mix(cMid * 0.85, cMid, toMid);
        col = mix(col, cZenith, toTop);

        // 山后灯箱克制暖光带（收紧在 d.y≈-0.19 山脊低谷，衬亮雪峰边缘同时保持上空纯正深蓝）
        float rimGlow = exp(-pow((d.y + 0.19) / 0.068, 2.0));
        col += cBacklit * rimGlow * (0.20 + 0.16 * uNight);

        // 柔和棉纸纤维肌理（3D 球面双频噪声，零接缝）
        float paperFib = noise3(d * 24.0) * 0.55 + noise3(d * 68.0) * 0.45;
        col *= (0.955 + 0.09 * paperFib);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(42, 48, 32), domeMat);
  domeMesh.name = 'papercraft-sky-dome';
  domeMesh.renderOrder = -10;
  skyRoot.add(domeMesh);

  // ==================== 2. 360° 细腻圆润白纸星点（仅在雪夜深蓝上空闪耀） ====================
  const dotTex = createPaperDotTexture();
  const dotCount = 520;
  const dotPos = new Float32Array(dotCount * 3);
  const dotRng = mulberry32(202601);
  for (let i = 0; i < dotCount; i++) {
    const theta = dotRng() * Math.PI * 2;
    const yDir = -0.06 + Math.pow(dotRng(), 0.75) * 1.02;
    const rh = Math.sqrt(Math.max(0.0001, 1 - yDir * yDir));
    const R = 39.0;
    dotPos[i * 3] = Math.sin(theta) * rh * R;
    dotPos[i * 3 + 1] = yDir * R;
    dotPos[i * 3 + 2] = -Math.cos(theta) * rh * R;
  }
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
  const dotMat = new THREE.PointsMaterial({
    color: 0xf7f9ff,
    map: dotTex,
    size: 0.26,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    fog: false,
  });
  const dotPoints = new THREE.Points(dotGeo, dotMat);
  dotPoints.name = 'papercraft-sky-dots';
  dotPoints.renderOrder = -9;
  skyRoot.add(dotPoints);

  // ==================== 3. 360° 唯一发光剪纸弦月 + 双层剪纸白云 + 剪纸雪花 + 折纸金星 ====================
  const deg = (d) => (d * Math.PI) / 180;
  const moonTex = createPaperMoonTexture();
  const cloudTexA = createPaperCloudTexture(0);
  const cloudTexB = createPaperCloudTexture(1);
  const flakeTex = createPaperSnowflakeTexture();
  const starTex = createOrigamiStarTexture();

  const cardGeo = new THREE.PlaneGeometry(1, 1);
  const instGroups = []; // { instMesh, mat, baseOp, isMoon, isStar, items: [...] }
  const dummy = new THREE.Object3D();

  /** 将同贴图的数十张天空纸片（白云/雪花/折纸星）合并为单个 InstancedMesh，把 65 次 Draw Call 压缩至 5 次！ */
  const addInstancedCardGroup = (tex, specs, baseOp, opts = {}) => {
    if (!tex || !specs.length) return;
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: baseOp,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const instMesh = new THREE.InstancedMesh(cardGeo, mat, specs.length);
    instMesh.renderOrder = opts.renderOrder ?? -8;
    instMesh.frustumCulled = false;
    skyRoot.add(instMesh);
    const items = specs.map((sp, i) => ({
      a0: sp.a,
      r: sp.r,
      y: sp.y,
      w: sp.w,
      h: sp.h,
      spin: sp.spin || 0,
      drift: sp.drift || 0,
      bobAmp: sp.bobAmp || 0,
      phase: sp.phase ?? i * 1.1,
    }));
    instGroups.push({
      instMesh,
      mat,
      baseOp,
      isMoon: Boolean(opts.isMoon),
      isStar: Boolean(opts.isStar),
      items,
    });
  };

  // 3A. 唯一发光剪纸弦月（正面左上方 θ=-11.5°，刚好落在树顶五角星左侧空域，还原参考图）
  addInstancedCardGroup(
    moonTex,
    [{ a: deg(-11.5), r: 35.8, y: 1.95, w: 5.2, h: 5.2 }],
    0.98,
    { isMoon: true, renderOrder: -8 }
  );
  let moonHaloMat = null;
  if (glowHaloMap) {
    moonHaloMat = new THREE.SpriteMaterial({
      map: glowHaloMap,
      color: 0xffecc0,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const mh = new THREE.Sprite(moonHaloMat);
    mh.position.set(Math.sin(deg(-11.5)) * 36.2, 1.95, -Math.cos(deg(-11.5)) * 36.2);
    mh.scale.set(7.2, 7.2, 1);
    mh.renderOrder = -9;
    skyRoot.add(mh);
  }

  // 3B. 14 朵双层浮雕剪纸白云（按贴图分 2 个 InstancedMesh 合批）
  const cloudSpecs = [
    { a: deg(-22.5), y: 2.35, w: 6.4, h: 3.2, v: 0 },
    { a: deg(12.5), y: 1.05, w: 5.2, h: 2.6, v: 1 },
    { a: deg(24.5), y: 2.45, w: 6.8, h: 3.4, v: 0 },
    { a: deg(50), y: 1.65, w: 5.8, h: 2.9, v: 1 },
    { a: deg(76), y: 2.55, w: 6.6, h: 3.3, v: 0 },
    { a: deg(104), y: 1.25, w: 5.4, h: 2.7, v: 1 },
    { a: deg(132), y: 2.35, w: 6.4, h: 3.2, v: 0 },
    { a: deg(160), y: 1.45, w: 5.6, h: 2.8, v: 1 },
    { a: deg(-172), y: 2.45, w: 6.6, h: 3.3, v: 0 },
    { a: deg(-144), y: 1.35, w: 5.4, h: 2.7, v: 1 },
    { a: deg(-116), y: 2.50, w: 6.4, h: 3.2, v: 0 },
    { a: deg(-88), y: 1.40, w: 5.6, h: 2.8, v: 1 },
    { a: deg(-60), y: 2.30, w: 6.2, h: 3.1, v: 0 },
    { a: deg(-40), y: 1.15, w: 4.8, h: 2.4, v: 1 },
  ];
  const cloudGroupA = [];
  const cloudGroupB = [];
  for (let i = 0; i < cloudSpecs.length; i++) {
    const cs = cloudSpecs[i];
    const item = {
      a: cs.a,
      r: 35.0 + (i % 3) * 0.45,
      y: cs.y,
      w: cs.w,
      h: cs.h,
      drift: 0.0022 * (i % 2 === 0 ? 1 : -1),
      bobAmp: 0.09,
      phase: i * 1.3,
    };
    (cs.v === 0 ? cloudGroupA : cloudGroupB).push(item);
  }
  addInstancedCardGroup(cloudTexA, cloudGroupA, 0.96, { renderOrder: -8 });
  addInstancedCardGroup(cloudTexB, cloudGroupB, 0.96, { renderOrder: -8 });

  // 3C. 24 枚六瓣对称北欧剪纸雪花（合并为 1 个 InstancedMesh）
  const flakeSpecs = [
    { a: deg(-29.5), y: 3.10, s: 1.55 },
    { a: deg(-19.5), y: 0.75, s: 1.10 },
    { a: deg(7.0), y: 2.75, s: 1.85 },
    { a: deg(21.5), y: 0.78, s: 1.05 },
    { a: deg(38.0), y: 2.70, s: 1.50 },
  ];
  const fRng = mulberry32(202699);
  for (let d = 52; d < 322; d += 14) {
    flakeSpecs.push({
      a: deg(d + (fRng() - 0.5) * 6),
      y: 0.65 + fRng() * 2.85,
      s: 1.05 + fRng() * 0.85,
    });
  }
  addInstancedCardGroup(
    flakeTex,
    flakeSpecs.map((fs, i) => ({
      a: fs.a,
      r: 34.6,
      y: fs.y,
      w: fs.s,
      h: fs.s,
      spin: (i % 2 === 0 ? 1 : -1) * 0.06,
      bobAmp: 0.08,
      phase: i * 0.9,
    })),
    0.92,
    { renderOrder: -7 }
  );

  // 3D. 26 颗立体折纸金色小五角星（合并为 1 个 InstancedMesh）
  const starSpecs = [
    { a: deg(-38.0), y: 1.90, s: 0.86 },
    { a: deg(-17.5), y: 2.40, s: 0.82 },
    { a: deg(-7.5), y: 2.18, s: 0.88 },
    { a: deg(16.5), y: 2.42, s: 0.84 },
    { a: deg(32.5), y: 1.85, s: 0.78 },
  ];
  const sRng = mulberry32(202677);
  for (let d = 48; d < 320; d += 13) {
    starSpecs.push({
      a: deg(d + (sRng() - 0.5) * 5),
      y: 1.15 + sRng() * 2.35,
      s: 0.68 + sRng() * 0.34,
    });
  }
  addInstancedCardGroup(
    starTex,
    starSpecs.map((ss, i) => ({
      a: ss.a,
      r: 35.4,
      y: ss.y,
      w: ss.s,
      h: ss.s,
      bobAmp: 0.06,
      phase: i * 1.7,
    })),
    0.94,
    { isStar: true, renderOrder: -7 }
  );

  // ==================== 4. 360° 三层折纸雪山、双色折纸松林与暖窗剪纸小木屋 ====================
  const diorama = buildPapercraftDioramaRings360(skyRoot, markIgnore);

  return {
    skyRoot,
    update(active, weight, elapsed, nightFactor = 1) {
      const show = active && weight > 0.01;
      skyRoot.visible = show;
      if (!show) return;

      const w = Math.max(0, Math.min(1, weight));
      const nf = Math.max(0, Math.min(1, nightFactor));

      domeUniforms.uOpacity.value = w;
      domeUniforms.uNight.value = nf;
      domeUniforms.uTime.value = elapsed;

      diorama.paperUniforms.uOpacity.value = w;
      diorama.paperUniforms.uNight.value = nf;
      diorama.winMat.opacity = w * (0.35 + 0.65 * nf) * (0.94 + Math.sin(elapsed * 1.8) * 0.06);

      dotMat.opacity = w * Math.max(0.0, (nf - 0.25) / 0.75) * 0.82;
      if (moonHaloMat) {
        moonHaloMat.opacity = w * (0.08 + 0.22 * nf);
      }

      for (const grp of instGroups) {
        let op = grp.baseOp * w;
        if (grp.isMoon || grp.isStar) {
          op *= 0.28 + 0.72 * nf;
        }
        grp.mat.opacity = op;
        for (let i = 0; i < grp.items.length; i++) {
          const c = grp.items[i];
          const a = c.a0 + Math.sin(elapsed * 0.16 + c.phase) * c.drift * 8.0;
          const y = c.y + Math.sin(elapsed * 0.45 + c.phase) * c.bobAmp;
          dummy.position.set(Math.sin(a) * c.r, y, -Math.cos(a) * c.r);
          dummy.lookAt(0, y, 0);
          if (c.spin !== 0) dummy.rotation.z += elapsed * c.spin;
          dummy.scale.set(c.w, c.h, 1);
          dummy.updateMatrix();
          grp.instMesh.setMatrixAt(i, dummy.matrix);
        }
        grp.instMesh.instanceMatrix.needsUpdate = true;
      }
    },
  };
}
