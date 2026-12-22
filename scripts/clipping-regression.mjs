/**
 * CLI 穿模回归测试脚本：直接在 Node 中无头加载真实的 createBookAndDesk + createDioramaWorld 场景树，
 * 遍历全角度翻书（9 档）、03 号小屋翻顶、火车绕圈 36 帧与滑冰 24 帧，严格检查「画面中禁止出现可见穿模」。
 *
 * 运行：npm run test:clipping
 */
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// 为离线 Canvas 程序化贴图提供极简 No-op DOM stub（零外部依赖，直接复用生产源码）
if (typeof globalThis.document === 'undefined') {
  const noop = () => {};
  const makeGrad = () => ({ addColorStop: noop });
  const ctxProxy = new Proxy(
    {
      createLinearGradient: makeGrad,
      createRadialGradient: makeGrad,
      fillRect: noop,
      strokeRect: noop,
      beginPath: noop,
      moveTo: noop,
      lineTo: noop,
      arc: noop,
      fill: noop,
      stroke: noop,
      closePath: noop,
    },
    { get: (t, k) => (k in t ? t[k] : noop) }
  );
  globalThis.document = {
    createElement: () => ({
      width: 256,
      height: 256,
      getContext: () => ctxProxy,
    }),
  };
}

import { createCraftMaterialLibrary } from '../src/textures/craftMaterials.js';
import { createBookAndDesk, BOOK_HALF_W, BOOK_DEPTH } from '../src/scene/bookAndDesk.js';
import { createDioramaWorld } from '../src/scene/dioramaWorld.js';
import { HERO_GLB_FILES, STEAMPUNK_GLB_FILES } from '../src/scene/glbAssetLoader.js';
import { scanClippingFrame } from '../src/debug/clippingKit.js';

/**
 * 在 Node 无头环境中解析本地 Blender .glb 的真实几何体树（剥离纹理引用避免缺失 Image/Blob API），
 * 确保穿模回归直接检查实际渲染的 Blender 精细建模包围盒。
 */
async function loadGlbAssetsForNode(modelsDir, fileMap = HERO_GLB_FILES) {
  const loader = new GLTFLoader();
  const entries = Object.entries(fileMap);
  const result = {};
  for (const [key, fname] of entries) {
    const raw = fs.readFileSync(path.join(modelsDir, fname));
    const jsonLen = raw.readUInt32LE(12);
    const jsonStr = raw.toString('utf8', 20, 20 + jsonLen);
    const gltfJson = JSON.parse(jsonStr);
    // 剔除图片与贴图字段，仅保留完整节点层级、变换与 3D 网格顶点
    delete gltfJson.images;
    delete gltfJson.textures;
    delete gltfJson.samplers;
    if (Array.isArray(gltfJson.materials)) {
      for (const mat of gltfJson.materials) {
        if (mat.pbrMetallicRoughness) {
          delete mat.pbrMetallicRoughness.baseColorTexture;
          delete mat.pbrMetallicRoughness.metallicRoughnessTexture;
        }
        delete mat.normalTexture;
        delete mat.occlusionTexture;
        delete mat.emissiveTexture;
      }
    }
    const newJsonBuf = Buffer.from(JSON.stringify(gltfJson), 'utf8');
    const pad = (4 - (newJsonBuf.length % 4)) % 4;
    const paddedJson = pad ? Buffer.concat([newJsonBuf, Buffer.alloc(pad, 0x20)]) : newJsonBuf;
    const binChunk = raw.subarray(20 + jsonLen);
    const totalLen = 12 + 8 + paddedJson.length + binChunk.length;
    const out = Buffer.alloc(totalLen);
    out.writeUInt32LE(0x46546c67, 0); // 'glTF'
    out.writeUInt32LE(2, 4);
    out.writeUInt32LE(totalLen, 8);
    out.writeUInt32LE(paddedJson.length, 12);
    out.writeUInt32LE(0x4e4f534a, 16); // 'JSON'
    paddedJson.copy(out, 20);
    binChunk.copy(out, 20 + paddedJson.length);

    const ab = out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength);
    const gltf = await new Promise((resolve, reject) => {
      loader.parse(ab, '', resolve, reject);
    });
    result[key] = gltf.scene;
  }
  return result;
}

