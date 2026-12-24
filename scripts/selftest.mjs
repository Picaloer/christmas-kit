/**
 * 离线自检脚本：验证纯数学曲线、昼夜时间线、立体书阶段映射与地标元数据完整性。
 */
import assert from 'node:assert/strict';
import {
  clamp,
  lerp,
  smoothstep,
  easeOutBackPaper,
  getBookPhase,
  getDayPhase,
  formatHour,
  sampleSkaterPose,
  computePopUpKinematics,
} from '../src/utils/math.js';
import { LANDMARKS, EXPLODED_LAYERS, getLandmarkIllustration } from '../src/data/landmarks.js';
import {
  SCENE_THEMES,
  computeSteampunkMorphWaves,
  computeConstellationMorphWaves,
  computeCandylandMorphWaves,
  computeInkwinterMorphWaves,
  computeAuroraMorphWaves,
  getMorphPhaseLabel,
} from '../src/scene/themeRegistry.js';

// 数学基础与边界测试
assert.equal(clamp(-5, 0, 10), 0);
assert.equal(clamp(12, 0, 10), 10);
assert.equal(lerp(10, 20, 0.5), 15);
assert.equal(smoothstep(0, 1, 0), 0);
assert.equal(smoothstep(0, 1, 1), 1);
assert.ok(easeOutBackPaper(0.8) > 0.99, '折纸回弹曲线应接近或轻微越过目标值');

// 立体书阶段映射
assert.equal(getBookPhase(0).key, 'closed');
assert.equal(getBookPhase(30).key, 'opening');
assert.equal(getBookPhase(60).key, 'terrain');
assert.equal(getBookPhase(110).key, 'elevate');
assert.equal(getBookPhase(180).key, 'open');

// 昼夜时间格式化
assert.equal(formatHour(6), '06:00');
assert.equal(formatHour(17.25), '17:15');
assert.equal(formatHour(24), '24:00');
assert.equal(getDayPhase(7.5).key, 'morning');
assert.equal(getDayPhase(13.5).key, 'day');
assert.equal(getDayPhase(17.2).key, 'twilight');
assert.equal(getDayPhase(21.5).key, 'night');

// 滑冰小人无碰撞安全距测试（采样 200 个时刻）
const phases = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
let minPairDist = Infinity;
for (let i = 0; i < 200; i++) {
  const t = (i / 200) * Math.PI * 2;
  const pts = phases.map((p) => sampleSkaterPose(t + p, 1.45, 1.05));
  for (let a = 0; a < pts.length; a++) {
    for (let b = a + 1; b < pts.length; b++) {
      const dx = pts[a].x - pts[b].x;
      const dz = pts[a].z - pts[b].z;
      minPairDist = Math.min(minPairDist, Math.hypot(dx, dz));
    }
  }
}
assert.ok(minPairDist > 0.6, `滑冰小人最近距离过近，有碰撞风险: ${minPairDist.toFixed(3)}`);

// 地标与插画数据完整性测试
assert.equal(LANDMARKS.length, 6, '应包含 6 个核心交互地标');
assert.equal(EXPLODED_LAYERS.length, 6, '应包含 6 个分层爆炸结构层');
for (const lm of LANDMARKS) {
  assert.ok(lm.id && lm.name && lm.story && lm.actionLabel, `地标字段缺失: ${lm.id}`);
  assert.equal(lm.hotspotPos.length, 3);
  assert.equal(lm.cameraPos.length, 3);
  const svg = getLandmarkIllustration(lm.id);
  assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), `SVG 插画无效: ${lm.id}`);
}

// 立体书全角度零穿模包络断言（0° / 15° / 30° / 55° / 90° / 135° / 180°）
const testAngles = [0, 15, 30, 55, 90, 135, 180];
for (const deg of testAngles) {
  const k = computePopUpKinematics(deg);
  assert.ok(k.pageScaleY >= 0.01 && k.pageScaleY <= 1.001, `pageScaleY 越界 angle=${deg}`);
  assert.ok(k.treeScaleX >= 0.01 && k.treeScaleX <= 1.001, `treeScaleX 越界 angle=${deg}`);
  assert.ok(k.leftHingeRotZ <= 0.001 && k.leftHingeRotZ >= -Math.PI - 0.001, `leftHingeRotZ 越界 angle=${deg}`);
  // V-Fold 中央角平分线必须严格等于左页旋转角的一半
  assert.ok(Math.abs(k.spineCenterRotZ - k.leftHingeRotZ * 0.5) < 1e-6, `角平分线失配 angle=${deg}`);
}
assert.equal(computePopUpKinematics(0).itemsVisible, false, '0° 合拢时所有内部构件必须隐藏避免穿模');
assert.ok(Math.abs(computePopUpKinematics(90).spineCenterRotZ + Math.PI / 4) < 1e-6, '90° 时圣诞树须倾斜 -45°');
assert.ok(Math.abs(computePopUpKinematics(180).leftHingeRotZ) < 1e-6, '180° 时左页须完全平铺');

