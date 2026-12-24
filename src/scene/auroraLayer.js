/**
 * 模块职责：将北欧极光水晶冰宫 4 组 Blender .glb（八角冰晶雪花座/非螺旋垂坠银珠水晶树/
 * 璀璨八角雪花星顶/极地铂银水晶特快/北欧冰棱垂檐小屋/冰湖雕花水晶拱门/水晶条纹木马与棱柱风车/拉丝银雪花街灯）
 * 与冰湖极光雪花折射层、360° 动态极光峡湾背景装配进立体书场景层级，由单一进度 progress ∈ [0, 1] 驱动错峰过渡。
 */
import * as THREE from 'three';
import { clamp, lerp } from '../utils/math.js';
import { cloneGlbNode } from './glbAssetLoader.js';
import { computeAuroraMorphWaves } from './themeRegistry.js';
import { buildAuroraBackdrop } from './auroraBackdrop.js';

function collectEmissiveEntries(root, outEntries, dayScale = 0.85, nightScale = 3.0) {
  const seen = new Set();
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mat = obj.material;
    if (seen.has(mat.uuid)) return;
    const mn = mat.name || '';
    if (
      mn.includes('WindowGlow') ||
      mn.includes('StarGlow') ||
      mn.includes('Bulb') ||
      mn.includes('CyanGlow')
    ) {
      seen.add(mat.uuid);
      const isStar = mn.includes('StarGlow') || mn.includes('Bulb');
      const isCyan = mn.includes('CyanGlow');
      outEntries.push({
        mat,
        day: isStar ? 1.55 : isCyan ? 1.15 : dayScale,
        night: isStar ? 3.5 : isCyan ? 2.6 : nightScale,
      });
    }
  });
}

function easeOutCrystal(t) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

/**
 * 全场景建筑冰晶透明化控制器（1:1 复刻 aurora_master_ref.jpg「全村半透明冰雕建筑」）：
 * 在极光主题展开时，将小屋墙体/木马/市集/滑冰小人/外围小松树/冰湖/书角金属平滑晶化为
 * 晶莹半透明冰晶玻璃雕塑（同时保留温暖窗光与灯珠不透明高亮透射），退出时 100% 无损复原。
 */
