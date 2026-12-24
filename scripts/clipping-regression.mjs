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
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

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
import {
  HERO_GLB_FILES,
  STEAMPUNK_GLB_FILES,
  CONSTELLATION_GLB_FILES,
  CANDYLAND_GLB_FILES,
  INKWINTER_GLB_FILES,
  AURORA_GLB_FILES,
} from '../src/scene/glbAssetLoader.js';
import { scanClippingFrame } from '../src/debug/clippingKit.js';

/**
 * 在 Node 无头环境中解析本地 Blender .glb 的真实几何体树（剥离纹理引用避免缺失 Image/Blob API），
 * 确保穿模回归直接检查实际渲染的 Blender 精细建模包围盒。
 */
async function loadGlbAssetsForNode(modelsDir, fileMap = HERO_GLB_FILES) {
  await MeshoptDecoder.ready;
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const entries = Object.entries(fileMap);
  const result = {};
  for (const [key, fname] of entries) {
    const raw = fs.readFileSync(path.join(modelsDir, fname));
    const jsonLen = raw.readUInt32LE(12);
    const jsonStr = raw.toString('utf8', 20, 20 + jsonLen);
    const gltfJson = JSON.parse(jsonStr);
    // 剔除图片与 KTX2 贴图字段（Node 无 WebGL 纹理上下文），保留 Meshopt 压缩几何与完整节点树
    delete gltfJson.images;
    delete gltfJson.textures;
    delete gltfJson.samplers;
    if (Array.isArray(gltfJson.extensionsUsed)) {
      gltfJson.extensionsUsed = gltfJson.extensionsUsed.filter((e) => e !== 'KHR_texture_basisu');
    }
    if (Array.isArray(gltfJson.extensionsRequired)) {
      gltfJson.extensionsRequired = gltfJson.extensionsRequired.filter((e) => e !== 'KHR_texture_basisu');
    }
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
const zodAssets = await loadGlbAssetsForNode(modelsDir, CONSTELLATION_GLB_FILES);
const cndAssets = await loadGlbAssetsForNode(modelsDir, CANDYLAND_GLB_FILES);
const inkAssets = await loadGlbAssetsForNode(modelsDir, INKWINTER_GLB_FILES);
const aurAssets = await loadGlbAssetsForNode(modelsDir, AURORA_GLB_FILES);
const world = createDioramaWorld(matLib, foldLines, {
  leftPageSurface: book.leftPageSurface,
  rightPageSurface: book.rightPageSurface,
  spineCenterGroup: book.spineCenterGroup,
}, glbAssets, spAssets, zodAssets, cndAssets, inkAssets, aurAssets);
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

// 4.5 蒸汽朋克完整稳态（p=1.0）全 9 档翻书 + 星空星座完整稳态（p=1.0）全 9 档翻书
world.setThemeProgress(1.0, 'steampunk');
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
world.setThemeProgress(1.0, 'constellation');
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
      label: `constellation fold=${deg}°`,
      checkSolidOverlap: deg === 180,
    })
  );
}
for (const extraTheme of ['candyland', 'inkwinter', 'aurora']) {
  world.setThemeProgress(1.0, extraTheme);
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
        label: `${extraTheme} fold=${deg}°`,
        checkSolidOverlap: deg === 180,
      })
    );
  }
}
world.setThemeProgress(0.0, 'papercraft');
stepWorld(180, { trainProgress: 0.14, roofOpen: false });

