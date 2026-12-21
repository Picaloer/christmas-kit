/**
 * 模块职责：通用数学插值、折纸铰链缓动曲线与角度映射函数（纯逻辑层，无 DOM/WebGL 依赖）。
 * 类比 Python/Go：相当于 mathutil 包，可在 Node 中直接进行断言自检。
 */

/**
 * 将数值钳制在 [min, max] 区间内。
 * @param {number} v 输入值
 * @param {number} min 下界
 * @param {number} max 上界
 * @returns {number}
 */
export function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/**
 * 线性插值：t=0 返回 a，t=1 返回 b。
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * 将输入值从 [inMin, inMax] 归一化映射到 [0, 1]，并自动钳制越界值。
 */
export function invLerp(inMin, inMax, v) {
  if (inMax === inMin) return 0;
  return clamp((v - inMin) / (inMax - inMin), 0, 1);
}

/**
 * 三次 Hermite 平滑阶跃函数：在区间两端导数为 0，视觉上比线性过渡更柔和自然。
 */
export function smoothstep(edge0, edge1, x) {
  const t = invLerp(edge0, edge1, x);
  return t * t * (3 - 2 * t);
}

/**
 * 三次缓出函数：起动快、落位轻柔，适合镜头聚焦与弹窗飞入。
 */
export function easeOutCubic(t) {
  const u = 1 - clamp(t, 0, 1);
  return 1 - u * u * u;
}

/**
 * 三次缓入缓出函数：适合纸艺漫游运镜与昼夜过渡。
 */
export function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * 轻微回弹缓出函数（对应设计图 Sheet [05/10] 折纸弹簧铰链弹出质感）。
 * s 控制回弹幅度，越小越克制，避免卡纸显得像橡皮泥。
 */
export function easeOutBackPaper(t, s = 1.12) {
  const x = clamp(t, 0, 1);
  const c3 = s + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
}

/**
 * 角度转弧度。
 */
export function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * 弧度转角度。
 */
export function radToDeg(rad) {
  return (rad * 180) / Math.PI;
}

/**
 * 计算立体书当前开合角（0°~180°）对应的阶段描述（Sheet [05/10]）。
 * @param {number} angleDeg 书本开合角度 [0, 180]
 * @returns {{ key: string, label: string, description: string }}
 */
export function getBookPhase(angleDeg) {
  if (angleDeg < 18) {
    return { key: 'closed', label: '0° 合拢', description: '精装书合拢收纳' };
  }
  if (angleDeg < 50) {
    return { key: 'opening', label: '30° 初启', description: '书页掀开折痕拉伸' };
  }
  if (angleDeg < 85) {
    return { key: 'terrain', label: '60° 地形升起', description: '雪丘与冰湖弹出' };
  }
  if (angleDeg < 155) {
    return { key: 'elevate', label: '90° 建筑立起', description: '木屋与圣诞树舒展' };
  }
  return { key: 'open', label: '180° 完全展开', description: '立体纸艺微缩世界就绪' };
}

/**
 * 将连续小时数（6.0 ~ 24.0）格式化为 HH:MM 字符串（如 17.25 -> "17:15"）。
 * @param {number} hour 小时数 [6, 24]
 * @returns {string}
 */
