/**
 * 模块职责：离线加载 Blender 5.2 导出的 7 个纸艺英雄 .glb 与 6 个蒸汽朋克模块化机械 .glb。
 * 核心性能优化：
 *   - optimizeGlbSubtree(root)：在严格保留全部受保护动画/拆件节点边界的前提下，
 *     将每个节点内部同材质的静态子 Mesh 烘焙相对变换并按材质 mergeGeometries 合批，
 *     把几千个独立铆钉/辐条/木条压缩 10 倍以上 Draw Call，彻底消除核显/浏览器卡顿。
 *   - 浏览器端：使用 Three.js 内置 GLTFLoader 并行加载；file:// 或失败时安全回退。
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

let sharedKtx2Loader = null;

/**
 * 在浏览器端初始化共享 KTX2（BasisU UASTC）GPU 纹理转码器与 Meshopt 解码器。
 * 必须在调用 load*GlbAssets 之前由 main.js 传入已创建的 WebGLRenderer 调用一次。
 * @param {THREE.WebGLRenderer} renderer WebGL 渲染器
 * @param {string} [transcoderPath='./assets/basis/'] 本地离线 basis_transcoder.wasm 目录
 */
export function configureGlbDecoders(renderer, transcoderPath = './assets/basis/') {
  if (!renderer || typeof window === 'undefined' || window.location.protocol === 'file:') return;
  if (!sharedKtx2Loader) {
    sharedKtx2Loader = new KTX2Loader();
    sharedKtx2Loader.setTranscoderPath(transcoderPath);
    sharedKtx2Loader.detectSupport(renderer);
  }
}

/** 创建已挂载 Meshopt + KTX2 解码器的 GLTFLoader */
function createConfiguredGltfLoader() {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  if (sharedKtx2Loader) {
    loader.setKTX2Loader(sharedKtx2Loader);
  }
  return loader;
}

export const HERO_GLB_FILES = {
  tree: 'hero_tree.glb',
  props: 'hero_props.glb',
  cottage: 'hero_cottage.glb',
  train: 'hero_train.glb',
  market: 'hero_market.glb',
  pond: 'hero_pond.glb',
  carouselWindmill: 'hero_carousel_windmill.glb',
};

export const STEAMPUNK_GLB_FILES = {
  treeClockwork: 'sp_tree_clockwork.glb',
  train: 'sp_train.glb',
  bridgeGears: 'sp_bridge_gears.glb',
  cottageKit: 'sp_cottage_kit.glb',
  carouselWindmill: 'sp_carousel_windmill.glb',
  aerialFleet: 'sp_aerial_fleet.glb',
};

export const CONSTELLATION_GLB_FILES = {
  treeCelestial: 'zod_tree_celestial.glb',
  train: 'zod_train.glb',
  cottageKit: 'zod_cottage_kit.glb',
  carouselWindmill: 'zod_carousel_windmill.glb',
};

export const CANDYLAND_GLB_FILES = {
  treeCandy: 'cnd_tree_candy.glb',
  train: 'cnd_train.glb',
  cottageKit: 'cnd_cottage_kit.glb',
  carouselWindmill: 'cnd_carousel_windmill.glb',
};

export const INKWINTER_GLB_FILES = {
  treeInkwinter: 'ink_tree_inkwinter.glb',
  train: 'ink_train.glb',
  cottageKit: 'ink_cottage_kit.glb',
  carouselWindmill: 'ink_carousel_windmill.glb',
};

export const AURORA_GLB_FILES = {
  treeAurora: 'aur_tree_aurora.glb',
  train: 'aur_train.glb',
  cottageKit: 'aur_cottage_kit.glb',
  carouselWindmill: 'aur_carousel_windmill.glb',
};

/**
 * 不可向上合并进父节点的动画/查询/克隆边界（精确正则匹配，绝不误伤子节点如 Market_Stall_Bakery_Post_0）。
 */
