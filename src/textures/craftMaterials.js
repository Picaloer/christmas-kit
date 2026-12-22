/**
 * 模块职责：离线 Canvas 程序化生成 6 大手作 PBR 材质库（对应设计图 Sheet [10/10]）。
 * 类比 Python/Go：相当于材质资产工厂，所有纹理在内存画布绘制，零网络请求、零 CORS 问题。
 */
import * as THREE from 'three';
import { createSeededRandom } from '../utils/math.js';

/**
 * 生成可平铺 CanvasTexture 及其配套 bumpMap 凹凸纹理。
 * @param {number} size 画布边长（像素）
 * @param {(ctx: CanvasRenderingContext2D, size: number, rng: () => number) => void} drawFn 纹理绘制函数
 * @param {number} [seed=42] 固定随机种子
 * @param {number} [repeatX=1] 水平平铺次数
 * @param {number} [repeatY=1] 垂直平铺次数
 * @returns {THREE.CanvasTexture}
 */
function makeTexture(size, drawFn, seed = 42, repeatX = 1, repeatY = 1, isColor = true) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size, createSeededRandom(seed));

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  // 颜色贴图需标记为 sRGB，否则经过 ACES ToneMapping 后会明显发灰发白
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * 创建全部纸艺与手作 PBR 材质集合。
 * 统一挂载到返回值上，并在销毁时通过 dispose() 释放显存。
 */
