<div align="center">

# 🎄 Christmas Kit · 纸境六章 3D 交互立体书

**基于 Three.js + Blender 资产管线打造的六大主题 360° 沉浸式微缩圣诞立体书**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2d6a4f?style=for-the-badge)](https://picaloer.github.io/christmas-kit/)
[![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![Blender Cycles](https://img.shields.io/badge/Blender-5.2%20LTS%20%2B%20Cycles-EA7600?style=for-the-badge&logo=blender)](https://www.blender.org/)
[![GLB Meshopt + KTX2](https://img.shields.io/badge/Assets-Meshopt%20%2B%20KTX2-3b82f6?style=for-the-badge)](#性能与工程化)

<br />

![六大主题总览预览](./docs/previews/hero_six_themes.jpg)

</div>

---

## ✨ 六大主题预览（Blender Cycles 渲染）

同一本展开于**无护栏圆形胡桃木云海手作桌**上的精装立体书，可按分阶段波次无缝变形为六套风格迥异的 360° 沉浸式世界：

| 童话纸艺圣诞 (`papercraft`) | 蒸汽朋克机械奇境 (`steampunk`) |
| :---: | :---: |
| ![童话纸艺圣诞](./docs/previews/01_papercraft.jpg)<br/>北欧折纸雪山灯箱、剪纸弦月、手风琴羊毛毡圣诞树与红绿蒸汽小火车 | ![蒸汽朋克机械奇境](./docs/previews/02_steampunk.jpg)<br/>黄铜齿轮天体仪、巨型罗马星盘钟轮、飞艇热气球编队与维多利亚大本钟 |

| 星空星座奇境 (`constellation`) | 糖果姜饼仙境 (`candyland`) |
| :---: | :---: |
| ![星空星座奇境](./docs/previews/03_constellation.jpg)<br/>五色水彩银河、烫金狮子座 ♌ / 天秤座 ♎、流星、冰下星图与午夜蓝专列 | ![糖果姜饼仙境](./docs/previews/04_candyland.jpg)<br/>五色扁圆马卡龙热气球、姜饼胡桃夹子守卫、拐杖糖列车与暮霞姜饼城堡 |

| 水墨雪韵冬景 (`inkwinter`) | 北欧极光水晶冰宫 (`aurora`) |
| :---: | :---: |
| ![水墨雪韵冬景](./docs/previews/05_inkwinter.jpg)<br/>三层宋画青黛山水、暖金满月、琉璃飞檐古建、宫灯圣诞树、丹顶鹤与冰下锦鲤 | ![北欧极光水晶冰宫](./docs/previews/06_aurora.jpg)<br/>全村半透明冰晶雕塑化、雕花水晶拱门、拉丝铂银特快与翡翠紫罗兰极光峡湾 |

<details>
<summary>📸 更多 Blender Cycles 视角（反向星穹俯瞰 / 北欧极光水晶特写）</summary>

<br />

| 星空星座 · 北向星穹俯瞰 | 北欧极光 · 水晶拱门与铂银特快特写 |
| :---: | :---: |
| ![星空反向星穹](./docs/previews/07_constellation_cosmos.jpg) | ![极光水晶特写](./docs/previews/08_aurora_crystal_macro.jpg) |

</details>

---

## 🎯 核心特性

- **六主题无闪回波次变形**：由 `themeRegistry.js` 编排错峰变形曲线，树冠、屋顶瓦片、木马华盖、市集灯柱、风车、列车与 360° 天穹直接 `A → B` 交叉过渡，无双屋顶/双伞顶穿模，无中途闪回。
- **极简沉浸交互界面**：全屏 3D 视口配顶部六主题切换胶囊 + 底部极薄悬浮条，支持：
  - **连续昼夜时间轴（06:00–24:00）**：清晨 / 午后 / 黄昏 / 雪夜实时联动天空、云海雾色、阴影方向与窗灯自发光。
  - **360° 自动环绕与调速**：配合径向羽化圆形胡桃木云海桌，任意角度环绕零切边穿帮。
  - **直接点击 3D 地标触发机关与音效**：圣诞树八音盒、蒸汽火车双音汽笛加速、03 号暖心小屋掀盖窥见壁炉、冬日市集村民欢呼、冰湖花样旋转、旋转木马与风车华尔兹加速。
  - **Web Audio 程序化空间音效**：无需外部音频文件即可体验八音盒、汽笛、风雪与机关反馈。
- **性能与工程化**：
  - 全量 GLB 经 **Meshopt 几何压缩 + KTX2 UASTC 纹理压缩**，非首屏主题按需懒加载（首屏体积直降约 80%）。
  - 静态程序化零件合批与自适应 GPU 画质分级，兼顾桌面端与移动端 Retina 锐利渲染。
  - 内置 `clipping-regression` / `selftest` / `verify3d` 自动化防穿模回归校验。
- **Blender Cycles 离线电影渲染管线**：提供 `blender/build_backdrop_textures.py` 与 `blender/render_showcase_film.py`，支持在 Blender 5.2 LTS + Cycles (OptiX) 中 1:1 复刻全部六主题与 360° 世界背景，一键输出 2K 静帧壁纸或 36 秒单一不重复长镜头视频。

---

## 🚀 快速开始

### 1. 本地运行交互式 3D 网页

```bash
# 安装依赖
npm install

# 打包前端资源到 dist/
npm run build

# 启动本地静态服务（打开输出地址即可浏览）
npm run serve
```

### 2. 运行自动化自检与防穿模回归

```bash
npm run check
# 单独运行穿模回归测试
npm run test:clipping
```

### 3. Blender Cycles 离线 2K 出图（可选）

需本地安装 **Blender 5.2 LTS** 与带 `numpy` / `Pillow` 的 Python 环境：

```bash
# 1. 生成全部 6 主题 360° 高精世界背景贴图
python blender/build_backdrop_textures.py

# 2. 渲染全部 8 张 2K (2560x1440 @ 64spp) 高清静帧至 blender/renders/stills_2k/
blender --background --python blender/render_showcase_film.py -- --stills-2k
```

---

## 📁 项目结构

```text
christmas-kit/
├── index.html                  # 单页入口（可直接部署至 GitHub Pages）
├── dist/                       # esbuild 打包产物（app.bundle.js / styles.css）
├── assets/models/              # Meshopt + KTX2 压缩后的六主题 GLB 模型资产
├── docs/previews/              # README 展示预览图（Blender Cycles 渲染）
├── src/
│   ├── main.js                 # 应用主循环、懒加载、画质分级与相机控制
│   ├── audio/soundscape.js     # Web Audio 程序化空间音效
│   ├── ui/                     # 极简沉浸式 UI 控制器与图标
│   └── scene/
│       ├── bookAndDesk.js      # 圆形云海胡桃木桌与 V-Fold 立体书铰链外壳
│       ├── dioramaWorld.js     # 六主题统一仲裁、地形与动态构件编排
│       ├── themeRegistry.js    # 六大主题注册表与错峰变形波次函数
│       ├── lightingAndTime.js  # 连续昼夜时间轴与多主题光影色温插值
│       ├── *Layer.js           # 蒸汽朋克 / 星空 / 糖果 / 水墨 / 极光变形层
│       └── *Backdrop.js        # 六套纯程序化 360° 世界背景着色器与远景
├── blender/                    # Blender 建模脚本、360° 贴图生成器与 Cycles 渲染管线
└── scripts/                    # 构建、GLB 压缩、本地服务与 3D 穿模回归测试脚本
```