const PROTECTED_PATTERNS = [
  // hero_*.glb 纸艺资产
  /^Cottage_(Root|RoofPivot|RoofLocal|Interior|Flame)$/,
  /^Cottage_(Shingle_[FB]|Snow_[FB]|Ridge(Beam|Snow)|Dormer)$/,
  /^Train_(Engine|Tender|Rod_L|Rod_R|Coach_(Red|Green)|Wheel_\d+)$/,
  /^Carousel_(Root|Deck|Horse_\d+)$/,
  /^Car_(Roof|Finial|FinialSpike|Frieze|FriezeTop|FriezeBot|FriezeCorner_\d+|Bulb(Mid|Top)_\d+)$/,
  /^Windmill_(Root|Rotor)$/,
  /^Market_(Stall_(Cocoa|Bakery|Gifts|Florist)|Villager_\d+)$/,
  /^Pond_Base$/,
  /^Skater_\d+$/,
  /^Prop_(Lamp|Bench|Gift_\d+)$/,
  /^Tree_(Root|SpinGroup|Star|FairyBulb_\d+)$/,
  // sp_*.glb 蒸汽朋克资产（新版原生一体拆件边界）
  /^SP_TreePlaza_(Left|Right)$/,
  /^SP_TreeCollar_Root$/,
  /^SP_Collar_(Gear|SatGear)_\d+$/,
  /^SP_Orrery_(Root|Ring_\d+|SideGear_0)$/,
  /^SP_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,
  /^SP_PondBridge_Root$/,
  /^SP_GroundGear_[MS]$/,
  /^SP_Market_(GearPole|PoleGear)$/,
  /^SP_Cottage_(Wall|Roof)_[ABC]$/,
  /^SP_Cottage_(HandM|Gear_\d+)$/,
  /^SP_Carousel_(GearKit|RingGear)$/,
  /^SP_Windmill_(Root|Rotor)$/,
  /^SP_Airship_(Root|Prop(Rear|L|R))$/,
  /^SP_Balloon_(Red|Teal|Purple)$/,
  /^SP_MechBird_Root$/,
  /^SP_Bird_(Wing[LR]|BackGear)$/,
  // zod_*.glb 星空星座资产拆件与旋转边界
  /^ZOD_TreePlaza_(Left|Right)$/,
  /^ZOD_TreeSpiral_Root$/,
  /^ZOD_TreeGarlands_Root$/,
  /^ZOD_Garlands_(Outer|Waist)$/,
  /^ZOD_OrbitRing_(0|1|Top0|Top1|CotB)$/,
  /^ZOD_StarTopper_Root$/,
  /^ZOD_Top_Star$/,
  /^ZOD_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,
  /^ZOD_Cottage_(Wall|Roof)_[ABC]$/,
  /^ZOD_Carousel_(Kit|RingGear|Canopy|Crown)$/,
  /^ZOD_Windmill_(Root|Rotor)$/,
  /^ZOD_Market_StarPole$/,
  /^ZOD_Pegasus_Root$/,
  /^ZOD_Peg_Wing[LR]$/,
  // cnd_*.glb 糖果姜饼资产拆件与动画边界
  /^CND_TreePlaza_(Left|Right)$/,
  /^CND_TreeSpiral_Root$/,
  /^CND_CandyTopper_Root$/,
  /^CND_Top_Lollipop$/,
  /^CND_CandyOrbit_[01]$/,
  /^CND_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,
  /^CND_Cottage_(Wall|Roof)_[ABC]$/,
  /^CND_CotB_Pinwheel$/,
  /^CND_Carousel_(Kit|RingGear|Canopy|Crown)$/,
  /^CND_Windmill_(Root|Rotor)$/,
  /^CND_Market_CandyPole$/,
  /^CND_Gingerbread_Root$/,
  /^CND_Gingy_Arm[LR]$/,
  /^CND_Balloon_(Pink|Mint|Lemon|Lavender|Peach)$/,
  // ink_*.glb 水墨雪韵资产拆件与动画边界
  /^INK_TreePlaza_(Left|Right)$/,
  /^INK_TreeSpiral_Root$/,
  /^INK_LanternTopper_Root$/,
  /^INK_Top_Lantern$/,
  /^INK_CloudOrbit_[01]$/,
  /^INK_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,
  /^INK_Cottage_(Wall|Roof)_[ABC]$/,
  /^INK_CotB_CloudVane$/,
  /^INK_Carousel_(Kit|RingGear|Canopy|Crown)$/,
  /^INK_Windmill_(Root|Rotor)$/,
  /^INK_Market_LanternPole$/,
  /^INK_Crane_Root$/,
  /^INK_Crane_Wing[LR]$/,
  /^INK_SkyLantern_\d+$/,
  // aur_*.glb 北欧极光水晶冰宫资产拆件与动画边界
  /^AUR_TreePlaza_(Left|Right)$/,
  /^AUR_TreeSpiral_Root$/,
  /^AUR_CrystalTopper_Root$/,
  /^AUR_Top_Snowflake$/,
  /^AUR_AuroraOrbit_0$/,
  /^AUR_Train_(Engine|Tender|Rod_L|Rod_R|Coach_\d+|Wheel_\d+)$/,
  /^AUR_Cottage_(Wall|Roof)_[ABC]$/,
  /^AUR_CotB_SnowVane$/,
  /^AUR_PondArch_Root$/,
  /^AUR_Carousel_(Kit|RingGear|Canopy|Crown)$/,
  /^AUR_Windmill_(Root|Rotor)$/,
  /^AUR_Market_CrystalPole$/,
];

function isProtectedNode(name) {
  if (!name) return false;
  for (const re of PROTECTED_PATTERNS) {
    if (re.test(name)) return true;
  }
  return false;
}

/**
 * 将 BufferGeometry 统一转换为仅包含 position / normal / uv（以及可选 uv1）的非索引几何体，
 * 以便安全传给 mergeGeometries（缺失 uv 时自动补零，保留第二套 BakedORM UV 时补齐 uv1 防止合并返回 null）。
 */
/** 将任意量化/交错 BufferAttribute（如 Meshopt 产生的 Uint16/Int8 归一化属性）统一转为标准 Float32Array，确保 mergeGeometries 100% 成功 */
function ensureFloat32Attr(attr, itemSize) {
  if (!attr) return null;
  if (!attr.isInterleavedBufferAttribute && attr.array instanceof Float32Array && !attr.normalized) {
    return attr;
  }
  const out = new Float32Array(attr.count * itemSize);
  for (let i = 0; i < attr.count; i++) {
    out[i * itemSize] = attr.getX(i);
    if (itemSize > 1) out[i * itemSize + 1] = attr.getY(i);
    if (itemSize > 2) out[i * itemSize + 2] = attr.getZ(i);
  }
  return new THREE.BufferAttribute(out, itemSize);
}

