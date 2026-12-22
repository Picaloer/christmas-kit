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
          // 精简为 9 tap 柔和圆盘模糊，降 30% 核显采样压力
          vec3 sum = base * 0.24;
          sum += safeSample(vUv + vec2( 1.0,  0.0) * texel) * 0.10;
          sum += safeSample(vUv + vec2(-1.0,  0.0) * texel) * 0.10;
          sum += safeSample(vUv + vec2( 0.0,  1.0) * texel) * 0.10;
          sum += safeSample(vUv + vec2( 0.0, -1.0) * texel) * 0.10;
          sum += safeSample(vUv + vec2( 0.72,  0.72) * texel) * 0.09;
          sum += safeSample(vUv + vec2(-0.72,  0.72) * texel) * 0.09;
          sum += safeSample(vUv + vec2( 0.72, -0.72) * texel) * 0.09;
          sum += safeSample(vUv + vec2(-0.72, -0.72) * texel) * 0.09;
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
 * 创建带选择性暖光辉光与移轴暗角的后处理管线。
 */
export function createPostFX(renderer, scene, camera) {
  // 使用稳定 HalfFloatType 离屏缓冲，兼顾 HDR 高光与 AMD 核显兼容性
  const rt = new THREE.WebGLRenderTarget(1280, 720, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });
  const composer = new EffectComposer(renderer, rt);
  const renderPass = new RenderPass(scene, camera);
  // 半分辨率泛光大幅降低核显填充率开销（约省 75%），同时保持柔和光晕
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(640, 360), 0.2, 0.4, 1.18);
  const tiltShiftPass = new ShaderPass(TiltShiftVignetteShader);
  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(tiltShiftPass);
  composer.addPass(outputPass);

  let enabledAmount = 0;

  return {
    /** 设置移轴景深强度 [0, 1] */
    setTiltShift(amount) {
      enabledAmount = Math.max(0, Math.min(1, amount));
      tiltShiftPass.uniforms.uStrength.value = enabledAmount;
    },
    /** 根据夜晚权重动态微调暖光辉光与柔和暗角，白昼克制清晰、雪夜浓郁温暖 */
    setBloomForNight(nightFactor) {
      const nf = Math.max(0, Math.min(1, nightFactor));
      bloomPass.strength = 0.08 + nf * 0.24;
      tiltShiftPass.uniforms.uVignette.value = 0.14 + nf * 0.14;
    },
    /** 响应画布尺寸变化 */
    resize(width, height, dpr) {
      composer.setPixelRatio(dpr);
      composer.setSize(width, height);
      bloomPass.setSize(Math.max(1, Math.floor(width * 0.5)), Math.max(1, Math.floor(height * 0.5)));
      tiltShiftPass.uniforms.uResolution.value.set(width * dpr, height * dpr);
    },
    render() {
      composer.render();
    },
    dispose() {
      composer.dispose();
    },
  };
}