// 场景风格主题注册与 6 主题过渡波次断言
assert.ok(SCENE_THEMES.length >= 6, '至少应注册童话纸艺、蒸汽朋克、星空星座、糖果姜饼、水墨雪韵与极光冰宫 6 套主题');
assert.ok(
  SCENE_THEMES.some((t) => t.id === 'papercraft') &&
    SCENE_THEMES.some((t) => t.id === 'steampunk') &&
    SCENE_THEMES.some((t) => t.id === 'constellation') &&
    SCENE_THEMES.some((t) => t.id === 'candyland') &&
    SCENE_THEMES.some((t) => t.id === 'inkwinter') &&
    SCENE_THEMES.some((t) => t.id === 'aurora')
);
const aur0 = computeAuroraMorphWaves(0);
const aurMid = computeAuroraMorphWaves(0.54);
const aur1 = computeAuroraMorphWaves(1);
assert.equal(aur0.core, 0, 'p=0 时极光冰宫核心权重必须为 0');
assert.equal(aur1.core, 1, 'p=1 时极光冰宫核心权重必须为 1');
assert.equal(aur1.topper, 1, 'p=1 时八角水晶雪花顶星必须完全展开');
assert.equal(aur1.pond, 1, 'p=1 时冰湖雕花水晶拱门必须完全显现');
assert.equal(aur1.trainAurora, 1, 'p=1 时极地铂银特快必须完全接管');
assert.ok(aurMid.trainPaper + aurMid.trainAurora > 0.35, '极光列车交接期应保持可见衔接无断档');
assert.equal(getMorphPhaseLabel(1, 'aurora'), '极光冰宫');
const c0 = computeCandylandMorphWaves(0);
const cMid = computeCandylandMorphWaves(0.54);
const c1 = computeCandylandMorphWaves(1);
assert.equal(c0.core, 0, 'p=0 时糖果姜饼核心权重必须为 0');
assert.equal(c1.core, 1, 'p=1 时糖果姜饼核心权重必须为 1');
assert.equal(c1.topper, 1, 'p=1 时棒棒糖星冠必须完全展开');
assert.equal(c1.aerial, 1, 'p=1 时糖霜热气球必须完全升空');
assert.equal(c1.trainCandy, 1, 'p=1 时糖果专列必须完全接管');
assert.ok(cMid.trainPaper + cMid.trainCandy > 0.35, '糖果列车交接期应保持可见衔接无断档');
assert.equal(getMorphPhaseLabel(1, 'candyland'), '糖果姜饼');

const ink0 = computeInkwinterMorphWaves(0);
const inkMid = computeInkwinterMorphWaves(0.54);
const ink1 = computeInkwinterMorphWaves(1);
assert.equal(ink0.core, 0, 'p=0 时水墨雪韵核心权重必须为 0');
assert.equal(ink1.core, 1, 'p=1 时水墨雪韵核心权重必须为 1');
assert.equal(ink1.topper, 1, 'p=1 时六角宫灯树冠必须完全展开');
assert.equal(ink1.aerial, 1, 'p=1 时立体孔明灯必须完全升浮');
assert.equal(ink1.trainInk, 1, 'p=1 时朱砂飞檐专列必须完全接管');
assert.ok(inkMid.trainPaper + inkMid.trainInk > 0.35, '水墨列车交接期应保持可见衔接无断档');
assert.equal(getMorphPhaseLabel(1, 'inkwinter'), '水墨雪韵');
const z0 = computeConstellationMorphWaves(0);
const zMid = computeConstellationMorphWaves(0.54);
const z1 = computeConstellationMorphWaves(1);
assert.equal(z0.core, 0, 'p=0 时星座核心权重必须为 0');
assert.equal(z1.core, 1, 'p=1 时星座核心权重必须为 1');
assert.equal(z1.topper, 1, 'p=1 时树顶星芒必须完全展开');
assert.equal(z1.sky, 1, 'p=1 时星空星座画廊必须完全显现');
assert.equal(z1.trainZodiac, 1, 'p=1 时星辰列车必须完全接管');
assert.ok(zMid.trainPaper + zMid.trainZodiac > 0.35, '星辰列车交接期应保持可见衔接无断档');
assert.equal(getMorphPhaseLabel(1, 'constellation'), '星空星座');
const w0 = computeSteampunkMorphWaves(0);
const wMid = computeSteampunkMorphWaves(0.54);
const w1 = computeSteampunkMorphWaves(1);
assert.equal(w0.core, 0, 'p=0 时蒸汽朋克核心权重必须为 0');
assert.equal(w0.trainPaper, 1, 'p=0 时纸艺列车必须完全显示');
assert.equal(w0.trainSteam, 0, 'p=0 时蒸汽列车必须完全隐藏');
assert.equal(w1.core, 1, 'p=1 时蒸汽朋克核心权重必须为 1');
assert.equal(w1.orrery, 1, 'p=1 时树顶天体仪必须完全展开');
assert.equal(w1.aerial, 1, 'p=1 时空中编队必须完全展开');
assert.equal(w1.trainPaper, 0, 'p=1 时纸艺列车必须完全退场');
assert.equal(w1.trainSteam, 1, 'p=1 时蒸汽列车必须完全接管');
assert.ok(wMid.trainPaper + wMid.trainSteam > 0.35, '列车交接期应保持可见衔接无空窗断档');
assert.equal(getMorphPhaseLabel(0), '童话纸艺');
assert.equal(getMorphPhaseLabel(1), '蒸汽朋克');

let prevCore = 0;
let prevAerial = 0;
for (let i = 0; i <= 20; i++) {
  const w = computeSteampunkMorphWaves(i / 20);
  assert.ok(w.core >= prevCore - 1e-9, 'core 波次必须单调非递减');
  assert.ok(w.aerial >= prevAerial - 1e-9, 'aerial 波次必须单调非递减');
  prevCore = w.core;
  prevAerial = w.aerial;
}

console.log(
  `[自检脚本] 全部断言通过 landmarks=${LANDMARKS.length} layers=${EXPLODED_LAYERS.length} themes=${SCENE_THEMES.length} minSkaterDist=${minPairDist.toFixed(2)} foldAnglesChecked=${testAngles.length}`
);