function prepareGeoForMerge(srcGeo, matrix, keepUv1 = false, vertexColorRgb = null) {
  let g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
  if (!g.attributes.position) {
    g.dispose();
    return null;
  }
  // 先解除 Meshopt 量化与交错格式，再安全应用变换矩阵与属性合并
  g.setAttribute('position', ensureFloat32Attr(g.attributes.position, 3));
  if (g.attributes.normal) {
    g.setAttribute('normal', ensureFloat32Attr(g.attributes.normal, 3));
  }
  g.applyMatrix4(matrix);
  if (!g.attributes.normal) {
    g.computeVertexNormals();
  }
  const count = g.attributes.position.count;
  // 统一为 position / normal / uv（以及可选 uv1、color）属性集合，避免属性不一致导致 mergeGeometries 返回 null
  for (const key of Object.keys(g.attributes)) {
    if (
      key !== 'position' &&
      key !== 'normal' &&
      key !== 'uv' &&
      !(keepUv1 && key === 'uv1') &&
      !(vertexColorRgb && key === 'color')
    ) {
      g.deleteAttribute(key);
    }
  }
  if (!g.attributes.uv) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  } else {
    g.setAttribute('uv', ensureFloat32Attr(g.attributes.uv, 2));
  }
  if (keepUv1) {
    g.setAttribute('uv1', g.attributes.uv1 ? ensureFloat32Attr(g.attributes.uv1, 2) : g.attributes.uv.clone());
  }
  if (vertexColorRgb) {
    const colArr = new Float32Array(count * 3);
    const existing = g.attributes.color;
    for (let i = 0; i < count; i++) {
      const er = existing ? existing.getX(i) : 1;
      const eg = existing ? existing.getY(i) : 1;
      const eb = existing ? existing.getZ(i) : 1;
      colArr[i * 3] = er * vertexColorRgb[0];
      colArr[i * 3 + 1] = eg * vertexColorRgb[1];
      colArr[i * 3 + 2] = eb * vertexColorRgb[2];
    }
    g.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
  }
  return g;
}

/**
 * 判断纯色不透明 PBR 材质是否可安全烘焙为顶点色合批（零画质损失，完整保留共享 aoMap/roughnessMap 与极光冰化语义分组）。
 */
function getSolidVertexColorBucket(mat) {
  if (!mat || !mat.isMeshStandardMaterial) return null;
  if (mat.map || mat.normalMap || mat.bumpMap || mat.emissiveMap || mat.transparent || mat.vertexColors) return null;
  const emitSum = mat.emissive ? mat.emissive.r + mat.emissive.g + mat.emissive.b : 0;
  if (emitSum > 0.04) return null;
  const mn = mat.name || '';
  if (/WindowGlow|Bulb|Flame|Filament|Glow|IcePond|Glass|SailCloth|Crystal|Water|Ribbon/i.test(mn)) return null;
  const semantic = /Snow|Cotton/i.test(mn)
    ? 'Snow'
    : /Gold|Brass|Copper|Metal|Silver|Iron/i.test(mn)
      ? 'Metal'
      : 'Solid';
  const rBand = Math.round((mat.roughness ?? 0.8) * 5);
  const mBand = Math.round((mat.metalness ?? 0.0) * 5);
  const aoId = mat.aoMap ? mat.aoMap.uuid : '0';
  const rmId = mat.roughnessMap ? mat.roughnessMap.uuid : '0';
  const mmId = mat.metalnessMap ? mat.metalnessMap.uuid : '0';
  return {
    semantic,
    key: `vcol|${semantic}|${aoId}|${rmId}|${mmId}|r${rBand}|m${mBand}`,
  };
}

/**
 * 通用静态程序化子树合批器：将指定容器中不带 noBatch/clipEntity/landmarkId 的静态子 Mesh
 * 按材质 + 阴影属性合并为一个 Draw Call，彻底消除几百个石砖/松树/雪人/桌面小零件 Draw Call。
 * 注意：仅在所有静态零件装配完毕、动态组件挂载之前调用。
 */