function createIceCrystalMorphController({
  cottagesResult,
  carouselResult,
  marketResult,
  leftTerrain,
  leftKinetic,
  matLibMaterials,
}) {
  const entries = []; // { mat, kind, orig, mapStripped }
  const seen = new Set();

  const snapshotMat = (mat, kind) => {
    if (!mat || !mat.isMeshStandardMaterial || seen.has(mat.uuid)) return;
    const mn = mat.name || '';
    const emitSum = mat.emissive ? mat.emissive.r + mat.emissive.g + mat.emissive.b : 0;
    const isBrightEmissive = emitSum > 0.25 && (mat.emissiveIntensity || 0) > 0.35;
    // 跳过暖光窗户/灯珠/火焰/已有扩展主题专属材质，保证暖光直接穿透透明冰墙！
    if (
      /WindowGlow|Bulb|Flame|Filament|Glow|AUR_|SP_|ZOD_|CND_|INK_|ContactShadow/i.test(mn) ||
      (kind !== 'pondIce' && kind !== 'silverMetal' && isBrightEmissive)
    ) {
      return;
    }
    seen.add(mat.uuid);
    entries.push({
      mat,
      kind,
      mapStripped: false,
      orig: {
        color: mat.color ? mat.color.clone() : new THREE.Color(0xffffff),
        emissive: mat.emissive ? mat.emissive.clone() : new THREE.Color(0x000000),
        emissiveIntensity: mat.emissiveIntensity || 0,
        roughness: mat.roughness ?? 0.85,
        metalness: mat.metalness ?? 0.0,
        opacity: mat.opacity ?? 1.0,
        transparent: Boolean(mat.transparent),
        depthWrite: mat.depthWrite !== false,
        envMapIntensity: mat.envMapIntensity ?? 1.0,
        map: mat.map || null,
        bumpMap: mat.bumpMap || null,
      },
    });
  };

  const scanRoot = (root, defaultKind) => {
    if (!root) return;
    root.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        const mn = mat.name || '';
        if (/IcePond/i.test(mn)) {
          snapshotMat(mat, 'pondIce');
        } else if (/Snow|Cotton/i.test(mn)) {
          snapshotMat(mat, 'frostSnow');
        } else if (/Gold|Brass|Copper|Metal/i.test(mn)) {
          snapshotMat(mat, 'silverMetal');
        } else {
          snapshotMat(mat, defaultKind);
        }
      }
    });
  };

  // 1. 4 栋暖心小屋原纸艺建筑本体（墙体/木筋/石基/烟囱 -> 半透明冰晶墙！）
  for (const cn of cottagesResult?.cottageNodes || []) {
    const cottageModel = cn.root.getObjectByName('Cottage_Root') || cn.root;
    scanRoot(cottageModel, 'iceBuilding');
  }
  // 2. 旋转木马原纸艺底座、柱身、装饰马匹 -> 半透明冰晶木马
  const carModel = carouselResult?.root?.getObjectByName('Carousel_Root') || carouselResult?.root;
  scanRoot(carModel, 'iceBuilding');
  // 3. 冬日市集 4 座摊位顶棚与货架、村民 -> 半透明冰晶市集（跳过地垫与三角彩旗）
  if (marketResult?.marketRoot) {
    marketResult.marketRoot.children.forEach((ch) => {
      if (ch.name && ch.name.startsWith('market-stall-')) {
        scanRoot(ch, 'iceMarket');
      } else if (ch.name && ch.name.startsWith('Market_Villager')) {
        scanRoot(ch, 'iceFigure');
      }
    });
  }
  // 4. 冰湖冰面、围栏、长椅与 3 位滑冰小人 -> 极地亮蓝透冰面 + 冰雕围栏与滑冰小人
  if (leftTerrain) {
    leftTerrain.traverse((obj) => {
      if (obj.userData?.clipEntity === 'pond-base') {
        scanRoot(obj, 'iceBuilding');
      }
    });
  }
  if (leftKinetic) {
    leftKinetic.children.forEach((ch) => {
      if (ch.userData?.clipEntity && ch.userData.clipEntity.startsWith('skater-')) {
        scanRoot(ch, 'iceFigure');
      }
    });
  }
  // 5. 共享程序化材质：外围 10 棵折纸小雪松、铁轨枕木/树干、书脊与书角金属
  if (matLibMaterials) {
    snapshotMat(matLibMaterials.feltGreen, 'icePine');
    snapshotMat(matLibMaterials.feltGreenLight, 'icePine');
    snapshotMat(matLibMaterials.barkDark, 'silverTimber');
    snapshotMat(matLibMaterials.bookSpineGold, 'silverMetal');
    snapshotMat(matLibMaterials.goldFoil, 'silverMetal');
    snapshotMat(matLibMaterials.brass, 'silverMetal');
    snapshotMat(matLibMaterials.awningRed, 'iceMarket');
    snapshotMat(matLibMaterials.awningGreen, 'iceMarket');
    snapshotMat(matLibMaterials.awningTri, 'iceMarket');
    snapshotMat(matLibMaterials.cottageWood, 'iceBuilding');
    snapshotMat(matLibMaterials.tudorWall, 'iceBuilding');
    snapshotMat(matLibMaterials.shingleRoof, 'iceBuilding');
    snapshotMat(matLibMaterials.woodClapboard, 'iceBuilding');
    snapshotMat(matLibMaterials.stonePlinth, 'iceBuilding');
    snapshotMat(matLibMaterials.brick, 'iceBuilding');
  }

  const cIceWall = new THREE.Color(0xccecff);
  const cIceEmit = new THREE.Color(0x5ebcf2);
  const cIcePine = new THREE.Color(0xc4e8fc);
  const cIcePineEmit = new THREE.Color(0x5cb6ec);
  const cIceFig = new THREE.Color(0xd2f0ff);
  const cFrostSnow = new THREE.Color(0xf0f8ff);
  const cSilver = new THREE.Color(0xd8e6f4);
  const cSilverTimber = new THREE.Color(0x7c96b0);
  const cPondBlue = new THREE.Color(0x90e4ff);
  const cPondEmit = new THREE.Color(0x3cb6ec);

  let lastApplied = -1;

  return {
    update(pRaw) {
      const p = clamp(pRaw, 0, 1);
      if (Math.abs(p - lastApplied) < 1e-4) return;
      lastApplied = p;
      // 等材质已充分提亮接近纯冰蓝后再摘除原木纹/瓦片贴图，避免中段 0.35 出现明显贴图跳变
      const stripTex = p > 0.68;
      const isIce = p > 0.02;

      for (const e of entries) {
        const { mat, kind, orig } = e;
        if (!isIce) {
          // 精确无损恢复原始纸艺/其他主题材质
          mat.color.copy(orig.color);
          mat.emissive.copy(orig.emissive);
          mat.emissiveIntensity = orig.emissiveIntensity;
          mat.roughness = orig.roughness;
          mat.metalness = orig.metalness;
          mat.opacity = orig.opacity;
          if (mat.transparent !== orig.transparent) {
            mat.transparent = orig.transparent;
            mat.needsUpdate = true;
          }
          mat.depthWrite = orig.depthWrite;
          mat.envMapIntensity = orig.envMapIntensity;
          if (e.mapStripped) {
            mat.map = orig.map;
            mat.bumpMap = orig.bumpMap;
            e.mapStripped = false;
            mat.needsUpdate = true;
          }
          continue;
        }

        if (kind === 'iceBuilding' || kind === 'iceMarket' || kind === 'iceFigure' || kind === 'icePine') {
          const targetCol = kind === 'icePine' ? cIcePine : kind === 'iceFigure' ? cIceFig : cIceWall;
          const targetEmit = kind === 'icePine' ? cIcePineEmit : cIceEmit;
          const targetOp =
            kind === 'iceBuilding' ? 0.54 : kind === 'icePine' ? 0.56 : kind === 'iceFigure' ? 0.62 : 0.58;
          mat.color.copy(orig.color).lerp(targetCol, p);
          mat.emissive.copy(orig.emissive).lerp(targetEmit, p);
          mat.emissiveIntensity = lerp(orig.emissiveIntensity, kind === 'iceBuilding' ? 0.24 : 0.20, p);
          mat.roughness = lerp(orig.roughness, 0.06, p);
          mat.metalness = lerp(orig.metalness, 0.22, p);
          mat.envMapIntensity = lerp(orig.envMapIntensity, 2.95, p);
          mat.opacity = lerp(orig.opacity, targetOp, p);
          if (!mat.transparent) {
            mat.transparent = true;
            mat.needsUpdate = true;
          }
          // 保留深度写入可让半透明冰屋与冰松树在折射透视的同时维持清晰锐利的几何棱角
          mat.depthWrite = orig.depthWrite;
          if (stripTex !== e.mapStripped) {
            mat.map = stripTex ? null : orig.map;
            mat.bumpMap = stripTex ? null : orig.bumpMap;
            e.mapStripped = stripTex;
            mat.needsUpdate = true;
          }
        } else if (kind === 'frostSnow') {
          mat.color.copy(orig.color).lerp(cFrostSnow, p);
          mat.emissive.copy(orig.emissive).lerp(cIceEmit, p * 0.25);
          mat.emissiveIntensity = lerp(orig.emissiveIntensity, 0.08, p);
          mat.roughness = lerp(orig.roughness, 0.30, p);
          mat.opacity = lerp(orig.opacity, 0.88, p);
          if (!mat.transparent) {
            mat.transparent = true;
            mat.needsUpdate = true;
          }
        } else if (kind === 'pondIce') {
          mat.color.copy(orig.color).lerp(cPondBlue, p);
          mat.emissive.copy(orig.emissive).lerp(cPondEmit, p);
          mat.emissiveIntensity = lerp(orig.emissiveIntensity, 0.58, p);
          mat.roughness = lerp(orig.roughness, 0.14, p);
          mat.metalness = lerp(orig.metalness, 0.10, p);
          mat.envMapIntensity = lerp(orig.envMapIntensity, 1.85, p);
        } else if (kind === 'silverMetal') {
          mat.color.copy(orig.color).lerp(cSilver, p);
          mat.emissive.copy(orig.emissive).lerp(cIceEmit, p * 0.12);
          mat.emissiveIntensity = lerp(orig.emissiveIntensity, 0.05, p);
          mat.roughness = lerp(orig.roughness, 0.20, p);
          mat.metalness = lerp(orig.metalness, 0.90, p);
          mat.envMapIntensity = lerp(orig.envMapIntensity, 2.5, p);
        } else if (kind === 'silverTimber') {
          mat.color.copy(orig.color).lerp(cSilverTimber, p);
          mat.roughness = lerp(orig.roughness, 0.28, p);
          mat.metalness = lerp(orig.metalness, 0.72, p);
          mat.envMapIntensity = lerp(orig.envMapIntensity, 2.1, p);
        }
      }
    },
  };
}