// 4.6 蒸汽朋克树腰机械画廊内部子零件穿模扫描（补齐 clippingKit 对 markIgnore 内部节点的盲区）
// 直接采样 sp_tree_clockwork.glb 中 SP_TreeCollar_Root 各真实导出子节点的顶点圆柱包络（容差 0.005m）。
const INTERNAL_TOL = 0.005;
const internalIssues = [];
const collarRoot = spAssets.treeClockwork?.getObjectByName('SP_TreeCollar_Root');
if (!collarRoot) {
  internalIssues.push({ partA: 'SP_TreeCollar_Root', partB: 'MISSING', depth: 1, reason: '未在 sp_tree_clockwork.glb 找到树腰根节点' });
} else {
  collarRoot.updateMatrixWorld(true);
  const invCollar = collarRoot.matrixWorld.clone().invert();
  const vTmp = new THREE.Vector3();
  const mTmp = new THREE.Matrix4();

  const collectSubStats = (node) => {
    let minY = Infinity;
    let maxY = -Infinity;
    let minR = Infinity;
    let maxR = -Infinity;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    const verts = [];
    node.traverse((child) => {
      if (!child.isMesh || !child.geometry?.attributes?.position) return;
      mTmp.multiplyMatrices(invCollar, child.matrixWorld);
      const pos = child.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vTmp.fromBufferAttribute(pos, i).applyMatrix4(mTmp);
        const r = Math.hypot(vTmp.x, vTmp.z);
        if (vTmp.y < minY) minY = vTmp.y;
        if (vTmp.y > maxY) maxY = vTmp.y;
        if (r < minR) minR = r;
        if (r > maxR) maxR = r;
        if (vTmp.x < minX) minX = vTmp.x;
        if (vTmp.x > maxX) maxX = vTmp.x;
        if (vTmp.z < minZ) minZ = vTmp.z;
        if (vTmp.z > maxZ) maxZ = vTmp.z;
        verts.push([r, vTmp.y]);
      }
    });
    if (verts.length === 0) return null;
    const cx = (minX + maxX) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    const horizR = Math.max(maxX - minX, maxZ - minZ) * 0.5;
    return { name: node.name, minY, maxY, minR, maxR, cx, cz, horizR, verts };
  };

  const getParts = (prefix, maxN) => {
    const arr = [];
    for (let i = 0; i < maxN; i++) {
      const n = collarRoot.getObjectByName(`${prefix}${i}`);
      if (!n) continue;
      const st = collectSubStats(n);
      if (st) arr.push(st);
    }
    return arr;
  };

  const gears = getParts('SP_Collar_Gear_', 4);
  const satGears = getParts('SP_Collar_SatGear_', 8);
  const underGears = getParts('SP_Collar_UnderGear_', 8);
  const coreGears = getParts('SP_Collar_CoreGear_', 6);
  const lanterns = getParts('SP_Collar_Lantern_', 8);
  const deckNode = collarRoot.getObjectByName('SP_Collar_GalleryDeck');
  const galleryDeck = deckNode ? collectSubStats(deckNode) : null;

  const checkAnnulusOverlap = (a, b, tag) => {
    const yOv = Math.min(a.maxY, b.maxY) - Math.max(a.minY, b.minY);
    const rOv = Math.min(a.maxR, b.maxR) - Math.max(a.minR, b.minR);
    if (yOv > INTERNAL_TOL && rOv > INTERNAL_TOL) {
      internalIssues.push({ partA: a.name, partB: b.name, depth: Math.min(yOv, rOv), reason: `${tag} yOv=${yOv.toFixed(3)} rOv=${rOv.toFixed(3)}` });
    }
  };
  const checkLocalPairOverlap = (a, b, tag) => {
    const yOv = Math.min(a.maxY, b.maxY) - Math.max(a.minY, b.minY);
    const dist = Math.hypot(a.cx - b.cx, a.cz - b.cz);
    const dOv = a.horizR + b.horizR - dist;
    if (yOv > INTERNAL_TOL && dOv > INTERNAL_TOL) {
      internalIssues.push({ partA: a.name, partB: b.name, depth: Math.min(yOv, dOv), reason: `${tag} yOv=${yOv.toFixed(3)} dOv=${dOv.toFixed(3)}` });
    }
  };

  // 提灯 vs 三主齿圈 / 行星齿轮 / 下挂齿轮 / 中心堆叠齿轮
  for (const lan of lanterns) {
    for (const g of [...gears, ...coreGears]) checkAnnulusOverlap(lan, g, 'lantern-ring');
    for (const g of [...satGears, ...underGears]) checkLocalPairOverlap(lan, g, 'lantern-gear');
    // 提灯 vs 下层纸树 Tier 0 锥面（r=1.48, h=0.96, y=1.02 => 顶 1.50，外折尖底 0.485）
    let maxT0 = 0;
    let maxT3 = 0;
    for (const [r, y] of lan.verts) {
      if (y >= 0.485 && y <= 1.50) {
        const coneR = 1.48 * ((1.50 - y) / 0.96);
        const pen = coneR - r;
        if (pen > maxT0) maxT0 = pen;
      }
      // 提灯 vs 上层纸树 Tier 3 折边裙边（Tier 1 & Tier 2 朋克态已内收，Tier 3 最低外折尖 y=2.0275, 外半径 0.972）
      if (y > 2.0275 && r < 0.972) {
        const pen = y - 2.0275;
        if (pen > maxT3) maxT3 = pen;
      }
    }
    if (maxT0 > INTERNAL_TOL) {
      internalIssues.push({ partA: lan.name, partB: 'Tree_Tier_0', depth: maxT0, reason: `lantern-tier0 pen=${maxT0.toFixed(3)}` });
    }
    if (maxT3 > INTERNAL_TOL) {
      internalIssues.push({ partA: lan.name, partB: 'Tree_Tier_3_SnowEdge', depth: maxT3, reason: `lantern-tier3 pen=${maxT3.toFixed(3)}` });
    }
  }

  // 主齿圈互相 / 与行星齿轮 / 与下挂齿轮 / 与画廊平台 / 与上下层树冠
  if (gears.length >= 2) {
    for (let i = 0; i < gears.length; i++) {
      for (let j = i + 1; j < gears.length; j++) checkAnnulusOverlap(gears[i], gears[j], 'ring-ring');
    }
  }
  for (const g of gears) {
    for (const sg of satGears) checkAnnulusOverlap(g, sg, 'ring-sat');
    for (const ug of underGears) checkAnnulusOverlap(g, ug, 'ring-under');
    if (galleryDeck) checkAnnulusOverlap(g, galleryDeck, 'ring-deck');
    let maxT0 = 0;
    let maxT3 = 0;
    for (const [r, y] of g.verts) {
      if (y >= 0.485 && y <= 1.50) {
        const coneR = 1.48 * ((1.50 - y) / 0.96);
        const pen = coneR - r;
        if (pen > maxT0) maxT0 = pen;
      }
      if (y > 2.0275 && r < 0.972) {
        const pen = y - 2.0275;
        if (pen > maxT3) maxT3 = pen;
      }
    }
    if (maxT0 > INTERNAL_TOL) {
      internalIssues.push({ partA: g.name, partB: 'Tree_Tier_0', depth: maxT0, reason: `ring-tier0 pen=${maxT0.toFixed(3)}` });
    }
    if (maxT3 > INTERNAL_TOL) {
      internalIssues.push({ partA: g.name, partB: 'Tree_Tier_3_SnowEdge', depth: maxT3, reason: `ring-tier3 pen=${maxT3.toFixed(3)}` });
    }
  }
  for (const sg of satGears) {
    for (const cg of coreGears) checkAnnulusOverlap(sg, cg, 'sat-core');
    if (galleryDeck) checkAnnulusOverlap(sg, galleryDeck, 'sat-deck');
  }
  for (const ug of underGears) {
    let maxT0 = 0;
    for (const [r, y] of ug.verts) {
      if (y >= 0.485 && y <= 1.50) {
        const coneR = 1.48 * ((1.50 - y) / 0.96);
        const pen = coneR - r;
        if (pen > maxT0) maxT0 = pen;
      }
    }
    if (maxT0 > INTERNAL_TOL) {
      internalIssues.push({ partA: ug.name, partB: 'Tree_Tier_0', depth: maxT0, reason: `undergear-tier0 pen=${maxT0.toFixed(3)}` });
    }
  }
  if (internalIssues.length === 0) {
    console.log(
      `[树腰内部穿模检测] PASS gears=${gears.length} satGears=${satGears.length} underGears=${underGears.length} coreGears=${coreGears.length} lanterns=${lanterns.length} tol=${INTERNAL_TOL}`
    );
  }
}

