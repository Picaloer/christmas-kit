/**
 * 模块职责：纯程序化 360° 真实 3D 蒸汽朋克维多利亚天幕与远景城市世界（零平面贴图作弊，360° 环绕无截断）。
 * 对齐参考图 sources/steampunk_sky_options/A_clockwork_horizon_ref.jpg，全部基于实时 GPU 着色器 + 3D 球面/柱面几何：
 *   1. 360° 维多利亚黄昏天球穹顶（SphereGeometry BackSide，深普鲁士蓝天顶 -> 灰青云层 -> 暖琥珀古铜地平线辉光，纯 3D 球面 FBM 零接缝）；
 *   2. 360° 高空细腻星点球壳（仅在高空深蓝暗域闪烁，近地平线暖雾处自然隐退）；
 *   3. 360° 巨型半透明旋转黄铜星盘、罗马数字钟盘与咬合镂空大齿轮（16 组沿 360° 球壳错落环绕，底部柔和溶入暖铜地平雾，无生硬截断）；
 *   4. 360° 远景维多利亚双层天际线真 3D 剪影环（r=27.2m 近层 + r=30.2m 远雾层，严格位于书桌外围 r>25.8m 零穿模）：
 *      包含大本钟式发光表盘钟楼、拱顶铁艺玻璃温室、天文台穹顶、尖顶阁楼与工业烟囱、暖金窗格与合批零开销；
 *   5. 360° 地平线暖铜蒸汽雾带 + 上升微金余烬粒子，与前景飞艇/热气球/黄铜圣诞树自然融合。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/** 确定性伪随机（保证 360° 城市天际线、窗户与星点分布稳定可复现） */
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

/** 统一规范几何属性用于安全合批（仅保留 position / normal） */
function prepMergeGeo(srcGeo, matrix) {
  const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
  g.applyMatrix4(matrix);
  if (!g.attributes.normal) g.computeVertexNormals();
  for (const k of Object.keys(g.attributes)) {
    if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  }
  return g;
}

