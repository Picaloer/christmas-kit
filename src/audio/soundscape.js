/**
 * 模块职责：零外部音频文件的 Web Audio API 程序化空间音景引擎（对应设计图 Sheet [09/10]）。
 * 提供三轨独立混音（Music 八音盒 / Ambient 冬日风雪 / SFX 机关音效）、
 * 基于相机 3D 距离的平滑衰减与立体声声像（StereoPannerNode），以及实时双曲线声波可视化。
 */
import { clamp } from '../utils/math.js';
import { logger } from '../utils/logger.js';

/** 经典《Jingle Bells》八音盒简短旋律（频率 Hz 与时值拍数） */
const MUSIC_BOX_MELODY = [
  [659.25, 0.5], [659.25, 0.5], [659.25, 1.0],
  [659.25, 0.5], [659.25, 0.5], [659.25, 1.0],
  [659.25, 0.5], [783.99, 0.5], [523.25, 0.75], [587.33, 0.25], [659.25, 1.5],
  [0, 0.5],
  [698.46, 0.5], [698.46, 0.5], [698.46, 0.75], [698.46, 0.25],
  [698.46, 0.5], [659.25, 0.5], [659.25, 0.5], [659.25, 0.25], [659.25, 0.25],
  [659.25, 0.5], [587.33, 0.5], [587.33, 0.5], [659.25, 0.5],
  [587.33, 1.0], [783.99, 1.0],
];

/**
 * 创建离线空间音景引擎实例。
 */