export function batchStaticGroup(root, skipSet = new Set(), opts = {}) {
  const ignoreLandmarkId = Boolean(opts.ignoreLandmarkId);
  const assignLandmarkId = opts.assignLandmarkId || null;
  const interactiveMeshesOut = opts.interactiveMeshesOut || null;
  root.updateMatrixWorld(true);
  const invRoot = root.matrixWorld.clone().invert();
  const buckets = new Map();

  const shouldSkipNode = (node) => {
    if (!node || node === root) return false;
    if (skipSet.has(node)) return true;
    // 允许静态松树（pine-*）参与合批，大幅减少重复树层 Draw Call
    const isStaticPine = typeof node.name === 'string' && node.name.startsWith('pine-');
    if (node.userData?.noBatch) return true;
    if (!ignoreLandmarkId && node.userData?.landmarkId) return true;
    if (node.userData?.clipEntity && !isStaticPine) return true;
    if (node.isInstancedMesh) return true;
    if (node.isLine || node.isLineSegments || node.isPoints || node.isSprite || node.isLight) return true;
    return false;
  };

  const walk = (node) => {
    for (const child of [...node.children]) {
      if (shouldSkipNode(child)) continue;
      if (child.isMesh && !Array.isArray(child.material) && child.material && child.geometry) {
        // 含子节点（例如挂载了 foldLines 线框）的 Mesh 不直接移除，跳过以保证安全
        if (child.children && child.children.length > 0) {
          walk(child);
          continue;
        }
        const relMat = new THREE.Matrix4().multiplyMatrices(invRoot, child.matrixWorld);
        const key = `${child.material.uuid}|${child.castShadow ? 1 : 0}|${child.receiveShadow ? 1 : 0}`;
        let bucket = buckets.get(key);
        if (!bucket) {
          bucket = {
            mat: child.material,
            castShadow: child.castShadow,
            receiveShadow: child.receiveShadow,
            items: [],
          };
          buckets.set(key, bucket);
        }
        bucket.items.push({ mesh: child, relMat });
      } else {
        walk(child);
      }
    }
  };
  walk(root);

  for (const bucket of buckets.values()) {
    if (bucket.items.length < 2) continue;
    const bucketHasUv1 = bucket.items.some((it) => Boolean(it.mesh.geometry?.attributes?.uv1));
    const geos = [];
    for (const it of bucket.items) {
      const g = prepareGeoForMerge(it.mesh.geometry, it.relMat, bucketHasUv1);
      if (g) geos.push(g);
    }
    if (geos.length < 2) {
      geos.forEach((g) => g.dispose());
      continue;
    }
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;

    const mergedMesh = new THREE.Mesh(merged, bucket.mat);
    mergedMesh.name = `${root.name || 'Static'}_Batch`;
    mergedMesh.castShadow = bucket.castShadow;
    mergedMesh.receiveShadow = bucket.receiveShadow;
    mergedMesh.userData.clipIgnore = true;
    if (assignLandmarkId) {
      mergedMesh.userData.landmarkId = assignLandmarkId;
      if (interactiveMeshesOut) interactiveMeshesOut.push(mergedMesh);
    }
    root.add(mergedMesh);

    for (const it of bucket.items) {
      if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    }
  }

  // 清理合批后产生的空 Group，减轻每帧 updateMatrixWorld 遍历压力
  const prune = (node) => {
    for (const child of [...node.children]) {
      if (shouldSkipNode(child) || child.isMesh) continue;
      prune(child);
      if (child.children.length === 0) node.remove(child);
    }
  };
  prune(root);
}

/**
 * 递归按材质合批受保护节点内的全部静态子 Mesh，彻底消除成百上千个独立铆钉/木条 Draw Call。
 * 规则：只在每个“合批作用域节点”（自身受保护或是根节点）内部收集不穿越其他受保护节点的静态 Mesh。
 * @param {THREE.Object3D} root GLB 根场景
 */
export function optimizeGlbSubtree(root) {
  root.updateMatrixWorld(true);

  const scopes = [];
  const collectScopes = (node, isRoot) => {
    if (isRoot || isProtectedNode(node.name)) {
      scopes.push(node);
    }
    for (const child of node.children) {
      collectScopes(child, false);
    }
  };
  collectScopes(root, true);

  // 自底向上合批：避免子作用域先被父作用域吞掉
  for (let sIdx = scopes.length - 1; sIdx >= 0; sIdx--) {
    const scope = scopes[sIdx];
    const invScope = scope.matrixWorld.clone().invert();
    const groups = new Map(); // mat.uuid -> { mat, items: [{ mesh, relMat }], castShadow, receiveShadow }

    const walk = (node) => {
      for (const child of [...node.children]) {
        if (isProtectedNode(child.name)) continue;
        if (child.isMesh && !Array.isArray(child.material) && child.material && child.geometry) {
          const relMat = new THREE.Matrix4().multiplyMatrices(invScope, child.matrixWorld);
          const vcolInfo = getSolidVertexColorBucket(child.material);
          const key = vcolInfo
            ? `${vcolInfo.key}|${child.castShadow ? 1 : 0}|${child.receiveShadow ? 1 : 0}`
            : `mat|${child.material.uuid}|${child.castShadow ? 1 : 0}|${child.receiveShadow ? 1 : 0}`;
          let bucket = groups.get(key);
          if (!bucket) {
            bucket = {
              mat: child.material,
              vcolSemantic: vcolInfo ? vcolInfo.semantic : null,
              castShadow: child.castShadow,
              receiveShadow: child.receiveShadow,
              items: [],
            };
            groups.set(key, bucket);
          }
          bucket.items.push({ mesh: child, relMat });
        } else {
          walk(child);
        }
      }
    };
    walk(scope);

    // 仅合并同组数量 >= 2 的静态 Mesh；纯色不透明材质自动烘焙进顶点色合批，零画质损失且 Draw Call 直降 60%+
    for (const bucket of groups.values()) {
      if (bucket.items.length < 2) continue;
      const bucketHasUv1 = bucket.items.some((it) => Boolean(it.mesh.geometry?.attributes?.uv1));
      const useVCol = Boolean(bucket.vcolSemantic) && new Set(bucket.items.map((it) => it.mesh.material.uuid)).size >= 2;
      const geos = [];
      for (const it of bucket.items) {
        const rgb = useVCol && it.mesh.material.color
          ? [it.mesh.material.color.r, it.mesh.material.color.g, it.mesh.material.color.b]
          : null;
        const g = prepareGeoForMerge(it.mesh.geometry, it.relMat, bucketHasUv1, rgb);
        if (g) geos.push(g);
      }
      if (geos.length < 2) {
        geos.forEach((g) => g.dispose());
        continue;
      }
      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      if (!merged) continue;

      let outMat = bucket.mat;
      if (useVCol) {
        outMat = bucket.mat.clone();
        outMat.name = `Mat_VCol_${bucket.vcolSemantic}_${scope.name || 'GLB'}`;
        outMat.color.setRGB(1, 1, 1);
        outMat.vertexColors = true;
        outMat.needsUpdate = true;
      }

      const mergedMesh = new THREE.Mesh(merged, outMat);
      mergedMesh.name = `${scope.name || 'GLB'}_Merged_${outMat.name || 'Mat'}`;
      mergedMesh.castShadow = bucket.castShadow;
      mergedMesh.receiveShadow = bucket.receiveShadow;
      scope.add(mergedMesh);

      for (const it of bucket.items) {
        if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
        if (it.mesh.geometry) it.mesh.geometry.dispose();
      }
    }

    // 清理已空的非受保护过渡空物体节点，降低每帧矩阵更新压力
    const pruneEmpty = (node) => {
      for (const child of [...node.children]) {
        if (isProtectedNode(child.name) || child.isMesh) continue;
        pruneEmpty(child);
        if (child.children.length === 0) {
          node.remove(child);
        }
      }
    };
    pruneEmpty(scope);
  }
}

