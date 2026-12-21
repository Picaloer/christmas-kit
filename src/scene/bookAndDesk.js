/**
 * 模块职责：构建橡木手作工作台、桌面手工道具（蓝柄剪刀、红绿蜡笔、白毛线球、木铅笔、牛皮碎纸片、剪纸雪花模版）、
 * 以及带真实书脊微弧曲线书页、圆角烫金封面、书脊容腔（H_PIVOT=0.16）与 V-Fold 角平分线铰链的精装立体书外壳（Layer 1）。
 */
import * as THREE from 'three';
import { computePopUpKinematics } from '../utils/math.js';
import { rbox } from './roundedGeo.js';

/** 立体书展开尺寸常量（左/右单页宽、书深、书页厚、封面厚、合拢空腔半高） */
export const BOOK_HALF_W = 7.6;
export const BOOK_DEPTH = 10.2;
export const PAGE_THICKNESS = 0.28;
export const COVER_THICKNESS = 0.14;
export const H_PIVOT = 0.16; // 合拢时两书页内表面留出 2 * H_PIVOT = 0.32 单位折叠收纳空腔

/**
 * 构建工作台桌面与零穿模精装立体书双页铰链结构。
 * @param {ReturnType<import('../textures/craftMaterials.js').createCraftMaterialLibrary>} lib 材质库
 * @param {THREE.Object3D[]} foldLinesOut 用于收集折痕蓝图边线
 */
