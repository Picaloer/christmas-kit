/**
 * 模块职责：可扩展的多风格场景主题注册表与分阶段过渡波次编排（纯逻辑层，无 DOM/WebGL 依赖）。
 * 设计说明（类比 Python/Go）：
 *   - SCENE_THEMES 用于注册所有场景风格，后续新增赛博朋克/糖果童话/水墨冬景等只需追加条目与对应 Layer；
 *   - computeSteampunkMorphWaves(p) 将单一归一化进度 p ∈ [0, 1] 拆解为错峰机械变形曲线，
 *     保证「氛围渐变 → 中央树腰/天体仪展开 → 地面齿轮/拱桥升起 → 建筑套件/风车切换 → 火车接管 → 空中编队升空」层次分明。
 */
import { clamp, smoothstep } from '../utils/math.js';

/** 已注册的场景风格主题清单（按展示顺序排列） */
export const SCENE_THEMES = [
  {
    id: 'papercraft',
    name: '童话纸艺圣诞',
    shortName: '童话纸艺',
    subtitle: '手作卡纸 · 羊毛毡微缩',
    accent: '#9e4a3b',
  },
  {
    id: 'steampunk',
    name: '蒸汽朋克机械奇境',
    shortName: '蒸汽朋克',
    subtitle: '黄铜齿轮 · 天体仪与飞艇',
    accent: '#c8923c',
  },
];

/**
 * 将全局过渡进度 p ∈ [0, 1] 映射为蒸汽朋克各机械波次的局部权重 [0, 1]。
 * @param {number} progress 全局过渡进度 [0, 1]（0=纯童话纸艺，1=纯蒸汽朋克）
 */
export function computeSteampunkMorphWaves(progress) {
  const p = clamp(progress, 0, 1);
  return {
    /** 天空/星夜/环境反射黄铜光影融合权重 */
    atmosphere: smoothstep(0.0, 0.45, p),
    /** 中央广场双半圆黄铜阶环 + 圣诞树齿轮灯笼腰环展开权重 */
    core: smoothstep(0.02, 0.36, p),
    /** 原纸艺五角星退场权重（1=显示，0=收起） */
    treeStarOut: 1 - smoothstep(0.1, 0.3, p),
    /** 树顶黄铜天体仪升起展开权重 */
    orrery: smoothstep(0.22, 0.56, p),
    /** 冰湖拱形古铜桁架桥平滑凝现权重 */
    bridge: smoothstep(0.16, 0.56, p),
    /** 雪边克制暗铜小齿轮权重 */
    ground: smoothstep(0.20, 0.58, p),
    /** 4 栋小屋差异化内嵌套件 + 木马外齿圈 + 原木蒸汽风车切换权重 */
    buildings: smoothstep(0.26, 0.70, p),
    /** 冬日市集 4 根原木灯柱原位替换古铜齿轮灯柱权重 */
    market: smoothstep(0.28, 0.64, p),
    /** 原纸艺小火车退场权重（1=显示，0=缩回） */
    trainPaper: 1 - smoothstep(0.42, 0.62, p),
    /** 蒸汽朋克黄铜列车接管权重（在 0.46~0.62 与纸艺车饱满交叠，配合蒸汽幕平滑交接） */
    trainSteam: smoothstep(0.46, 0.74, p),
    /** 飞艇 + 3 只热气球 + 2 只发条机械鸟错峰升空权重 */
    aerial: smoothstep(0.55, 1.0, p),
  };
}

/**
 * 返回当前过渡进度对应的中文阶段说明，供 UI 状态胶囊与无级滑块显示。
 * @param {number} progress [0, 1]
 */
export function getMorphPhaseLabel(progress) {
  const p = clamp(progress, 0, 1);
  if (p < 0.04) return '童话纸艺';
  if (p < 0.22) return '发条觉醒';
  if (p < 0.42) return '齿轮延展';
  if (p < 0.62) return '机械重构';
  if (p < 0.8) return '蒸汽接轨';
  if (p < 0.96) return '飞艇升空';
  return '蒸汽朋克';
}

/**
 * 按 ID 查询主题元数据。
 * @param {string} id
 */
export function getThemeById(id) {
  return SCENE_THEMES.find((t) => t.id === id) || SCENE_THEMES[0];
}
