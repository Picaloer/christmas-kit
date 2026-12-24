/**
 * 模块职责：可扩展的多风格场景主题注册表与分阶段过渡波次编排（纯逻辑层，无 DOM/WebGL 依赖）。
 * 设计说明（类比 Python/Go）：
 *   - SCENE_THEMES 注册全部 5 套场景风格：
 *       papercraft（童话纸艺）/ steampunk（蒸汽朋克）/ constellation（星空星座）/
 *       candyland（糖果姜饼）/ inkwinter（水墨雪韵）；
 *   - compute*MorphWaves(p) 将单一归一化进度 p ∈ [0, 1] 拆解为错峰过渡曲线，
 *     保证每个地标按清晰波次切换且火车交接无空窗断档。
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
  {
    id: 'candyland',
    name: '糖果姜饼仙境',
    shortName: '糖果姜饼',
    subtitle: '焦糖姜饼 · 拐杖糖与马卡龙气球',
    accent: '#c85076',
  },
  {
    id: 'inkwinter',
    name: '水墨雪韵冬景',
    shortName: '水墨雪韵',
    subtitle: '宣纸青绿 · 朱砂飞檐与孔明灯',
    accent: '#b4322a',
  },
  {
    id: 'aurora',
    name: '北欧极光水晶冰宫',
    shortName: '极光冰宫',
    subtitle: '冰晶雪花 · 拉丝铂银与北极极光',
    accent: '#4da8c9',
  },
];

/** 非纸艺风格主题 ID 列表（均通过独立 Layer 从纸艺基座平滑变形） */
export const STYLE_THEME_IDS = ['steampunk', 'constellation', 'candyland', 'inkwinter', 'aurora'];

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
    atmosphere: smoothstep(0.0, 0.45, p),
    core: smoothstep(0.04, 0.38, p),
    treeStarOut: 1 - smoothstep(0.12, 0.32, p),
    topper: smoothstep(0.22, 0.56, p),
    pond: smoothstep(0.16, 0.54, p),
    buildings: smoothstep(0.26, 0.70, p),
    market: smoothstep(0.28, 0.64, p),
    trainPaper: 1 - smoothstep(0.42, 0.62, p),
    trainZodiac: smoothstep(0.46, 0.74, p),
    sky: smoothstep(0.40, 0.96, p),
  };
}

/**
 * 将全局过渡进度 p ∈ [0, 1] 映射为糖果姜饼仙境各甜点波次的局部权重 [0, 1]。
 * @param {number} progress [0, 1]（0=纯童话纸艺，1=纯糖果姜饼）
 */
export function computeCandylandMorphWaves(progress) {
  const p = clamp(progress, 0, 1);
  return {
    /** 草莓棉花糖暖光与书封焦糖莓色融合权重 */
    atmosphere: smoothstep(0.0, 0.45, p),
    /** 薄荷旋转底座半环与拐杖糖螺旋丝带展开权重 */
    core: smoothstep(0.04, 0.38, p),
    /** 原纸艺五角星退场权重 */
    treeStarOut: 1 - smoothstep(0.12, 0.32, p),
    /** 树顶漩涡棒棒糖星冠展开权重 */
    topper: smoothstep(0.22, 0.56, p),
    /** 冰湖薄荷热可可漩涡纹显现权重 */
    pond: smoothstep(0.16, 0.54, p),
    /** 姜饼小屋、马卡龙木马、姜饼人守卫与威化风车切换权重 */
    buildings: smoothstep(0.26, 0.70, p),
    /** 冬日市集 4 根原木灯柱原位替换拐杖糖灯柱权重 */
    market: smoothstep(0.28, 0.64, p),
    /** 原纸艺列车退场权重 */
    trainPaper: 1 - smoothstep(0.42, 0.62, p),
    /** 薄荷姜饼糖果专列接管权重（与纸艺车饱满交叠无断档） */
    trainCandy: smoothstep(0.46, 0.74, p),
    /** 三只高空糖霜马卡龙热气球升空权重 */
    aerial: smoothstep(0.52, 0.98, p),
    /** 360° 棉花糖天空、甜点城堡与棒棒糖远景显现权重 */
    sky: smoothstep(0.28, 0.90, p),
  };
}

/**
 * 将全局过渡进度 p ∈ [0, 1] 映射为水墨雪韵冬景各画卷波次的局部权重 [0, 1]。
 * @param {number} progress [0, 1]（0=纯童话纸艺，1=纯水墨雪韵）
 */