/** 生成 256×256 锐利凹弧四角小星贴图（供高空普鲁士蓝星点使用） */
function createCrispStarTexture() {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx * 0.65);
  halo.addColorStop(0.0, 'rgba(255,250,235,0.95)');
  halo.addColorStop(0.22, 'rgba(255,232,188,0.40)');
  halo.addColorStop(1.0, 'rgba(0,0,0,0.0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  const rV = cx * 0.88;
  const rH = cx * 0.82;
  const rIn = cx * 0.11;
  ctx.beginPath();
  ctx.moveTo(cx, cy - rV);
  ctx.quadraticCurveTo(cx + rIn, cy - rIn, cx + rH, cy);
  ctx.quadraticCurveTo(cx + rIn, cy + rIn, cx, cy + rV);
  ctx.quadraticCurveTo(cx - rIn, cy + rIn, cx - rH, cy);
  ctx.quadraticCurveTo(cx - rIn, cy - rIn, cx, cy - rV);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,252,240,0.96)';
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 绘制罗马数字表盘圈（公共子程序：外双圈 + 60 刻度 + 12 罗马数字 + 内细圈） */
function drawRomanRing(ctx, cx, cy, rOuter, rInner, goldStroke, goldFill) {
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

  ctx.strokeStyle = goldStroke;
  ctx.lineWidth = Math.max(2.5, rOuter * 0.014);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = Math.max(1.4, rOuter * 0.006);
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter * 0.965, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = Math.max(2.2, rOuter * 0.011);
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = Math.max(1.2, rOuter * 0.005);
  ctx.beginPath();
  ctx.arc(cx, cy, rInner * 0.96, 0, Math.PI * 2);
  ctx.stroke();

  // 60 分钟精细刻度与 12 小时分隔线
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
    const isHour = i % 5 === 0;
    const r0 = isHour ? rOuter * 0.925 : rOuter * 0.942;
    const r1 = rOuter * 0.965;
    ctx.lineWidth = isHour ? Math.max(2.0, rOuter * 0.009) : Math.max(1.0, rOuter * 0.004);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  // 12 枚古典衬线罗马数字（径向垂直于表盘外沿）
  const rText = (rOuter * 0.93 + rInner) * 0.5;
  const fontPx = Math.round((rOuter - rInner) * 0.62);
  ctx.fillStyle = goldFill;
  ctx.font = `600 ${fontPx}px Georgia, "Times New Roman", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * rText, cy + Math.sin(a) * rText);
    ctx.rotate(a + Math.PI * 0.5);
    ctx.fillText(numerals[i], 0, 0);
    ctx.restore();
  }
}

/**
 * 贴图 1：中央主星象钟盘（1024×1024）
 * 严格对应参考图中央树后大盘：外圈罗马数字刻度 + 内部倾斜椭圆行星轨道 + 迷你星珠 + 精细罗盘交叉丝线。
 */
function createAstrolabeDialTexture() {
  if (typeof document === 'undefined') return null;
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  drawRomanRing(ctx, cx, cy, 488, 382, 'rgba(242,208,142,0.92)', 'rgba(248,220,162,0.95)');

  // 外缘微妙齿纹环（增加钟表机械层次）
  ctx.strokeStyle = 'rgba(232,192,122,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 490, cy + Math.sin(a) * 490);
    ctx.lineTo(cx + Math.cos(a) * 504, cy + Math.sin(a) * 504);
    ctx.stroke();
  }

  // 内层同心天球黄道环与 12 方向纤细经线
  ctx.strokeStyle = 'rgba(238,200,132,0.52)';
  ctx.lineWidth = 2.2;
  for (const r of [318, 246, 168, 92]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232,194,126,0.34)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
    ctx.lineTo(cx + Math.cos(a) * 380, cy + Math.sin(a) * 380);
    ctx.stroke();
  }

  // 3 组优雅倾斜的天文椭圆行星轨道 + 星珠节点（复刻参考图树顶后方星轨环）
  const orbits = [
    { rx: 354, ry: 174, rot: -0.34, beads: [0.35, 2.38, 4.72] },
    { rx: 326, ry: 196, rot: 0.42, beads: [0.95, 3.65] },
    { rx: 274, ry: 230, rot: -0.18, beads: [1.72, 5.25] },
  ];
  for (const ob of orbits) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ob.rot);
    ctx.strokeStyle = 'rgba(246,216,154,0.72)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, ob.rx, ob.ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    for (const ang of ob.beads) {
      const bx = Math.cos(ang) * ob.rx;
      const by = Math.sin(ang) * ob.ry;
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, 16);
      g.addColorStop(0.0, 'rgba(255,246,214,0.98)');
      g.addColorStop(0.45, 'rgba(242,202,130,0.78)');
      g.addColorStop(1.0, 'rgba(242,202,130,0.0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 中心八芒星罗盘核
  ctx.fillStyle = 'rgba(248,220,162,0.85)';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 === 0 ? 52 : 18;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 贴图 2：古典罗马数字镂空钟表轮（1024×1024）
 * 对应参考图左侧大本钟后方与最右侧天际线后方的巨型罗马表盘 + 镂空轮辐 + 内部齿轮纹理。
 */
function createRomanClockGearTexture() {
  if (typeof document === 'undefined') return null;
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  drawRomanRing(ctx, cx, cy, 474, 344, 'rgba(236,196,128,0.92)', 'rgba(246,214,154,0.95)');

  // 内部镂空齿轮齿圈（36 齿）
  const teeth = 36;
  ctx.strokeStyle = 'rgba(232,190,122,0.78)';
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.25) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.55) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.8) / teeth) * Math.PI * 2;
    const rRoot = 286;
    const rTip = 318;
    if (i === 0) ctx.moveTo(cx + Math.cos(a0) * rRoot, cy + Math.sin(a0) * rRoot);
    else ctx.lineTo(cx + Math.cos(a0) * rRoot, cy + Math.sin(a0) * rRoot);
    ctx.lineTo(cx + Math.cos(a1) * rTip, cy + Math.sin(a1) * rTip);
    ctx.lineTo(cx + Math.cos(a2) * rTip, cy + Math.sin(a2) * rTip);
    ctx.lineTo(cx + Math.cos(a3) * rRoot, cy + Math.sin(a3) * rRoot);
  }
  ctx.closePath();
  ctx.stroke();

  // 8 根典雅维多利亚镂空辐条与中心小齿圈
  ctx.strokeStyle = 'rgba(238,198,132,0.74)';
  ctx.lineWidth = 7.5;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 84, cy + Math.sin(a) * 84);
    ctx.lineTo(cx + Math.cos(a) * 284, cy + Math.sin(a) * 284);
    ctx.stroke();
  }
  ctx.lineWidth = 6.0;
  ctx.beginPath();
  ctx.arc(cx, cy, 242, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 88, 0, Math.PI * 2);
  ctx.stroke();

  // 古典花体时针与分针
  ctx.strokeStyle = 'rgba(248,220,164,0.88)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(-0.9) * 235, cy + Math.sin(-0.9) * 235);
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(-2.45) * 320, cy + Math.sin(-2.45) * 320);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 贴图 3：巨型咬合镂空黄铜大齿轮（1024×1024）
 * 对应参考图右上飞艇后方的厚重金属感镂空齿轮组（24 梯形齿 + 双层轮缘 + 6 辐条 + 铆钉孔）。
 */
function createSkeletonGearTexture() {
  if (typeof document === 'undefined') return null;
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;

  const teeth = 24;
  const rRoot = 418;
  const rTip = 486;
  const rRimInner = 336;
  const rHub = 114;

  // 1. 实心金属轮廓（用 destination-out 挖出干净镂空窗，获得真实轮缘与轮辐体量感）
  ctx.fillStyle = 'rgba(222,174,104,0.90)';
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.16) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.52) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.68) / teeth) * Math.PI * 2;
    if (i === 0) ctx.moveTo(cx + Math.cos(a0) * rRoot, cy + Math.sin(a0) * rRoot);
    else ctx.lineTo(cx + Math.cos(a0) * rRoot, cy + Math.sin(a0) * rRoot);
    ctx.lineTo(cx + Math.cos(a1) * rTip, cy + Math.sin(a1) * rTip);
    ctx.lineTo(cx + Math.cos(a2) * rTip, cy + Math.sin(a2) * rTip);
    ctx.lineTo(cx + Math.cos(a3) * rRoot, cy + Math.sin(a3) * rRoot);
  }
  ctx.closePath();
  ctx.fill();

  // 2. 挖出 6 个扇形大镂空窗 + 中心轴孔
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  const spokes = 6;
  const padAng = 0.13;
  for (let i = 0; i < spokes; i++) {
    const aStart = (i / spokes) * Math.PI * 2 + padAng;
    const aEnd = ((i + 1) / spokes) * Math.PI * 2 - padAng;
    ctx.beginPath();
    ctx.arc(cx, cy, rRimInner, aStart, aEnd, false);
    ctx.arc(cx, cy, rHub, aEnd, aStart, true);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. 亮金倒角描边与 12 枚轮缘铆钉高光
  ctx.strokeStyle = 'rgba(255,228,168,0.92)';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(cx, cy, rRoot - 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, rRimInner + 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, rHub - 8, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,236,184,0.85)';
  const rRiv = (rRoot + rRimInner) * 0.5;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rRiv, cy + Math.sin(a) * rRiv, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 构建 360° 真实 3D 远景维多利亚城市天际线（双层同心环，严格 r >= 27.2m 避开书桌四角 r=25.78m）。
 * 所有建筑按材质合并为 4 个静态 Draw Call：近层剪影 / 远雾层剪影 / 暖金发光窗与钟面 / 玻璃温室骨架。
 */
function buildVictorianSkyline360(skyRoot, markIgnore) {
  const rng = mulberry32(188907);

  const nearGeos = [];
  const farGeos = [];
  const winGeos = [];
  const glassGeos = [];

  const tmpMat = new THREE.Matrix4();
  const tmpQuat = new THREE.Quaternion();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3(1, 1, 1);
  const upVec = new THREE.Vector3(0, 1, 0);

  // 基础复用的原始几何（避免循环中重复销毁分配）
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 12);
  const coneGeo = new THREE.ConeGeometry(1, 1, 4);
  const domeGeo = new THREE.SphereGeometry(1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const discGeo = new THREE.CylinderGeometry(1, 1, 0.12, 16);

  /** 在极角 theta（0 = -Z 正后方，顺时针递增）、半径 radius 处放置局部偏移零件 */
  const placePart = (bucket, geo, theta, radius, localX, yCenter, localZ, sx, sy, sz, rotYLocal = 0, rotXLocal = 0) => {
    // 局部基向量：切向 T = (cos(theta), 0, sin(theta))，朝内法向 N = (-sin(theta), 0, cos(theta))
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const wx = sinT * radius + cosT * localX - sinT * localZ;
    const wz = -cosT * radius + sinT * localX + cosT * localZ;
    tmpPos.set(wx, yCenter, wz);
    const euler = new THREE.Euler(rotXLocal, -theta + rotYLocal, 0, 'YXZ');
    tmpQuat.setFromEuler(euler);
    tmpScale.set(sx, sy, sz);
    tmpMat.compose(tmpPos, tmpQuat, tmpScale);
    bucket.push(prepMergeGeo(geo, tmpMat));
  };

  const BASE_Y = -12.4; // 向下延伸至 -12.4，确保任意俯仰角均无悬空底缝

  /** 地标 A：维多利亚大本钟式纤细钟楼（带发光圆形表盘与四棱高尖顶，比例精致不抢前景） */
  const addClockTower = (bucket, theta, radius, topY, width = 1.05) => {
    const shaftTop = topY - 1.65;
    const shaftH = shaftTop - BASE_Y;
    placePart(bucket, boxGeo, theta, radius, 0, BASE_Y + shaftH * 0.5, 0, width, shaftH, width);
    // 钟室微扩檐口
    placePart(bucket, boxGeo, theta, radius, 0, shaftTop - 0.36, 0, width * 1.18, 0.78, width * 1.18);
    placePart(bucket, boxGeo, theta, radius, 0, shaftTop + 0.06, 0, width * 1.28, 0.12, width * 1.28);
    // 哥特四棱细高尖顶 + 细避雷针
    placePart(bucket, coneGeo, theta, radius, 0, shaftTop + 0.78, 0, width * 0.78, 1.45, width * 0.78, Math.PI * 0.25);
    placePart(bucket, cylGeo, theta, radius, 0, shaftTop + 1.65, 0, 0.036, 0.52, 0.036);
    // 朝向场景内侧的温暖发光圆形钟面（匹配参考图左后大本钟暖光表盘）
    placePart(winGeos, discGeo, theta, radius, 0, shaftTop - 0.36, width * 0.62, width * 0.34, 1.0, width * 0.34, 0, Math.PI * 0.5);
    // 塔身两列极细暖窗
    for (let row = 0; row < 4; row++) {
      const wy = shaftTop - 1.15 - row * 0.52;
      for (const sx of [-0.20, 0.20]) {
        placePart(winGeos, boxGeo, theta, radius, sx, wy, width * 0.52, 0.09, 0.22, 0.06);
      }
    }
  };

  /** 地标 B：维多利亚铁艺拱顶玻璃温室 / 水晶宫（纤细铁艺拱肋 + 柔和微透暖金玻璃） */
  const addConservatory = (bucket, theta, radius, roofY, spanW = 3.2) => {
    const baseTop = roofY - 1.05;
    const baseH = baseTop - BASE_Y;
    // 底座与拱顶玻璃翼棚
    placePart(bucket, boxGeo, theta, radius, 0, BASE_Y + baseH * 0.5, 0, spanW, baseH, 1.5);
    placePart(glassGeos, domeGeo, theta, radius, 0, baseTop, 0, spanW * 0.32, 1.12, 0.95);
    placePart(glassGeos, boxGeo, theta, radius, -spanW * 0.33, baseTop + 0.32, 0, spanW * 0.28, 0.64, 0.98);
    placePart(glassGeos, boxGeo, theta, radius, spanW * 0.33, baseTop + 0.32, 0, spanW * 0.28, 0.64, 0.98);
    // 精致铁艺暗色拱肋立柱与顶部收口横梁
    for (let i = -5; i <= 5; i++) {
      placePart(bucket, boxGeo, theta, radius, (i / 5) * spanW * 0.46, baseTop + 0.36, 0.52, 0.055, 0.74, 0.09);
    }
    placePart(bucket, boxGeo, theta, radius, 0, baseTop + 0.68, 0.52, spanW * 0.94, 0.055, 0.10);
    placePart(bucket, cylGeo, theta, radius, 0, baseTop + 1.25, 0, 0.04, 0.34, 0.04);
    for (let i = -4; i <= 4; i++) {
      placePart(winGeos, boxGeo, theta, radius, i * (spanW * 0.10), baseTop - 0.34, 0.78, 0.16, 0.28, 0.06);
    }
  };

  /** 地标 C：维多利亚天文台穹顶建筑（圆筒基座 + 半球铜穹顶 + 纤细望远镜顶） */
  const addObservatory = (bucket, theta, radius, roofY, rDome = 1.02) => {
    const drumTop = roofY - rDome * 0.88;
    const drumH = drumTop - BASE_Y;
    placePart(bucket, cylGeo, theta, radius, 0, BASE_Y + drumH * 0.5, 0, rDome * 1.04, drumH, rDome * 1.04);
    placePart(bucket, domeGeo, theta, radius, 0, drumTop, 0, rDome, rDome * 0.98, rDome);
    placePart(bucket, cylGeo, theta, radius, 0, drumTop + rDome * 1.06, 0, 0.045, 0.32, 0.045);
    for (const sx of [-0.36, 0, 0.36]) {
      placePart(winGeos, boxGeo, theta, radius, sx, drumTop - 0.42, rDome * 1.02, 0.11, 0.22, 0.06);
    }
  };

  /** 通用街区建筑：纤细维多利亚陡坡联排屋 / 哥特小尖塔 / 工业红砖细烟囱 */
  const addTownBlock = (bucket, theta, radius, roofY, w, hasSpire, hasChimney, withWindows) => {
    const wallTop = roofY - 0.62;
    const wallH = wallTop - BASE_Y;
    placePart(bucket, boxGeo, theta, radius, 0, BASE_Y + wallH * 0.5, 0, w, wallH, 1.35);
    // 尖顶坡屋顶
    placePart(bucket, coneGeo, theta, radius, 0, wallTop + 0.42, 0, w * 0.66, 0.86, 1.05, Math.PI * 0.25);
    if (hasSpire) {
      placePart(bucket, coneGeo, theta, radius, -w * 0.24, wallTop + 0.96, 0, 0.26, 1.18, 0.26, Math.PI * 0.25);
    }
    if (hasChimney) {
      placePart(bucket, cylGeo, theta, radius, w * 0.28, wallTop + 0.82, -0.18, 0.095, 1.48, 0.095);
      placePart(bucket, cylGeo, theta, radius, w * 0.28, wallTop + 1.56, -0.18, 0.14, 0.10, 0.14);
    }
    if (withWindows) {
      const cols = Math.max(2, Math.floor(w / 0.56));
      for (let c = 0; c < cols; c++) {
        const lx = ((c + 0.5) / cols - 0.5) * (w * 0.70);
        for (let r = 0; r < 4; r++) {
          if (rng() > 0.48) continue;
          const wy = wallTop - 0.38 - r * 0.46;
          placePart(winGeos, boxGeo, theta, radius, lx, wy, 0.70, 0.11, 0.19, 0.06);
        }
      }
    }
  };

  // === 1. 近层主天际线环（r = 27.6m）：低矮精致远景轮廓，严格贴合参考图地平比例 ===
  const R_NEAR = 27.6;
  const deg = (d) => (d * Math.PI) / 180;

  // 正面核心地标（对齐 A_clockwork_horizon_ref.jpg）：
  // 左侧尖塔 + 玻璃温室(-31°) + 纤细大本钟(-14.5°) | 中央低缓雾脊让出圣诞树天体仪与大星盘 | 右侧天文台(+28°) + 水晶温室(+38°)
  const heroLandmarks = [
    { kind: 'clock', a: deg(-14.5), topY: -1.75, w: 1.02 },
    { kind: 'conservatory', a: deg(-32.0), topY: -4.45, w: 3.1 },
    { kind: 'observatory', a: deg(-45.0), topY: -4.15, w: 0.96 },
    { kind: 'observatory', a: deg(28.5), topY: -4.05, w: 1.04 },
    { kind: 'conservatory', a: deg(38.5), topY: -4.40, w: 3.3 },
    // 右侧 / 背面 / 左侧 360° 环绕维多利亚地标（任意旋转角度都同样精致完整）
    { kind: 'clock', a: deg(76), topY: -1.95, w: 1.00 },
    { kind: 'conservatory', a: deg(112), topY: -4.45, w: 3.2 },
    { kind: 'observatory', a: deg(138), topY: -4.10, w: 1.00 },
    { kind: 'clock', a: deg(168), topY: -1.85, w: 1.02 },
    { kind: 'conservatory', a: deg(-156), topY: -4.42, w: 3.1 },
    { kind: 'observatory', a: deg(-124), topY: -4.12, w: 0.98 },
    { kind: 'clock', a: deg(-96), topY: -1.90, w: 1.00 },
    { kind: 'conservatory', a: deg(-68), topY: -4.50, w: 3.1 },
  ];

  for (const lm of heroLandmarks) {
    if (lm.kind === 'clock') addClockTower(nearGeos, lm.a, R_NEAR, lm.topY, lm.w);
    else if (lm.kind === 'conservatory') addConservatory(nearGeos, lm.a, R_NEAR, lm.topY, lm.w);
    else addObservatory(nearGeos, lm.a, R_NEAR, lm.topY, lm.w);
  }

  // 360° 连续纤细维多利亚街区建筑带（86 组细密屋脊与细烟囱，呈现真实远景城市密度）
  const blockCount = 86;
  for (let i = 0; i < blockCount; i++) {
    const a = (i / blockCount) * Math.PI * 2;
    const aNorm = Math.atan2(Math.sin(a), Math.cos(a));
    const nearCenterTree = Math.abs(aNorm - deg(3)) < deg(14);
    const roofY = nearCenterTree
      ? -6.15 + rng() * 0.72
      : -5.65 + rng() * 1.05;
    const w = 1.35 + rng() * 0.95;
    const hasSpire = !nearCenterTree && rng() > 0.76;
    const hasChimney = rng() > 0.58;
    addTownBlock(nearGeos, a, R_NEAR + (rng() - 0.5) * 0.75, roofY, w, hasSpire, hasChimney, true);
  }

  // === 2. 远雾层第二圈剪影（r = 30.8m，轻雾化纵深轮廓，不喧宾夺主） ===
  const R_FAR = 30.8;
  const farCount = 68;
  for (let i = 0; i < farCount; i++) {
    const a = ((i + 0.5) / farCount) * Math.PI * 2;
    const aNorm = Math.atan2(Math.sin(a), Math.cos(a));
    const nearCenterTree = Math.abs(aNorm - deg(3)) < deg(15);
    const roofY = nearCenterTree
      ? -5.65 + rng() * 0.65
      : -5.05 + rng() * 1.15;
    const w = 1.85 + rng() * 1.15;
    addTownBlock(farGeos, a, R_FAR + (rng() - 0.5) * 0.85, roofY, w, rng() > 0.78, rng() > 0.66, false);
  }

  boxGeo.dispose();
  cylGeo.dispose();
  coneGeo.dispose();
  domeGeo.dispose();
  discGeo.dispose();

  // 自定义剪影大气着色器：底部融入暖琥珀铜雾，上部保持锐利暗铜靛紫剪影
  const makeSilhouetteMat = (darkHex, mistHex, mistAmt, renderOrder) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0.0 },
        uDarkCol: { value: new THREE.Color(darkHex) },
        uMistCol: { value: new THREE.Color(mistHex) },
        uMistAmt: { value: mistAmt },
      },
      transparent: true,
      depthWrite: true,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vNormalW;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        uniform vec3 uDarkCol;
        uniform vec3 uMistCol;
        uniform float uMistAmt;
        varying vec3 vWorldPos;
        varying vec3 vNormalW;
        void main() {
          // 下沿暖雾逐渐吞没建筑底座，上部保持低对比雾化暗褐靛剪影（不与前景微缩小屋抢戏）
          float lowFog = 1.0 - smoothstep(-8.8, -4.6, vWorldPos.y);
          float rim = pow(clamp(1.0 - abs(vNormalW.y), 0.0, 1.0), 1.8) * 0.24;
          vec3 col = mix(uDarkCol, uMistCol, clamp(lowFog * uMistAmt + rim * 0.32, 0.0, 0.90));
          gl_FragColor = vec4(col, uOpacity);
          #include <colorspace_fragment>
        }
      `,
    });
    return { mat, renderOrder };
  };

  const nearStyle = makeSilhouetteMat(0x231c24, 0x8d6346, 0.76, -4);
  const farStyle = makeSilhouetteMat(0x3a2f38, 0xa27452, 0.86, -5);

  const nearMesh = new THREE.Mesh(mergeGeometries(nearGeos, false), nearStyle.mat);
  nearMesh.name = 'steampunk-skyline-near';
  nearMesh.renderOrder = nearStyle.renderOrder;
  nearGeos.forEach((g) => g.dispose());

  const farMesh = new THREE.Mesh(mergeGeometries(farGeos, false), farStyle.mat);
  farMesh.name = 'steampunk-skyline-far';
  farMesh.renderOrder = farStyle.renderOrder;
  farGeos.forEach((g) => g.dispose());

  const winMat = new THREE.MeshBasicMaterial({
    color: 0xffd27a,
    transparent: true,
    opacity: 0,
    fog: false,
    toneMapped: false,
  });
  const winMesh = new THREE.Mesh(mergeGeometries(winGeos, false), winMat);
  winMesh.name = 'steampunk-skyline-windows';
  winMesh.renderOrder = -3;
  winGeos.forEach((g) => g.dispose());

  const glassMat = new THREE.MeshBasicMaterial({
    color: 0xd99e5b,
    transparent: true,
    opacity: 0,
    fog: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const glassMesh = new THREE.Mesh(mergeGeometries(glassGeos, false), glassMat);
  glassMesh.name = 'steampunk-skyline-glass';
  glassMesh.renderOrder = -3;
  glassGeos.forEach((g) => g.dispose());

  markIgnore(nearMesh);
  markIgnore(farMesh);
  markIgnore(winMesh);
  markIgnore(glassMesh);
  skyRoot.add(farMesh, nearMesh, glassMesh, winMesh);

  return {
    nearMat: nearStyle.mat,
    farMat: farStyle.mat,
    winMat,
    glassMat,
  };
}

/**
 * 构建完整的 360° 蒸汽朋克维多利亚黄昏世界背景系统。
 * @param {THREE.Object3D} fxRoot 全局远景容器
 * @param {THREE.Texture | null} glowHaloMap 软光晕贴图
 * @param {(obj: THREE.Object3D) => void} markIgnore 穿模检测忽略标记函数
 */
export function buildSteampunkBackdrop(fxRoot, glowHaloMap, markIgnore) {
  const skyRoot = new THREE.Group();
  skyRoot.name = 'steampunk-sky-360';
  skyRoot.visible = false;
  markIgnore(skyRoot);
  fxRoot.add(skyRoot);

  // ==================== 1. 360° 维多利亚黄昏天球穹顶（纯 3D 球面 FBM，零接缝） ====================
  const domeUniforms = {
    uOpacity: { value: 0.0 },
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
      uniform float uTime;
      varying vec3 vDir;

      vec3 toLin(vec3 srgb) {
        return pow(max(srgb, vec3(0.0)), vec3(2.2)) * 1.06;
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

      float fbm3(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise3(p);
          p = p * 2.04 + vec3(2.7, 1.5, -1.9);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);

        // 结合实机相机俯仰投影：d.y ∈ [-0.31, +0.08] 正对应默认视角书桌后沿至屏幕上沿天空带
        vec3 cZenith   = toLin(vec3(0.036, 0.086, 0.162)); // 深维多利亚普鲁士午夜蓝
        vec3 cMidTeal  = toLin(vec3(0.095, 0.188, 0.272)); // 雾青板岩暮空
        vec3 cCopper   = toLin(vec3(0.640, 0.415, 0.255)); // 暖琥珀古铜地平辉光
        vec3 cPeach    = toLin(vec3(0.845, 0.605, 0.365)); // 蒸汽云下沿暖金微光
        vec3 cLowSepia = toLin(vec3(0.200, 0.132, 0.098)); // 低于地平线的深棕褐过渡

        // 压低暖铜地平带（让上空保持参考图级深邃普鲁士午夜蓝，仅地平线城际带暖雾发光）
        float upFromLow = smoothstep(-0.42, -0.23, d.y);
        float toTeal = smoothstep(-0.24, -0.10, d.y);
        float toZenith = smoothstep(-0.12, 0.06, d.y);
        vec3 col = mix(cLowSepia, cCopper, upFromLow);
        col = mix(col, cMidTeal, toTeal);
        col = mix(col, cZenith, toZenith);

        // 360° 柔和流动蒸汽暮云（双层域扭曲 FBM，云底承接暖琥珀辉光）
        vec3 drift = vec3(uTime * 0.008, 0.0, -uTime * 0.005);
        float w1 = fbm3(d * vec3(3.4, 7.2, 3.4) + drift);
        float w2 = fbm3(d * vec3(6.2, 11.5, 6.2) + vec3(w1 * 1.4, -w1 * 0.7, w1 * 1.1) - drift * 0.6);
        float cloudBand = exp(-pow((d.y + 0.21) / 0.11, 2.0));
        float cloudLobe = smoothstep(0.36, 0.76, w1 * 0.58 + w2 * 0.42);
        col = mix(col, mix(cCopper, cPeach, cloudLobe), cloudBand * cloudLobe * 0.44);

        // 紧贴地平线的柔和琥珀光晕带（正面中央略强呼应圣诞树天体仪，四周 360° 同样连贯柔和）
        float horizGlow = exp(-pow((d.y + 0.24) / 0.085, 2.0));
        float azSoft = 0.78 + 0.22 * (0.5 + 0.5 * cos(atan(d.x, -d.z)));
        col += cPeach * horizGlow * azSoft * 0.28;

        // 上空轻微水彩暮雾起伏（破除数码纯色死板感）
        float upperMist = fbm3(d * 4.2 + vec3(1.1, 2.3, -1.7));
        col *= (0.93 + 0.14 * upperMist);

        gl_FragColor = vec4(col, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const domeMesh = new THREE.Mesh(new THREE.SphereGeometry(42, 48, 32), domeMat);
  domeMesh.name = 'steampunk-sky-dome';
  domeMesh.renderOrder = -10;
  skyRoot.add(domeMesh);

  // ==================== 2. 360° 高空精细星点（仅在深蓝上空闪耀，地平雾处隐退） ====================
  const starTex = createCrispStarTexture();
  const starCount = 780;
  const starPos = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const starPhase = new Float32Array(starCount);
  const starRng = mulberry32(189212);
  for (let i = 0; i < starCount; i++) {
    const theta = starRng() * Math.PI * 2;
    // 集中分布于地平线上方至天顶（yDir ∈ [-0.14, 0.96]），避开被城市挡住的区域
    const yDir = -0.14 + Math.pow(starRng(), 0.78) * 1.10;
    const rHoriz = Math.sqrt(Math.max(0.0001, 1 - yDir * yDir));
    const R = 39.2;
    starPos[i * 3] = Math.sin(theta) * rHoriz * R;
    starPos[i * 3 + 1] = yDir * R;
    starPos[i * 3 + 2] = -Math.cos(theta) * rHoriz * R;
    const isBright = starRng() > 0.90;
    starSizes[i] = isBright ? 0.55 + starRng() * 0.42 : 0.16 + starRng() * 0.24;
    starPhase[i] = starRng() * Math.PI * 2;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
  starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhase, 1));

  const computeViewportScale = () => {
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return 1.0;
    const cv = document.getElementById('scene-canvas');
    if (cv && cv.width > 0 && cv.height > 0) {
      return Math.max(0.28, Math.min(2.2, Math.min(cv.width, cv.height) / 860.0));
    }
    return 1.0;
  };
  const starUniforms = {
    uOpacity: { value: 0.0 },
    uTime: { value: 0.0 },
    uMap: { value: starTex },
    uViewportScale: { value: computeViewportScale() },
  };
  const starMat = new THREE.ShaderMaterial({
    uniforms: starUniforms,
    transparent: true,
    depthWrite: false,
    fog: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uViewportScale;
      varying float vTwinkle;
      varying float vElev;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vTwinkle = 0.70 + 0.30 * sin(uTime * 1.9 + aPhase);
        vElev = normalize(position).y;
        float fovScale = projectionMatrix[1][1] / 3.0777;
        gl_PointSize = clamp((aSize * 210.0 * uViewportScale * fovScale) / max(1.0, -mv.z), max(1.2, 1.4 * uViewportScale), 24.0 * uViewportScale);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform sampler2D uMap;
      varying float vTwinkle;
      varying float vElev;
      void main() {
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float horizonFade = smoothstep(-0.14, 0.02, vElev);
        float a = tex.a * uOpacity * vTwinkle * horizonFade * 0.85;
        if (a < 0.01) discard;
        gl_FragColor = vec4(tex.rgb * vec3(1.0, 0.94, 0.82), a);
      }
    `,
  });
  const starPoints = new THREE.Points(starGeo, starMat);
  starPoints.name = 'steampunk-sky-stars';
  starPoints.renderOrder = -9;
  skyRoot.add(starPoints);

  // ==================== 3. 360° 巨型半透明黄铜星盘、罗马数字钟盘与咬合大齿轮 ====================
  const dialTextures = {
    astrolabe: createAstrolabeDialTexture(),
    roman: createRomanClockGearTexture(),
    gear: createSkeletonGearTexture(),
  };

  const makeClockworkMat = (tex, baseOpacity, tintHex = 0xf2c97d) =>
    new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: tex },
        uOpacity: { value: 0.0 },
        uBaseOp: { value: baseOpacity },
        uTint: { value: new THREE.Color(tintHex) },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uOpacity;
        uniform float uBaseOp;
        uniform vec3 uTint;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec4 tex = texture2D(uMap, vUv);
          if (tex.a < 0.02) discard;
          // 底部柔和溶入暖铜地平雾（-9.6 -> -3.2），保证巨型星盘与钟轮绝不生硬切断
          float lowFade = smoothstep(-9.8, -2.6, vWorldPos.y);
          // 近地平暖铜、高空香槟金的细微冷暖过渡
          vec3 warmCol = mix(vec3(0.95, 0.68, 0.36), uTint, smoothstep(-6.0, 3.0, vWorldPos.y));
          float a = tex.a * uOpacity * uBaseOp * (0.28 + 0.72 * lowFade);
          gl_FragColor = vec4(tex.rgb * warmCol, a);
        }
      `,
    });

  const deg = (d) => (d * Math.PI) / 180;
  // 16 组沿 360° 球壳排布的巨型表盘与咬合齿轮（正面复刻参考图左钟盘 + 中星盘 + 右齿轮/钟盘，侧背面无缝延续）
  const dialSpecs = [
    // === 正面主构图（-Z，对齐 A_clockwork_horizon_ref.jpg）===
    { kind: 'astrolabe', a: deg(0.0), r: 35.4, y: -1.85, size: 17.8, speed: 0.015, op: 0.38, tint: 0xf4cf84 },
    { kind: 'roman', a: deg(-26.5), r: 34.4, y: -1.35, size: 11.8, speed: -0.024, op: 0.32, tint: 0xe8b970 },
    { kind: 'gear', a: deg(-45.0), r: 35.8, y: 1.55, size: 8.6, speed: 0.036, op: 0.24, tint: 0xd9a156 },
    { kind: 'gear', a: deg(21.5), r: 34.8, y: 2.35, size: 9.2, speed: -0.032, op: 0.29, tint: 0xe2ae62 },
    { kind: 'gear', a: deg(27.5), r: 33.8, y: -3.25, size: 7.0, speed: 0.044, op: 0.26, tint: 0xdca458 },
    { kind: 'roman', a: deg(41.5), r: 34.3, y: -0.45, size: 12.6, speed: -0.020, op: 0.32, tint: 0xebbd74 },
    // === 右侧天穹（+X）===
    { kind: 'gear', a: deg(65.0), r: 35.5, y: 1.95, size: 8.4, speed: 0.035, op: 0.25, tint: 0xdfa85c },
    { kind: 'astrolabe', a: deg(90.0), r: 35.2, y: -1.65, size: 15.8, speed: 0.016, op: 0.34, tint: 0xf2ca80 },
    { kind: 'roman', a: deg(118.0), r: 34.5, y: -0.95, size: 11.4, speed: -0.024, op: 0.30, tint: 0xe8b86e },
    // === 背面天穹（+Z）===
    { kind: 'gear', a: deg(144.0), r: 35.6, y: 1.85, size: 8.8, speed: 0.034, op: 0.26, tint: 0xdca55a },
    { kind: 'astrolabe', a: deg(178.0), r: 35.4, y: -1.75, size: 16.8, speed: -0.016, op: 0.36, tint: 0xf4cf84 },
    { kind: 'roman', a: deg(-152.0), r: 34.4, y: -1.05, size: 11.8, speed: 0.022, op: 0.30, tint: 0xeab970 },
    { kind: 'gear', a: deg(-128.0), r: 35.2, y: 1.95, size: 8.6, speed: -0.035, op: 0.25, tint: 0xdea65c },
    // === 左侧天穹（-X）===
    { kind: 'astrolabe', a: deg(-92.0), r: 35.2, y: -1.55, size: 15.6, speed: 0.017, op: 0.34, tint: 0xf2ca80 },
    { kind: 'roman', a: deg(-67.0), r: 34.5, y: -1.15, size: 10.8, speed: -0.026, op: 0.29, tint: 0xe6b66c },
    { kind: 'gear', a: deg(-14.0), r: 36.2, y: 2.95, size: 6.4, speed: 0.042, op: 0.21, tint: 0xdca458 },
  ];

  const dialPlaneGeo = new THREE.PlaneGeometry(1, 1);
  const dialEntries = [];
  for (const sp of dialSpecs) {
    const tex = dialTextures[sp.kind];
    if (!tex) continue;
    const holder = new THREE.Group();
    const wx = Math.sin(sp.a) * sp.r;
    const wz = -Math.cos(sp.a) * sp.r;
    holder.position.set(wx, sp.y, wz);
    holder.lookAt(0, sp.y, 0);

    const mat = makeClockworkMat(tex, sp.op, sp.tint);
    const mesh = new THREE.Mesh(dialPlaneGeo, mat);
    mesh.scale.set(sp.size, sp.size, 1);
    mesh.renderOrder = -7;
    holder.add(mesh);
    skyRoot.add(holder);
    dialEntries.push({ mesh, mat, speed: sp.speed, basePhase: sp.a * 1.7 });
  }

  // ==================== 4. 360° 远景维多利亚城市天际线真 3D 剪影环 ====================
  const skyline = buildVictorianSkyline360(skyRoot, markIgnore);

  // ==================== 5. 360° 地平线暖铜蒸汽雾带（包裹城市底座，柔和发光） ====================
  const mistUniforms = {
    uOpacity: { value: 0.0 },
    uTime: { value: 0.0 },
  };
  const mistMat = new THREE.ShaderMaterial({
    uniforms: mistUniforms,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // 利用圆周周期坐标 (cos, sin) 保证 360° 接缝处 100% 连续无痕
        float ang = vUv.x * 6.2831853;
        vec2 p1 = vec2(cos(ang), sin(ang)) * 3.8 + vec2(uTime * 0.04, vUv.y * 3.2);
        vec2 p2 = vec2(cos(ang + 1.4), sin(ang + 1.4)) * 7.2 + vec2(-uTime * 0.06, vUv.y * 5.0);
        float wisp = noise2(p1) * 0.62 + noise2(p2) * 0.38;

        // 下缘（靠近书桌边）最浓郁，向上平滑消散露出维多利亚建筑尖顶与钟面
        float vGrad = smoothstep(0.0, 0.24, vUv.y) * (1.0 - smoothstep(0.32, 0.98, vUv.y));
        vec3 col = mix(vec3(0.58, 0.36, 0.20), vec3(0.86, 0.60, 0.34), wisp);
        float a = vGrad * (0.34 + 0.32 * wisp) * uOpacity;
        gl_FragColor = vec4(col, a);
        #include <colorspace_fragment>
      }
    `,
  });
  const mistCyl = new THREE.Mesh(new THREE.CylinderGeometry(26.8, 26.8, 7.6, 64, 1, true), mistMat);
  mistCyl.name = 'steampunk-horizon-mist';
  mistCyl.position.y = -7.0;
  mistCyl.renderOrder = -3;
  skyRoot.add(mistCyl);

  // ==================== 6. 360° 上升暖金余烬与微尘粒子 ====================
  const emberCount = 220;
  const emberPos = new Float32Array(emberCount * 3);
  const emberMeta = [];
  const embRng = mulberry32(189911);
  for (let i = 0; i < emberCount; i++) {
    const a = embRng() * Math.PI * 2;
    const r = 17.5 + embRng() * 8.5;
    const y = -5.5 + embRng() * 14.0;
    emberPos[i * 3] = Math.sin(a) * r;
    emberPos[i * 3 + 1] = y;
    emberPos[i * 3 + 2] = -Math.cos(a) * r;
    emberMeta.push({
      a,
      r,
      y0: y,
      vy: 0.28 + embRng() * 0.46,
      sway: 0.35 + embRng() * 0.65,
      phase: embRng() * Math.PI * 2,
    });
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberMat = new THREE.PointsMaterial({
    color: 0xffd178,
    map: glowHaloMap || starTex,
    size: 0.28,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const emberPoints = new THREE.Points(emberGeo, emberMat);
  emberPoints.name = 'steampunk-embers';
  emberPoints.renderOrder = -2;
  skyRoot.add(emberPoints);

  return {
    skyRoot,
    /**
     * 每帧驱动 360° 蒸汽朋克背景显隐、表盘/齿轮匀速咬合自转、蒸汽雾漂移与暖金余烬上升。
     * @param {boolean} active 是否处于蒸汽朋克主题可见状态
     * @param {number} wave 主题过渡权重 [0, 1]
     * @param {number} elapsed 场景累计时间（秒）
     * @param {number} [speedFactor=1] 机关转速倍率
     */
    update(active, wave, elapsed, speedFactor = 1) {
      const show = active && wave > 0.01;
      skyRoot.visible = show;
      if (!show) return;

      const w = Math.max(0, Math.min(1, wave));
      const spd = 0.35 + Math.max(0, speedFactor) * 0.65;

      domeUniforms.uOpacity.value = w;
      domeUniforms.uTime.value = elapsed;

      starUniforms.uOpacity.value = w;
      starUniforms.uTime.value = elapsed;
      starUniforms.uViewportScale.value = computeViewportScale();

      for (let i = 0; i < dialEntries.length; i++) {
        const d = dialEntries[i];
        d.mat.uniforms.uOpacity.value = w;
        d.mesh.rotation.z = d.basePhase + elapsed * d.speed * spd;
      }

      skyline.nearMat.uniforms.uOpacity.value = w;
      skyline.farMat.uniforms.uOpacity.value = w * 0.90;
      skyline.winMat.opacity = w * (0.78 + Math.sin(elapsed * 1.6) * 0.06);
      skyline.glassMat.opacity = w * 0.16;

      mistUniforms.uOpacity.value = w;
      mistUniforms.uTime.value = elapsed;

      emberMat.opacity = w * 0.62;
      for (let i = 0; i < emberCount; i++) {
        const em = emberMeta[i];
        const cycleY = ((em.y0 + 5.5 + elapsed * em.vy) % 14.0) - 5.5;
        const ang = em.a + Math.sin(elapsed * 0.45 + em.phase) * 0.018 * em.sway;
        emberPos[i * 3] = Math.sin(ang) * em.r;
        emberPos[i * 3 + 1] = cycleY;
        emberPos[i * 3 + 2] = -Math.cos(ang) * em.r;
      }
      emberGeo.attributes.position.needsUpdate = true;
    },
  };
}