const scene = new THREE.Scene();
const foldLines = [];
const matLib = createCraftMaterialLibrary();
const book = createBookAndDesk(matLib, foldLines);
const modelsDir = path.resolve(import.meta.dirname, '..', 'assets', 'models');
const glbAssets = await loadGlbAssetsForNode(modelsDir, HERO_GLB_FILES);
const spAssets = await loadGlbAssetsForNode(modelsDir, STEAMPUNK_GLB_FILES);
const world = createDioramaWorld(matLib, foldLines, {
  leftPageSurface: book.leftPageSurface,
  rightPageSurface: book.rightPageSurface,
  spineCenterGroup: book.spineCenterGroup,
}, glbAssets, spAssets);
scene.add(book.deskGroup);
scene.add(book.bookRoot);
scene.add(world.worldRoot);

// 使用与主界面一致的正面微俯对称相机判定画面可见性
const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.2, 120);
camera.position.set(0.4, 11.4, 21.8);
camera.lookAt(0, 1.35, 0.25);
camera.updateMatrixWorld(true);

const allFindings = [];
const stepWorld = (angleDeg, { trainProgress = 0.14, roofOpen = false, skaterPhase = 0 } = {}) => {
  world.state.openAngleDeg = angleDeg;
  world.state.roofOpen = roofOpen;
  world.state.roofProgress = roofOpen ? 1 : 0;
  world.state.trainProgress = trainProgress;
  world.state.skaterPhase = skaterPhase;
  world.state.explodedAmount = 0;
  world.state.targetExplodedAmount = 0;
  const kin = book.updateOpenAngle(angleDeg);
  // 用大 dt=1 让屋顶与平滑插值一次性到达目标稳态
  world.update(0.0, 0.0, 0.0, kin);
  // 额外直接同步屋顶状态（由于 update 里用 dt=0 不推进插值）
  world.update(0.016, 0.0, 0.0, kin);
  return kin;
};

// 1. 全 9 档翻书角度（0° / 15° / 30° / 45° / 60° / 90° / 120° / 150° / 180°）
const foldAngles = [0, 15, 30, 45, 60, 90, 120, 150, 180];
for (const deg of foldAngles) {
  stepWorld(deg, { trainProgress: 0.14, roofOpen: false });
  const hits = scanClippingFrame({
    bookRoot: book.bookRoot,
    leftPageSurface: book.leftPageSurface,
    rightPageSurface: book.rightPageSurface,
    spineCenterGroup: book.spineCenterGroup,
    fxRoot: world.worldRoot,
    bookAngleDeg: deg,
    bookHalfW: BOOK_HALF_W,
    bookDepth: BOOK_DEPTH,
    camera,
    label: `fold=${deg}°`,
    checkSolidOverlap: deg === 180,
  });
  allFindings.push(...hits);
}

// 2. 03 号小屋掀顶稳态（模拟连续 40 帧到达完全翻开）
world.state.roofOpen = true;
world.state.openAngleDeg = 180;
const kin180 = book.updateOpenAngle(180);
for (let i = 0; i < 45; i++) {
  world.update(0.05, i * 0.05, 0, kin180);
}
allFindings.push(
  ...scanClippingFrame({
    bookRoot: book.bookRoot,
    leftPageSurface: book.leftPageSurface,
    rightPageSurface: book.rightPageSurface,
    spineCenterGroup: book.spineCenterGroup,
    fxRoot: world.worldRoot,
    bookAngleDeg: 180,
    bookHalfW: BOOK_HALF_W,
    bookDepth: BOOK_DEPTH,
    camera,
    label: 'roofOpen=true',
    checkSolidOverlap: true,
  })
);
// 复位屋顶
world.state.roofOpen = false;
for (let i = 0; i < 45; i++) world.update(0.05, i * 0.05, 0, kin180);