export function createSoundscapeEngine() {
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let ambientGain = null;
  let sfxGain = null;
  let analyser = null;
  let noiseBuffer = null;
  let musicTimer = null;
  let noteIdx = 0;

  const state = {
    unlocked: false,
    enabled: false,
    masterVol: 0.72,
    musicVol: 0.65,
    ambientVol: 0.55,
    sfxVol: 0.8,
  };

  /** 初始化 AudioContext 与三通道总线（仅在用户手势后调用） */
  function ensureContext() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      logger.warn('当前浏览器不支持 Web Audio API');
      return false;
    }
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    musicGain = ctx.createGain();
    ambientGain = ctx.createGain();
    sfxGain = ctx.createGain();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 256;

    masterGain.gain.value = 0;
    musicGain.gain.value = state.musicVol;
    ambientGain.gain.value = state.ambientVol;
    sfxGain.gain.value = state.sfxVol;

    musicGain.connect(masterGain);
    ambientGain.connect(masterGain);
    sfxGain.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    // 预生成 2 秒白噪声缓冲，供冬日风声、折纸翻页沙沙声、蒸汽喷发复用
    const len = ctx.sampleRate * 2;
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    startAmbientBed();
    startMusicLoop();
    state.unlocked = true;
    logger.info('空间音景引擎已初始化', { sampleRate: ctx.sampleRate });
    return true;
  }

  /** 启动轻柔的冬日微风环境底噪 */
  function startAmbientBed() {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.85;

    // 使用低频 LFO 缓慢摆动风声中心频率，营造自然呼吸感
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.14;

    src.connect(filter);
    filter.connect(bedGain);
    bedGain.connect(ambientGain);
    src.start();
    lfo.start();
  }

  /** 播放单个八音盒清脆拨片音符 */
  function playChime(freq, dur = 0.8, panValue = 0, vol = 0.22) {
    if (!ctx || !state.enabled || freq <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const env = ctx.createGain();
    const panner = ctx.createStereoPanner();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2.0, now);

    const hGain = ctx.createGain();
    hGain.gain.value = 0.22;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    panner.pan.value = clamp(panValue, -0.85, 0.85);

    osc.connect(env);
    harmonic.connect(hGain);
    hGain.connect(env);
    env.connect(panner);
    panner.connect(musicGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + dur + 0.05);
    harmonic.stop(now + dur + 0.05);
  }

  /** 循环调度轻柔八音盒旋律 */
  function startMusicLoop() {
    const step = () => {
      if (!ctx) return;
      const [freq, beats] = MUSIC_BOX_MELODY[noteIdx % MUSIC_BOX_MELODY.length];
      noteIdx++;
      if (state.enabled && freq > 0) {
        playChime(freq, beats * 0.82, 0, 0.16);
      }
      musicTimer = window.setTimeout(step, beats * 380);
    };
    step();
  }

  /** 播放折纸翻页沙沙声（用于立体书开合与卡片展开） */
  function playPaperRustle() {
    if (!ensureContext() || !state.enabled) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(750, now + 0.24);
    filter.Q.value = 1.6;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.22, now + 0.05);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    src.connect(filter);
    filter.connect(env);
    env.connect(sfxGain);
    src.start(now);
    src.stop(now + 0.3);
  }

  /** 播放蒸汽小火车双音黄铜汽笛（"呜——呜——"） */
  function playTrainWhistle() {
    if (!ensureContext() || !state.enabled) return;
    const now = ctx.currentTime;
    for (const offset of [0, 0.36]) {
      for (const freq of [392, 493.88, 587.33]) {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + offset);
        env.gain.setValueAtTime(0.001, now + offset);
        env.gain.linearRampToValueAtTime(0.085, now + offset + 0.04);
        env.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.32);
        osc.connect(env);
        env.connect(sfxGain);
        osc.start(now + offset);
        osc.stop(now + offset + 0.35);
      }
    }
  }

  /** 播放市集/滑冰清脆铜铃串音 */
  function playBellBurst() {
    if (!ensureContext() || !state.enabled) return;
    [1046.5, 1318.5, 1567.98].forEach((f, idx) => {
      window.setTimeout(() => playChime(f, 0.6, (idx - 1) * 0.35, 0.14), idx * 95);
    });
  }

  /** 根据开关与音量滑块平滑更新总线增益 */
  function syncGains() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const targetMaster = state.enabled ? state.masterVol : 0;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(targetMaster, now, 0.08);
    musicGain.gain.setTargetAtTime(state.musicVol, now, 0.06);
    ambientGain.gain.setTargetAtTime(state.ambientVol, now, 0.06);
    sfxGain.gain.setTargetAtTime(state.sfxVol, now, 0.06);
  }

  /** 根据相机距离动态微调音乐盒临场感（Sheet [09/10] 缩放渐入衰减曲线） */
  function updateSpatial(cameraDistance) {
    if (!ctx || !state.enabled) return;
    // 距离越近（4.5m~26m），八音盒高频与存在感越明显
    const proximity = clamp(1.15 - (cameraDistance - 5) / 26, 0.45, 1.0);
    musicGain.gain.setTargetAtTime(state.musicVol * proximity, ctx.currentTime, 0.12);
  }

  /** 绘制实时双曲线纸艺风声波 Canvas */
  function drawWaveform(canvas, elapsed) {
    if (!canvas) return;
    const c = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    c.clearRect(0, 0, w, h);

    // 中线参考
    c.strokeStyle = 'rgba(130, 108, 82, 0.25)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(0, h / 2);
    c.lineTo(w, h / 2);
    c.stroke();

    const drawCurve = (color, ampScale, phaseShift, freqMult) => {
      c.strokeStyle = color;
      c.lineWidth = 1.6;
      c.beginPath();
      const samples = 48;
      for (let i = 0; i <= samples; i++) {
        const u = i / samples;
        const x = u * w;
        const env = Math.sin(u * Math.PI);
        let yOffset = Math.sin(u * Math.PI * freqMult + elapsed * 3.2 + phaseShift) * env * ampScale;
        if (analyser && state.enabled) {
          const buf = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteTimeDomainData(buf);
          const idx = Math.floor(u * (buf.length - 1));
          const real = (buf[idx] - 128) / 128;
          yOffset = yOffset * 0.4 + real * h * 0.42 * env;
        }
        const y = h / 2 + yOffset;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    };

    const baseAmp = state.enabled ? h * 0.28 * state.masterVol : h * 0.04;
    drawCurve('#D9A04B', baseAmp, 0, 5.2);
    drawCurve('#3D6A53', baseAmp * 0.65, 1.4, 7.6);
  }

  return {
    state,
    async toggle(forceState) {
      const next = forceState !== undefined ? forceState : !state.enabled;
      state.enabled = next;
      if (next && ensureContext()) {
        if (ctx.state === 'suspended') {
          try {
            await ctx.resume();
          } catch {
            // 部分浏览器限制自动恢复，保持静默等待下次手势
          }
        }
        playChime(783.99, 0.55, 0, 0.14);
      }
      syncGains();
      logger.info('切换空间音效开关', { enabled: state.enabled });
      return state.enabled;
    },
    setVolumes({ master, music, ambient, sfx }) {
      if (master !== undefined) state.masterVol = clamp(master, 0, 1);
      if (music !== undefined) state.musicVol = clamp(music, 0, 1);
      if (ambient !== undefined) state.ambientVol = clamp(ambient, 0, 1);
      if (sfx !== undefined) state.sfxVol = clamp(sfx, 0, 1);
      syncGains();
    },
    playPaperRustle,
    playTrainWhistle,
    playBellBurst,
    /** 播放蒸汽朋克发条齿轮咬合 + 加压蒸汽嘶声 + 暖铜和弦的风格变换音效 */
    playClockworkMorph(toSteampunk = true) {
      if (!ensureContext() || !state.enabled) return;
      const now = ctx.currentTime;
      // 1. 连续 8 声清脆黄铜棘轮咔哒声（升调开启 / 降调还原）
      for (let i = 0; i < 8; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + i * 0.085;
        const base = toSteampunk ? 420 + i * 55 : 860 - i * 55;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(base, t);
        osc.frequency.exponentialRampToValueAtTime(base * 0.55, t + 0.045);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(t);
        osc.stop(t + 0.065);
      }
      // 2. 带通滤波加压蒸汽释放声
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(toSteampunk ? 1100 : 1800, now + 0.15);
      filter.frequency.exponentialRampToValueAtTime(toSteampunk ? 2400 : 750, now + 1.15);
      filter.Q.value = 1.6;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now + 0.12);
      nGain.gain.linearRampToValueAtTime(0.16, now + 0.36);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(sfxGain);
      src.start(now + 0.12);
      src.stop(now + 1.4);
      // 3. 收尾暖铜钟鸣和弦
      const chord = toSteampunk ? [392.0, 493.88, 587.33, 783.99] : [523.25, 659.25, 783.99];
      chord.forEach((f, idx) => {
        window.setTimeout(() => playChime(f, 1.15, (idx - 1.5) * 0.22, 0.13), 520 + idx * 90);
      });
    },
    playMusicChord() {
      if (!ensureContext() || !state.enabled) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        window.setTimeout(() => playChime(f, 1.1, (i - 1.5) * 0.25, 0.15), i * 110);
      });
    },
    /** 播放星空星座风格转换清澈晶莹竖琴琶音和弦 */
    playCelestialMorph(toConstellation = true) {
      if (!ensureContext() || !state.enabled) return;
      const notes = toConstellation
        ? [523.25, 659.25, 783.99, 987.77, 1318.5, 1567.98]
        : [1318.5, 987.77, 783.99, 659.25, 523.25];
      notes.forEach((f, idx) => {
        window.setTimeout(() => playChime(f, 1.35, (idx - 2.5) * 0.2, 0.12), idx * 95);
      });
    },
    /** 播放糖果姜饼风格转换轻快钢片琴八音盒琶音 */
    playCandyMorph(toCandy = true) {
      if (!ensureContext() || !state.enabled) return;
      const notes = toCandy
        ? [659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093.0]
        : [1567.98, 1318.5, 1046.5, 783.99, 659.25];
      notes.forEach((f, idx) => {
        window.setTimeout(() => playChime(f, 0.95, (idx - 2.5) * 0.18, 0.11), idx * 78);
      });
    },
    /** 播放水墨雪韵风格转换中国五声羽调古筝/编磬泛音 */
    playInkWinterMorph(toInk = true) {
      if (!ensureContext() || !state.enabled) return;
      // 宫商角徵羽五声音阶（C5-D5-E5-G5-A5-C6）
      const notes = toInk
        ? [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
        : [1046.5, 880.0, 783.99, 659.25, 587.33, 523.25];
      notes.forEach((f, idx) => {
        window.setTimeout(() => playChime(f, 1.55, (idx - 2.5) * 0.22, 0.12), idx * 115);
      });
    },
    /** 播放北欧极光水晶冰宫空灵玻璃琴/水晶风铃高音泛音和弦 */
    playAuroraMorph(toAurora = true) {
      if (!ensureContext() || !state.enabled) return;
      const notes = toAurora
        ? [783.99, 987.77, 1174.66, 1479.98, 1760.0, 2349.32]
        : [1760.0, 1479.98, 1174.66, 987.77, 783.99];
      notes.forEach((f, idx) => {
        window.setTimeout(() => playChime(f, 1.65, (idx - 2.5) * 0.24, 0.10), idx * 92);
      });
    },
    updateSpatial,
    drawWaveform,
    dispose() {
      if (musicTimer) clearTimeout(musicTimer);
      if (ctx) ctx.close().catch(() => {});
    },
  };
}