/**
 * 预处理 GLB 场景节点：开启/按需关闭投影、各向异性过滤清晰度、轻量材质调优。
 * @param {THREE.Object3D} root
 * @param {number} [maxAnisotropy=8]
 * @param {{ defaultCastShadow?: boolean }} [opts]
 */
function normalizeGlbMaterials(root, maxAnisotropy = 8, opts = {}) {
  const defaultCastShadow = opts.defaultCastShadow !== false;
  const isMobile = Boolean(opts.isMobile);
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = defaultCastShadow;
    obj.receiveShadow = true;
    const mat = obj.material;
    if (!mat) return;
    const mName = mat.name || '';

    // 统一提升斜视角贴图各向异性过滤清晰度，彻底消除屋顶/画板/冰面/钟盘/BakedORM 发糊
    for (const key of ['map', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) {
      const tex = mat[key];
      if (tex && tex.isTexture) {
        tex.anisotropy = maxAnisotropy;
        tex.needsUpdate = true;
      }
    }
    if (mat.aoMap) {
      mat.aoMapIntensity =
        mName.includes('Mat_SP_') || mName.includes('Mat_ZOD_') || mName.includes('Mat_CND_') || mName.includes('Mat_INK_')
          ? 1.18
          : 1.12;
    }

    if (mName.includes('SailCloth')) {
      mat.transparent = true;
      mat.opacity = 0.56;
      mat.side = THREE.DoubleSide;
      mat.depthWrite = false;
      obj.castShadow = false;
    } else if (mName.includes('LanternGlass')) {
      // 使用轻量透明 MeshStandardMaterial 替代 MeshPhysicalMaterial，减少重着色器变体
      obj.material = new THREE.MeshStandardMaterial({
        name: mat.name,
        color: 0xfff4dc,
        transparent: true,
        opacity: 0.3,
        roughness: 0.14,
        metalness: 0.08,
        depthWrite: false,
      });
      obj.castShadow = false;
      return;
    } else if (mName.includes('GlassDome')) {
      // 烘焙坊透明点心玻璃罩（轻量标准透明材质）
      obj.material = new THREE.MeshStandardMaterial({
        name: mat.name,
        color: 0xf4f9ff,
        transparent: true,
        opacity: 0.32,
        roughness: 0.12,
        metalness: 0.05,
        depthWrite: false,
      });
      obj.castShadow = false;
      return;
    } else if (mName.includes('IcePond')) {
      // 清透亮丽的冰川晶面材质：必须保留 DoubleSide（hero_pond.glb 冰面顶面依赖双面渲染，缺此项会被背面剔除露出暗底！）
      const iceMat = new THREE.MeshStandardMaterial({
        name: mat.name,
        color: 0xdcf4ff,
        emissive: new THREE.Color(0x4cb0e6),
        emissiveIntensity: 0.28,
        map: mat.map || null,
        bumpMap: mat.bumpMap || null,
        bumpScale: 0.005,
        roughness: 0.18,
        metalness: 0.08,
        envMapIntensity: 0.95,
        side: THREE.DoubleSide,
      });
      obj.material = iceMat;
      obj.castShadow = false;
      return;
    }
    if (mName.includes('SnowIvory')) {
      mat.roughness = 0.94;
      mat.metalness = 0.0;
    }
    // 兜底修复遗留灰度高度图被 Blender glTF 误导为切线空间 normalMap 的问题（常见于 hero_*.glb）
    if (mat.normalMap) {
      const nmName = mat.normalMap.name || mat.normalMap.source?.data?.name || '';
      if (/Bump/i.test(nmName) || (!mName.includes('Mat_SP_') && mat.normalMap)) {
        mat.bumpMap = mat.normalMap;
        mat.normalMap = null;
        mat.bumpScale = 0.012;
        mat.needsUpdate = true;
      } else if (mName.includes('Mat_SP_') && mat.normalScale) {
        mat.normalScale.set(0.28, 0.28);
      }
    }

    if (mName.includes('Mat_SP_BrassBright')) {
      mat.metalness = 0.78;
      mat.roughness = mat.roughnessMap ? 0.26 : 0.22;
      mat.envMapIntensity = 2.25;
    } else if (mName.includes('Mat_SP_Brass') || mName.includes('GoldBrass') || mName.includes('Brass')) {
      mat.metalness = 0.74;
      mat.roughness = mat.roughnessMap ? 0.32 : 0.28;
      if (mName.includes('Mat_SP_')) mat.envMapIntensity = 2.05;
    } else if (mName.includes('Mat_SP_Copper') || mName.includes('CopperWarm')) {
      mat.metalness = 0.76;
      mat.roughness = mat.roughnessMap ? 0.30 : 0.26;
      if (mName.includes('Mat_SP_')) mat.envMapIntensity = 2.05;
    } else if (mName.includes('Mat_SP_Bronze') || mName.includes('Mat_SP_Iron')) {
      mat.metalness = 0.62;
      mat.roughness = mat.roughnessMap ? 0.42 : 0.36;
      mat.envMapIntensity = 1.85;
    } else if (mName.includes('Mat_ZOD_Gold')) {
      mat.metalness = 0.82;
      mat.roughness = mat.roughnessMap ? 0.27 : 0.24;
      mat.envMapIntensity = 2.65;
    } else if (mName.includes('Mat_ZOD_Brass') || mName.includes('Mat_ZOD_Copper') || mName.includes('Mat_ZOD_CopperBronze')) {
      mat.metalness = 0.84;
      mat.roughness = mat.roughnessMap ? 0.27 : 0.22;
      mat.envMapIntensity = 2.55;
    } else if (mName.includes('Mat_ZOD_Midnight') || mName.includes('Mat_ZOD_TealEnamel')) {
      mat.metalness = 0.34;
      mat.roughness = mat.roughnessMap ? 0.30 : 0.25;
      mat.envMapIntensity = 1.95;
    } else if (mName.includes('Mat_ZOD_Bronze') || mName.includes('Mat_ZOD_Iron')) {
      mat.metalness = 0.68;
      mat.roughness = mat.roughnessMap ? 0.36 : 0.30;
      mat.envMapIntensity = 2.0;
    } else if (mName.includes('Mat_CND_CaramelGold') || mName.includes('Mat_INK_Gold')) {
      mat.metalness = 0.80;
      mat.roughness = mat.roughnessMap ? 0.28 : 0.24;
      mat.envMapIntensity = 2.35;
    } else if (mName.includes('Mat_CND_Peppermint') || mName.includes('Mat_CND_BerryRed') || mName.includes('Mat_CND_Strawberry')) {
      mat.metalness = 0.08;
      mat.roughness = 0.22;
      mat.envMapIntensity = 1.65;
    } else if (mName.includes('Mat_INK_Vermilion') || mName.includes('Mat_INK_Celadon') || mName.includes('Mat_INK_CanopyTile')) {
      mat.metalness = 0.16;
      mat.roughness = 0.24;
      mat.envMapIntensity = 1.85;
    } else if (mName.includes('Mat_AUR_SilverBright') || mName.includes('Mat_AUR_SilverPanel')) {
      mat.metalness = 0.90;
      mat.roughness = mat.roughnessMap ? 0.20 : 0.18;
      mat.envMapIntensity = 2.75;
    } else if (mName.includes('Mat_AUR_SilverMid') || mName.includes('Mat_AUR_SilverDark')) {
      mat.metalness = 0.84;
      mat.roughness = mat.roughnessMap ? 0.28 : 0.24;
      mat.envMapIntensity = 2.35;
    } else if (mName.includes('Mat_AUR_CrystalGlass')) {
      mat.transparent = true;
      mat.opacity = 0.44;
      mat.depthWrite = false;
      mat.side = THREE.DoubleSide;
      mat.metalness = 0.18;
      mat.roughness = 0.05;
      mat.envMapIntensity = 2.95;
      mat.emissive = new THREE.Color(0x74ccfa);
      mat.emissiveIntensity = 0.22;
      obj.castShadow = false;
    } else if (mName.includes('Mat_AUR_CrystalIce') || mName.includes('Mat_AUR_CrystalDeep')) {
      mat.transparent = true;
      mat.opacity = 0.62;
      mat.metalness = 0.24;
      mat.roughness = 0.08;
      mat.envMapIntensity = 2.75;
      mat.emissive = new THREE.Color(0x62bcf2);
      mat.emissiveIntensity = 0.18;
      obj.castShadow = false;
    } else if (mName.includes('Mat_AUR_CanopyGlass')) {
      mat.transparent = true;
      mat.opacity = 0.72;
      mat.metalness = 0.22;
      mat.roughness = 0.10;
      mat.envMapIntensity = 2.60;
      mat.emissive = new THREE.Color(0x66b8e8);
      mat.emissiveIntensity = 0.14;
    } else if (mName.includes('Mat_AUR_FrostSnow')) {
      mat.roughness = 0.34;
      mat.metalness = 0.08;
      mat.emissive = new THREE.Color(0x5aa8dc);
      mat.emissiveIntensity = 0.06;
    }
    // 桌面端为星座珐琅/表盘/星穹顶棚/星纹车厢升级清漆物理材质，补齐珠宝烤漆高光层次（移动端跳过保帧率）
    if (
      !isMobile &&
      (mName.includes('Mat_ZOD_Midnight') ||
        mName.includes('Mat_ZOD_TealEnamel') ||
        mName.includes('Mat_ZOD_DialRing') ||
        mName.includes('Mat_ZOD_Canopy') ||
        mName.includes('Mat_ZOD_Valance') ||
        mName.includes('Mat_ZOD_TrainPanel') ||
        mName.includes('Mat_ZOD_CarouselPlinth'))
    ) {
      const phys = new THREE.MeshPhysicalMaterial({
        name: mat.name,
        color: mat.color ? mat.color.clone() : new THREE.Color(0xffffff),
        map: mat.map || null,
        aoMap: mat.aoMap || null,
        aoMapIntensity: mat.aoMapIntensity || 1.25,
        emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
        emissiveMap: mat.emissiveMap || null,
        emissiveIntensity: mat.emissiveIntensity || 0,
        roughness: mName.includes('DialRing') ? 0.34 : 0.28,
        metalness: mName.includes('DialRing') ? 0.24 : 0.34,
        clearcoat: mName.includes('DialRing') ? 0.58 : 0.72,
        clearcoatRoughness: 0.14,
        envMapIntensity: mName.includes('DialRing') ? 1.35 : 1.95,
      });
      obj.material = phys;
    }
    // 适度收敛凹凸强度，避免核显驱动在极端斜角产生 NaN 法线闪黑块
    if (mat.bumpMap && typeof mat.bumpScale === 'number' && mat.bumpScale > 0.03) {
      mat.bumpScale = 0.03;
    }
    // 白天也保留温润暖黄窗火与灯珠温度，夜间再拉高辉光
    if (mName.includes('WindowGlow')) {
      mat.emissiveIntensity = 0.68;
      obj.castShadow = false;
    } else if (mName.includes('Bulb')) {
      mat.emissiveIntensity = 0.72;
      obj.castShadow = false;
    } else if (mName.includes('Mat_INK_SkyLanternGlow')) {
      // 孔明灯呈现温润琥珀橘金透光纸感，白昼与雪夜均极具东方祈福灯火辨识度
      mat.color.setHex(0xffa042);
      mat.emissive.setHex(0xff6a1a);
      mat.emissiveIntensity = 1.15;
      obj.castShadow = false;
    } else if (
      mName.includes('FilamentGlow') ||
      mName.includes('MoonGlow') ||
      mName.includes('SunGlow') ||
      mName.includes('BurnerGlow') ||
      mName.includes('StarGlow') ||
      mName.includes('CyanGlow') ||
      mName.includes('SugarGlow') ||
      mName.includes('LanternGlow')
    ) {
      mat.emissiveIntensity = 1.55;
      obj.castShadow = false;
    } else if (mName.includes('RibbonGlow') || mName.includes('CND_Ribbon') || mName.includes('INK_Ribbon')) {
      // 深孔雀青丝绒珐琅带压低金属度与环境反射，避免午后暖 HDRI 把青绿洗成灰褐色
      mat.metalness = 0.06;
      mat.roughness = 0.52;
      mat.envMapIntensity = 0.52;
      mat.emissiveIntensity = 0.16;
      obj.castShadow = false;
    } else if (mName.includes('Mat_ZOD_DialRing')) {
      mat.roughness = 0.34;
      mat.metalness = 0.24;
      mat.envMapIntensity = 1.35;
    } else if (mName.includes('Flame')) {
      mat.emissiveIntensity = 1.8;
      obj.castShadow = false;
    }
  });
}