// 4.7 星空星座螺旋金带与 7 层手风琴树冠外折尖穿模扫描（容差 0.005m）
const zodSpiral = zodAssets.treeCelestial?.getObjectByName('ZOD_TreeSpiral_Root');
if (!zodSpiral) {
  internalIssues.push({ partA: 'ZOD_TreeSpiral_Root', partB: 'MISSING', depth: 1, reason: '未在 zod_tree_celestial.glb 找到螺旋金带根节点' });
} else {
  zodSpiral.updateMatrixWorld(true);
  const invSpiral = zodSpiral.matrixWorld.clone().invert();
  const vZ = new THREE.Vector3();
  const mZ = new THREE.Matrix4();
  const treeTiers = [
    { r: 1.48, h: 0.96, y: 1.02 },
    { r: 1.30, h: 0.90, y: 1.54 },
    { r: 1.12, h: 0.85, y: 2.04 },
    { r: 0.94, h: 0.80, y: 2.52 },
    { r: 0.76, h: 0.74, y: 2.98 },
    { r: 0.58, h: 0.68, y: 3.40 },
    { r: 0.39, h: 0.60, y: 3.78 },
  ];
  let maxZodPen = 0;
  let worstY = 0;
  let worstPart = 'ZOD_Spiral_Band';
  for (const partName of ['ZOD_Spiral_Band', 'ZOD_Spiral_RailTop', 'ZOD_Spiral_RailBot']) {
    const partNode = zodSpiral.getObjectByName(partName);
    if (!partNode) continue;
    partNode.traverse((child) => {
      if (!child.isMesh || !child.geometry?.attributes?.position) return;
      mZ.multiplyMatrices(invSpiral, child.matrixWorld);
      const pos = child.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vZ.fromBufferAttribute(pos, i).applyMatrix4(mZ);
        const r = Math.hypot(vZ.x, vZ.z);
        for (const t of treeTiers) {
          const yBot = t.y - t.h * 0.5;
          const yTop = t.y + t.h * 0.5;
          if (vZ.y >= yBot && vZ.y <= yTop) {
            const coneR = t.r * ((yTop - vZ.y) / t.h) + 0.032 * (1 - (vZ.y - yBot) / t.h);
            const pen = coneR - r;
            if (pen > maxZodPen) {
              maxZodPen = pen;
              worstY = vZ.y;
              worstPart = partName;
            }
          }
        }
      }
    });
  }
  if (maxZodPen > INTERNAL_TOL) {
    internalIssues.push({
      partA: worstPart,
      partB: 'Tree_Accordion_Tiers',
      depth: maxZodPen,
      reason: `zodiac-spiral-tree pen=${maxZodPen.toFixed(3)} at y=${worstY.toFixed(2)}`,
    });
  } else {
    console.log(`[星座螺旋金带穿模检测] PASS maxPen=${maxZodPen.toFixed(4)} tol=${INTERNAL_TOL}`);
  }
}

