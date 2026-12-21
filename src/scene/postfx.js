/**
 * 模块职责：电影级选择性暖光辉光（UnrealBloom）+ 微缩移轴景深（Tilt-Shift DoF）+ 轻柔暗角后处理管线。
 * 管线顺序（线性 HDR -> sRGB）：RenderPass -> UnrealBloomPass -> TiltShiftVignettePass -> OutputPass。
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

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec4 color = base;

      if (uStrength > 0.005) {
        float dist = abs(vUv.y - uFocusY);
        float blurMask = smoothstep(uBandWidth * 0.55, uBandWidth + 0.22, dist);
        float radiusPx = blurMask * uStrength * 7.2;

        if (radiusPx >= 0.25) {
          vec2 texel = radiusPx / max(uResolution, vec2(1.0));
          vec4 sum = base * 0.20;
          sum += texture2D(tDiffuse, vUv + vec2( 1.0,  0.0) * texel) * 0.09;
          sum += texture2D(tDiffuse, vUv + vec2(-1.0,  0.0) * texel) * 0.09;
          sum += texture2D(tDiffuse, vUv + vec2( 0.0,  1.0) * texel) * 0.09;
          sum += texture2D(tDiffuse, vUv + vec2( 0.0, -1.0) * texel) * 0.09;
          sum += texture2D(tDiffuse, vUv + vec2( 0.7,  0.7) * texel) * 0.07;
          sum += texture2D(tDiffuse, vUv + vec2(-0.7,  0.7) * texel) * 0.07;
          sum += texture2D(tDiffuse, vUv + vec2( 0.7, -0.7) * texel) * 0.07;
          sum += texture2D(tDiffuse, vUv + vec2(-0.7, -0.7) * texel) * 0.07;
          sum += texture2D(tDiffuse, vUv + vec2( 1.6,  0.0) * texel) * 0.04;
          sum += texture2D(tDiffuse, vUv + vec2(-1.6,  0.0) * texel) * 0.04;
          sum += texture2D(tDiffuse, vUv + vec2( 0.0,  1.6) * texel) * 0.04;
          sum += texture2D(tDiffuse, vUv + vec2( 0.0, -1.6) * texel) * 0.04;
          color = sum;
        }
      }

      // 极轻柔边缘暗角，聚焦视线至中央立体圣诞书
      float dCenter = length((vUv - vec2(0.5)) * vec2(1.15, 1.0));
      float vig = 1.0 - smoothstep(0.45, 0.96, dCenter) * uVignette;
      color.rgb *= vig;

      gl_FragColor = color;
    }
  `,
};

/**
 * 创建带选择性暖光辉光与移轴暗角的后处理管线。
 */
export function createPostFX(renderer, scene, camera) {
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  // 高阈值 1.18：严格只让发光灯珠、暖窗、顶星与壁炉散发辉光，确保白色雪毡绝不泛白！
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.22, 0.42, 1.18);
  const outputPass = new OutputPass();
  const tiltShiftPass = new ShaderPass(TiltShiftVignetteShader);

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
      bloomPass.strength = 0.08 + nf * 0.26;
      tiltShiftPass.uniforms.uVignette.value = 0.14 + nf * 0.14;
    },
    /** 响应画布尺寸变化 */
    resize(width, height, dpr) {
      composer.setPixelRatio(dpr);
      composer.setSize(width, height);
      bloomPass.setSize(width, height);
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