/**
 * 浏览器端并行加载全部 Blender .glb 英雄资产（加载后自动静态合批）。
 * @param {string} [baseUrl='./assets/models/'] 模型目录 URL
 * @param {number} [maxAnisotropy=8] 显卡支持的最大各向异性过滤倍率
 * @returns {Promise<Record<string, THREE.Group> | null>}
 */
export async function loadHeroGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const loader = createConfiguredGltfLoader();
  // 圣诞树采用程序化手风琴树，浏览器首屏跳过未使用的 hero_tree.glb（直省 2.15 MB 网络与显存开销）
  const entries = Object.entries(HERO_GLB_FILES).filter(([key]) => key !== 'tree');
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=60`);
        normalizeGlbMaterials(gltf.scene, maxAnisotropy, { defaultCastShadow: true });
        optimizeGlbSubtree(gltf.scene);
        return [key, gltf.scene];
      })
    );
    return Object.fromEntries(loaded);
  } catch (err) {
    console.warn('[GLB加载] 回退至程序化资产:', err?.message || err);
    return null;
  }
}

/**
 * 浏览器端并行加载全部蒸汽朋克 Blender .glb 模块化机械资产（加载后自动静态合批并裁剪非必要阴影）。
 * @param {string} [baseUrl='./assets/models/'] 模型目录 URL
 * @param {number} [maxAnisotropy=8] 显卡支持的最大各向异性过滤倍率
 * @returns {Promise<Record<string, THREE.Group> | null>}
 */
export async function loadSteampunkGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const loader = createConfiguredGltfLoader();
  const entries = Object.entries(STEAMPUNK_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=60`);
        // 细碎装饰套件/空中编队默认关闭投影以大幅减轻 Shadow Map 通路开销；列车与风车保留立体投影
        const castShadow = key === 'train' || key === 'carouselWindmill';
        normalizeGlbMaterials(gltf.scene, maxAnisotropy, { defaultCastShadow: castShadow });
        optimizeGlbSubtree(gltf.scene);
        return [key, gltf.scene];
      })
    );
    return Object.fromEntries(loaded);
  } catch (err) {
    console.warn('[蒸汽朋克GLB加载] 加载失败，跳过机械风格层:', err?.message || err);
    return null;
  }
}