export function createBookAndDesk(lib, foldLinesOut) {
  const m = lib.materials;
  const deskGroup = new THREE.Group();
  deskGroup.name = 'craft-desk';

  // 1. 温暖圆弧柔边橡木工作台（配合径向渐隐贴图融入背景雾色，彻底消除生硬水平切线）
  const deskMesh = new THREE.Mesh(new THREE.CircleGeometry(34, 64), m.woodDesk);
  deskMesh.rotation.x = -Math.PI * 0.5;
  deskMesh.position.set(0, -0.42, -0.5);
  deskMesh.receiveShadow = true;
  deskGroup.add(deskMesh);

  // 2. 桌面手工道具（收紧至书页边缘 x ≈ ±8.8，确保 180° 正面全景完整自然入画，还原封面 V2.1）
  addScissors(deskGroup, m, -8.95, -0.4, 2.55, 0.56);
  addCrayon(deskGroup, m, -8.75, -0.27, -1.65, 0xd9a04b, 0.38);
  addCrayon(deskGroup, m, -9.05, -0.27, -2.55, 0x3d6a53, 0.18);
  addCrayon(deskGroup, m, -8.65, -0.27, -0.85, 0x9e4a3b, 0.52);
  addSnowflakeCutout(deskGroup, m, -8.85, -0.39, 0.55, 0.42);

  addPencil(deskGroup, m, 8.85, -0.31, 2.75, -0.58);
  addYarnBall(deskGroup, m, 8.95, 0.36, -2.15);
  addPaperScraps(deskGroup, m);

  // 3. 精装立体书根容器（0° 合拢时向左平移使整本书居中）
  const bookRoot = new THREE.Group();
  bookRoot.name = 'layer-book-casing';

  // 右半本书（固定在 X >= 0 桌面侧，右页内表面精确落在世界 Y = 0）
  const rightWing = createBookWing(m, 'right', foldLinesOut);
  bookRoot.add(rightWing);

  // 右书页内容挂载锚点：所有右页 3D 场景直接作为它的子节点
  const rightPageSurface = new THREE.Group();
  rightPageSurface.name = 'right-page-surface';
  rightPageSurface.position.set(0, 0, 0);
  bookRoot.add(rightPageSurface);

  // 左半本书随动铰链（轴心在 (0, H_PIVOT, 0)，合拢 0° 时左页内表面精确位于世界 Y = +0.32）
  const leftHinge = new THREE.Group();
  leftHinge.name = 'left-page-hinge';
  leftHinge.position.set(0, H_PIVOT, 0);

  const leftWingOffset = new THREE.Group();
  leftWingOffset.position.set(0, -H_PIVOT, 0);
  const leftWing = createBookWing(m, 'left', foldLinesOut);
  leftWingOffset.add(leftWing);
  leftHinge.add(leftWingOffset);

  // 左书页内容挂载锚点：所有左页 3D 场景直接随左页一起翻转，绝不穿透书背！
  const leftPageSurface = new THREE.Group();
  leftPageSurface.name = 'left-page-surface';
  leftPageSurface.position.set(0, -H_PIVOT, 0);
  leftHinge.add(leftPageSurface);
  bookRoot.add(leftHinge);

  // 中央柔性布面书脊背（随合拢平滑抬起包覆 0.32 的容腔缝隙）
  const spineGroup = new THREE.Group();
  const spineCloth = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.14, BOOK_DEPTH + 0.62),
    m.bookCover
  );
  spineCloth.position.set(0, -PAGE_THICKNESS - COVER_THICKNESS * 0.5, 0);
  spineCloth.receiveShadow = true;
  spineCloth.castShadow = true;
  spineGroup.add(spineCloth);

  // 书脊烫金书脊筋装饰条
  for (const zOff of [-3.4, -1.1, 1.1, 3.4]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.15, 0.15), m.bookSpineGold);
    band.position.set(0, -PAGE_THICKNESS - COVER_THICKNESS * 0.5, zOff);
    spineGroup.add(band);
  }
  // 左侧闭合封边墙（合拢时包裹 0.32 书脊空腔外沿，形成完整厚壳精装书）
  const spineSideWall = new THREE.Mesh(
    new THREE.BoxGeometry(COVER_THICKNESS, H_PIVOT * 2 + PAGE_THICKNESS * 2 + COVER_THICKNESS, BOOK_DEPTH + 0.62),
    m.bookCover
  );
  spineSideWall.position.set(-0.08, H_PIVOT, 0);
  spineSideWall.visible = false;
  spineGroup.add(spineSideWall);
  bookRoot.add(spineGroup);

  // V-Fold 中央角平分线锚点（01 号手风琴圣诞树挂在其下，翻书时始终平分两页夹角）
  const spineCenterGroup = new THREE.Group();
  spineCenterGroup.name = 'spine-vfold-center';
  spineCenterGroup.position.set(0, H_PIVOT, 0);
  bookRoot.add(spineCenterGroup);

  // 书脊中缝压痕装饰条（紧贴书页表面低于枕木/铁轨，避免切断前侧铁轨视觉）
  const creaseStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.18, BOOK_DEPTH - 0.12), m.kraft);
  creaseStrip.rotation.x = -Math.PI / 2;
  creaseStrip.position.set(0, 0.002, 0);
  creaseStrip.receiveShadow = true;
  bookRoot.add(creaseStrip);

  const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 1.45), m.crimson);
  ribbon.position.set(0.02, -0.02, BOOK_DEPTH * 0.5 + 0.48);
  ribbon.rotation.x = 0.24;
  ribbon.castShadow = true;
  bookRoot.add(ribbon);

  /**
   * 按立体书开合角（0°~180°）同步驱动左页铰链、V-Fold 角平分线与整体居中偏移。
   * @param {number} angleDeg [0, 180]
   * @returns {ReturnType<typeof computePopUpKinematics>}
   */
  function updateOpenAngle(angleDeg) {
    const k = computePopUpKinematics(angleDeg);
    leftHinge.rotation.z = k.leftHingeRotZ;
    spineCenterGroup.rotation.z = k.spineCenterRotZ;
    bookRoot.position.x = k.bookShiftX;
    spineSideWall.visible = angleDeg < 75;
    spineSideWall.position.x = angleDeg < 15 ? 0.0 : -0.14;
    return k;
  }

  return {
    deskGroup,
    bookRoot,
    rightPageSurface,
    leftPageSurface,
    spineCenterGroup,
    leftHinge,
    updateOpenAngle,
  };
}

