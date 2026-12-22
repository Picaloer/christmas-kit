/**
 * 模块职责：离线加载 Blender 5.2 导出的 7 个内嵌贴图 .glb 英雄资产包。
 * - 浏览器端：使用 Three.js 内置 GLTFLoader 并行加载 `./assets/models/*.glb`；
 * - 若因 file:// 协议 CORS 受限无法加载，返回 null 让上层无缝回退至程序化几何体，保证永不白屏。
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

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

/**
 * 预处理 GLB 场景节点：开启投影/接影、各向异性过滤清晰度、升级冰镜/玻璃物理材质，并抑制极端法线/过曝闪烁。
 * @param {THREE.Object3D} root
 * @param {number} [maxAnisotropy=8]
 */
function normalizeGlbMaterials(root, maxAnisotropy = 8) {
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = true;
    const mat = obj.material;
    if (!mat) return;
    const mName = mat.name || '';

    // 统一提升斜视角贴图各向异性过滤清晰度，彻底消除屋顶/画板/冰面/钟盘发糊
    for (const key of ['map', 'normalMap', 'bumpMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) {
      const tex = mat[key];
      if (tex && tex.isTexture) {
        tex.anisotropy = maxAnisotropy;
        tex.needsUpdate = true;
      }
    }

    if (mName.includes('SailCloth')) {
      mat.transparent = true;
      mat.opacity = 0.56;
      mat.side = THREE.DoubleSide;
      mat.depthWrite = false;
    } else if (mName.includes('LanternGlass')) {
      // 蒸汽朋克真空灯笼透明玻璃圆管
      obj.material = new THREE.MeshPhysicalMaterial({
        name: mat.name,
        color: 0xfff4dc,
        transparent: true,
        opacity: 0.32,
        roughness: 0.08,
        metalness: 0.04,
        clearcoat: 1.0,
        depthWrite: false,
      });
      obj.castShadow = false;
      return;
    } else if (mName.includes('GlassDome')) {
      // 烘焙坊透明点心玻璃罩
      obj.material = new THREE.MeshPhysicalMaterial({
        name: mat.name,
        color: 0xf4f9ff,
        transparent: true,
        opacity: 0.34,
        roughness: 0.08,
        metalness: 0.04,
        clearcoat: 1.0,
        depthWrite: false,
      });
      obj.castShadow = false;
      return;
    } else if (mName.includes('IcePond')) {
      // 降低 RoomEnvironment 白棚过度反射，还原清澈湛蓝冰湖贴图与柔和冰镜高光
      const iceMat = new THREE.MeshPhysicalMaterial({
        name: mat.name,
        color: 0xaad8f0,
        emissive: new THREE.Color(0x1f526e),
        emissiveIntensity: 0.14,
        map: mat.map || null,
        bumpMap: mat.bumpMap || null,
        bumpScale: 0.005,
        roughness: 0.22,
        metalness: 0.02,
        clearcoat: 0.48,
        clearcoatRoughness: 0.14,
        ior: 1.31,
        reflectivity: 0.55,
        envMapIntensity: 0.45,
      });
      obj.material = iceMat;
      obj.castShadow = false;
      return;
    }
    if (mName.includes('SnowIvory')) {
      mat.roughness = 0.94;
      mat.metalness = 0.0;
    }
    if (mName.includes('Mat_SP_BrassBright')) {
      mat.metalness = 0.88;
      mat.roughness = 0.20;
      mat.envMapIntensity = 1.35;
    } else if (mName.includes('Mat_SP_Brass') || mName.includes('GoldBrass') || mName.includes('Brass')) {
      mat.metalness = 0.84;
      mat.roughness = 0.25;
      if (mName.includes('Mat_SP_')) mat.envMapIntensity = 1.25;
    } else if (mName.includes('Mat_SP_Copper') || mName.includes('CopperWarm')) {
      mat.metalness = 0.88;
      mat.roughness = 0.22;
      if (mName.includes('Mat_SP_')) mat.envMapIntensity = 1.2;
    } else if (mName.includes('Mat_SP_Bronze') || mName.includes('Mat_SP_Iron')) {
      mat.metalness = 0.72;
      mat.roughness = 0.36;
      mat.envMapIntensity = 1.05;
    }
    // 适度收敛凹凸强度，避免核显驱动在极端斜角产生 NaN 法线闪黑块
    if (mat.bumpMap && typeof mat.bumpScale === 'number' && mat.bumpScale > 0.03) {
      mat.bumpScale = 0.03;
    }
    // 白天也保留温润暖黄窗火与灯珠温度（避免呆板熄灯感），夜间再拉高辉光
    if (mName.includes('WindowGlow')) {
      mat.emissiveIntensity = 0.68;
    } else if (mName.includes('Bulb')) {
      mat.emissiveIntensity = 0.72;
    } else if (mName.includes('FilamentGlow') || mName.includes('MoonGlow') || mName.includes('SunGlow') || mName.includes('BurnerGlow')) {
      mat.emissiveIntensity = 1.55;
    } else if (mName.includes('Flame')) {
      mat.emissiveIntensity = 1.8;
    }
  });
}

/**
 * 浏览器端并行加载全部 Blender .glb 英雄资产。
 * @param {string} [baseUrl='./assets/models/'] 模型目录 URL
 * @param {number} [maxAnisotropy=8] 显卡支持的最大各向异性过滤倍率
 * @returns {Promise<Record<string, THREE.Group> | null>}
 */
export async function loadHeroGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const loader = new GLTFLoader();
  const entries = Object.entries(HERO_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=13`);
        normalizeGlbMaterials(gltf.scene, maxAnisotropy);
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
 * 浏览器端并行加载全部蒸汽朋克 Blender .glb 模块化机械资产。
 * @param {string} [baseUrl='./assets/models/'] 模型目录 URL
 * @param {number} [maxAnisotropy=8] 显卡支持的最大各向异性过滤倍率
 * @returns {Promise<Record<string, THREE.Group> | null>}
 */
export async function loadSteampunkGlbAssets(baseUrl = './assets/models/', maxAnisotropy = 8) {
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return null;
  }
  const loader = new GLTFLoader();
  const entries = Object.entries(STEAMPUNK_GLB_FILES);
  try {
    const loaded = await Promise.all(
      entries.map(async ([key, filename]) => {
        const gltf = await loader.loadAsync(`${baseUrl}${filename}?v=1`);
        normalizeGlbMaterials(gltf.scene, maxAnisotropy);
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
        mn.includes('BurnerGlow')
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