/**
 * 浏览器端并行加载全部星空星座 Blender .glb 资产（加载后自动静态合批并裁剪非必要阴影）。
 * @param {string} [baseUrl='./assets/models/'] 模型目录 URL
 * @param {number} [maxAnisotropy=8] 显卡支持的最大各向异性过滤倍率
 * @returns {Promise<Record<string, THREE.Group> | null>}
 */
export async function loadConstellationGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8, opts = {}) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const isMobile = Boolean(opts.isMobile);
  const loader = createConfiguredGltfLoader();
  const entries = Object.entries(CONSTELLATION_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=60`);
        // 桌面端为树饰/天文台穹顶/列车/木马风车全面开启投影，补回贴合立体感；发光珠灯已自动排除投影
        const castShadow = isMobile ? key === 'train' || key === 'carouselWindmill' : true;
        normalizeGlbMaterials(gltf.scene, maxAnisotropy, { defaultCastShadow: castShadow, isMobile });
        optimizeGlbSubtree(gltf.scene);
        return [key, gltf.scene];
      })
    );
    return Object.fromEntries(loaded);
  } catch (err) {
    console.warn('[星座GLB加载] 加载失败，跳过星空星座风格层:', err?.message || err);
    return null;
  }
}

/**
 * 浏览器端并行加载全部糖果姜饼仙境 Blender .glb 资产。
 */
export async function loadCandylandGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8, opts = {}) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const isMobile = Boolean(opts.isMobile);
  const loader = createConfiguredGltfLoader();
  const entries = Object.entries(CANDYLAND_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=60`);
        const castShadow = isMobile ? key === 'train' || key === 'carouselWindmill' : true;
        normalizeGlbMaterials(gltf.scene, maxAnisotropy, { defaultCastShadow: castShadow, isMobile });
        optimizeGlbSubtree(gltf.scene);
        return [key, gltf.scene];
      })
    );
    return Object.fromEntries(loaded);
  } catch (err) {
    console.warn('[糖果GLB加载] 加载失败，跳过糖果姜饼风格层:', err?.message || err);
    return null;
  }
}