/** 创建带书脊微弧过渡曲线、烫金护角与外封面徽章的单侧精装书翼 */
function createBookWing(m, side, foldLinesOut) {
  const wing = new THREE.Group();
  const sign = side === 'right' ? 1 : -1;
  const coverW = BOOK_HALF_W + 0.36;
  const coverD = BOOK_DEPTH + 0.6;
  const coverCenterX = sign * (coverW * 0.5 + 0.04);

  // 1. 森林绿圆角精装硬壳封面底板
  const cover = new THREE.Mesh(rbox(coverW, COVER_THICKNESS, coverD, 0.055, 2), m.bookCover);
  cover.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS * 0.5, 0);
  cover.castShadow = true;
  cover.receiveShadow = true;
  wing.add(cover);

  // 2. 外壳烫金细边框与四角圆润金属护角
  const trim = new THREE.Mesh(rbox(coverW + 0.03, 0.032, coverD + 0.03, 0.014, 2), m.bookSpineGold);
  trim.position.set(coverCenterX, -PAGE_THICKNESS - 0.014, 0);
  wing.add(trim);

  // 左封面外侧（合拢时朝上作为书本正面封面）烫金边框、书纹星徽与四角花饰
  if (side === 'left') {
    const outerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(coverW - 1.15, 0.024, coverD - 1.35),
      m.bookSpineGold
    );
    outerFrame.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.008, 0);
    wing.add(outerFrame);

    const innerCloth = new THREE.Mesh(
      new THREE.BoxGeometry(coverW - 1.38, 0.03, coverD - 1.58),
      m.bookCover
    );
    innerCloth.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.01, 0);
    wing.add(innerCloth);

    const emblem = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.05, 0.036, 28),
      m.bookSpineGold
    );
    emblem.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.014, -0.35);
    wing.add(emblem);

    const emblemInner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.84, 0.04, 24),
      m.crimson
    );
    emblemInner.position.set(coverCenterX, -PAGE_THICKNESS - COVER_THICKNESS - 0.015, -0.35);
    wing.add(emblemInner);
  }

  for (const cz of [-1, 1]) {
    const corner = new THREE.Mesh(rbox(0.68, COVER_THICKNESS + 0.025, 0.68, 0.04, 2), m.bookSpineGold);
    corner.position.set(
      sign * (coverW - 0.24),
      -PAGE_THICKNESS - COVER_THICKNESS * 0.5,
      cz * (coverD * 0.5 - 0.26)
    );
    wing.add(corner);
  }

  // 3. 叠层弧面书页主体（侧面使用层叠横纹贴图，靠近书脊带微弧下沉坡度模拟真实精装摊开感）
  const pageTopMat = side === 'left' ? m.pageTopLeft : m.pageTopRight;
  const pageMats = [m.pageEdge, m.pageEdge, pageTopMat, m.pageLinen, m.pageEdge, m.pageEdge];
  const pageW = BOOK_HALF_W - 0.08;
  const pageBlock = new THREE.Mesh(new THREE.BoxGeometry(pageW, PAGE_THICKNESS, BOOK_DEPTH), pageMats);
  pageBlock.position.set(sign * (pageW * 0.5 + 0.08), -PAGE_THICKNESS * 0.5, 0);
  pageBlock.castShadow = true;
  pageBlock.receiveShadow = true;
  wing.add(pageBlock);

  // 前/后侧面贴附薄弧形装饰页层（增强“厚厚一叠手工书页”的立体层次）
  for (const step of [0.05, 0.11]) {
    const sheet = new THREE.Mesh(
      new THREE.BoxGeometry(pageW - step * 0.9, 0.028, BOOK_DEPTH - step * 0.5),
      m.paperSnow
    );
    sheet.position.set(sign * (pageW * 0.5 + 0.08), -step * 1.4, 0);
    sheet.receiveShadow = true;
    wing.add(sheet);
  }

  // 书页顶面折痕蓝图边线
  const wire = new THREE.LineSegments(
    new THREE.EdgesGeometry(pageBlock.geometry, 30),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.55 })
  );
  wire.visible = false;
  pageBlock.add(wire);
  foldLinesOut.push(wire);

  return wing;
}

