/**
 * 模块职责：电影级选择性暖光辉光（UnrealBloom）+ 微缩移轴景深（Tilt-Shift DoF）+ 轻柔暗角后处理管线。
 * 管线顺序（线性 HDR -> sRGB）：RenderPass -> UnrealBloomPass(半分辨率) -> TiltShiftVignettePass -> OutputPass。
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const TiltShiftVignetteShader = {
  uniforms: {
    tDiffuse: { value: null }, // 上一级渲染缓冲纹理
    uStrength: { value: 0.0 }, // 移轴模糊强度 [0.0, 1.0]
    uFocusY: { value: 0.5 }, // 屏幕清晰焦带垂直中心 [0.0, 1.0]
    uBandWidth: { value: 0.25 }, // 清晰带半宽 [0.05, 0.5]
    uVignette: { value: 0.16 }, // 轻柔摄影暗角强度 [0.0, 0.5]
    uResolution: { value: new THREE.Vector2(1280, 720) }, // 画布物理像素尺寸
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uFocusY;
    uniform float uBandWidth;
    uniform float uVignette;
    uniform vec2 uResolution;
    varying vec2 vUv;

    vec3 safeSample(vec2 uv) {
      vec3 c = texture2D(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
      // 清洗 AMD 核显偶发的 NaN/Inf 像素，防止黑块扩散闪烁
      c.r = (c.r >= 0.0 && c.r < 100.0) ? c.r : 0.0;
      c.g = (c.g >= 0.0 && c.g < 100.0) ? c.g : 0.0;
      c.b = (c.b >= 0.0 && c.b < 100.0) ? c.b : 0.0;
      return clamp(c, 0.0, 6.0);
    }

    void main() {
      vec3 base = safeSample(vUv);
      vec3 color = base;

      if (uStrength > 0.005) {
        float dist = abs(vUv.y - uFocusY);
        float blurMask = smoothstep(uBandWidth * 0.55, uBandWidth + 0.22, dist);
        float radiusPx = blurMask * uStrength * 6.5;

        if (radiusPx >= 0.35) {
          vec2 texel = radiusPx / max(uResolution, vec2(1.0));
          // 轻量化 5 tap 十字软模糊（比 9 tap 再省 ~44% 核显纹理采样开销）
          vec3 sum = base * 0.36;
          sum += safeSample(vUv + vec2( 1.0,  0.0) * texel) * 0.16;
          sum += safeSample(vUv + vec2(-1.0,  0.0) * texel) * 0.16;
          sum += safeSample(vUv + vec2( 0.0,  1.0) * texel) * 0.16;
          sum += safeSample(vUv + vec2( 0.0, -1.0) * texel) * 0.16;
          color = sum;
        }
      }

      // 极轻柔边缘暗角，聚焦视线至中央立体圣诞书
      float dCenter = length((vUv - vec2(0.5)) * vec2(1.15, 1.0));
      float vig = 1.0 - smoothstep(0.45, 0.96, dCenter) * uVignette;
      color *= vig;

      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

/**
 * 检测当前设备与 WebGL 上下文是否安全支持 HalfFloat 离屏后处理。
 * 移动端 GPU（iOS Safari / 微信内置浏览器 / 部分 Android WebView）在首次切入 HalfFloat EffectComposer
 * 与 5 级 UnrealBloomPass 时极易出现 FBO 不完整、NaN 扩散全黑或显存不足丢上下文，故移动端直接走原生直出管线。
 */