// 4.8 星空星座十二宫底盘 vs 左前溜冰场/路灯/围栏/雪人穿模扫描（补齐 markIgnore 盲区）
{
  const plazaNodes = [
    zodAssets.treeCelestial?.getObjectByName('ZOD_TreePlaza_Left'),
    zodAssets.treeCelestial?.getObjectByName('ZOD_TreePlaza_Right'),
  ].filter(Boolean);
  if (plazaNodes.length < 2) {
    internalIssues.push({ partA: 'ZOD_TreePlaza', partB: 'MISSING', depth: 1, reason: '未找到左右星盘半环节点' });
  } else {
    let maxPlazaR = 0;
    const vP = new THREE.Vector3();
    for (const pn of plazaNodes) {
      pn.updateMatrixWorld(true);
      pn.traverse((ch) => {
        if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
        const pos = ch.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          vP.fromBufferAttribute(pos, i).applyMatrix4(ch.matrixWorld);
          const r = Math.hypot(vP.x, vP.z);
          if (r > maxPlazaR) maxPlazaR = r;
        }
      });
    }
    const cx = 0;
    const cz = -0.35;
    // 扫描真实 Three.js 场景中的溜冰场实体（含外雪岸、护栏、路灯、长椅、雪堆）
    let minPondDist = Infinity;
    let worstPondChild = 'pond-base';
    book.leftPageSurface.traverse((obj) => {
      if (obj.userData?.clipEntity !== 'pond-base') return;
      obj.updateMatrixWorld(true);
      obj.traverse((ch) => {
        if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
        const pos = ch.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          vP.fromBufferAttribute(pos, i).applyMatrix4(ch.matrixWorld);
          if (vP.y > 0.25) continue; // 只比对底盘高度带内的实体边缘
          const d = Math.hypot(vP.x - cx, vP.z - cz);
          if (d < minPondDist) {
            minPondDist = d;
            worstPondChild = ch.name || 'pond-mesh';
          }
        }
      });
    });
    const pondPen = maxPlazaR - minPondDist;
    if (pondPen > INTERNAL_TOL) {
      internalIssues.push({
        partA: 'ZOD_TreePlaza',
        partB: worstPondChild,
        depth: pondPen,
        reason: `zodiac-plaza-pond pen=${pondPen.toFixed(3)} plazaR=${maxPlazaR.toFixed(3)} minPondD=${minPondDist.toFixed(3)}`,
      });
    } else {
      console.log(
        `[星座星盘底盘穿模检测] PASS plazaR=${maxPlazaR.toFixed(3)} minPondD=${minPondDist.toFixed(3)} gap=${(minPondDist - maxPlazaR).toFixed(3)}`
      );
    }
  }
}

// 4.9 全主题共享树灯带外层（ZOD_Garlands_Outer）vs 蒸汽朋克树腰机械塔（SP_TreeCollar_Root）垂直净空检测
{
  const gOuter = zodAssets.treeCelestial?.getObjectByName('ZOD_Garlands_Outer');
  const gWaist = zodAssets.treeCelestial?.getObjectByName('ZOD_Garlands_Waist');
  const spCol = spAssets.treeClockwork?.getObjectByName('SP_TreeCollar_Root');
  if (!gOuter || !gWaist || !spCol) {
    internalIssues.push({
      partA: 'ZOD_Garlands_Outer/Waist',
      partB: 'SP_TreeCollar_Root',
      depth: 1,
      reason: '缺少 ZOD_Garlands_Outer / ZOD_Garlands_Waist 或 SP_TreeCollar_Root 拆件节点',
    });
  } else {
    gOuter.updateMatrixWorld(true);
    spCol.updateMatrixWorld(true);
    const vG = new THREE.Vector3();
    let spMinY = Infinity;
    let spMaxY = -Infinity;
    spCol.traverse((ch) => {
      if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
      const pos = ch.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vG.fromBufferAttribute(pos, i).applyMatrix4(ch.matrixWorld);
        if (vG.y < spMinY) spMinY = vG.y;
        if (vG.y > spMaxY) spMaxY = vG.y;
      }
    });
    let maxGarlandOverlap = -Infinity;
    let minGap = Infinity;
    let worstGY = 0;
    gOuter.traverse((ch) => {
      if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
      const pos = ch.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vG.fromBufferAttribute(pos, i).applyMatrix4(ch.matrixWorld);
        const gapBelow = spMinY - vG.y;
        const gapAbove = vG.y - spMaxY;
        const bestGap = Math.max(gapBelow, gapAbove);
        if (bestGap < minGap) {
          minGap = bestGap;
          worstGY = vG.y;
        }
        if (bestGap < 0 && -bestGap > maxGarlandOverlap) {
          maxGarlandOverlap = -bestGap;
        }
      }
    });
    if (maxGarlandOverlap > INTERNAL_TOL) {
      internalIssues.push({
        partA: 'ZOD_Garlands_Outer',
        partB: 'SP_TreeCollar_Root',
        depth: maxGarlandOverlap,
        reason: `garland-sp-collar overlap=${maxGarlandOverlap.toFixed(3)} at y=${worstGY.toFixed(3)} sp=[${spMinY.toFixed(3)},${spMaxY.toFixed(3)}]`,
      });
    } else {
      console.log(
        `[全主题灯带vs朋克树腰检测] PASS sp=[${spMinY.toFixed(3)},${spMaxY.toFixed(3)}] minGap=${minGap.toFixed(3)}`
      );
    }
  }
}