export function createCraftMaterialLibrary() {
  const textures = [];
  const track = (t) => {
    textures.push(t);
    return t;
  };

  // 1. 牛皮卡纸纹理（#E8D5B5）：随机纤维斑点与微细纸浆丝
  const kraftMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#E8D5B5';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 4200; i++) {
        const x = rng() * s;
        const y = rng() * s;
        const alpha = 0.04 + rng() * 0.08;
        ctx.fillStyle = rng() > 0.45 ? `rgba(148,112,72,${alpha})` : `rgba(255,248,232,${alpha})`;
        ctx.fillRect(x, y, 1 + rng() * 2, 1 + rng() * 1.5);
      }
      ctx.strokeStyle = 'rgba(130,96,60,0.08)';
      ctx.lineWidth = 0.7;
      for (let i = 0; i < 240; i++) {
        const x = rng() * s;
        const y = rng() * s;
        const len = 4 + rng() * 10;
        const ang = rng() * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        ctx.stroke();
      }
    }, 101, 2, 2, true)
  );

  const paperBump = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 5000; i++) {
        const v = Math.floor(100 + rng() * 56);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
    }, 102, 2, 2, false)
  );

  // 2. 压制羊毛毡纹理（柔和短纤维交错）
  const feltBump = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 2600; i++) {
        const v = Math.floor(86 + rng() * 88);
        ctx.strokeStyle = `rgba(${v},${v},${v},0.45)`;
        ctx.lineWidth = 0.9;
        const x = rng() * s;
        const y = rng() * s;
        const a = rng() * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
        ctx.stroke();
      }
    }, 201, 2, 2, false)
  );

  // 3. 瓦楞纸平行沟槽纹理
  const corrugatedBump = track(
    makeTexture(256, (ctx, s) => {
      const grad = ctx.createLinearGradient(0, 0, 16, 0);
      for (let x = 0; x < s; x += 16) {
        const g = ctx.createLinearGradient(x, 0, x + 16, 0);
        g.addColorStop(0, '#303030');
        g.addColorStop(0.5, '#efefef');
        g.addColorStop(1, '#303030');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 16, s);
      }
      void grad;
    }, 301, 3, 2, false)
  );

  // 4. 烫金箔微皱纹理
  const goldFoilBump = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 1200; i++) {
        const v = Math.floor(90 + rng() * 78);
        ctx.fillStyle = `rgba(${v},${v},${v},0.28)`;
        const rx = rng() * s;
        const ry = rng() * s;
        ctx.beginPath();
        ctx.arc(rx, ry, 2 + rng() * 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }, 401, 1, 1, false)
  );

  // 5. 亚麻布十字编织纹理
  const linenMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#DED3C0';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < s; i += 4) {
        ctx.fillStyle = i % 8 === 0 ? 'rgba(130,115,95,0.12)' : 'rgba(255,250,240,0.16)';
        ctx.fillRect(0, i, s, 2);
        ctx.fillRect(i, 0, 2, s);
      }
      for (let i = 0; i < 800; i++) {
        ctx.fillStyle = `rgba(110,95,75,${0.04 + rng() * 0.05})`;
        ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
    }, 501, 3, 3, true)
  );

  // 6. 木质工作台纹理（深暖胡桃木手工桌面，对齐参考图工作室影调，令白色立体书跃然突出）
  const woodMap = track(
    makeTexture(512, (ctx, s, rng) => {
      ctx.fillStyle = '#6A452A';
      ctx.fillRect(0, 0, s, s);
      // 宽幅深浅胡桃木板色差带
      for (let i = 0; i < 22; i++) {
        const y = rng() * s;
        const h = 20 + rng() * 54;
        ctx.fillStyle = rng() > 0.48 ? 'rgba(146,98,60,0.12)' : 'rgba(46,27,15,0.16)';
        ctx.fillRect(0, y, s, h);
      }
      // 细密暖棕胡桃木纤维纹
      for (let y = 0; y < s; y += 2) {
        const wave = Math.sin(y * 0.032 + rng() * 0.18) * 8 + Math.cos(y * 0.11) * 4;
        const tone = Math.floor(clampByte(102 + wave + (rng() - 0.5) * 14));
        ctx.fillStyle = `rgba(${tone},${Math.floor(tone * 0.67)},${Math.floor(tone * 0.42)},0.40)`;
        ctx.fillRect(0, y, s, 2);
      }
      // 细微高光木丝与柔和木板拼缝
      ctx.fillStyle = 'rgba(34,19,10,0.18)';
      ctx.fillRect(0, Math.floor(s * 0.34), s, 2);
      ctx.fillRect(0, Math.floor(s * 0.68), s, 2);
    }, 601, 2, 2, true)
  );

  // 6B. 工作台外缘径向柔和渐隐 Alpha 贴图（提前柔和消融，消除雪夜背景弧形边界）
  const deskFadeMap = track(
    makeTexture(256, (ctx, s) => {
      const grad = ctx.createRadialGradient(s / 2, s / 2, s * 0.14, s / 2, s / 2, s * 0.46);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.54, '#ffffff');
      grad.addColorStop(0.76, '#6e6e6e');
      grad.addColorStop(1, '#000000');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    }, 602, 1, 1, false)
  );

  // 7. 溜冰场冰面划痕纹理
  const iceMap = track(
    makeTexture(512, (ctx, s, rng) => {
      const grad = ctx.createRadialGradient(s / 2, s / 2, 20, s / 2, s / 2, s * 0.52);
      grad.addColorStop(0, '#DDF0F8');
      grad.addColorStop(0.68, '#B8D8E8');
      grad.addColorStop(1, '#98BED2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(255,255,255,0.48)';
      for (let i = 0; i < 42; i++) {
        ctx.lineWidth = 0.7 + rng() * 1.1;
        ctx.beginPath();
        const cx = s * (0.25 + rng() * 0.5);
        const cy = s * (0.25 + rng() * 0.5);
        const r = 24 + rng() * 75;
        const a0 = rng() * Math.PI * 2;
        ctx.arc(cx, cy, r, a0, a0 + 0.6 + rng() * 1.4);
        ctx.stroke();
      }
    }, 701, 1, 1, true)
  );

  // 8. 书页边缘层叠纹理
  const pageEdgeMap = track(
    makeTexture(128, (ctx, s, rng) => {
      ctx.fillStyle = '#EFE6D5';
      ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 3) {
        const shade = Math.floor(205 + (rng() - 0.5) * 32);
        ctx.fillStyle = `rgb(${shade},${shade - 10},${shade - 26})`;
        ctx.fillRect(0, y, s, 1.5);
      }
    }, 801, 2, 1, true)
  );

  // 9. 红白市集遮阳篷条纹贴图
  const makeStripeMap = (primaryHex) =>
    track(
      makeTexture(256, (ctx, s) => {
        const stripeW = s / 8;
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 === 0 ? primaryHex : '#F5EFEB';
          ctx.fillRect(i * stripeW, 0, stripeW, s);
        }
      }, 901, 1, 1, true)
    );

  // 10. 木屋温暖田字格透光窗贴图
  const windowMap = track(
    makeTexture(128, (ctx, s) => {
      const grad = ctx.createRadialGradient(s / 2, s / 2, 6, s / 2, s / 2, s * 0.65);
      grad.addColorStop(0, '#FFF1BD');
      grad.addColorStop(0.6, '#F2BE5C');
      grad.addColorStop(1, '#B8722B');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#6A4428';
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, s - 10, s - 10);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(s / 2, 0);
      ctx.lineTo(s / 2, s);
      ctx.moveTo(0, s / 2);
      ctx.lineTo(s, s / 2);
      ctx.stroke();
    }, 1001, 1, 1, true)
  );

  // 11. 柔和圆形雪花/星光粒子贴图（避免 PointsMaterial 默认渲染出硬边方块）
  const softDotMap = track(
    makeTexture(64, (ctx, s) => {
      const grad = ctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s * 0.48);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.45, 'rgba(255,255,255,0.88)');
      grad.addColorStop(0.8, 'rgba(245,250,255,0.28)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    }, 1101, 1, 1, true)
  );

  // 12. 书页顶面纹理（512px 高清手作棉纸雪地：柔和冷蓝雪影起伏、建筑环境光遮蔽与书脊折痕）
  const makePageTopMap = (side) =>
    track(
      makeTexture(512, (ctx, s, rng) => {
        // 温润象牙雪纸底色 + 四周轻微冷灰蓝雪影 vignette
        const bgGrad = ctx.createRadialGradient(s * (side === 'left' ? 0.62 : 0.38), s * 0.52, s * 0.08, s * 0.5, s * 0.5, s * 0.72);
        bgGrad.addColorStop(0, '#F6F1E8');
        bgGrad.addColorStop(0.65, '#ECE5DA');
        bgGrad.addColorStop(1, '#DFD7CC');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, s, s);

        // 柔和低频水彩雪坡微暗斑（打破平直白板感）
        for (let i = 0; i < 28; i++) {
          const rx = rng() * s;
          const ry = rng() * s;
          const rr = 38 + rng() * 90;
          const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, rr);
          g.addColorStop(0, rng() > 0.45 ? 'rgba(176,192,208,0.11)' : 'rgba(255,253,248,0.18)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.fillRect(rx - rr, ry - rr, rr * 2, rr * 2);
        }

        // 细腻棉纸纤维肌理
        for (let i = 0; i < 4200; i++) {
          const alpha = 0.025 + rng() * 0.045;
          ctx.fillStyle = rng() > 0.5 ? `rgba(128,112,92,${alpha})` : `rgba(255,253,249,${alpha})`;
          ctx.fillRect(rng() * s, rng() * s, 2.2, 1.6);
        }

        // 中缝书脊压痕渐变阴影
        const gx = side === 'left' ? ctx.createLinearGradient(s, 0, s - 110, 0) : ctx.createLinearGradient(0, 0, 110, 0);
        gx.addColorStop(0, 'rgba(84,64,44,0.32)');
        gx.addColorStop(0.28, 'rgba(104,82,60,0.13)');
        gx.addColorStop(1, 'rgba(243,236,224,0)');
        ctx.fillStyle = gx;
        ctx.fillRect(0, 0, s, s);

        // 精致压痕外框
        ctx.strokeStyle = 'rgba(156,132,104,0.28)';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, s - 24, s - 24);
      }, side === 'left' ? 1201 : 1202, 1, 1, true)
    );

  // 12B. 冬日市集暖灰小石砖庭院贴图（清晰石砖肌理与深灰砖缝，全景下也能一眼凝聚 4 座摊位）
  const marketCourtyardMap = track(
    makeTexture(512, (ctx, s, rng) => {
      ctx.fillStyle = '#7D7266';
      ctx.fillRect(0, 0, s, s);
      const rows = 16;
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        let x = -(r % 2) * 20;
        while (x < s) {
          const bw = 34 + Math.floor(rng() * 18);
          const tone = Math.floor((rng() - 0.5) * 30);
          const warm = Math.floor((rng() - 0.5) * 10);
          ctx.fillStyle = `rgb(${clampByte(184 + tone + warm)},${clampByte(173 + tone)},${clampByte(158 + tone - warm)})`;
          ctx.fillRect(x + 2, r * rh + 2, bw - 4, rh - 4);
          // 石块顶边微亮倒角，增强微缩质感
          ctx.fillStyle = 'rgba(255,250,242,0.16)';
          ctx.fillRect(x + 3, r * rh + 2, bw - 6, 2);
          x += bw;
        }
      }
      // 庭院外缘柔和积雪晕染（自然衔接周围雪地）
      const rim = ctx.createRadialGradient(s * 0.5, s * 0.5, s * 0.31, s * 0.5, s * 0.5, s * 0.52);
      rim.addColorStop(0, 'rgba(244,238,230,0)');
      rim.addColorStop(0.76, 'rgba(244,238,230,0.06)');
      rim.addColorStop(1, 'rgba(244,238,230,0.82)');
      ctx.fillStyle = rim;
      ctx.fillRect(0, 0, s, s);
    }, 1210, 1, 1, true)
  );

  const marketCourtyardAlpha = track(
    makeTexture(256, (ctx, s) => {
      const grad = ctx.createRadialGradient(s * 0.5, s * 0.5, s * 0.26, s * 0.5, s * 0.5, s * 0.49);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.76, '#ffffff');
      grad.addColorStop(0.92, '#777777');
      grad.addColorStop(1, '#000000');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    }, 1211, 1, 1, false)
  );

  // 13. 中心广场放射石砖牛皮纸贴图
  const plazaStoneMap = track(
    makeTexture(256, (ctx, s) => {
      ctx.fillStyle = '#E6D6BC';
      ctx.fillRect(0, 0, s, s);
      const cx = s / 2;
      const cy = s / 2;
      ctx.strokeStyle = 'rgba(130,104,76,0.32)';
      ctx.lineWidth = 2;
      for (const r of [34, 62, 92, 118]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
        ctx.lineTo(cx + Math.cos(a) * 124, cy + Math.sin(a) * 124);
        ctx.stroke();
      }
    }, 1301, 1, 1, true)
  );

  // 14. 红砖烟囱与壁炉纹理
  const brickMap = track(
    makeTexture(128, (ctx, s, rng) => {
      ctx.fillStyle = '#E5DAC8';
      ctx.fillRect(0, 0, s, s);
      const rows = 8;
      const rh = s / rows;
      const bw = s / 4;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (bw * 0.5);
        for (let c = -1; c < 5; c++) {
          const shade = Math.floor(rng() * 24 - 12);
          ctx.fillStyle = `rgb(${156 + shade},${76 + Math.floor(shade * 0.5)},${59 + Math.floor(shade * 0.4)})`;
          ctx.fillRect(c * bw + off + 2, r * rh + 2, bw - 4, rh - 4);
        }
      }
    }, 1401, 1, 1, true)
  );

  // 15. 地面柔和接触 AO 阴影贴图（强化实感抓地暗角，消除微缩建筑浮在纸面上的塑料感）
  const contactShadowMap = track(
    makeTexture(128, (ctx, s) => {
      const grad = ctx.createRadialGradient(s / 2, s / 2, 4, s / 2, s / 2, s * 0.48);
      grad.addColorStop(0, 'rgba(26,18,14,0.68)');
      grad.addColorStop(0.52, 'rgba(34,25,19,0.32)');
      grad.addColorStop(1, 'rgba(34,25,19,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    }, 1501, 1, 1, true)
  );

  // 16. 暖光灯珠光晕贴图（AdditiveBlending 轻柔发光感）
  const glowHaloMap = track(
    makeTexture(64, (ctx, s) => {
      const grad = ctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s * 0.5);
      grad.addColorStop(0, 'rgba(255,244,204,0.92)');
      grad.addColorStop(0.32, 'rgba(255,196,102,0.45)');
      grad.addColorStop(0.7, 'rgba(255,160,72,0.12)');
      grad.addColorStop(1, 'rgba(255,160,72,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);
    }, 1601, 1, 1, true)
  );

  // 17. 冬日市集木质手绘小店招贴图
  const marketSignMap = track(
    makeTexture(128, (ctx, s) => {
      ctx.fillStyle = '#E8D5B5';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = '#6C4830';
      ctx.lineWidth = 8;
      ctx.strokeRect(6, 6, s - 12, s - 12);
      ctx.fillStyle = '#9E4A3B';
      ctx.beginPath();
      ctx.arc(s / 2, s / 2, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FAF6F0';
      ctx.beginPath();
      ctx.arc(s / 2, s / 2 - 2, 10, 0, Math.PI * 2);
      ctx.fill();
    }, 1701, 1, 1, true)
  );

  // 18. 鱼鳞木瓦屋顶贴图 + 凹凸贴图（对应参考图暖深棕斜屋顶）
  const shingleRoofMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#5D3E28';
      ctx.fillRect(0, 0, s, s);
      const rows = 8;
      const cols = 8;
      const rh = s / rows;
      const cw = s / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * cw + off;
          const y = r * rh;
          const tone = Math.floor((rng() - 0.5) * 26);
          const rr = clampByte(116 + tone);
          const gg = clampByte(78 + Math.floor(tone * 0.72));
          const bb = clampByte(50 + Math.floor(tone * 0.55));
          ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
          ctx.beginPath();
          ctx.moveTo(x + 1, y);
          ctx.lineTo(x + cw - 1, y);
          ctx.lineTo(x + cw - 1, y + rh * 0.74);
          ctx.quadraticCurveTo(x + cw * 0.5, y + rh * 1.1, x + 1, y + rh * 0.74);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(42,24,14,0.48)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }
    }, 1801, 2.2, 2.0, true)
  );

  const shingleBump = track(
    makeTexture(256, (ctx, s) => {
      ctx.fillStyle = '#484848';
      ctx.fillRect(0, 0, s, s);
      const rows = 8;
      const cols = 8;
      const rh = s / rows;
      const cw = s / cols;
      for (let r = 0; r < rows; r++) {
        const off = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const x = c * cw + off;
          const y = r * rh;
          const g = ctx.createLinearGradient(0, y, 0, y + rh);
          g.addColorStop(0, '#606060');
          g.addColorStop(0.8, '#e6e6e6');
          g.addColorStop(1, '#252525');
          ctx.fillStyle = g;
          ctx.fillRect(x + 1, y, cw - 2, rh - 1);
        }
      }
    }, 1802, 2.2, 2.0, false)
  );

  // 19. 欧式半木筋暖奶油灰泥墙 + 下部木护墙板纹理
  const tudorWallMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#EDE0C8';
      ctx.fillRect(0, 0, s, s);
      // 灰泥颗粒
      for (let i = 0; i < 2400; i++) {
        const a = 0.03 + rng() * 0.05;
        ctx.fillStyle = rng() > 0.5 ? `rgba(148,120,88,${a})` : `rgba(255,250,240,${a})`;
        ctx.fillRect(rng() * s, rng() * s, 2, 2);
      }
      // 下部暖棕木护墙裙边（占底部 24%）
      const wy = Math.floor(s * 0.76);
      ctx.fillStyle = '#A87B51';
      ctx.fillRect(0, wy, s, s - wy);
      ctx.strokeStyle = 'rgba(72,46,24,0.36)';
      ctx.lineWidth = 2;
      for (let x = 0; x < s; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, wy);
        ctx.lineTo(x, s);
        ctx.stroke();
      }
      ctx.fillStyle = '#6A4428';
      ctx.fillRect(0, wy - 4, s, 8);
    }, 1901, 1, 1, true)
  );

  // 20. 砌石地基贴图 + 凹凸贴图（不规则暖灰褐石块）
  const stonePlinthMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#C9BFB0';
      ctx.fillRect(0, 0, s, s);
      const rows = 5;
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        let x = (r % 2) * -18;
        while (x < s) {
          const w = 34 + rng() * 34;
          const v = Math.floor((rng() - 0.5) * 32);
          ctx.fillStyle = `rgb(${138 + v},${128 + Math.floor(v * 0.9)},${116 + Math.floor(v * 0.8)})`;
          ctx.fillRect(x + 2, r * rh + 2, w - 4, rh - 4);
          x += w;
        }
      }
    }, 2001, 2, 1, true)
  );

  const stonePlinthBump = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#383838';
      ctx.fillRect(0, 0, s, s);
      const rows = 5;
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        let x = (r % 2) * -18;
        while (x < s) {
          const w = 34 + rng() * 34;
          const v = Math.floor(175 + rng() * 55);
          ctx.fillStyle = `rgb(${v},${v},${v})`;
          ctx.fillRect(x + 3, r * rh + 3, w - 6, rh - 6);
          x += w;
        }
      }
    }, 2002, 2, 1, false)
  );

  // 21. 横向木搭接板（Clapboard）纹理 + 凹凸（风车塔身/市集木柜/小屋内墙）
  const woodClapboardMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#B8895B';
      ctx.fillRect(0, 0, s, s);
      const rows = 10;
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        const tone = Math.floor((rng() - 0.5) * 20);
        const y = r * rh;
        const g = ctx.createLinearGradient(0, y, 0, y + rh);
        g.addColorStop(0, `rgb(${clampByte(192 + tone)},${clampByte(148 + tone)},${clampByte(102 + tone)})`);
        g.addColorStop(0.86, `rgb(${clampByte(168 + tone)},${clampByte(126 + tone)},${clampByte(82 + tone)})`);
        g.addColorStop(1, 'rgb(98,66,40)');
        ctx.fillStyle = g;
        ctx.fillRect(0, y, s, rh);
        // 竖向木板接缝
        const seamX = ((r * 73 + 31) % (s - 32)) + 16;
        ctx.fillStyle = 'rgba(72,46,24,0.34)';
        ctx.fillRect(seamX, y, 2, rh);
      }
    }, 2101, 1.5, 1.5, true)
  );

  const clapboardBump = track(
    makeTexture(256, (ctx, s) => {
      const rows = 10;
      const rh = s / rows;
      for (let r = 0; r < rows; r++) {
        const y = r * rh;
        const g = ctx.createLinearGradient(0, y, 0, y + rh);
        g.addColorStop(0, '#9a9a9a');
        g.addColorStop(0.85, '#efefef');
        g.addColorStop(1, '#303030');
        ctx.fillStyle = g;
        ctx.fillRect(0, y, s, rh);
      }
    }, 2102, 1.5, 1.5, false)
  );

  // 22. 广场石砖拼花纹理（带轻微雪霜灰缝）
  const plazaTileMap = track(
    makeTexture(256, (ctx, s, rng) => {
      ctx.fillStyle = '#E6DDD0';
      ctx.fillRect(0, 0, s, s);
      const cx = s / 2;
      const cy = s / 2;
      const rings = [28, 52, 76, 100, 124];
      for (let ri = 0; ri < rings.length - 1; ri++) {
        const rIn = rings[ri];
        const rOut = rings[ri + 1];
        const segs = 12 + ri * 4;
        for (let i = 0; i < segs; i++) {
          const a0 = (i / segs) * Math.PI * 2 + (ri % 2) * 0.14;
          const a1 = ((i + 1) / segs) * Math.PI * 2 + (ri % 2) * 0.14;
          const v = Math.floor((rng() - 0.5) * 26);
          ctx.fillStyle = `rgb(${212 + v},${198 + Math.floor(v * 0.9)},${178 + Math.floor(v * 0.8)})`;
          ctx.beginPath();
          ctx.arc(cx, cy, rOut - 1.5, a0 + 0.015, a1 - 0.015);
          ctx.arc(cx, cy, rIn + 1.5, a1 - 0.015, a0 + 0.015, true);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.fillStyle = '#C9BBA4';
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
    }, 2201, 1, 1, true)
  );

  // 23. 旋转木马烫金边框檐口装饰画板（Frieze）
  const carouselFriezeMap = track(
    makeTexture(512, (ctx, s) => {
      ctx.fillStyle = '#C99640';
      ctx.fillRect(0, 0, s, s);
      const panels = 8;
      const pw = s / panels;
      for (let i = 0; i < panels; i++) {
        const x = i * pw;
        ctx.fillStyle = '#E8B85B';
        ctx.fillRect(x + 2, 12, pw - 4, s - 24);
        ctx.fillStyle = '#F5EFEB';
        ctx.fillRect(x + 8, 28, pw - 16, s - 56);
        ctx.strokeStyle = i % 2 === 0 ? '#9E4A3B' : '#3D6A53';
        ctx.lineWidth = 4;
        ctx.strokeRect(x + 12, 34, pw - 24, s - 68);
        // 中心菱形小纹饰
        ctx.fillStyle = '#D9A04B';
        ctx.beginPath();
        ctx.moveTo(x + pw * 0.5, s * 0.34);
        ctx.lineTo(x + pw * 0.62, s * 0.5);
        ctx.lineTo(x + pw * 0.5, s * 0.66);
        ctx.lineTo(x + pw * 0.38, s * 0.5);
        ctx.closePath();
        ctx.fill();
      }
    }, 2301, 1, 1, true)
  );

  // 24. 客车厢/煤水车金线镶边护板贴图（绯红 & 墨绿双版）
  const makeCoachSideMap = (baseHex, trimHex) =>
    track(
      makeTexture(256, (ctx, s) => {
        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, s, s);
        // 纵向细木板纹
        ctx.strokeStyle = 'rgba(20,10,8,0.18)';
        ctx.lineWidth = 2;
        for (let x = 0; x < s; x += 12) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, s);
          ctx.stroke();
        }
        // 金色细边框腰线
        ctx.strokeStyle = trimHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 12, s - 20, s - 24);
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 22, s - 40, s - 44);
      }, 2401, 1, 1, true)
    );

  const coachSideRedMap = makeCoachSideMap('#9E3F32', '#E3AC52');
  const coachSideGreenMap = makeCoachSideMap('#2E5943', '#E3AC52');

  const pageTopLeftMap = makePageTopMap('left');
  const pageTopRightMap = makePageTopMap('right');
  const stripeRedMap = makeStripeMap('#9E4A3B');
  const stripeGreenMap = makeStripeMap('#3D6A53');
  const stripeTriMap = track(
    makeTexture(256, (ctx, s) => {
      const palette = ['#9E4A3B', '#F5EFEB', '#3D6A53', '#F5EFEB'];
      const stripeW = s / 12;
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = palette[i % palette.length];
        ctx.fillRect(i * stripeW, 0, stripeW, s);
      }
    }, 902, 1, 1, true)
  );

  // 统一构建常用 PBR 材质（roughness 高以还原纸张与毛毡的哑光漫反射质感）
  const materials = {
    woodDesk: new THREE.MeshStandardMaterial({
      map: woodMap,
      alphaMap: deskFadeMap,
      transparent: true,
      roughness: 0.86,
      metalness: 0.02,
      bumpMap: paperBump,
      bumpScale: 0.012,
    }),
    bookCover: new THREE.MeshStandardMaterial({
      color: 0x3b624f,
      map: feltBump,
      bumpMap: feltBump,
      bumpScale: 0.025,
      roughness: 0.9,
      metalness: 0.02,
    }),
    bookSpineGold: new THREE.MeshStandardMaterial({
      color: 0xd9a04b,
      bumpMap: goldFoilBump,
      bumpScale: 0.02,
      roughness: 0.3,
      metalness: 0.82,
    }),
    pageEdge: new THREE.MeshStandardMaterial({
      map: pageEdgeMap,
      roughness: 0.92,
      metalness: 0.0,
    }),
    paperSnow: new THREE.MeshStandardMaterial({
      color: 0xf5efeb,
      bumpMap: paperBump,
      bumpScale: 0.018,
      roughness: 0.93,
      metalness: 0.0,
    }),
    pageLinen: new THREE.MeshStandardMaterial({
      map: linenMap,
      bumpMap: paperBump,
      bumpScale: 0.016,
      roughness: 0.95,
      metalness: 0.0,
    }),
    pageTopLeft: new THREE.MeshStandardMaterial({
      map: pageTopLeftMap,
      bumpMap: paperBump,
      bumpScale: 0.015,
      roughness: 0.94,
    }),
    pageTopRight: new THREE.MeshStandardMaterial({
      map: pageTopRightMap,
      bumpMap: paperBump,
      bumpScale: 0.015,
      roughness: 0.94,
    }),
    plazaStone: new THREE.MeshStandardMaterial({
      map: plazaStoneMap,
      bumpMap: paperBump,
      bumpScale: 0.022,
      roughness: 0.9,
    }),
    brick: new THREE.MeshStandardMaterial({
      map: brickMap,
      bumpMap: paperBump,
      bumpScale: 0.032,
      roughness: 0.88,
    }),
    scissorBlue: new THREE.MeshStandardMaterial({
      color: 0x3b6e8f,
      roughness: 0.42,
      metalness: 0.08,
    }),
    stoneBase: new THREE.MeshStandardMaterial({
      color: 0x8e8377,
      bumpMap: paperBump,
      bumpScale: 0.03,
      roughness: 0.92,
    }),
    coal: new THREE.MeshStandardMaterial({
      color: 0x26292e,
      roughness: 0.88,
      metalness: 0.12,
    }),
    kraft: new THREE.MeshStandardMaterial({
      map: kraftMap,
      bumpMap: paperBump,
      bumpScale: 0.02,
      roughness: 0.88,
      metalness: 0.0,
    }),
    corrugatedBrown: new THREE.MeshStandardMaterial({
      color: 0xb18356,
      bumpMap: corrugatedBump,
      bumpScale: 0.045,
      roughness: 0.86,
      metalness: 0.02,
    }),
    cottageWood: new THREE.MeshStandardMaterial({
      color: 0xc29364,
      bumpMap: corrugatedBump,
      bumpScale: 0.024,
      roughness: 0.85,
      metalness: 0.02,
    }),
    feltGreen: new THREE.MeshStandardMaterial({
      color: 0x3d6a53,
      bumpMap: feltBump,
      bumpScale: 0.032,
      roughness: 0.92,
      metalness: 0.0,
    }),
    feltGreenLight: new THREE.MeshStandardMaterial({
      color: 0x4f8368,
      bumpMap: feltBump,
      bumpScale: 0.028,
      roughness: 0.9,
      metalness: 0.0,
    }),
    crimson: new THREE.MeshStandardMaterial({
      color: 0x9e4a3b,
      bumpMap: feltBump,
      bumpScale: 0.026,
      roughness: 0.86,
      metalness: 0.02,
    }),
    twilightBlue: new THREE.MeshStandardMaterial({
      color: 0x233446,
      bumpMap: feltBump,
      bumpScale: 0.02,
      roughness: 0.72,
      metalness: 0.14,
    }),
    goldFoil: new THREE.MeshStandardMaterial({
      color: 0xe3ac52,
      bumpMap: goldFoilBump,
      bumpScale: 0.022,
      roughness: 0.28,
      metalness: 0.8,
      emissive: 0x6b4308,
      emissiveIntensity: 0.2,
    }),
    cotton: new THREE.MeshStandardMaterial({
      color: 0xfbf8f3,
      bumpMap: feltBump,
      bumpScale: 0.036,
      roughness: 0.98,
      metalness: 0.0,
    }),
    ice: new THREE.MeshStandardMaterial({
      map: iceMap,
      roughness: 0.18,
      metalness: 0.16,
      emissive: 0x224a62,
      emissiveIntensity: 0.08,
    }),
    awningRed: new THREE.MeshStandardMaterial({
      map: stripeRedMap,
      bumpMap: feltBump,
      bumpScale: 0.018,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    awningGreen: new THREE.MeshStandardMaterial({
      map: stripeGreenMap,
      bumpMap: feltBump,
      bumpScale: 0.018,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    awningTri: new THREE.MeshStandardMaterial({
      map: stripeTriMap,
      bumpMap: feltBump,
      bumpScale: 0.018,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    windowGlow: new THREE.MeshStandardMaterial({
      map: windowMap,
      roughness: 0.45,
      emissive: 0xffb84c,
      emissiveMap: windowMap,
      emissiveIntensity: 0.5,
    }),
    lanternBulb: new THREE.MeshStandardMaterial({
      color: 0xffe4a0,
      emissive: 0xffb842,
      emissiveIntensity: 0.8,
      roughness: 0.25,
    }),
    barkDark: new THREE.MeshStandardMaterial({
      color: 0x6c4830,
      bumpMap: paperBump,
      bumpScale: 0.025,
      roughness: 0.9,
    }),
    metalDark: new THREE.MeshStandardMaterial({
      color: 0x3b4147,
      roughness: 0.42,
      metalness: 0.68,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: 0xc99640,
      roughness: 0.32,
      metalness: 0.78,
    }),
    contactShadow: new THREE.MeshBasicMaterial({
      map: contactShadowMap,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      opacity: 0.86,
    }),
    marketSign: new THREE.MeshStandardMaterial({
      map: marketSignMap,
      roughness: 0.86,
    }),
    headlampBeam: new THREE.MeshBasicMaterial({
      color: 0xffe09c,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    shingleRoof: new THREE.MeshStandardMaterial({
      map: shingleRoofMap,
      bumpMap: shingleBump,
      bumpScale: 0.055,
      roughness: 0.88,
      metalness: 0.02,
    }),
    tudorWall: new THREE.MeshStandardMaterial({
      map: tudorWallMap,
      bumpMap: paperBump,
      bumpScale: 0.024,
      roughness: 0.9,
      metalness: 0.0,
    }),
    stonePlinth: new THREE.MeshStandardMaterial({
      map: stonePlinthMap,
      bumpMap: stonePlinthBump,
      bumpScale: 0.048,
      roughness: 0.92,
      metalness: 0.02,
    }),
    woodClapboard: new THREE.MeshStandardMaterial({
      map: woodClapboardMap,
      bumpMap: clapboardBump,
      bumpScale: 0.036,
      roughness: 0.86,
      metalness: 0.02,
    }),
    plazaTile: new THREE.MeshStandardMaterial({
      map: plazaTileMap,
      bumpMap: paperBump,
      bumpScale: 0.026,
      roughness: 0.9,
      metalness: 0.0,
    }),
    marketCourtyard: new THREE.MeshStandardMaterial({
      map: marketCourtyardMap,
      alphaMap: marketCourtyardAlpha,
      bumpMap: paperBump,
      bumpScale: 0.02,
      transparent: true,
      roughness: 0.92,
      metalness: 0.0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    carouselFrieze: new THREE.MeshStandardMaterial({
      map: carouselFriezeMap,
      bumpMap: goldFoilBump,
      bumpScale: 0.018,
      roughness: 0.45,
      metalness: 0.42,
    }),
    coachSideRed: new THREE.MeshStandardMaterial({
      map: coachSideRedMap,
      bumpMap: paperBump,
      bumpScale: 0.018,
      roughness: 0.72,
      metalness: 0.14,
    }),
    coachSideGreen: new THREE.MeshStandardMaterial({
      map: coachSideGreenMap,
      bumpMap: paperBump,
      bumpScale: 0.018,
      roughness: 0.72,
      metalness: 0.14,
    }),
  };

  /**
   * 折痕蓝图线框材质（Sheet [03/10] 虚线折痕模式）。
   */
  const foldLineMaterial = new THREE.LineBasicMaterial({
    color: 0x9e4a3b,
    transparent: true,
    opacity: 0.78,
  });

  return {
    materials,
    softDotMap,
    glowHaloMap,
    foldLineMaterial,
    /** 为指定网格附着折痕边线，默认隐藏，由“折痕裁切蓝图”开关统一切换 */
    attachFoldLines(mesh, targetList) {
      if (!mesh || !mesh.geometry) return;
      const edges = new THREE.EdgesGeometry(mesh.geometry, 24);
      const lines = new THREE.LineSegments(edges, foldLineMaterial);
      lines.visible = false;
      lines.renderOrder = 4;
      mesh.add(lines);
      targetList.push(lines);
    },
    dispose() {
      textures.forEach((t) => t.dispose());
      Object.values(materials).forEach((m) => m.dispose());
      foldLineMaterial.dispose();
    },
  };
}

function clampByte(v) {
  return Math.max(0, Math.min(255, v));
}