/** 冰湖表面极光雪花冰纹折射层（y=0.162 严守零穿模，呼应参考图冰湖清透极光倒影） */
function buildPondAuroraShimmer(leftTerrain, markIgnore) {
  const grp = new THREE.Group();
  grp.name = 'aurora-pond-shimmer';
  grp.position.set(-3.05, 0.162, 2.05);
  grp.visible = false;
  markIgnore(grp);

  // 精致六角冰晶雪花几何冰刻线 + 同心冰环
  const verts = [];
  for (const scale of [0.34, 0.62, 0.88]) {
    const segs = 36;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      verts.push(
        Math.cos(a0) * scale, 0, Math.sin(a0) * scale * 0.64,
        Math.cos(a1) * scale, 0, Math.sin(a1) * scale * 0.64
      );
    }
  }
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    verts.push(0, 0, 0, ca * 0.78, 0, sa * 0.78 * 0.64);
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x8ef2ff,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  grp.add(lines);

  leftTerrain.add(grp);
  return { grp, lineMat, lines };
}

export function createAuroraLayer(opts) {
  const {
    aurAssets,
    leftTerrain,
    rightTerrain,
    leftArch,
    rightArch,
    leftKinetic,
    rightKinetic,
    fxRoot,
    treeResult,
    cottagesResult,
    marketResult,
    carouselResult,
    matLibMaterials,
    trackCurve,
    EXPLODED_LAYERS,
    glowHaloMap,
    markIgnore,
  } = opts;

  if (!aurAssets) {
    return {
      available: false,
      setPrewarmVisible() {},
      update() {},
      getMorphWaves: () => computeAuroraMorphWaves(0),
    };
  }

  const aurEmissives = [];
  const spinners = [];
  const halos = [];

  const addHalo = (parent, x, y, z, scale, colorHex, baseOp = 0.34) => {
    if (!glowHaloMap || !parent) return;
    const mat = new THREE.SpriteMaterial({
      map: glowHaloMap,
      color: colorHex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(x, y, z);
    sp.scale.set(scale, scale, 1);
    markIgnore(sp);
    parent.add(sp);
    halos.push({ mat, baseOp });
  };

  // ==================== 1. 01 圣诞树：八角冰晶雪花座 + 垂坠银珠冰晶树饰 + 八角水晶雪花顶星 ====================
  const plazaLeft = cloneGlbNode(aurAssets.treeAurora, 'AUR_TreePlaza_Left');
  const plazaRight = cloneGlbNode(aurAssets.treeAurora, 'AUR_TreePlaza_Right');
  if (plazaLeft) {
    plazaLeft.position.set(0, 0.0, -0.35);
    plazaLeft.visible = false;
    markIgnore(plazaLeft);
    leftTerrain.add(plazaLeft);
  }
  if (plazaRight) {
    plazaRight.position.set(0, 0.0, -0.35);
    plazaRight.visible = false;
    markIgnore(plazaRight);
    rightTerrain.add(plazaRight);
  }

  const treeSpinGroup = treeResult?.treeSpinGroup || treeResult?.treeWrap;
  const spiralRoot = cloneGlbNode(aurAssets.treeAurora, 'AUR_TreeSpiral_Root', false);
  if (spiralRoot && treeSpinGroup) {
    spiralRoot.visible = false;
    markIgnore(spiralRoot);
    collectEmissiveEntries(spiralRoot, aurEmissives, 1.35, 3.2);
    // 圣诞树底部核心温暖烛光氛围（呼应参考图树芯暖光）
    addHalo(spiralRoot, 0, 0.92, 0, 1.65, 0xffd584, 0.24);
    treeSpinGroup.add(spiralRoot);
  }

  const topperRoot = cloneGlbNode(aurAssets.treeAurora, 'AUR_CrystalTopper_Root', false);
  if (topperRoot && treeSpinGroup) {
    topperRoot.position.set(0, 4.02, 0);
    topperRoot.visible = false;
    markIgnore(topperRoot);
    collectEmissiveEntries(topperRoot, aurEmissives, 1.65, 3.6);
    const starNode = topperRoot.getObjectByName('AUR_Top_Snowflake');
    const orb0 = topperRoot.getObjectByName('AUR_AuroraOrbit_0');
    if (starNode) spinners.push({ obj: starNode, axis: 'y', speed: 0.36 });
    if (orb0) spinners.push({ obj: orb0, axis: 'y', speed: -0.62 });
    addHalo(topperRoot, 0, 0.58, 0, 1.48, 0xffe49c, 0.38);
    treeSpinGroup.add(topperRoot);
  }

  // ==================== 2. 05 冰湖标志性雕花水晶银丝拱门 + 冰面极光雪花光纹 ====================
  const pondArch = cloneGlbNode(aurAssets.carouselWindmill, 'AUR_PondArch_Root', false);
  const POND_ARCH_SCALE = 0.56;
  if (pondArch) {
    // 严格复用 sceneDetails.js 中通往溜冰场的弧形石砖小路样条，在 t=0.86 处使拱门通道法向与小路切线 100% 垂直对齐
    const pondPathCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.92, 0.014, -0.18),
      new THREE.Vector3(-2.35, 0.014, -0.12),
      new THREE.Vector3(-2.80, 0.014, 0.22),
      new THREE.Vector3(-3.04, 0.014, 0.82),
    ]);
    const archPt = pondPathCurve.getPointAt(0.86);
    const archTan = pondPathCurve.getTangentAt(0.86).normalize();
    pondArch.position.set(archPt.x, 0.02, archPt.z);
    pondArch.rotation.y = Math.atan2(archTan.x, archTan.z);
    pondArch.scale.setScalar(POND_ARCH_SCALE);
    pondArch.visible = false;
    markIgnore(pondArch);
    collectEmissiveEntries(pondArch, aurEmissives, 1.1, 2.8);
    addHalo(pondArch, 0, 1.78, 0, 0.85, 0x8ef2ff, 0.24);
    leftTerrain.add(pondArch);
  }
  const pondShimmer = buildPondAuroraShimmer(leftTerrain, markIgnore);

  // ==================== 3. 03 北欧冰宫冰棱小屋 + 06 水晶条纹木马与切面水晶风车 + 04 拉丝银街灯 ====================
  const buildingItems = [];
  const cottageNodes = cottagesResult?.cottageNodes || [];
  const variants = ['A', 'B', 'C', 'A'];
  cottageNodes.forEach((cn, idx) => {
    const v = variants[idx % variants.length];
    const wallKit = cloneGlbNode(aurAssets.cottageKit, `AUR_Cottage_Wall_${v}`);
    if (wallKit) {
      wallKit.visible = false;
      markIgnore(wallKit);
      collectEmissiveEntries(wallKit, aurEmissives, 1.2, 3.1);
      cn.root.add(wallKit);
      buildingItems.push({ obj: wallKit, baseScale: 1.0, delay: idx * 0.06, mode: 'scale' });
    }
    if (cn.roofLocal) {
      const roofKit = cloneGlbNode(aurAssets.cottageKit, `AUR_Cottage_Roof_${v}`);
      if (roofKit) {
        roofKit.visible = false;
        markIgnore(roofKit);
        collectEmissiveEntries(roofKit, aurEmissives, 1.1, 2.9);
        const vane = roofKit.getObjectByName('AUR_CotB_SnowVane');
        if (vane) spinners.push({ obj: vane, axis: 'y', speed: 0.72 });
        cn.roofLocal.add(roofKit);
        buildingItems.push({ obj: roofKit, baseScale: 1.0, delay: 0.05 + idx * 0.06, mode: 'scale' });
      }
    }
  });

  const carouselKit = cloneGlbNode(aurAssets.carouselWindmill, 'AUR_Carousel_Kit');
  if (carouselKit && carouselResult?.root) {
    carouselKit.visible = false;
    markIgnore(carouselKit);
    const ring = carouselKit.getObjectByName('AUR_Carousel_RingGear');
    if (ring) spinners.push({ obj: ring, axis: 'y', speed: 0.24 });
    carouselResult.root.add(carouselKit);
    buildingItems.push({ obj: carouselKit, baseScale: 1.0, delay: 0.06, mode: 'scaleY' });
  }
  const carouselCanopy = cloneGlbNode(aurAssets.carouselWindmill, 'AUR_Carousel_Canopy', false);
  if (carouselCanopy && (carouselResult?.deck || carouselResult?.root)) {
    carouselCanopy.visible = false;
    markIgnore(carouselCanopy);
    collectEmissiveEntries(carouselCanopy, aurEmissives, 1.25, 3.2);
    const crown = carouselCanopy.getObjectByName('AUR_Carousel_Crown');
    if (crown) spinners.push({ obj: crown, axis: 'y', speed: 0.58 });
    (carouselResult.deck || carouselResult.root).add(carouselCanopy);
    buildingItems.push({ obj: carouselCanopy, baseScale: 1.0, delay: 0.1, mode: 'scaleY' });
  }

  // 右侧切面水晶棱柱塔风车
  const aurWindmill = cloneGlbNode(aurAssets.carouselWindmill, 'AUR_Windmill_Root', false);
  let aurWindmillRotor = null;
  if (aurWindmill) {
    aurWindmill.position.set(6.55, 0.02, -3.95);
    aurWindmill.rotation.y = -0.65;
    aurWindmill.scale.setScalar(0.76);
    aurWindmill.visible = false;
    markIgnore(aurWindmill);
    collectEmissiveEntries(aurWindmill, aurEmissives, 1.15, 3.0);
    aurWindmillRotor = aurWindmill.getObjectByName('AUR_Windmill_Rotor');
    addHalo(aurWindmill, 0, 0.65, 0, 1.05, 0x6aeaff, 0.28);
    rightArch.add(aurWindmill);
    buildingItems.push({ obj: aurWindmill, baseScale: 0.76, delay: 0.12, mode: 'scale' });
  }

  // 冬日市集 4 根拉丝银雪花水晶街灯（原位替换原木灯柱）
  const marketPoles = [];
  const poleCoords = marketResult?.lampPoleCoords || [];
  poleCoords.forEach((pt, idx) => {
    const p = cloneGlbNode(aurAssets.carouselWindmill, 'AUR_Market_CrystalPole');
    if (!p) return;
    p.position.set(pt.x, 0.0, pt.z);
    p.visible = false;
    markIgnore(p);
    collectEmissiveEntries(p, aurEmissives, 1.45, 3.4);
    addHalo(p, 0, 0.98, 0, 0.56, 0xffe09a, 0.30);
    rightArch.add(p);
    marketPoles.push({ obj: p, delay: idx * 0.06 });
  });

  // ==================== 4. 02 极地铂银水晶特快列车（4 节同轨同速无缝接管） ====================
  const aurTrainGroup = new THREE.Group();
  aurTrainGroup.name = 'aurora-train-root';
  aurTrainGroup.visible = false;
  markIgnore(aurTrainGroup);
  fxRoot.add(aurTrainGroup);

  const carSpecs = [
    { name: 'AUR_Train_Engine', offset: 0, rotY: 0 },
    { name: 'AUR_Train_Tender', offset: -0.044, rotY: 0 },
    { name: 'AUR_Train_Coach_0', offset: -0.095, rotY: 0 },
    { name: 'AUR_Train_Coach_1', offset: -0.151, rotY: 0 },
  ];
  const aurCars = [];
  const aurWheels = [];
  let aurRodL = null;
  let aurRodR = null;
  carSpecs.forEach((spec, idx) => {
    const node = cloneGlbNode(aurAssets.train, spec.name, false);
    if (!node) return;
    node.scale.setScalar(1.22);
    markIgnore(node);
    collectEmissiveEntries(node, aurEmissives, 1.35, 3.2);
    if (idx === 0) {
      for (let w = 0; w < 6; w++) {
        const wh = node.getObjectByName(`AUR_Train_Wheel_${w}`);
        if (wh) aurWheels.push(wh);
      }
      aurRodL = node.getObjectByName('AUR_Train_Rod_L');
      aurRodR = node.getObjectByName('AUR_Train_Rod_R');
      addHalo(node, 0, 0.69, 0.66, 0.55, 0xfff0b8, 0.32);
    }
    aurTrainGroup.add(node);
    aurCars.push({ obj: node, offset: spec.offset, rotY: spec.rotY });
  });

  // ==================== 5. 360° 动态极光与北欧峡湾雪山背景 + 全场景建筑半透明冰晶化控制器 ====================
  const backdrop = buildAuroraBackdrop(fxRoot, glowHaloMap, markIgnore);
  // 必须在所有 AUR_* 附属套件挂载完成后初始化，自动跳过 AUR_* 并对所有原纸艺建筑执行透明冰晶化
  const iceMorphCtrl = createIceCrystalMorphController({
    cottagesResult,
    carouselResult,
    marketResult,
    leftTerrain,
    leftKinetic,
    matLibMaterials,
  });

  const tmpPos = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();
  let wheelAngle = 0;

  function setPrewarmVisible(on) {
    if (plazaLeft) plazaLeft.visible = on;
    if (plazaRight) plazaRight.visible = on;
    if (spiralRoot) spiralRoot.visible = on;
    if (topperRoot) topperRoot.visible = on;
    if (pondArch) pondArch.visible = on;
    if (pondShimmer) pondShimmer.grp.visible = on;
    if (aurTrainGroup) aurTrainGroup.visible = on;
    for (const item of buildingItems) item.obj.visible = on;
    for (const mp of marketPoles) mp.obj.visible = on;
    backdrop.root.visible = on;
  }

  function update({
    progress,
    dt,
    elapsed,
    nightFactor,
    speedFactor,
    openAngleDeg,
    explodedAmt,
    trainProgress,
    windmillAngle,
    skyOpacity,
  }) {
    const w = computeAuroraMorphWaves(progress);
    const foldShow = openAngleDeg > 20;
    const isFlatOpen = openAngleDeg >= 166;
    const effGlow = clamp(Math.max(nightFactor, progress * 0.68), 0, 1);

    for (const e of aurEmissives) {
      e.mat.emissiveIntensity = lerp(e.day, e.night, effGlow) * clamp(progress * 1.4, 0, 1);
    }
    for (const h of halos) {
      h.mat.opacity = h.baseOp * lerp(0.45, 1.0, effGlow) * clamp(progress * 1.4, 0, 1);
    }

    // 1. 圣诞树八角雪花座 + 垂坠银珠水晶饰件 + 树顶雪花星
    const coreE = easeOutCrystal(w.core);
    if (plazaLeft) {
      plazaLeft.visible = foldShow && w.core > 0.01;
      plazaLeft.scale.set(1, Math.max(0.01, coreE), 1);
    }
    if (plazaRight) {
      plazaRight.visible = foldShow && w.core > 0.01;
      plazaRight.scale.set(1, Math.max(0.01, coreE), 1);
    }
    if (spiralRoot) {
      spiralRoot.visible = foldShow && w.core > 0.01;
      spiralRoot.scale.setScalar(Math.max(0.01, coreE));
    }
    const topE = easeOutCrystal(w.topper);
    if (topperRoot) {
      topperRoot.visible = foldShow && w.topper > 0.01;
      topperRoot.scale.setScalar(Math.max(0.01, topE));
    }

    // 2. 冰湖雕花水晶银丝拱门 + 冰面极光雪花光纹
    const pondE = easeOutCrystal(w.pond);
    if (pondArch) {
      pondArch.visible = foldShow && w.pond > 0.01;
      pondArch.scale.setScalar(POND_ARCH_SCALE * Math.max(0.01, pondE));
    }
    if (pondShimmer) {
      pondShimmer.grp.visible = foldShow && w.pond > 0.02;
      pondShimmer.lineMat.opacity = w.pond * lerp(0.32, 0.62, effGlow);
      pondShimmer.lines.rotation.y = elapsed * 0.08;
    }

    // 3. 建筑套件（北欧冰棱小屋 + 水晶旋转木马 + 切面水晶风车 + 市集拉丝银路灯）
    for (const item of buildingItems) {
      const localT = clamp((w.buildings - item.delay) / Math.max(0.1, 1 - item.delay), 0, 1);
      const s = easeOutCrystal(localT);
      item.obj.visible = foldShow && localT > 0.01;
      if (!item.obj.visible) continue;
      if (item.mode === 'scaleY') {
        item.obj.scale.set(item.baseScale, item.baseScale * Math.max(0.01, s), item.baseScale);
      } else {
        item.obj.scale.setScalar(item.baseScale * Math.max(0.01, s));
      }
    }
    if (aurWindmillRotor) {
      aurWindmillRotor.rotation.z = -windmillAngle;
    }
    for (const mp of marketPoles) {
      const localT = clamp((w.market - mp.delay) / Math.max(0.1, 1 - mp.delay), 0, 1);
      const s = easeOutCrystal(localT);
      mp.obj.visible = foldShow && localT > 0.01;
      mp.obj.scale.set(1, Math.max(0.01, s), 1);
    }

    // 旋转件慢转（雪花顶星、极光微晶环、小屋雪花风向标、木马冰冠）
    for (const sp of spinners) {
      if (sp.axis === 'y') sp.obj.rotation.y += dt * sp.speed;
      else if (sp.axis === 'z') sp.obj.rotation.z += dt * sp.speed;
    }

    // 4. 极地铂银水晶特快列车（与纸艺车同轨同速无缝接管）
    const showTrain = foldShow && w.trainAurora > 0.01;
    aurTrainGroup.visible = showTrain;
    if (showTrain && trackCurve) {
      wheelAngle += dt * 3.8 * speedFactor;
      for (const wh of aurWheels) wh.rotation.x = wheelAngle;
      if (aurRodL) {
        aurRodL.position.y = 0.14 + Math.sin(wheelAngle) * 0.032;
        aurRodL.position.z = 0.02 + Math.cos(wheelAngle) * 0.032;
      }
      if (aurRodR) {
        aurRodR.position.y = 0.14 - Math.sin(wheelAngle) * 0.032;
        aurRodR.position.z = 0.02 - Math.cos(wheelAngle) * 0.032;
      }
      const kineticY = explodedAmt * EXPLODED_LAYERS[4].offsetY;
      const tScale = 1.22 * easeOutCrystal(w.trainAurora);
      for (const car of aurCars) {
        const u = ((trainProgress + car.offset) % 1 + 1) % 1;
        trackCurve.getPointAt(u, tmpPos);
        trackCurve.getTangentAt(u, tmpTan);
        const parent = isFlatOpen ? aurTrainGroup : tmpPos.x < 0 ? leftKinetic : rightKinetic;
        if (car.obj.parent !== parent) parent.add(car.obj);
        car.obj.position.set(tmpPos.x, (isFlatOpen ? kineticY : 0) + 0.04, tmpPos.z);
        tmpLook.set(tmpPos.x + tmpTan.x, car.obj.position.y, tmpPos.z + tmpTan.z);
        car.obj.lookAt(tmpLook);
        car.obj.rotation.y += car.rotY;
        car.obj.scale.setScalar(Math.max(0.01, tScale));
      }
    }

    // 5. 360° 动态极光与北欧峡湾雪山背景 + 全村建筑/松树/冰湖平滑半透明冰晶化
    iceMorphCtrl.update(w.buildings);
    const effSkyOp = skyOpacity !== undefined ? skyOpacity : w.sky;
    backdrop.update(openAngleDeg > 90 && effSkyOp > 0.01, effSkyOp, elapsed, nightFactor);
  }

  return {
    available: true,
    setPrewarmVisible,
    update,
    getMorphWaves: computeAuroraMorphWaves,
  };
}
