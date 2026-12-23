/**
 * 模块职责：可扩展的多风格场景主题注册表与分阶段过渡波次编排（纯逻辑层，无 DOM/WebGL 依赖）。
 * 设计说明（类比 Python/Go）：
 *   - SCENE_THEMES 用于注册所有场景风格（papercraft / steampunk / constellation），
 *     后续新增赛博朋克/糖果童话/水墨冬景等只需追加条目与对应 Layer；
 *   - computeSteampunkMorphWaves(p) / computeConstellationMorphWaves(p) 将单一归一化进度 p ∈ [0, 1]
 *     拆解为错峰过渡曲线，保证每个地标按清晰波次切换且火车交接无空窗断档。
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
  {
    id: 'constellation',
    name: '星空星座奇境',
    shortName: '星空星座',
    subtitle: '星轨天盘 · 天文小屋与银河列车',
    accent: '#5a78c8',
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
    /** 360° 维多利亚黄昏天幕、巨型时钟齿轮与远景城市天际线显现权重 */
    sky: smoothstep(0.24, 0.86, p),
  };
}

/**
 * 将全局过渡进度 p ∈ [0, 1] 映射为星空星座各星象波次的局部权重 [0, 1]。
 * @param {number} progress [0, 1]（0=纯童话纸艺，1=纯星空星座）
 */
export function computeConstellationMorphWaves(progress) {
  const p = clamp(progress, 0, 1);
  return {
    /** 午夜靛蓝星夜与书封深蓝烫金过渡权重 */
    atmosphere: smoothstep(0.0, 0.45, p),
    /** 十二宫星盘底座半环与绕树螺旋金带展开权重 */
    core: smoothstep(0.04, 0.38, p),
    /** 原纸艺五角星退场权重 */
    treeStarOut: 1 - smoothstep(0.12, 0.32, p),
    /** 树顶八芒金星与倾斜星轨环展开权重 */
    topper: smoothstep(0.22, 0.56, p),
    /** 冰湖冰下发光星图显现权重 */
    pond: smoothstep(0.16, 0.54, p),
    /** 天文台小屋穹顶、木马星穹顶棚、星辰飞马与天文台风车切换权重 */
    buildings: smoothstep(0.26, 0.70, p),
    /** 冬日市集 4 根原木灯柱原位替换星辉灯柱权重 */
    market: smoothstep(0.28, 0.64, p),
    /** 原纸艺列车退场权重 */
    trainPaper: 1 - smoothstep(0.42, 0.62, p),
    /** 午夜蓝星辰列车接管权重（与纸艺车饱满交叠无断档） */
    trainZodiac: smoothstep(0.46, 0.74, p),
    /** 远景银河星云、星座连线与流星雨显现权重 */
    sky: smoothstep(0.40, 0.96, p),
  };
}

/**
 * 返回当前过渡进度对应的中文阶段说明，供 UI 状态胶囊与无级滑块显示。
 * @param {number} progress [0, 1]
 * @param {string} [themeId='steampunk'] 当前非纸艺风格主题 ID
 */
export function getMorphPhaseLabel(progress, themeId = 'steampunk') {
  const p = clamp(progress, 0, 1);
  if (p < 0.04) return '童话纸艺';
  if (themeId === 'constellation') {
    if (p < 0.22) return '星盘初启';
    if (p < 0.42) return '星轨缠绕';
    if (p < 0.62) return '天文落成';
    if (p < 0.80) return '星辰接轨';
    if (p < 0.96) return '银河降临';
    return '星空星座';
  }
  if (p < 0.22) return '发条觉醒';
  if (p < 0.42) return '齿轮延展';
  if (p < 0.62) return '机械重构';
  if (p < 0.80) return '蒸汽接轨';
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
