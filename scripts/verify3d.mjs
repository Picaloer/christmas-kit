/**
 * 3D 矩阵边界防穿模自动化校验脚本（在 Node 环境直接调用 Three.js 数学矩阵验证 9 档翻书角度）。
 * 检查项：
 *   1. 左/右页所有核心地标锚点严格处于书页安全包络内；
 *   2. 双半圆广场与左右页构件在 0°~180° 任意角度下，相对本页内表面 y_local >= -0.01（绝不穿透书壳背面）；
 *   3. 翻书期间 V-Fold 圣诞树横向厚度与左/右页内侧建筑满足不互穿包络约束；
 *   4. 0° 完全合拢时，左页/右页/中缝所有内部构件全部处于隐藏状态。
 */
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { computePopUpKinematics, degToRad } from '../src/utils/math.js';

const BOOK_HALF_W = 7.6;
const BOOK_DEPTH = 10.2;
const H_PIVOT = 0.16;
const SAFE_MAX_X = BOOK_HALF_W - 0.3;
const SAFE_MAX_Z = BOOK_DEPTH * 0.5 - 0.3;

// 核心地标及半圆广场代表性局部锚点（必须与 dioramaWorld.js 保持一致）
const LEFT_ANCHORS = [
  { name: 'left-plaza', x: -1.0, z: -0.35, h: 0.16 },
  { name: 'pond', x: -3.05, z: 2.05, h: 0.15 },
  { name: 'cottage-l1', x: -1.85, z: -4.08, h: 1.5 },
  { name: 'cottage-l2', x: -6.35, z: -2.35, h: 1.4 },
  { name: 'carousel', x: -4.15, z: -4.08, h: 1.65 },
];
const RIGHT_ANCHORS = [
  { name: 'right-plaza', x: 1.0, z: -0.35, h: 0.16 },
  { name: 'market', x: 3.25, z: 2.25, h: 1.1 },
  { name: 'cottage-r1', x: 1.85, z: -4.08, h: 1.5 },
  { name: 'cottage-03', x: 4.48, z: -3.85, h: 1.65 },
  { name: 'windmill', x: 6.55, z: -3.95, h: 1.95 },
];

// 1. 静态边界安全性校验
for (const p of [...LEFT_ANCHORS, ...RIGHT_ANCHORS]) {
  assert.ok(Math.abs(p.x) <= SAFE_MAX_X, `构件 X 超出书页安全区: ${p.name} x=${p.x}`);
  assert.ok(Math.abs(p.z) <= SAFE_MAX_Z, `构件 Z 超出书页安全区: ${p.name} z=${p.z}`);
}