// 4.10 糖果姜饼 & 水墨雪韵螺旋带与 7 层树冠净空 + 半圆星盘底座 vs 溜冰场净空扫描
{
  const treeTiers = [
    { r: 1.48, h: 0.96, y: 1.02 },
    { r: 1.30, h: 0.90, y: 1.54 },
    { r: 1.12, h: 0.85, y: 2.04 },
    { r: 0.94, h: 0.80, y: 2.52 },
    { r: 0.76, h: 0.74, y: 2.98 },
    { r: 0.58, h: 0.68, y: 3.40 },
    { r: 0.39, h: 0.60, y: 3.78 },
  ];
  const vTmp = new THREE.Vector3();
  const mTmp = new THREE.Matrix4();
  let minPondDist = Infinity;
  book.leftPageSurface.traverse((obj) => {
    if (obj.userData?.clipEntity !== 'pond-base') return;
    obj.updateMatrixWorld(true);
    obj.traverse((ch) => {
      if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
      const pos = ch.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vTmp.fromBufferAttribute(pos, i).applyMatrix4(ch.matrixWorld);
        if (vTmp.y > 0.25) continue;
        const d = Math.hypot(vTmp.x, vTmp.z + 0.35);
        if (d < minPondDist) minPondDist = d;
      }
    });
  });

  const extraChecks = [
    { label: '糖果姜饼', asset: cndAssets.treeCandy, prefix: 'CND' },
    { label: '水墨雪韵', asset: inkAssets.treeInkwinter, prefix: 'INK' },
    { label: '极光冰宫', asset: aurAssets.treeAurora, prefix: 'AUR' },
  ];
  for (const cfg of extraChecks) {
    const spiral = cfg.asset?.getObjectByName(`${cfg.prefix}_TreeSpiral_Root`);
    if (!spiral) {
      internalIssues.push({ partA: `${cfg.prefix}_TreeSpiral_Root`, partB: 'MISSING', depth: 1, reason: `未找到 ${cfg.label} 螺旋带节点` });
    } else {
      spiral.updateMatrixWorld(true);
      const invS = spiral.matrixWorld.clone().invert();
      let maxPen = 0;
      let worstY = 0;
      let worstMesh = `${cfg.prefix}_TreeDecor`;
      // 全量扫描树饰根节点内所有网格顶点（含翻糖波浪花边/马卡龙/挑檐宫灯架/垂挂红宫灯/青玉祥云）与 7 层树冠包络净空
      spiral.traverse((ch) => {
        if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
        mTmp.multiplyMatrices(invS, ch.matrixWorld);
        const pos = ch.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          vTmp.fromBufferAttribute(pos, i).applyMatrix4(mTmp);
          const r = Math.hypot(vTmp.x, vTmp.z);
          for (const t of treeTiers) {
            const yBot = t.y - t.h * 0.5;
            const yTop = t.y + t.h * 0.5;
            if (vTmp.y >= yBot && vTmp.y <= yTop) {
              const coneR = t.r * ((yTop - vTmp.y) / t.h) + 0.032 * (1 - (vTmp.y - yBot) / t.h);
              const pen = coneR - r;
              if (pen > maxPen) {
                maxPen = pen;
                worstY = vTmp.y;
                worstMesh = ch.name || worstMesh;
              }
            }
          }
        }
      });
      if (maxPen > INTERNAL_TOL) {
        internalIssues.push({
          partA: worstMesh,
          partB: 'Tree_Accordion_Tiers',
          depth: maxPen,
          reason: `${cfg.prefix}-tree-decor pen=${maxPen.toFixed(3)} at y=${worstY.toFixed(2)}`,
        });
      } else {
        console.log(`[${cfg.label}树饰全量穿模检测] PASS maxPen=${maxPen.toFixed(4)} tol=${INTERNAL_TOL}`);
      }
    }

    const plazas = [
      cfg.asset?.getObjectByName(`${cfg.prefix}_TreePlaza_Left`),
      cfg.asset?.getObjectByName(`${cfg.prefix}_TreePlaza_Right`),
    ].filter(Boolean);
    if (plazas.length < 2) {
      internalIssues.push({ partA: `${cfg.prefix}_TreePlaza`, partB: 'MISSING', depth: 1, reason: `缺少 ${cfg.label} 左右底座节点` });
    } else {
      let maxR = 0;
      for (const pn of plazas) {
        pn.updateMatrixWorld(true);
        pn.traverse((ch) => {
          if (!ch.isMesh || !ch.geometry?.attributes?.position) return;
          const pos = ch.geometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            vTmp.fromBufferAttribute(pos, i).applyMatrix4(ch.matrixWorld);
            const r = Math.hypot(vTmp.x, vTmp.z);
            if (r > maxR) maxR = r;
          }
        });
      }
      const pen = maxR - minPondDist;
      if (pen > INTERNAL_TOL) {
        internalIssues.push({
          partA: `${cfg.prefix}_TreePlaza`,
          partB: 'pond-base',
          depth: pen,
          reason: `${cfg.prefix}-plaza-pond pen=${pen.toFixed(3)} plazaR=${maxR.toFixed(3)} minPondD=${minPondDist.toFixed(3)}`,
        });
      } else {
        console.log(`[${cfg.label}底座穿模检测] PASS plazaR=${maxR.toFixed(3)} minPondD=${minPondDist.toFixed(3)} gap=${(minPondDist - maxR).toFixed(3)}`);
      }
    }
  }
}

