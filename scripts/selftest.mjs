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

console.log(
  `[自检脚本] 全部断言通过 landmarks=${LANDMARKS.length} layers=${EXPLODED_LAYERS.length} minSkaterDist=${minPairDist.toFixed(2)} foldAnglesChecked=${testAngles.length}`
);