export function formatHour(hour) {
  const clamped = clamp(hour, 6, 24);
  const totalMinutes = Math.round(clamped * 60);
  const hh = Math.floor(totalMinutes / 60);
  const mm = totalMinutes % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/**
 * 根据时间线小时数返回当前昼夜阶段中文名与英文标识（Sheet [08/10]）。
 * @param {number} hour [6, 24]
 * @returns {{ key: 'morning'|'day'|'twilight'|'night', label: string, colorTempK: number }}
 */
export function getDayPhase(hour) {
  if (hour < 10.5) {
    return { key: 'morning', label: '清晨', colorTempK: 3900 };
  }
  if (hour < 15.8) {
    return { key: 'day', label: '午后', colorTempK: 6200 };
  }
  if (hour < 18.8) {
    return { key: 'twilight', label: '黄昏', colorTempK: 2800 };
  }
  return { key: 'night', label: '雪夜', colorTempK: 9200 };
}

/**
 * 确定性伪随机数生成器（Mulberry32），确保每次刷新微缩景观布局与纹理一致可复现。
 * 类比 Python 的 random.Random(seed)。
 * @param {number} seed 整数种子
 * @returns {() => number} 返回 [0, 1) 浮点数的闭包
 */
export function createSeededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 滑冰小人优雅花样波浪椭圆轨迹（相位错开且无自交点，数学上保证三者永不碰撞）。
 * @param {number} phase 相位弧度
 * @param {number} rx X 轴半径
 * @param {number} rz Z 轴半径
 * @returns {{ x: number, z: number, heading: number, roll: number }}
 */
export function sampleSkaterPose(phase, rx, rz) {
  const wobble = 1 + 0.14 * Math.sin(phase * 2);
  const dwobble = 0.28 * Math.cos(phase * 2);
  const ddwobble = -0.56 * Math.sin(phase * 2);

  const cosP = Math.cos(phase);
  const sinP = Math.sin(phase);

  const x = sinP * rx * wobble;
  const z = cosP * rz * wobble;

  // 对参数求解析导数以得到切线朝向，避免相邻帧差分抖动
  const dx = rx * (cosP * wobble + sinP * dwobble);
  const dz = rz * (-sinP * wobble + cosP * dwobble);
  const heading = Math.atan2(dx, dz);

  // 用二阶导数近似曲率，使小人在转弯处自然向圆心倾斜
  const ddx = rx * (-sinP * wobble + 2 * cosP * dwobble + sinP * ddwobble);
  const ddz = rz * (-cosP * wobble - 2 * sinP * dwobble + cosP * ddwobble);
  const cross = dx * ddz - dz * ddx;
  const speedSq = dx * dx + dz * dz + 1e-4;
  const roll = clamp((cross / Math.pow(speedSq, 1.5)) * 0.16, -0.26, 0.26);
  return { x, z, heading, roll };
}

/**
 * 立体书双页随动铰链与 V-Fold 角平分线运动学求解器（纯逻辑函数，供场景与自检脚本共用）。
 * @param {number} angleDeg 立体书开合角 [0, 180]
 * @returns {{
 *   leftHingeRotZ: number,
 *   spineCenterRotZ: number,
 *   bookShiftX: number,
 *   pageScaleY: number,
 *   treeScaleX: number,
 *   treeScaleY: number,
 *   itemsVisible: boolean,
 *   cavityHeight: number
 * }}
 */
export function computePopUpKinematics(angleDeg) {
  const a = clamp(angleDeg, 0, 180);
  const openRad = degToRad(180 - a);
  const leftHingeRotZ = -openRad;
  // V-Fold 中央角平分线：90° 时恰好 -45°，180° 时垂直 0°
  const spineCenterRotZ = -openRad * 0.5;
  // 0° 合拢时右页居中（左移半页宽 3.8），180° 展开时回到原点 0
  const bookShiftX = lerp(-3.8, 0, smoothstep(0, 175, a));
  // 书页内建筑/地形随合拢压扁贴页收纳（始终 >= 0，绝不穿透书壳背面）
  const pageScaleY = lerp(0.02, 1.0, smoothstep(22, 128, a));
  // 中央圣诞树手风琴横向压缩至薄纸片，纵向略缩确保完全容纳在书页半宽以内
  const treeScaleX = lerp(0.02, 1.0, smoothstep(24, 152, a));
  const treeScaleY = lerp(0.76, 1.0, smoothstep(24, 145, a));
  const itemsVisible = a > 16;
  const cavityHeight = 0.32;
  return {
    leftHingeRotZ,
    spineCenterRotZ,
    bookShiftX,
    pageScaleY,
    treeScaleX,
    treeScaleY,
    itemsVisible,
    cavityHeight,
  };
}