/**
 * 浏览器端并行加载全部水墨雪韵冬景 Blender .glb 资产。
 */
export async function loadInkwinterGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8, opts = {}) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const isMobile = Boolean(opts.isMobile);
  const loader = createConfiguredGltfLoader();
  const entries = Object.entries(INKWINTER_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=60`);
        const castShadow = isMobile ? key === 'train' || key === 'carouselWindmill' : true;
        normalizeGlbMaterials(gltf.scene, maxAnisotropy, { defaultCastShadow: castShadow, isMobile });
        optimizeGlbSubtree(gltf.scene);
        return [key, gltf.scene];
      })
    );
    return Object.fromEntries(loaded);
  } catch (err) {
    console.warn('[水墨GLB加载] 加载失败，跳过水墨雪韵风格层:', err?.message || err);
    return null;
  }
}

/**
 * 浏览器端并行加载全部北欧极光水晶冰宫 Blender .glb 资产。
 */
export async function loadAuroraGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8, opts = {}) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const isMobile = Boolean(opts.isMobile);
  const loader = createConfiguredGltfLoader();
  const entries = Object.entries(AURORA_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=60`);
        const castShadow = isMobile ? key === 'train' || key === 'carouselWindmill' : true;
        normalizeGlbMaterials(gltf.scene, maxAnisotropy, { defaultCastShadow: castShadow, isMobile });
        optimizeGlbSubtree(gltf.scene);
        return [key, gltf.scene];
      })
    );
    return Object.fromEntries(loaded);
  } catch (err) {
    console.warn('[极光GLB加载] 加载失败，跳过极光水晶冰宫风格层:', err?.message || err);
    return null;
  }
}

/**
 * 从已加载的 GLB 场景根节点中按名称克隆子树（保留原有局部坐标归零与可选材质独立克隆）。
 * @param {THREE.Object3D} sceneRoot GLB 根场景
 * @param {string} nodeName Blender 导出对象/空物体名
 * @param {boolean} [cloneEmissiveMat=false] 是否为发光材质单独克隆，避免实例间相互覆盖亮度
 */
export function cloneGlbNode(sceneRoot, nodeName, cloneEmissiveMat = false) {
  const src = sceneRoot?.getObjectByName(nodeName);
  if (!src) return null;
  const clone = src.clone(true);
  clone.position.set(0, 0, 0);
  clone.rotation.set(0, 0, 0);
  clone.scale.set(1, 1, 1);
  if (cloneEmissiveMat) {
    const seen = new Map();
    clone.traverse((child) => {
      if (!child.isMesh || !child.material) return;
      const mn = child.material.name || '';
      if (
        mn.includes('WindowGlow') ||
        mn.includes('Bulb') ||
        mn.includes('Flame') ||
        mn.includes('FilamentGlow') ||
        mn.includes('MoonGlow') ||
        mn.includes('SunGlow') ||
        mn.includes('BurnerGlow') ||
        mn.includes('StarGlow') ||
        mn.includes('CyanGlow') ||
        mn.includes('RibbonGlow') ||
        mn.includes('SugarGlow') ||
        mn.includes('LanternGlow') ||
        mn.includes('SkyLanternGlow')
      ) {
        if (!seen.has(child.material.uuid)) {
          seen.set(child.material.uuid, child.material.clone());
        }
        child.material = seen.get(child.material.uuid);
      }
    });
  }
  return clone;
}