/** 蓝色塑柄不锈钢手工剪刀（严格还原封面草稿 V2.1 左下方剪刀） */
function addScissors(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;

  const bladeGeo = new THREE.BoxGeometry(0.16, 0.04, 2.45);
  const b1 = new THREE.Mesh(bladeGeo, m.metalDark);
  b1.position.set(0.08, 0.02, 0.65);
  b1.rotation.y = -0.13;
  b1.castShadow = true;
  const b2 = new THREE.Mesh(bladeGeo, m.metalDark);
  b2.position.set(-0.08, 0.055, 0.65);
  b2.rotation.y = 0.13;
  b2.castShadow = true;

  const handleGeo = new THREE.TorusGeometry(0.38, 0.095, 10, 22);
  const h1 = new THREE.Mesh(handleGeo, m.scissorBlue);
  h1.rotation.x = Math.PI / 2;
  h1.scale.set(1.0, 1.18, 1.0);
  h1.position.set(-0.36, 0.075, -0.82);
  h1.castShadow = true;
  const h2 = new THREE.Mesh(handleGeo, m.scissorBlue);
  h2.rotation.x = Math.PI / 2;
  h2.scale.set(1.0, 1.18, 1.0);
  h2.position.set(0.36, 0.075, -0.82);
  h2.castShadow = true;

  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.11, 12), m.brass);
  pivot.position.set(0, 0.05, 0.12);

  g.add(b1, b2, h1, h2, pivot);
  parent.add(g);
}

/** 六角雪花剪纸模版道具 */
function addSnowflakeCutout(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  for (let i = 0; i < 3; i++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.024, 0.11), m.paperSnow);
    bar.rotation.y = (i * Math.PI) / 3;
    bar.castShadow = true;
    bar.receiveShadow = true;
    g.add(bar);
  }
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.026, 6), m.paperSnow);
  g.add(core);
  parent.add(g);
}

/** 蜡笔道具 */
function addCrayon(parent, m, x, y, z, color, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.set(0, rotY, Math.PI / 2);

  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.72 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.05, 12), mat);
  body.castShadow = true;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.38, 12), mat);
  tip.position.y = 1.21;
  const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.158, 1.25, 12), m.kraft);
  g.add(body, tip, wrap);
  parent.add(g);
}

/** 六角木杆削尖铅笔 */
function addPencil(parent, m, x, y, z, rotY) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.set(0, rotY, Math.PI / 2);

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.0, 6), m.kraft);
  body.castShadow = true;
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.38, 8), m.cottageWood);
  wood.position.y = 1.69;
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 8), m.metalDark);
  lead.position.y = 1.82;
  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.22, 10), m.brass);
  ferrule.position.y = -1.52;
  const eraser = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 10), m.crimson);
  eraser.position.y = -1.72;
  g.add(body, wood, lead, ferrule, eraser);
  parent.add(g);
}

/** 蓬松象牙白毛线球（还原设计稿 V2.1 右后方白色羊毛团） */
function addYarnBall(parent, m, x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14), m.cotton);
  core.castShadow = true;
  core.receiveShadow = true;
  g.add(core);

  const torusGeo = new THREE.TorusGeometry(0.77, 0.048, 8, 28);
  for (let i = 0; i < 6; i++) {
    const ring = new THREE.Mesh(torusGeo, i % 2 === 0 ? m.paperSnow : m.cotton);
    ring.rotation.set(i * 0.72, i * 0.58, 0.35 + i * 0.18);
    g.add(ring);
  }
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.4, -0.5, 0.45),
    new THREE.Vector3(0.95, -0.68, 0.85),
    new THREE.Vector3(1.3, -0.72, 1.28),
    new THREE.Vector3(1.05, -0.72, 1.82),
  ]);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 18, 0.036, 6, false), m.paperSnow);
  g.add(tail);
  parent.add(g);
}

/** 散落的牛皮卡纸碎纸片 */
function addPaperScraps(parent, m) {
  const scraps = [
    { x: 9.0, z: 0.4, w: 2.15, d: 1.65, r: 0.25, mat: m.kraft },
    { x: 9.6, z: 1.45, w: 1.45, d: 1.08, r: -0.38, mat: m.paperSnow },
    { x: -9.1, z: 1.35, w: 1.65, d: 1.2, r: -0.26, mat: m.kraft },
    { x: -9.4, z: -0.35, w: 1.15, d: 0.85, r: 0.48, mat: m.paperSnow },
    { x: 2.1, z: 6.1, w: 1.45, d: 0.88, r: 0.18, mat: m.kraft },
  ];
  for (const s of scraps) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, 0.032, s.d), s.mat);
    mesh.position.set(s.x, -0.4, s.z);
    mesh.rotation.y = s.r;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    parent.add(mesh);
  }
}