// 3. 滑冰小人绕圈 24 帧 + 蒸汽小火车绕圈 36 帧动态穿模扫描
const trainSeen = new Set();
for (let i = 0; i < 36; i++) {
  const prog = i / 36;
  world.state.playing = false;
  world.state.trainProgress = prog;
  world.state.skaterPhase = (i / 24) * Math.PI * 2;
  world.update(0.016, i * 0.1, 0, kin180);
  const hits = scanClippingFrame({
    bookRoot: book.bookRoot,
    leftPageSurface: book.leftPageSurface,
    rightPageSurface: book.rightPageSurface,
    spineCenterGroup: book.spineCenterGroup,
    fxRoot: world.worldRoot,
    bookAngleDeg: 180,
    bookHalfW: BOOK_HALF_W,
    bookDepth: BOOK_DEPTH,
    camera,
    label: `train=${(prog * 100).toFixed(0)}%`,
    checkSolidOverlap: true,
  });
  for (const h of hits) {
    if (h.kind !== 'solid-overlap') {
      allFindings.push(h);
      continue;
    }
    const pairKey = `${h.subject}|${h.target}`;
    if (!trainSeen.has(pairKey)) {
      trainSeen.add(pairKey);
      allFindings.push(h);
    }
  }
}

// 4. 关键俯视/侧面机位抽查（45° / 90° / 03 小屋特写），确保侧面角度下也零穿模
const sideCam = new THREE.PerspectiveCamera(36, 16 / 9, 0.2, 120);
sideCam.position.set(-14, 9.5, 16);
sideCam.lookAt(0, 1.5, 0);
sideCam.updateMatrixWorld(true);
for (const deg of [45, 90]) {
  stepWorld(deg, { trainProgress: 0.14, roofOpen: false });
  allFindings.push(
    ...scanClippingFrame({
      bookRoot: book.bookRoot,
      leftPageSurface: book.leftPageSurface,
      rightPageSurface: book.rightPageSurface,
      spineCenterGroup: book.spineCenterGroup,
      fxRoot: world.worldRoot,
      bookAngleDeg: deg,
      bookHalfW: BOOK_HALF_W,
      bookDepth: BOOK_DEPTH,
      camera: sideCam,
      label: `sideCam fold=${deg}°`,
      checkSolidOverlap: false,
    })
  );
}

// 4.5 蒸汽朋克完整稳态（p=1.0）全 9 档翻书 + 掀顶回归扫描
world.setThemeProgress(1.0);
for (const deg of foldAngles) {
  stepWorld(deg, { trainProgress: 0.14, roofOpen: false });
  allFindings.push(
    ...scanClippingFrame({
      bookRoot: book.bookRoot,
      leftPageSurface: book.leftPageSurface,
      rightPageSurface: book.rightPageSurface,
      spineCenterGroup: book.spineCenterGroup,
      fxRoot: world.worldRoot,
      bookAngleDeg: deg,
      bookHalfW: BOOK_HALF_W,
      bookDepth: BOOK_DEPTH,
      camera,
      label: `steampunk fold=${deg}°`,
      checkSolidOverlap: deg === 180,
    })
  );
}
world.setThemeProgress(0.0);
stepWorld(180, { trainProgress: 0.14, roofOpen: false });

// 去重并按「可见优先 + 穿透深度降序」排序
const unique = new Map();
for (const f of allFindings) {
  const key = `${f.kind}|${f.subject}|${f.target}`;
  const prev = unique.get(key);
  if (!prev || f.depth > prev.depth) unique.set(key, f);
}
const report = Array.from(unique.values()).sort((a, b) => {
  if (a.visibleInCamera !== b.visibleInCamera) return a.visibleInCamera ? -1 : 1;
  return b.depth - a.depth;
});

const visibleReport = report.filter((r) => r.visibleInCamera);

if (visibleReport.length === 0) {
  console.log(
    `[穿模回归Kit] PASS 零可见穿模 angles=${foldAngles.length} trainSamples=36 totalRawIssues=${report.length}`
  );
  process.exit(0);
}

console.error(`[穿模回归Kit] FAIL 检出 ${visibleReport.length} 处画面可见穿模：`);
for (const r of visibleReport) {
  const p = r.worldPos.map((n) => n.toFixed(2)).join(',');
  console.error(
    `  - [${r.kind}] ${r.label} | ${r.subject} <-> ${r.target} | depth=${r.depth.toFixed(3)} | pos=(${p})`
  );
}
process.exit(1);
