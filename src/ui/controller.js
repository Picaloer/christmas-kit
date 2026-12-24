/**
 * 模块职责：构建并双向绑定全部 UI 控件、3D 热点投影层、折纸展开式故事卡、
 * 纸艺漫游步进器、指南针/俯仰角 HUD 与响应式抽屉菜单（交互层）。
 */
import { LANDMARKS, EXPLODED_LAYERS, getLandmarkIllustration } from '../data/landmarks.js';
import { formatHour, getBookPhase, getDayPhase, radToDeg } from '../utils/math.js';
import { icon } from './icons.js';

/**
 * 渲染静态应用外壳并返回全部控制器引用。
 */
export function buildAppUI(rootEl) {
  rootEl.innerHTML = `
    <div class="app-shell">
      <!-- 顶部导航栏 (56px) -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn mobile-only" id="btn-left-drawer" aria-label="打开手作导览">
            ${icon('menu')}
          </button>
          <div class="brand">
            <span class="brand-mark" aria-hidden="true">${icon('book')}</span>
            <span class="brand-title">纸艺童话微缩圣诞景观</span>
          </div>
          <span class="status-pill" id="mode-badge">自由环绕</span>
        </div>

        <div class="topbar-right">
          <button type="button" class="pill-btn" id="btn-toggle-theme" title="平滑转换场景风格（快捷键 T）">
            ${icon('spark')}
            <span class="pill-label">蒸汽朋克</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-book" title="翻开或合上立体书">
            ${icon('book')}
            <span class="pill-label">合上立体书</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-daynight" title="一键切换昼夜氛围">
            ${icon('moon')}
            <span class="pill-label">雪夜模式</span>
          </button>
          <button type="button" class="pill-btn" id="btn-toggle-audio" title="开启或关闭空间音效">
            ${icon('soundOff')}
            <span class="pill-label">音效关闭</span>
          </button>
          <button type="button" class="icon-btn" id="btn-help" title="操作指南" aria-label="操作指南">
            ${icon('help')}
          </button>
          <button type="button" class="icon-btn mobile-only" id="btn-right-drawer" aria-label="打开控制面板">
            ${icon('sliders')}
          </button>
        </div>
      </header>

      <div class="workspace">
        <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>

        <!-- 左侧手作导览栏 (248px) -->
        <aside class="sidebar-left" id="sidebar-left" aria-label="手作导览">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">手作导览</span>
            <button type="button" class="icon-btn" id="btn-close-left" aria-label="关闭导览">${icon('close')}</button>
          </div>

          <section class="nav-section">
            <h2 class="section-label">核心模式</h2>
            <nav class="mode-list" aria-label="主导航模式">
              <button type="button" class="mode-item is-active" data-nav="overview">
                ${icon('orbit')}
                <span>翻开全景</span>
              </button>
              <button type="button" class="mode-item" data-nav="tour">
                ${icon('map')}
                <span>纸艺漫游</span>
              </button>
              <button type="button" class="mode-item" data-nav="sounds">
                ${icon('sound')}
                <span>手工作坊声效</span>
              </button>
              <button type="button" class="mode-item" data-nav="weather">
                ${icon('snow')}
                <span>剪纸天气</span>
              </button>
            </nav>
          </section>

          <section class="nav-section">
            <h2 class="section-label">地标速览</h2>
            <ul class="landmark-list" id="landmark-list">
              ${LANDMARKS.map(
                (lm) => `
                <li>
                  <button type="button" class="landmark-item" data-landmark="${lm.id}">
                    <span class="landmark-code">${lm.code}</span>
                    <span class="landmark-name">${lm.shortName}</span>
                  </button>
                </li>`
              ).join('')}
            </ul>
          </section>
        </aside>

        <!-- 中央 3D 舞台区 -->
        <main class="stage-column">
          <div class="viewport-frame" id="viewport-frame">
            <canvas id="scene-canvas" aria-label="纸艺童话微缩圣诞景观 3D 交互画布"></canvas>

            <!-- 爆炸拆解视图层级标签层 -->
            <div class="overlay-layer layer-labels" id="exploded-label-layer"></div>

            <!-- 纸艺漫游步进浮条（仅漫游模式显示） -->
            <div class="tour-bar" id="tour-bar" hidden>
              <button type="button" class="mini-btn" id="btn-tour-prev" aria-label="上一站">${icon('prev')}</button>
              <button type="button" class="mini-btn" id="btn-tour-play" aria-label="自动播放/暂停">${icon('pause')}</button>
              <span class="tour-status" id="tour-status">01 / 06 · 折纸手风琴圣诞树</span>
              <button type="button" class="mini-btn" id="btn-tour-next" aria-label="下一站">${icon('next')}</button>
              <button type="button" class="mini-btn" id="btn-tour-exit" aria-label="退出漫游">${icon('close')}</button>
            </div>

            <!-- 右上指南针 + 俯仰角 HUD（Sheet [06/10]） -->
            <div class="viewport-hud-tr">
              <button type="button" class="compass-btn" id="btn-compass" title="点击回正北方视角">
                <span class="compass-needle" id="compass-needle"></span>
                <span class="compass-label">N</span>
              </button>
              <span class="hud-readout" id="hud-pitch">仰角 38°</span>
            </div>

            <!-- 右下竖向缩放微控件与复位按钮（Sheet [06/10]） -->
            <div class="viewport-hud-br">
              <button type="button" class="hud-btn" id="btn-zoom-in" title="放大视角" aria-label="放大">${icon('plus')}</button>
              <span class="hud-zoom-val" id="hud-zoom">1.8x</span>
              <button type="button" class="hud-btn" id="btn-zoom-out" title="缩小视角" aria-label="缩小">${icon('minus')}</button>
              <button type="button" class="hud-btn" id="btn-reset-view" title="复位全景视角" aria-label="复位视角">${icon('reset')}</button>
            </div>

            <!-- 折纸展开式信息卡（Sheet [07/10]，左右自动反向停靠避免遮挡目标） -->
            <article class="story-card" id="story-card" hidden aria-live="polite">
              <span class="card-tape" aria-hidden="true"></span>
              <button type="button" class="card-close" id="btn-card-close" aria-label="关闭故事卡">${icon('close')}</button>
              <div class="card-meta">
                <span class="card-code" id="card-code">01</span>
                <span class="card-category" id="card-category">中心地标</span>
              </div>
              <h3 class="card-title" id="card-title">折纸手风琴圣诞树</h3>
              <div class="card-illustration" id="card-illustration"></div>
              <p class="card-story" id="card-story"></p>
              <p class="card-craft" id="card-craft"></p>
              <div class="card-actions">
                <button type="button" class="primary-btn" id="btn-card-action">
                  ${icon('spark')}
                  <span id="card-action-label">奏响八音盒</span>
                </button>
                <button type="button" class="secondary-btn" id="btn-card-sound" title="试听地标空间音效">
                  ${icon('sound')}
                </button>
              </div>
            </article>

            <!-- 轻提示 Toast -->
            <div class="toast" id="toast" hidden role="status"></div>
          </div>

          <!-- 独立底部控制栏：3D 视口控制器 + 童话昼夜轴（Sheet [01/10], [08/10]） -->
          <section class="bottom-dock" aria-label="视口控制与童话昼夜轴">
            <div class="dock-controls">
              <button type="button" class="dock-btn" id="btn-auto-orbit" title="360° 自动环绕" aria-pressed="false">
                ${icon('orbit')}
                <span>环绕</span>
              </button>
              <button type="button" class="dock-btn" id="btn-replay-open" title="从 0° 重播立体书弹出动画">
                ${icon('book')}
                <span>重播翻书</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-home" title="回到全景主页">
                ${icon('home')}
                <span>全景</span>
              </button>
              <button type="button" class="dock-btn" id="btn-dock-blueprint" title="折痕裁切蓝图" aria-pressed="false">
                ${icon('scissors')}
                <span>折痕线</span>
              </button>
            </div>

            <div class="timeline-group">
              <div class="timeline-header">
                <span class="timeline-title">童话昼夜轴</span>
                <span class="timeline-readout" id="time-readout">14:12 · 午后</span>
              </div>
              <input type="range" id="slider-time" class="time-slider" min="6" max="24" step="0.1" value="14.2" aria-label="昼夜时间线" />
              <div class="time-marks">
                <button type="button" class="time-mark" data-hour="7.0">清晨</button>
                <button type="button" class="time-mark is-active" data-hour="13.5">午后</button>
                <button type="button" class="time-mark" data-hour="17.5">黄昏</button>
                <button type="button" class="time-mark" data-hour="22.0">雪夜</button>
              </div>
            </div>
          </section>
        </main>

        <!-- 右侧手作控制面板 (296px) -->
        <aside class="sidebar-right" id="sidebar-right" aria-label="手作交互控制">
          <div class="drawer-head mobile-only">
            <span class="panel-heading">场景控制</span>
            <button type="button" class="icon-btn" id="btn-close-right" aria-label="关闭控制面板">${icon('close')}</button>
          </div>

          <div class="control-scroll" id="control-scroll">
            <!-- 分区 0：场景风格变换（可扩展多风格主题） -->
            <section class="ctrl-section" id="section-theme">
              <div class="ctrl-head">
                <h2 class="section-label">场景风格变换</h2>
                <span class="phase-tag" id="theme-phase-tag">童话纸艺</span>
              </div>

              <div class="btn-themes">
                <button type="button" class="secondary-btn is-full is-active" data-theme-btn="papercraft">
                  <span>童话纸艺</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="steampunk">
                  <span>蒸汽朋克</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="constellation">
                  <span>星空星座</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="candyland">
                  <span>糖果姜饼</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="inkwinter">
                  <span>水墨雪韵</span>
                </button>
                <button type="button" class="secondary-btn is-full" data-theme-btn="aurora">
                  <span>极光冰宫</span>
                </button>
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>过渡变形进度</span>
                  <span class="slider-val" id="val-theme-morph">0%</span>
                </div>
                <input type="range" id="slider-theme-morph" min="0" max="100" step="1" value="0" aria-label="场景风格过渡进度" />
              </label>
            </section>

            <!-- 分区 1：立体折纸与层级 -->
            <section class="ctrl-section">
              <div class="ctrl-head">
                <h2 class="section-label">立体折纸与层级</h2>
                <span class="phase-tag" id="book-phase-tag">180° 完全展开</span>
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>立体书开合角</span>
                  <span class="slider-val" id="val-book-angle">180°</span>
                </div>
                <input type="range" id="slider-book-angle" min="0" max="180" step="1" value="180" />
              </label>

              <div class="switch-row">
                <span>层级爆炸检视</span>
                <input type="checkbox" class="toggle-switch" id="chk-exploded" />
              </div>

              <label class="slider-row" id="row-exploded-gap">
                <div class="slider-meta">
                  <span>分层间距</span>
                  <span class="slider-val" id="val-exploded">0%</span>
                </div>
                <input type="range" id="slider-exploded" min="0" max="100" step="1" value="0" />
              </label>

              <div class="switch-row">
                <span>折痕裁切蓝图</span>
                <input type="checkbox" class="toggle-switch" id="chk-blueprint" />
              </div>
            </section>

            <!-- 分区 2：镜头与微缩景深 -->
            <section class="ctrl-section">
              <h2 class="section-label">镜头与景深</h2>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>镜头缩放</span>
                  <span class="slider-val" id="val-zoom">1.8x</span>
                </div>
                <input type="range" id="slider-zoom" min="1" max="10" step="0.1" value="1.8" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>微缩移轴景深</span>
                  <span class="slider-val" id="val-dof">0%</span>
                </div>
                <input type="range" id="slider-dof" min="0" max="100" step="1" value="0" />
              </label>
            </section>

            <!-- 分区 3：纸艺动力学 -->
            <section class="ctrl-section">
              <h2 class="section-label">纸艺动力学</h2>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>机关转速</span>
                  <span class="slider-val" id="val-rpm">28 RPM</span>
                </div>
                <input type="range" id="slider-rpm" min="0" max="60" step="1" value="28" />
              </label>

              <div class="btn-pair">
                <button type="button" class="secondary-btn is-full" id="btn-kinetics-play">
                  ${icon('pause')}
                  <span>暂停机关</span>
                </button>
                <button type="button" class="crimson-btn is-full" id="btn-train-whistle">
                  ${icon('whistle')}
                  <span>火车鸣笛</span>
                </button>
              </div>
            </section>

            <!-- 分区 4：天气与剪纸粒子 -->
            <section class="ctrl-section" id="section-weather">
              <h2 class="section-label">剪纸天气</h2>

              <div class="switch-row">
                <span>飘雪粒子</span>
                <input type="checkbox" class="toggle-switch" id="chk-snow" checked />
              </div>

              <div class="switch-row">
                <span>剪纸彩屑模式</span>
                <input type="checkbox" class="toggle-switch" id="chk-confetti" />
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>粒子密度</span>
                  <span class="slider-val" id="val-snow-density">65%</span>
                </div>
                <input type="range" id="slider-snow-density" min="10" max="100" step="1" value="65" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>风速漂移</span>
                  <span class="slider-val" id="val-wind">35%</span>
                </div>
                <input type="range" id="slider-wind" min="0" max="100" step="1" value="35" />
              </label>
            </section>

            <!-- 分区 5：空间音景调音台 -->
            <section class="ctrl-section" id="section-audio">
              <h2 class="section-label">空间音景调音台</h2>

              <div class="switch-row">
                <span>空间音源光圈</span>
                <input type="checkbox" class="toggle-switch" id="chk-audio-nodes" />
              </div>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>主音量</span>
                  <span class="slider-val" id="val-vol-master">72%</span>
                </div>
                <input type="range" id="slider-vol-master" min="0" max="100" step="1" value="72" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>八音盒音乐</span>
                  <span class="slider-val" id="val-vol-music">65%</span>
                </div>
                <input type="range" id="slider-vol-music" min="0" max="100" step="1" value="65" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>冬日风雪底噪</span>
                  <span class="slider-val" id="val-vol-ambient">55%</span>
                </div>
                <input type="range" id="slider-vol-ambient" min="0" max="100" step="1" value="55" />
              </label>

              <label class="slider-row">
                <div class="slider-meta">
                  <span>机关音效</span>
                  <span class="slider-val" id="val-vol-sfx">80%</span>
                </div>
                <input type="range" id="slider-vol-sfx" min="0" max="100" step="1" value="80" />
              </label>

              <canvas id="waveform-canvas" class="waveform-canvas" width="248" height="48" aria-label="实时声波曲线"></canvas>
            </section>
          </div>
        </aside>
      </div>
    </div>

    <!-- 操作指南模态框 -->
    <div class="modal-overlay" id="help-modal" hidden role="dialog" aria-modal="true" aria-labelledby="help-title">
      <div class="modal-card">
        <div class="modal-head">
          <h2 id="help-title">纸艺立体书操作指南</h2>
          <button type="button" class="icon-btn" id="btn-help-close" aria-label="关闭指南">${icon('close')}</button>
        </div>
        <ul class="help-list">
          <li><strong>左键拖拽 / 单指滑动</strong><span>360° 环绕观察（俯仰角限制在 20°~75°，防止穿到书底）</span></li>
          <li><strong>滚轮 / 双指捏合</strong><span>在 1.0x~10.0x 之间平滑缩放微缩细节</span></li>
          <li><strong>点击热点或建筑</strong><span>平滑飞向该地标并展开折纸故事卡，可触发专属机关</span></li>
          <li><strong>双击空白桌面</strong><span>快速复位全景机位</span></li>
          <li><strong>底部童话昼夜轴</strong><span>在清晨、午后、黄昏、雪夜之间无级切换光照与点灯</span></li>
          <li><strong>立体书开合 & 分层拆解</strong><span>在右侧调节 0°~180° 折叠姿态或拉开 6 大纸艺结构层</span></li>
          <li><strong>场景风格变换</strong><span>点击顶栏「蒸汽朋克」或按 <code>T</code> 键平滑变形，亦可用右侧进度条无级拖拽</span></li>
          <li><strong>键盘快捷键</strong><span><code>1~6</code> 直达地标 · <code>T</code> 切换风格 · <code>Space</code> 启停机关 · <code>←/→</code> 切换漫游 · <code>Esc</code> 关闭弹窗</span></li>
        </ul>
      </div>
    </div>
  `;

  // 创建爆炸拆解层级浮动标签
  const explodedLabelLayer = rootEl.querySelector('#exploded-label-layer');
  const explodedLabelEls = EXPLODED_LAYERS.map((layer) => {
    const el = document.createElement('span');
    el.className = 'layer-tag';
    el.textContent = layer.name;
    el.hidden = true;
    explodedLabelLayer.appendChild(el);
    return { layer, el };
  });

  const q = (sel) => rootEl.querySelector(sel);
  let toastTimer = null;

  return {
    el: {
      viewport: q('#viewport-frame'),
      canvas: q('#scene-canvas'),
      waveform: q('#waveform-canvas'),
      modeBadge: q('#mode-badge'),
      sidebarLeft: q('#sidebar-left'),
      sidebarRight: q('#sidebar-right'),
      drawerBackdrop: q('#drawer-backdrop'),
      btnLeftDrawer: q('#btn-left-drawer'),
      btnRightDrawer: q('#btn-right-drawer'),
      btnCloseLeft: q('#btn-close-left'),
      btnCloseRight: q('#btn-close-right'),
      btnToggleBook: q('#btn-toggle-book'),
      btnToggleTheme: q('#btn-toggle-theme'),
      btnToggleDayNight: q('#btn-toggle-daynight'),
      themeButtons: Array.from(rootEl.querySelectorAll('[data-theme-btn]')),
      themePhaseTag: q('#theme-phase-tag'),
      sliderThemeMorph: q('#slider-theme-morph'),
      valThemeMorph: q('#val-theme-morph'),
      btnToggleAudio: q('#btn-toggle-audio'),
      btnHelp: q('#btn-help'),
      btnHelpClose: q('#btn-help-close'),
      helpModal: q('#help-modal'),
      navButtons: Array.from(rootEl.querySelectorAll('[data-nav]')),
      landmarkButtons: Array.from(rootEl.querySelectorAll('.landmark-item')),
      tourBar: q('#tour-bar'),
      tourStatus: q('#tour-status'),
      btnTourPrev: q('#btn-tour-prev'),
      btnTourPlay: q('#btn-tour-play'),
      btnTourNext: q('#btn-tour-next'),
      btnTourExit: q('#btn-tour-exit'),
      btnCompass: q('#btn-compass'),
      compassNeedle: q('#compass-needle'),
      hudPitch: q('#hud-pitch'),
      hudZoom: q('#hud-zoom'),
      btnZoomIn: q('#btn-zoom-in'),
      btnZoomOut: q('#btn-zoom-out'),
      btnResetView: q('#btn-reset-view'),
      storyCard: q('#story-card'),
      cardCode: q('#card-code'),
      cardCategory: q('#card-category'),
      cardTitle: q('#card-title'),
      cardIllustration: q('#card-illustration'),
      cardStory: q('#card-story'),
      cardCraft: q('#card-craft'),
      btnCardClose: q('#btn-card-close'),
      btnCardAction: q('#btn-card-action'),
      cardActionLabel: q('#card-action-label'),
      btnCardSound: q('#btn-card-sound'),
      btnAutoOrbit: q('#btn-auto-orbit'),
      btnReplayOpen: q('#btn-replay-open'),
      btnDockHome: q('#btn-dock-home'),
      btnDockBlueprint: q('#btn-dock-blueprint'),
      sliderTime: q('#slider-time'),
      timeReadout: q('#time-readout'),
      timeMarks: Array.from(rootEl.querySelectorAll('.time-mark')),
      bookPhaseTag: q('#book-phase-tag'),
      sliderBookAngle: q('#slider-book-angle'),
      valBookAngle: q('#val-book-angle'),
      chkExploded: q('#chk-exploded'),
      sliderExploded: q('#slider-exploded'),
      valExploded: q('#val-exploded'),
      chkBlueprint: q('#chk-blueprint'),
      sliderZoom: q('#slider-zoom'),
      valZoom: q('#val-zoom'),
      sliderDof: q('#slider-dof'),
      valDof: q('#val-dof'),
      sliderRpm: q('#slider-rpm'),
      valRpm: q('#val-rpm'),
      btnKineticsPlay: q('#btn-kinetics-play'),
      btnTrainWhistle: q('#btn-train-whistle'),
      chkSnow: q('#chk-snow'),
      chkConfetti: q('#chk-confetti'),
      sliderSnowDensity: q('#slider-snow-density'),
      valSnowDensity: q('#val-snow-density'),
      sliderWind: q('#slider-wind'),
      valWind: q('#val-wind'),
      chkAudioNodes: q('#chk-audio-nodes'),
      sliderVolMaster: q('#slider-vol-master'),
      valVolMaster: q('#val-vol-master'),
      sliderVolMusic: q('#slider-vol-music'),
      valVolMusic: q('#val-vol-music'),
      sliderVolAmbient: q('#slider-vol-ambient'),
      valVolAmbient: q('#val-vol-ambient'),
      sliderVolSfx: q('#slider-vol-sfx'),
      valVolSfx: q('#val-vol-sfx'),
      sectionWeather: q('#section-weather'),
      sectionAudio: q('#section-audio'),
      explodedLabelEls,
      toast: q('#toast'),
    },

    /** 弹出 2.4 秒轻提示消息 */
    showToast(msg) {
      const t = q('#toast');
      t.textContent = msg;
      t.hidden = false;
      t.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        t.classList.remove('is-visible');
        window.setTimeout(() => {
          t.hidden = true;
        }, 220);
      }, 2400);
    },

    /** 更新昼夜时间线读数与 4 档关键帧高亮 */
    syncTimeUI(hour) {
      const phase = getDayPhase(hour);
      q('#slider-time').value = String(hour);
      q('#time-readout').textContent = `${formatHour(hour)} · ${phase.label}`;
      rootEl.querySelectorAll('.time-mark').forEach((btn) => {
        const h = Number(btn.dataset.hour);
        btn.classList.toggle('is-active', getDayPhase(h).key === phase.key);
      });
      const isNight = phase.key === 'night';
      const shell = q('.app-shell');
      if (shell) shell.dataset.theme = isNight ? 'night' : 'day';
      const dnBtn = q('#btn-toggle-daynight');
      dnBtn.innerHTML = `${icon(isNight ? 'sun' : 'moon')}<span class="pill-label">${isNight ? '回到午后' : '雪夜模式'}</span>`;
    },

    /** 更新立体书开合角与阶段标签 */
    syncBookUI(angleDeg) {
      const rounded = Math.round(angleDeg);
      const phase = getBookPhase(rounded);
      q('#slider-book-angle').value = String(rounded);
      q('#val-book-angle').textContent = `${rounded}°`;
      q('#book-phase-tag').textContent = phase.label;
      const topBtn = q('#btn-toggle-book');
      const isClosed = rounded < 30;
      topBtn.innerHTML = `${icon('book')}<span class="pill-label">${isClosed ? '翻开立体书' : '合上立体书'}</span>`;
    },

    /** 更新音效按钮视觉状态 */
    syncAudioUI(enabled) {
      const btn = q('#btn-toggle-audio');
      btn.classList.toggle('is-active', enabled);
      btn.innerHTML = `${icon(enabled ? 'sound' : 'soundOff')}<span class="pill-label">${enabled ? '音效开启' : '音效关闭'}</span>`;
    },

    /** 更新场景风格过渡进度与顶栏/右侧按钮激活状态 */
    syncThemeUI(progress, phaseLabel, activeThemeId = 'papercraft', isTransitioning = false) {
      const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100);
      // 主题自动切换进行中直接锁定目标主题高亮，杜绝 A->B 非纸艺直切途中按钮/标签闪回「童话纸艺」
      const isStyle = activeThemeId !== 'papercraft' && (isTransitioning || progress >= 0.5);
      const styleKey = isStyle ? activeThemeId : 'papercraft';
      const defaultLabels = {
        papercraft: '童话纸艺',
        steampunk: '蒸汽朋克',
        constellation: '星空星座',
        candyland: '糖果姜饼',
        inkwinter: '水墨雪韵',
        aurora: '极光冰宫',
      };
      const nextBtnLabels = {
        papercraft: '蒸汽朋克',
        steampunk: '星空星座',
        constellation: '糖果姜饼',
        candyland: '水墨雪韵',
        inkwinter: '极光冰宫',
        aurora: '还原纸艺',
      };
      const shell = q('.app-shell');
      if (shell) shell.dataset.style = styleKey;
      q('#slider-theme-morph').value = String(pct);
      q('#val-theme-morph').textContent = `${pct}%`;
      q('#theme-phase-tag').textContent = phaseLabel || defaultLabels[styleKey] || '童话纸艺';
      rootEl.querySelectorAll('[data-theme-btn]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.themeBtn === styleKey);
      });
      const topBtn = q('#btn-toggle-theme');
      if (topBtn) {
        topBtn.classList.toggle('is-active', isStyle);
        const label = nextBtnLabels[styleKey] || '切换主题';
        topBtn.innerHTML = `${icon('spark')}<span class="pill-label">${label}</span>`;
      }
    },

    /** 更新折纸故事卡内容与左右反向定位（Sheet [07/10]） */
    openStoryCard(landmark, screenNormX) {
      if (!landmark) {
        q('#story-card').hidden = true;
        return;
      }
      q('#card-code').textContent = landmark.code;
      q('#card-category').textContent = landmark.category;
      q('#card-title').textContent = landmark.name;
      q('#card-illustration').innerHTML = getLandmarkIllustration(landmark.id);
      q('#card-story').textContent = landmark.story;
      q('#card-craft').textContent = landmark.craftNote;
      q('#card-action-label').textContent = landmark.actionLabel;
      const card = q('#story-card');
      // 地标位于画面右半侧时，卡片停靠左侧；反之停靠右侧，绝不遮挡主体
      card.classList.toggle('dock-left', screenNormX >= 0.5);
      card.classList.toggle('dock-right', screenNormX < 0.5);
      card.hidden = false;
      card.classList.remove('is-unfolding');
      // 强制重排以重新触发折纸翻开动画
      void card.offsetWidth;
      card.classList.add('is-unfolding');
    },

    /** 更新指南针指针角度、仰角与缩放数值 */
    syncCameraHud(azimuthRad, polarRad, zoomFactor) {
      const deg = radToDeg(azimuthRad);
      q('#compass-needle').style.transform = `rotate(${deg.toFixed(1)}deg)`;
      const elevDeg = Math.round(90 - radToDeg(polarRad));
      q('#hud-pitch').textContent = `仰角 ${elevDeg}°`;
      const zText = `${zoomFactor.toFixed(1)}x`;
      q('#hud-zoom').textContent = zText;
      q('#val-zoom').textContent = zText;
      q('#slider-zoom').value = zoomFactor.toFixed(1);
    },

    /** 打开/关闭窄屏抽屉 */
    setDrawer(side, open) {
      const left = q('#sidebar-left');
      const right = q('#sidebar-right');
      const backdrop = q('#drawer-backdrop');
      if (side === 'left') {
        left.classList.toggle('is-open', open);
        if (open) right.classList.remove('is-open');
      } else if (side === 'right') {
        right.classList.toggle('is-open', open);
        if (open) left.classList.remove('is-open');
      } else {
        left.classList.remove('is-open');
        right.classList.remove('is-open');
      }
      backdrop.hidden = !(left.classList.contains('is-open') || right.classList.contains('is-open'));
    },
  };
}