export function computeInkwinterMorphWaves(progress) {
  const p = clamp(progress, 0, 1);
  return {
    /** 宣纸青绿光影与墨青书封过渡权重 */
    atmosphere: smoothstep(0.0, 0.45, p),
    /** 青瓷八卦底座半环与朱砂鎏金祥云丝带展开权重 */
    core: smoothstep(0.04, 0.38, p),
    /** 原纸艺五角星退场权重 */
    treeStarOut: 1 - smoothstep(0.12, 0.32, p),
    /** 树顶六角御制宫灯与玉环展开权重 */
    topper: smoothstep(0.22, 0.56, p),
    /** 冰湖水墨波纹与双尾锦鲤显现权重 */
    pond: smoothstep(0.16, 0.54, p),
    /** 东方亭阁小屋、八角飞檐木马、丹顶仙鹤与宝塔风车切换权重 */
    buildings: smoothstep(0.26, 0.70, p),
    /** 冬日市集 4 根原木灯柱原位替换朱砂宫灯柱权重 */
    market: smoothstep(0.28, 0.64, p),
    /** 原纸艺列车退场权重 */
    trainPaper: 1 - smoothstep(0.42, 0.62, p),
    /** 朱砂飞檐瑞雪专列接管权重 */
    trainInk: smoothstep(0.46, 0.74, p),
    /** 三盏高空立体孔明灯升浮权重 */
    aerial: smoothstep(0.52, 0.98, p),
    /** 360° 千里江山水墨远山、流云与祈福孔明灯海显现权重 */
    sky: smoothstep(0.28, 0.90, p),
  };
}

/**
 * 将全局过渡进度 p ∈ [0, 1] 映射为北欧极光水晶冰宫各冰晶波次的局部权重 [0, 1]。
 * @param {number} progress [0, 1]（0=纯童话纸艺，1=纯北欧极光冰宫）
 */
export function computeAuroraMorphWaves(progress) {
  const p = clamp(progress, 0, 1);
  return {
    /** 北极冷月冰蓝光影与霜蓝书封融合权重 */
    atmosphere: smoothstep(0.0, 0.45, p),
    /** 八角冰晶雪花底座与垂坠银珠水晶树饰展开权重 */
    core: smoothstep(0.04, 0.38, p),
    /** 原纸艺五角星退场权重 */
    treeStarOut: 1 - smoothstep(0.12, 0.32, p),
    /** 树顶八角水晶雪花星与极光微晶环展开权重 */
    topper: smoothstep(0.22, 0.56, p),
    /** 冰湖雕花水晶拱门与冰面极光雪花光纹显现权重 */
    pond: smoothstep(0.16, 0.54, p),
    /** 冰棱垂檐小屋、水晶条纹木马与切面水晶风车切换权重 */
    buildings: smoothstep(0.26, 0.70, p),
    /** 冬日市集 4 根原木灯柱原位替换拉丝银水晶街灯权重 */
    market: smoothstep(0.28, 0.64, p),
    /** 原纸艺列车退场权重 */
    trainPaper: 1 - smoothstep(0.42, 0.62, p),
    /** 极地铂银水晶特快接管权重 */
    trainAurora: smoothstep(0.46, 0.74, p),
    /** 360° 动态极光光幕与北欧峡湾雪山显现权重 */
    sky: smoothstep(0.26, 0.90, p),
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
  if (themeId === 'candyland') {
    if (p < 0.22) return '糖霜初凝';
    if (p < 0.42) return '彩糖缠树';
    if (p < 0.62) return '姜饼落成';
    if (p < 0.80) return '甜点发车';
    if (p < 0.96) return '气球升空';
    return '糖果姜饼';
  }
  if (themeId === 'inkwinter') {
    if (p < 0.22) return '铺纸研墨';
    if (p < 0.42) return '祥云绕松';
    if (p < 0.62) return '飞檐亭起';
    if (p < 0.80) return '朱砂瑞车';
    if (p < 0.96) return '明灯入画';
    return '水墨雪韵';
  }
  if (themeId === 'aurora') {
    if (p < 0.22) return '冰霜初凝';
    if (p < 0.42) return '银珠垂晶';
    if (p < 0.62) return '冰宫落成';
    if (p < 0.80) return '极地银车';
    if (p < 0.96) return '极光降临';
    return '极光冰宫';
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
