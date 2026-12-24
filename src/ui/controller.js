/**
 * 模块职责：构建「方案 A」全屏沉浸式极简融入环境 UI（交互层）。
 * 彻底移除侧栏、重面板与故事弹窗，仅保留 5 项核心控件：
 *   1. 顶部居中极薄 6 主题切换胶囊（童话纸艺 / 蒸汽朋克 / 星空星座 / 糖果姜饼 / 水墨雪韵 / 极光冰宫）；
 *   2. 底部居中一体化极薄磨砂悬浮条：昼夜时间轴 + 环绕开关与速度调节 + 声音开关；
 *   3. 3D 场景内 6 个微光半透明地标信标点（悬停微显名称，点击直接播放地标动画与音效，零弹窗）。
 */
import { LANDMARKS } from '../data/landmarks.js';
import { SCENE_THEMES } from '../scene/themeRegistry.js';
import { formatHour, getDayPhase } from '../utils/math.js';
import { icon } from './icons.js';

/**
 * 渲染极简全屏应用外壳并返回控制器引用。
 * @param {HTMLElement} rootEl 挂载根节点
 */
export function buildAppUI(rootEl) {
  rootEl.innerHTML = `
    <div class="app-shell" data-theme="day" data-style="papercraft">
      <!-- 100% 全屏沉浸 3D 视口 -->
      <main class="stage-full" id="viewport-frame">
        <canvas id="scene-canvas" aria-label="纸艺童话微缩圣诞景观 3D 交互画布"></canvas>

        <!-- 3D 地标微光信标层（无弹窗，点击直接播放对应地标动画） -->
        <div class="beacon-layer" id="beacon-layer" aria-label="场景互动地标"></div>

        <!-- 顶部居中：6 大场景风格悬浮胶囊 -->
        <nav class="ambient-theme-bar" aria-label="场景风格变换">
          ${SCENE_THEMES.map(
            (t, idx) => `
            <button
              type="button"
              class="theme-chip${idx === 0 ? ' is-active' : ''}"
              data-theme-btn="${t.id}"
              aria-pressed="${idx === 0 ? 'true' : 'false'}"
            >
              <span class="theme-dot" aria-hidden="true"></span>
              <span>${t.shortName || t.name}</span>
            </button>`
          ).join('')}
        </nav>

        <!-- 极轻状态提示（仅异常恢复等必要时刻淡入） -->
        <div class="ambient-toast" id="toast" hidden role="status"></div>

        <!-- 底部居中一体化极薄悬浮条（时间轴 · 环绕与调速 · 声音开关） -->
        <section class="ambient-dock" aria-label="时间轴、环绕速度与声音控制">
          <!-- 1. 昼夜时间轴 -->
          <div class="dock-timeline">
            <span class="time-value" id="time-readout">16:12</span>
            <div class="timeline-track-wrap">
              <input
                type="range"
                id="slider-time"
                class="ambient-range time-range"
                min="6"
                max="24"
                step="0.05"
                value="16.2"
                aria-label="昼夜时间轴"
              />
              <div class="time-ticks">
                <button type="button" class="time-tick" data-hour="7.0">清晨</button>
                <button type="button" class="time-tick" data-hour="13.5">午后</button>
                <button type="button" class="time-tick is-active" data-hour="16.5">黄昏</button>
                <button type="button" class="time-tick" data-hour="22.0">雪夜</button>
              </div>
            </div>
          </div>

          <span class="dock-sep" aria-hidden="true"></span>

          <!-- 2. 环绕开关 + 环绕速度滑条 -->
          <div class="dock-orbit">
            <button
              type="button"
              class="orbit-toggle"
              id="btn-auto-orbit"
              aria-pressed="false"
              title="开启或暂停 360° 自动环绕"
            >
              ${icon('orbit')}
              <span>环绕</span>
            </button>
            <input
              type="range"
              id="slider-orbit-speed"
              class="ambient-range speed-range"
              min="0.2"
              max="2.5"
              step="0.1"
              value="1.0"
              aria-label="环绕速度"
            />
            <span class="speed-value" id="val-orbit-speed">1.0x</span>
          </div>

          <span class="dock-sep" aria-hidden="true"></span>

          <!-- 3. 声音开关 -->
          <button
            type="button"
            class="sound-toggle"
            id="btn-toggle-audio"
            aria-pressed="false"
            aria-label="开启或关闭声音"
            title="开启或关闭空间音效"
          >
            ${icon('soundOff')}
          </button>
        </section>
      </main>
    </div>
  `;

  // 构建 6 个极轻半透明 3D 地标光点（点击直接播放动画，零故事弹窗）
  const beaconLayer = rootEl.querySelector('#beacon-layer');
  const beaconItems = LANDMARKS.map((lm) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'landmark-beacon';
    btn.dataset.landmark = lm.id;
    btn.setAttribute('aria-label', `${lm.shortName}：${lm.actionLabel}`);
    btn.innerHTML = `<span class="beacon-ring"></span><span class="beacon-core"></span><span class="beacon-tip">${lm.shortName}</span>`;
    beaconLayer.appendChild(btn);
    return { landmark: lm, el: btn };
  });

  const q = (sel) => rootEl.querySelector(sel);
  let toastTimer = null;

  return {
    el: {
      shell: q('.app-shell'),
      viewport: q('#viewport-frame'),
      canvas: q('#scene-canvas'),
      themeButtons: Array.from(rootEl.querySelectorAll('[data-theme-btn]')),
      sliderTime: q('#slider-time'),
      timeReadout: q('#time-readout'),
      timeTicks: Array.from(rootEl.querySelectorAll('.time-tick')),
      btnAutoOrbit: q('#btn-auto-orbit'),
      sliderOrbitSpeed: q('#slider-orbit-speed'),
      valOrbitSpeed: q('#val-orbit-speed'),
      btnToggleAudio: q('#btn-toggle-audio'),
      beaconItems,
      toast: q('#toast'),
    },

    /** 仅在必要系统提示时淡入 2.2 秒轻提示 */
    showToast(msg) {
      const t = q('#toast');
      if (!t) return;
      t.textContent = msg;
      t.hidden = false;
      t.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        t.classList.remove('is-visible');
        window.setTimeout(() => {
          t.hidden = true;
        }, 220);
      }, 2200);
    },

    /** 同步时间轴读数、进度轨道比例与 4 档时段高亮 */
    syncTimeUI(hour) {
      const phase = getDayPhase(hour);
      const slider = q('#slider-time');
      const pct = ((hour - 6) / 18) * 100;
      slider.value = String(hour);
      slider.style.setProperty('--pct', `${pct.toFixed(1)}%`);
      q('#time-readout').textContent = formatHour(hour);
      rootEl.querySelectorAll('.time-tick').forEach((btn) => {
        const h = Number(btn.dataset.hour);
        btn.classList.toggle('is-active', getDayPhase(h).key === phase.key);
      });
      const isNight = phase.key === 'night' || phase.key === 'twilight';
      const shell = q('.app-shell');
      if (shell) shell.dataset.theme = isNight ? 'night' : 'day';
    },

    /** 同步 6 主题激活态与环境融合色标（切换进行中直接锁定目标主题，杜绝中段闪回童话纸艺） */
    syncThemeUI(progress, activeThemeId = 'papercraft', isTransitioning = false) {
      const isStyle = activeThemeId !== 'papercraft' && (isTransitioning || progress >= 0.5);
      const styleKey = isStyle ? activeThemeId : 'papercraft';
      const shell = q('.app-shell');
      if (shell) shell.dataset.style = styleKey;
      rootEl.querySelectorAll('[data-theme-btn]').forEach((b) => {
        const active = b.dataset.themeBtn === styleKey;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    },

    /** 同步自动环绕开关与速度读数 */
    syncOrbitUI(enabled, speed) {
      const btn = q('#btn-auto-orbit');
      btn.classList.toggle('is-active', enabled);
      btn.setAttribute('aria-pressed', String(enabled));
      const slider = q('#slider-orbit-speed');
      const pct = ((speed - 0.2) / (2.5 - 0.2)) * 100;
      slider.value = speed.toFixed(1);
      slider.style.setProperty('--pct', `${pct.toFixed(1)}%`);
      q('#val-orbit-speed').textContent = `${speed.toFixed(1)}x`;
    },

    /** 同步声音开关图标状态 */
    syncAudioUI(enabled) {
      const btn = q('#btn-toggle-audio');
      btn.classList.toggle('is-active', enabled);
      btn.setAttribute('aria-pressed', String(enabled));
      btn.innerHTML = icon(enabled ? 'sound' : 'soundOff');
    },

    /** 触发对应地标光点的一次轻量涟漪反馈（替代弹窗） */
    pulseBeacon(landmarkId) {
      const hit = beaconItems.find((it) => it.landmark.id === landmarkId);
      if (!hit) return;
      hit.el.classList.remove('is-pulsing');
      void hit.el.offsetWidth;
      hit.el.classList.add('is-pulsing');
    },
  };
}