function canUsePostFX(renderer) {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isMobileUA = /Android|iPhone|iPad|iPod|Mobile|MicroMessenger|WeChat/i.test(ua);
  const isCoarse = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  if (isMobileUA || isCoarse) return false;

  const gl = renderer.getContext();
  if (!gl) return false;
  const isWebGL2 = Boolean(renderer.capabilities && renderer.capabilities.isWebGL2);
  if (isWebGL2) {
    return Boolean(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  }
  return Boolean(gl.getExtension('EXT_color_buffer_half_float') && gl.getExtension('OES_texture_half_float_linear'));
}

/**
 * 创建带选择性暖光辉光与移轴暗角的后处理管线（移动端与不支持 HalfFloat 的环境自动降级为原生直出）。
 */
export function createPostFX(renderer, scene, camera) {
  let supported = canUsePostFX(renderer);
  let composer = null;
  let bloomPass = null;
  let tiltShiftPass = null;
  let enabledAmount = 0;
  let nightBloom = 0;
  let lastW = 1280;
  let lastH = 720;
  let lastDpr = 1;
  let fboChecked = false;

  /** 延迟构建 EffectComposer：避免白昼直出及移动端白白占用 ~11 张 HalfFloat 离屏显存 */
  function ensureComposer() {
    if (!supported) return false;
    if (composer) return true;
    try {
      const gl = renderer.getContext();
      const rt = new THREE.WebGLRenderTarget(Math.max(1, Math.floor(lastW * lastDpr)), Math.max(1, Math.floor(lastH * lastDpr)), {
        type: THREE.HalfFloatType,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
      });
      composer = new EffectComposer(renderer, rt);
      const renderPass = new RenderPass(scene, camera);
      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(Math.max(1, Math.floor(lastW * 0.25)), Math.max(1, Math.floor(lastH * 0.25))),
        0.08 + nightBloom * 0.24,
        0.42,
        1.18
      );
      tiltShiftPass = new ShaderPass(TiltShiftVignetteShader);
      tiltShiftPass.uniforms.uStrength.value = enabledAmount;
      tiltShiftPass.uniforms.uVignette.value = 0.14 + nightBloom * 0.14;
      tiltShiftPass.uniforms.uResolution.value.set(lastW * lastDpr, lastH * lastDpr);
      const outputPass = new OutputPass();

      composer.addPass(renderPass);
      composer.addPass(bloomPass);
      composer.addPass(tiltShiftPass);
      composer.addPass(outputPass);
      composer.setPixelRatio(lastDpr);
      composer.setSize(lastW, lastH);

      // 立即自检一次 HalfFloat FBO 完整性，若驱动返回不完整则永久回退直出避免黑屏
      if (!fboChecked && gl) {
        fboChecked = true;
        renderer.setRenderTarget(rt);
        const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
        renderer.setRenderTarget(null);
        if (status !== gl.FRAMEBUFFER_COMPLETE) {
          throw new Error(`HalfFloat FBO incomplete: 0x${status.toString(16)}`);
        }
      }
      return true;
    } catch (err) {
      console.warn('[后处理] 回退至原生直出渲染:', err?.message || err);
      if (composer) {
        composer.dispose();
        composer = null;
      }
      supported = false;
      return false;
    }
  }

  return {
    isSupported: () => supported,
    /** 设置移轴景深强度 [0, 1] */
    setTiltShift(amount) {
      enabledAmount = Math.max(0, Math.min(1, amount));
      if (tiltShiftPass) tiltShiftPass.uniforms.uStrength.value = enabledAmount;
    },
    /** 根据夜晚权重动态微调暖光辉光与柔和暗角，白昼克制清晰、雪夜浓郁温暖 */
    setBloomForNight(nightFactor) {
      nightBloom = Math.max(0, Math.min(1, nightFactor));
      if (bloomPass) bloomPass.strength = 0.08 + nightBloom * 0.24;
      if (tiltShiftPass) tiltShiftPass.uniforms.uVignette.value = 0.14 + nightBloom * 0.14;
    },
    /** 响应画布尺寸变化 */
    resize(width, height, dpr) {
      lastW = Math.max(1, width);
      lastH = Math.max(1, height);
      lastDpr = dpr;
      if (composer) {
        composer.setPixelRatio(dpr);
        composer.setSize(lastW, lastH);
        bloomPass.setSize(Math.max(1, Math.floor(lastW * 0.25)), Math.max(1, Math.floor(lastH * 0.25)));
        tiltShiftPass.uniforms.uResolution.value.set(lastW * dpr, lastH * dpr);
      }
    },
    /** 未启用移轴且处于低辉光白昼，或移动端/不支持 HalfFloat 时直出主渲染器，零黑屏风险 */
    render() {
      if (!supported || (enabledAmount <= 0.005 && nightBloom < 0.22)) {
        renderer.render(scene, camera);
        return;
      }
      if (ensureComposer()) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    },
    dispose() {
      if (composer) composer.dispose();
    },
  };
}
