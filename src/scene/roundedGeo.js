/**
 * 模块职责：统一圆角盒几何体工厂（基于 Three.js 内置 RoundedBoxGeometry）。
 * 将直角方块统一升级为带柔和倒角的纸艺/羊毛毡/木作质感构件，
 * 并自动将圆角半径钳制到最短边 0.4 倍以内，杜绝法线退化与破面。
 */
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * 创建带柔和圆角的立方体几何体。
 * @param {number} w 宽度 (X)
 * @param {number} h 高度 (Y)
 * @param {number} d 深度 (Z)
 * @param {number} [radius=0.04] 目标圆角半径
 * @param {number} [segments=2] 圆角分段数（兼顾柔和外观与移动端帧率）
 * @returns {RoundedBoxGeometry}
 */
export function rbox(w, h, d, radius = 0.04, segments = 2) {
  const maxR = Math.min(w, h, d) * 0.42;
  const safeR = Math.max(0.002, Math.min(radius, maxR));
  return new RoundedBoxGeometry(w, h, d, segments, safeR);
}