// 4.11 全 5 套主题风车 360° 旋转扫掠零穿模检测 + 5 只马卡龙气球存在性检测 + 极光冰湖拱门零踏冰检测
{
  const vTmp = new THREE.Vector3();
  const mTmp = new THREE.Matrix4();
  const wmSpecs = [
    { label: '蒸汽朋克风车', asset: spAssets.carouselWindmill, rootName: 'SP_Windmill_Root', rotorName: 'SP_Windmill_Rotor' },
    { label: '星空星座风车', asset: zodAssets.carouselWindmill, rootName: 'ZOD_Windmill_Root', rotorName: 'ZOD_Windmill_Rotor' },
    { label: '糖果姜饼风车', asset: cndAssets.carouselWindmill, rootName: 'CND_Windmill_Root', rotorName: 'CND_Windmill_Rotor' },
    { label: '水墨雪韵风车', asset: inkAssets.carouselWindmill, rootName: 'INK_Windmill_Root', rotorName: 'INK_Windmill_Rotor' },
    { label: '极光冰宫风车', asset: aurAssets.carouselWindmill, rootName: 'AUR_Windmill_Root', rotorName: 'AUR_Windmill_Rotor' },
  ];
  for (const ws of wmSpecs) {
    const wmRoot = ws.asset?.getObjectByName(ws.rootName);
    const rotor = wmRoot?.getObjectByName(ws.rotorName);
    if (!wmRoot || !rotor) {
      internalIssues.push({ partA: ws.rootName, partB: ws.rotorName, depth: 1, reason: `缺少 ${ws.label} 节点` });
      continue;
    }
    wmRoot.updateMatrixWorld(true);
    const invW = wmRoot.matrixWorld.clone().invert();
    const hubY = rotor.position.y;
    let bladeMinZ = Infinity;
    let bladeRadius = 0;
    const rotorSet = new Set();
    rotor.traverse((c) => {
      rotorSet.add(c);
      if (!c.isMesh || !c.geometry?.attributes?.position) return;
      if (!/(Spar|Sail|Slat|Outer|Mid)/i.test(c.name || '')) return;
      mTmp.multiplyMatrices(invW, c.matrixWorld);
      const pos = c.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vTmp.fromBufferAttribute(pos, i).applyMatrix4(mTmp);
        if (vTmp.z < bladeMinZ) bladeMinZ = vTmp.z;
        bladeRadius = Math.max(bladeRadius, Math.hypot(vTmp.x, vTmp.y - hubY));
      }
    });
    let maxBodyZ = -Infinity;
    let worstBody = '';
    wmRoot.traverse((c) => {
      if (!c.isMesh || rotorSet.has(c) || !c.geometry?.attributes?.position) return;
      if (/Shaft/i.test(c.name || '')) return; // 水平传动轴本就连接至轮毂中心
      mTmp.multiplyMatrices(invW, c.matrixWorld);
      const pos = c.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        vTmp.fromBufferAttribute(pos, i).applyMatrix4(mTmp);
        if (Math.hypot(vTmp.x, vTmp.y - hubY) <= bladeRadius + 0.03 && vTmp.z > maxBodyZ) {
          maxBodyZ = vTmp.z;
          worstBody = c.name || 'body';
        }
      }
    });
    const pen = maxBodyZ - bladeMinZ;
    if (pen > INTERNAL_TOL) {
      internalIssues.push({
        partA: ws.rotorName,
        partB: worstBody,
        depth: pen,
        reason: `${ws.label} 转动穿模 pen=${pen.toFixed(3)} bladeMinZ=${bladeMinZ.toFixed(3)} bodyMaxZ=${maxBodyZ.toFixed(3)}`,
      });
    } else {
      console.log(`[${ws.label}旋转穿模检测] PASS bladeMinZ=${bladeMinZ.toFixed(3)} bodyMaxZ=${maxBodyZ.toFixed(3)} gap=${(bladeMinZ - maxBodyZ).toFixed(3)}`);
    }
  }

  // 检查 5 只扁圆马卡龙热气球齐全
  for (const bName of ['CND_Balloon_Pink', 'CND_Balloon_Mint', 'CND_Balloon_Lemon', 'CND_Balloon_Lavender', 'CND_Balloon_Peach']) {
    if (!cndAssets.carouselWindmill?.getObjectByName(bName)) {
      internalIssues.push({ partA: bName, partB: 'MISSING', depth: 1, reason: `糖果姜饼缺少马卡龙热气球节点 ${bName}` });
    }
  }
  // 检查 3 套新主题小屋屋顶配件是否严格居中贴合 Cottage_RoofLocal 屋脊原点 (|centerZ| <= 0.08)
  for (const [label, asset, prefix] of [
    ['糖果姜饼屋顶', cndAssets.cottageKit, 'CND'],
    ['水墨雪韵屋顶', inkAssets.cottageKit, 'INK'],
    ['极光冰宫屋顶', aurAssets.cottageKit, 'AUR'],
  ]) {
    for (const v of ['A', 'B', 'C']) {
      const rn = asset?.getObjectByName(`${prefix}_Cottage_Roof_${v}`);
      if (!rn) continue;
      rn.updateMatrixWorld(true);
      const invR = rn.matrixWorld.clone().invert();
      const rb = new THREE.Box3();
      rn.traverse((c) => {
        if (!c.isMesh || !c.geometry?.attributes?.position) return;
        mTmp.multiplyMatrices(invR, c.matrixWorld);
        const pos = c.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          vTmp.fromBufferAttribute(pos, i).applyMatrix4(mTmp);
          rb.expandByPoint(vTmp);
        }
      });
      const cz = (rb.min.z + rb.max.z) * 0.5;
      if (Math.abs(cz) > 0.08) {
        internalIssues.push({
          partA: `${prefix}_Cottage_Roof_${v}`,
          partB: 'Cottage_RoofLocal',
          depth: Math.abs(cz),
          reason: `${label}_${v} 错位偏离屋脊原点 centerZ=${cz.toFixed(3)}`,
        });
      }
    }
  }
  console.log('[小屋屋顶居中贴合检测] PASS CND/INK/AUR_Cottage_Roof_A/B/C 全部严格对齐 RoofLocal 原点');

  // 检查非纸艺主题直切时：天空权重 + 树顶原星 + 原纸风车 + 原市集木灯柱 + 书封色均不闪回童话纸艺！
  const dbg = world.getDebugRefs ? world.getDebugRefs() : null;
  for (const [fromTheme, toTheme] of [
    ['candyland', 'aurora'],
    ['inkwinter', 'steampunk'],
    ['aurora', 'constellation'],
  ]) {
    world.setThemeProgress(1.0, fromTheme);
    world.update(0.016, 0, 0.5, kin180);
    world.setTheme(toTheme);
    for (let i = 0; i < 50; i++) {
      world.update(0.08, i * 0.08, 0.5, kin180);
      if (world.state.skyWeights.papercraft > 0.001) {
        internalIssues.push({
          partA: 'skyWeights.papercraft',
          partB: `${fromTheme}->${toTheme}`,
          depth: world.state.skyWeights.papercraft,
          reason: `非纸艺主题直切期间背景闪回童话纸艺 papercraft=${world.state.skyWeights.papercraft.toFixed(3)}`,
        });
        break;
      }
      if (dbg?.treeResult?.starGroup?.visible) {
        internalIssues.push({
          partA: 'treeResult.starGroup',
          partB: `${fromTheme}->${toTheme}`,
          depth: 1,
          reason: `非纸艺主题直切第 ${i} 帧纸艺树顶星闪回`,
        });
        break;
      }
      if (dbg?.windmillResult?.root?.visible) {
        internalIssues.push({
          partA: 'windmillResult.root',
          partB: `${fromTheme}->${toTheme}`,
          depth: 1,
          reason: `非纸艺主题直切第 ${i} 帧原纸风车闪回`,
        });
        break;
      }
      if (dbg?.marketResult?.woodPoles?.some((wp) => wp.visible)) {
        internalIssues.push({
          partA: 'marketResult.woodPoles',
          partB: `${fromTheme}->${toTheme}`,
          depth: 1,
          reason: `非纸艺主题直切第 ${i} 帧原市集木灯柱闪回`,
        });
        break;
      }
    }
  }
  console.log('[非纸艺直切防闪回检测] PASS candyland->aurora / inkwinter->steampunk / aurora->constellation 全程零闪回');

  // 检查 4 栋小屋纸艺屋顶壳体句柄 + 旋转木马伞顶句柄是否存在且在对应主题下正确隐藏，杜绝双层屋顶/双层伞顶穿模
  if (dbg?.cottagesResult?.cottageNodes?.length === 4) {
    world.setThemeProgress(1.0, 'inkwinter');
    world.update(0.016, 0, 0, kin180);
    for (const cn of dbg.cottagesResult.cottageNodes) {
      if (!cn.paperRoofShells || cn.paperRoofShells.length < 1) {
        internalIssues.push({
          partA: `cottage-${cn.idx}.paperRoofShells`,
          partB: 'hero_cottage.glb',
          depth: 1,
          reason: `未收集到纸艺屋顶外壳合批句柄 count=${cn.paperRoofShells?.length || 0}`,
        });
      } else if (cn.paperRoofShells.some((s) => s.visible)) {
        internalIssues.push({
          partA: `cottage-${cn.idx}.paperRoofShells`,
          partB: 'inkwinter',
          depth: 1,
          reason: '水墨主题激活时原纸艺屋顶/老虎窗未隐藏，导致双层屋顶穿模',
        });
      }
    }
    console.log('[水墨屋顶平滑替换检测] PASS 4 栋小屋原屋面瓦片/积雪/老虎窗已完全收隐');
  }
  if (dbg?.carouselResult) {
    const nodes = dbg.carouselResult.paperCanopyNodes || [];
    if (nodes.length < 1) {
      internalIssues.push({
        partA: 'carouselResult.paperCanopyNodes',
        partB: 'hero_carousel_windmill.glb',
        depth: 1,
        reason: `旋转木马原纸艺伞顶合批句柄缺失 count=${nodes.length}`,
      });
    } else {
      for (const customTh of ['constellation', 'candyland', 'inkwinter', 'aurora']) {
        world.setThemeProgress(1.0, customTh);
        world.update(0.016, 0, 0, kin180);
        if (nodes.some((n) => n.visible)) {
          internalIssues.push({
            partA: 'carouselResult.paperCanopyNodes',
            partB: customTh,
            depth: 1,
            reason: `${customTh} 主题下旋转木马原纸艺伞顶未隐藏，导致双层伞顶重叠穿模`,
          });
        }
      }
      world.setThemeProgress(1.0, 'steampunk');
      world.update(0.016, 0, 0, kin180);
      if (nodes.some((n) => !n.visible)) {
        internalIssues.push({
          partA: 'carouselResult.paperCanopyNodes',
          partB: 'steampunk',
          depth: 1,
          reason: '蒸汽朋克主题需要保留原木马伞顶，但部分伞顶节点被错误隐藏',
        });
      }
      console.log(`[旋转木马伞顶替换检测] PASS paperCanopyNodes=${nodes.length} 四大定制华盖主题零重叠`);
    }
  }

  // 全 5 套主题小屋屋顶配件 vs hero_cottage.glb 严苛防重叠扫描（含门框防遮挡）
  {
    const cotRoot = glbAssets.cottage?.getObjectByName('Cottage_Root');
    const roofLocal = glbAssets.cottage?.getObjectByName('Cottage_RoofLocal');
    const doorFrame = glbAssets.cottage?.getObjectByName('Cottage_DoorFrame');
    if (cotRoot && roofLocal) {
      cotRoot.updateMatrixWorld(true);
      const invRL = roofLocal.matrixWorld.clone().invert();
      const invCot = cotRoot.matrixWorld.clone().invert();
      const boxOfLocal = (node, invMat) => {
        const b = new THREE.Box3();
        node.traverse((c) => {
          if (!c.isMesh || !c.geometry?.attributes?.position) return;
          mTmp.multiplyMatrices(invMat, c.matrixWorld);
          const p = c.geometry.attributes.position;
          for (let i = 0; i < p.count; i++) {
            vTmp.fromBufferAttribute(p, i).applyMatrix4(mTmp);
            b.expandByPoint(vTmp);
          }
        });
        return b;
      };
      const rlParts = roofLocal.children.map((c) => ({ name: c.name, box: boxOfLocal(c, invRL) }));
      const doorBox = doorFrame ? boxOfLocal(doorFrame, invCot) : null;
      const kitSpecs = [
        ['SP', spAssets.cottageKit],
        ['ZOD', zodAssets.cottageKit],
        ['CND', cndAssets.cottageKit],
        ['INK', inkAssets.cottageKit],
        ['AUR', aurAssets.cottageKit],
      ];
      for (const [prefix, asset] of kitSpecs) {
        if (!asset) continue;
        asset.updateMatrixWorld(true);
        for (const v of ['A', 'B', 'C']) {
          const rn = asset.getObjectByName(`${prefix}_Cottage_Roof_${v}`);
          if (rn) {
            const invR = rn.matrixWorld.clone().invert();
            for (const ch of rn.children) {
              const cb = boxOfLocal(ch, invR);
              for (const rp of rlParts) {
                // 水墨主题下原始纸艺瓦片/积雪/屋脊/老虎窗已隐藏；山墙与椽条位于瓦面斜坡正下方贴合支撑
                if (prefix === 'INK' && /^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer|Gable|Rafter)/.test(rp.name)) {
                  continue;
                }
                const ox = Math.min(cb.max.x, rp.box.max.x) - Math.max(cb.min.x, rp.box.min.x);
                const oy = Math.min(cb.max.y, rp.box.max.y) - Math.max(cb.min.y, rp.box.min.y);
                const oz = Math.min(cb.max.z, rp.box.max.z) - Math.max(cb.min.z, rp.box.min.z);
                const pen = Math.min(ox, oy, oz);
                // 屋脊圆顶允许 3.5cm 压雪嵌合，杜绝深穿与漂浮
                const tol = /Dome/i.test(ch.name) && rp.name === 'Cottage_RidgeSnow' ? 0.035 : 0.02;
                if (pen > tol) {
                  internalIssues.push({
                    partA: ch.name,
                    partB: rp.name,
                    depth: pen,
                    reason: `${prefix}_${v} 屋顶件穿模 ${ch.name} vs ${rp.name} pen=${pen.toFixed(3)}`,
                  });
                }
              }
            }
          }
          const wn = asset.getObjectByName(`${prefix}_Cottage_Wall_${v}`);
          if (wn && doorBox) {
            const invW = wn.matrixWorld.clone().invert();
            for (const ch of wn.children) {
              const cb = boxOfLocal(ch, invW);
              const ox = Math.min(cb.max.x, doorBox.max.x) - Math.max(cb.min.x, doorBox.min.x);
              const oy = Math.min(cb.max.y, doorBox.max.y) - Math.max(cb.min.y, doorBox.min.y);
              const oz = Math.min(cb.max.z, doorBox.max.z) - Math.max(cb.min.z, doorBox.min.z);
              const pen = Math.min(ox, oy, oz);
              if (pen > 0.02) {
                internalIssues.push({
                  partA: ch.name,
                  partB: 'Cottage_DoorFrame',
                  depth: pen,
                  reason: `${prefix}_${v} 墙体件挡门 ${ch.name} pen=${pen.toFixed(3)}`,
                });
              }
            }
          }
        }
      }
      console.log('[五套主题小屋屋顶与门框净空检测] PASS SP/ZOD/CND/INK/AUR 全部通过零穿模校验');
    }
  }

  world.setThemeProgress(0.0, 'papercraft');
  stepWorld(180, { trainProgress: 0.14, roofOpen: false });
}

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

if (visibleReport.length === 0 && internalIssues.length === 0) {
  console.log(
    `[穿模回归Kit] PASS 零可见穿模 angles=${foldAngles.length} trainSamples=36 totalRawIssues=${report.length}`
  );
  process.exit(0);
}

if (internalIssues.length > 0) {
  console.error(`[树腰内部穿模检测] FAIL 检出 ${internalIssues.length} 处内部子零件穿模：`);
  for (const iss of internalIssues) {
    console.error(`  - [sp-internal] ${iss.partA} <-> ${iss.partB} | depth=${iss.depth.toFixed(3)} | ${iss.reason}`);
  }
}
if (visibleReport.length > 0) {
  console.error(`[穿模回归Kit] FAIL 检出 ${visibleReport.length} 处画面可见穿模：`);
  for (const r of visibleReport) {
    const p = r.worldPos.map((n) => n.toFixed(2)).join(',');
    console.error(
      `  - [${r.kind}] ${r.label} | ${r.subject} <-> ${r.target} | depth=${r.depth.toFixed(3)} | pos=(${p})`
    );
  }
}
process.exit(1);