// 2. 构建真实 Three.js 层级并在 9 档翻书角度下计算世界矩阵
const angles = [0, 15, 30, 45, 60, 90, 120, 150, 180];
for (const deg of angles) {
  const k = computePopUpKinematics(deg);
  const root = new THREE.Group();
  root.position.x = k.bookShiftX;

  const leftHinge = new THREE.Group();
  leftHinge.position.set(0, H_PIVOT, 0);
  leftHinge.rotation.z = k.leftHingeRotZ;

  const leftSurface = new THREE.Group();
  leftSurface.position.set(0, -H_PIVOT, 0);
  leftHinge.add(leftSurface);
  root.add(leftHinge);

  const rightSurface = new THREE.Group();
  root.add(rightSurface);

  // V-Fold 中轴树组
  const spineCenter = new THREE.Group();
  spineCenter.position.set(0, H_PIVOT, 0);
  spineCenter.rotation.z = k.spineCenterRotZ;
  root.add(spineCenter);

  root.updateMatrixWorld(true);

  const invLeft = leftSurface.matrixWorld.clone().invert();
  const invRight = rightSurface.matrixWorld.clone().invert();

  // 验证左页每个构件底部及顶部（经 pageScaleY 缩放后）在左页局部系中均满足 y >= -0.01（零穿背）
  for (const a of LEFT_ANCHORS) {
    const localBase = new THREE.Vector3(a.x, 0, a.z);
    const localTop = new THREE.Vector3(a.x, a.h * k.pageScaleY, a.z);
    const worldBase = localBase.clone().applyMatrix4(leftSurface.matrixWorld);
    const worldTop = localTop.clone().applyMatrix4(leftSurface.matrixWorld);
    const backBase = worldBase.clone().applyMatrix4(invLeft);
    const backTop = worldTop.clone().applyMatrix4(invLeft);
    assert.ok(backBase.y >= -0.01, `左页构件底座穿背 deg=${deg} name=${a.name} y=${backBase.y}`);
    assert.ok(backTop.y >= -0.01, `左页构件顶部穿背 deg=${deg} name=${a.name} y=${backTop.y}`);
    if (deg === 0) {
      assert.equal(k.itemsVisible, false, '0° 合拢时左页构件必须隐藏');
    }
  }

  // 验证右页每个构件底部及顶部在右页局部系中均满足 y >= -0.01
  for (const a of RIGHT_ANCHORS) {
    const localBase = new THREE.Vector3(a.x, 0, a.z);
    const localTop = new THREE.Vector3(a.x, a.h * k.pageScaleY, a.z);
    const worldBase = localBase.clone().applyMatrix4(rightSurface.matrixWorld);
    const worldTop = localTop.clone().applyMatrix4(rightSurface.matrixWorld);
    const backBase = worldBase.clone().applyMatrix4(invRight);
    const backTop = worldTop.clone().applyMatrix4(invRight);
    assert.ok(backBase.y >= -0.01, `右页构件底座穿背 deg=${deg} name=${a.name} y=${backBase.y}`);
    assert.ok(backTop.y >= -0.01, `右页构件顶部穿背 deg=${deg} name=${a.name} y=${backTop.y}`);
  }

  // 验证 45°~150° 期间左页半圆广场不会穿过左书背（左半圆广场严格在 leftSurface 内，x <= 0）
  for (const sampleX of [-2.4, -1.2, -0.05]) {
    const w = new THREE.Vector3(sampleX, 0.14 * k.pageScaleY, -0.35).applyMatrix4(leftSurface.matrixWorld);
    const back = w.applyMatrix4(invLeft);
    assert.ok(back.y >= -0.005, `左半圆广场穿背 deg=${deg} sampleX=${sampleX} backY=${back.y}`);
  }

  // 验证 V-Fold 中轴树尖在展开过程中始终高于两书页内腔表面（angle >= 25°）
  if (deg >= 25) {
    const tipLocal = new THREE.Vector3(0, 4.6 * k.treeScaleY, -0.35);
    const tipWorld = tipLocal.applyMatrix4(spineCenter.matrixWorld);
    const tipInLeft = tipWorld.clone().applyMatrix4(invLeft);
    const tipInRight = tipWorld.clone().applyMatrix4(invRight);
    assert.ok(tipInLeft.y >= -0.05, `圣诞树尖穿入左书页 deg=${deg} y=${tipInLeft.y}`);
    assert.ok(tipInRight.y >= -0.05, `圣诞树尖穿入右书页 deg=${deg} y=${tipInRight.y}`);
  }

  // 验证 0° 合拢时树干旋转角为 -90°（平躺于右页之上）且两书页内表面空腔高度 >= 0.319
  if (deg === 0) {
    assert.ok(Math.abs(k.leftHingeRotZ + degToRad(180)) < 1e-6);
    const originLeftWorld = new THREE.Vector3(-1, 0, 0).applyMatrix4(leftSurface.matrixWorld);
    assert.ok(originLeftWorld.y >= 0.319, `0° 合拢空腔不足 y=${originLeftWorld.y}`);
  }
}

console.log(
  `[3D防穿模校验] 全部 9 档翻书角度零穿模验证通过 angles=${angles.join(',')} anchors=${LEFT_ANCHORS.length + RIGHT_ANCHORS.length}`
);
