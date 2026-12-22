/**
 * 模块职责：对照 Nano Banana 细化参考图补足微缩场景叙事细节（零新增贴图、低 draw call、复用现有材质）。
 * 包含：暖色石板步道、红围巾小雪人、木质雪橇、积雪冬青灌木、铁路道口警示牌、
 * 复古 A 字黑板菜单牌、补位长椅、游园彩旗串与自然雪地岩石。
 */
import * as THREE from 'three';
import { rbox } from './roundedGeo.js';
import { createMiniBench, createAccordionConeGeo, addContactAO } from './architecturalAssets.js';

/** 构造贴地无闪烁石板材质（复用 plazaTile 纹理并开启 polygonOffset） */
function makePathMat(m) {
  const mat = m.kraft.clone();
  mat.color = new THREE.Color(0xd7c7b0);
  mat.roughness = 0.92;
  mat.polygonOffset = true;
  mat.polygonOffsetFactor = -2;
  mat.polygonOffsetUnits = -2;
  return mat;
}

/** 沿路径点铺设错落暖色石板小径（分别挂载左右书页保证翻书零穿模） */
function addStonePath(parent, pts, width, count, pathMat, markIgnore) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0.014, z)));
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const lateral = (i % 2 === 0 ? 1 : -1) * 0.05;
    const stone = new THREE.Mesh(
      rbox(width * (0.76 + (i % 3) * 0.09), 0.024, 0.24 + (i % 2) * 0.06, 0.01, 1),
      pathMat
    );
    stone.position.set(p.x + lateral * tan.z, 0.014, p.z - lateral * tan.x);
    stone.rotation.y = Math.atan2(tan.x, tan.z) + (i % 2 === 0 ? 0.08 : -0.06);
    stone.receiveShadow = true;
    markIgnore(stone);
    parent.add(stone);
  }
}

/** 可爱红围巾煤球小雪人（胡萝卜鼻 + 黑纽扣 + 树枝手 + 绒球针织帽） */
function createSnowman(m, hatMat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), m.paperSnow);
  base.position.y = 0.14;
  base.scale.set(1.04, 0.9, 1.04);
  base.castShadow = true;
  base.receiveShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), m.paperSnow);
  head.position.y = 0.36;
  head.castShadow = true;

  // 围巾 + 垂尾
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.026, 7, 14), m.crimson);
  scarf.rotation.x = Math.PI * 0.5;
  scarf.position.y = 0.275;
  const tail = new THREE.Mesh(rbox(0.044, 0.14, 0.022, 0.008, 1), m.crimson);
  tail.position.set(0.075, 0.21, 0.08);
  tail.rotation.set(-0.22, 0, -0.25);

  // 针织帽 + 白绒球
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.17, 10), hatMat);
  hat.position.set(0, 0.5, -0.01);
  hat.rotation.x = -0.14;
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 6, 12), m.paperSnow);
  brim.rotation.x = Math.PI * 0.5;
  brim.position.y = 0.445;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), m.paperSnow);
  pom.position.set(0, 0.59, -0.025);

  // 煤球眼、纽扣与胡萝卜鼻
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.022, 0.11, 7),
    new THREE.MeshStandardMaterial({ color: 0xd97336, roughness: 0.85 })
  );
  nose.rotation.x = Math.PI * 0.5;
  nose.position.set(0, 0.36, 0.14);
  for (const ex of [-0.044, 0.044]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), m.coal);
    eye.position.set(ex, 0.39, 0.112);
    g.add(eye);
  }
  for (const by of [0.19, 0.13]) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 5), m.coal);
    btn.position.set(0, by, 0.175);
    g.add(btn);
  }
  // 树枝手臂
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, 0.22, 5), m.barkDark);
    arm.position.set(sx * 0.2, 0.22, 0);
    arm.rotation.z = sx * -0.95;
    g.add(arm);
  }

  g.add(base, head, scarf, tail, hat, brim, pom, nose);
  return g;
}

/** 复古木质雪橇（双金属滑刀 + 木板座椅 + 丝带礼盒） */
function createWoodSleigh(m) {
  const g = new THREE.Group();
  for (const sx of [-0.14, 0.14]) {
    const runner = new THREE.Mesh(rbox(0.024, 0.024, 0.56, 0.008, 1), m.metalDark);
    runner.position.set(sx, 0.025, 0);
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 10, Math.PI * 0.9), m.metalDark);
    curl.rotation.y = Math.PI * 0.5;
    curl.position.set(sx, 0.072, 0.26);
    for (const sz of [-0.16, 0.12]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.085, 0.02), m.barkDark);
      strut.position.set(sx, 0.068, sz);
      g.add(strut);
    }
    g.add(runner, curl);
  }
  for (let i = -1; i <= 1; i++) {
    const slat = new THREE.Mesh(rbox(0.088, 0.024, 0.44, 0.008, 1), m.woodClapboard);
    slat.position.set(i * 0.102, 0.115, -0.02);
    slat.castShadow = true;
    g.add(slat);
  }
  // 迷你礼盒
  const gift = new THREE.Mesh(rbox(0.16, 0.13, 0.16, 0.014, 1), m.crimson);
  gift.position.set(0, 0.19, -0.06);
  gift.rotation.y = 0.28;
  gift.castShadow = true;
  const rib = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.14, 0.032), m.goldFoil);
  rib.position.copy(gift.position);
  rib.rotation.y = 0.28;
  g.add(gift, rib);
  return g;
}

/** 积雪冬青灌木丛（红浆果点缀） */
function createSnowyShrub(m, scale = 1.0) {
  const g = new THREE.Group();
  const offsets = [
    [0, 0.12, 0, 0.18],
    [-0.14, 0.09, 0.06, 0.13],
    [0.14, 0.09, -0.05, 0.14],
  ];
  offsets.forEach(([ox, oy, oz, r], i) => {
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), i === 0 ? m.feltGreen : m.feltGreenLight);
    bush.scale.set(1.15, 0.78, 1.05);
    bush.position.set(ox, oy, oz);
    bush.castShadow = true;
    bush.receiveShadow = true;
    g.add(bush);
    // 顶部积雪帽
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 0.72, 8, 6), m.paperSnow);
    cap.scale.set(1.1, 0.34, 0.95);
    cap.position.set(ox, oy + r * 0.56, oz);
    g.add(cap);
  });
  for (const [bx, by, bz] of [
    [-0.08, 0.17, 0.15],
    [0.09, 0.14, 0.14],
    [0.02, 0.22, -0.11],
  ]) {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 5), m.crimson);
    berry.position.set(bx, by, bz);
    g.add(berry);
  }
  g.scale.setScalar(scale);
  return g;
}

/** 红白交叉铁路道口警示牌 */
function createRailCrossingSign(m, emissiveWindows) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.07, 8), m.stoneBase);
  base.position.y = 0.035;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.72, 6), m.metalDark);
  pole.position.y = 0.4;
  pole.castShadow = true;
  const x1 = new THREE.Mesh(rbox(0.32, 0.055, 0.026, 0.008, 1), m.paperSnow);
  x1.position.set(0, 0.66, 0.02);
  x1.rotation.z = 0.72;
  const x2 = x1.clone();
  x2.rotation.z = -0.72;
  const tip1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.058, 0.028), m.crimson);
  tip1.position.set(0.09, 0.73, 0.02);
  tip1.rotation.z = 0.72;
  const tip2 = tip1.clone();
  tip2.position.set(-0.09, 0.73, 0.02);
  tip2.rotation.z = -0.72;

  const lampMat = m.lanternBulb.clone();
  lampMat.color = new THREE.Color(0xe65345);
  lampMat.emissive = new THREE.Color(0xe64538);
  emissiveWindows.push({ mat: lampMat, day: 0.25, night: 1.8 });
  const sig = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), lampMat);
  sig.position.set(0, 0.56, 0.03);

  g.add(base, pole, x1, x2, tip1, tip2, sig);
  return g;
}

/** 复古 A 字黑板菜单立牌（市集氛围） */
function createChalkSign(m) {
  const g = new THREE.Group();
  for (const [rz, rx] of [
    [0, -0.18],
    [Math.PI, 0.18],
  ]) {
    const board = new THREE.Mesh(rbox(0.22, 0.34, 0.028, 0.008, 1), m.barkDark);
    board.position.set(0, 0.17, rx > 0 ? 0.055 : -0.055);
    board.rotation.set(rx, rz, 0);
    board.castShadow = true;
    g.add(board);
  }
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.22), m.twilightBlue);
  face.position.set(0, 0.19, 0.072);
  face.rotation.x = 0.18;
  const headLine = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.022), m.paperSnow);
  headLine.position.set(0, 0.25, 0.084);
  headLine.rotation.x = 0.18;
  const bodyLine = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.016), m.goldFoil);
  bodyLine.position.set(0, 0.19, 0.074);
  bodyLine.rotation.x = 0.18;
  g.add(face, headLine, bodyLine);
  return g;
}

/** 自然不规则雪地小岩石块 */
function createSnowRock(m, scale = 1) {
  const g = new THREE.Group();
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), m.stoneBase);
  rock.scale.set(1.25, 0.72, 0.98);
  rock.position.y = 0.08;
  rock.castShadow = true;
  rock.receiveShadow = true;
  const snow = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), m.paperSnow);
  snow.scale.set(1.18, 0.32, 0.92);
  snow.position.y = 0.15;
  g.add(rock, snow);
  g.scale.setScalar(scale);
  return g;
}

/** 迷你积雪手风琴松树（补足边缘与角落层次） */
function createSmallPine(m, scale = 0.65) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.3, 6), m.barkDark);
  trunk.position.y = 0.15;
  g.add(trunk);
  for (let t = 0; t < 3; t++) {
    const cone = new THREE.Mesh(createAccordionConeGeo(0.46 - t * 0.1, 0.56 - t * 0.06, 8, 0.76), t % 2 === 0 ? m.feltGreen : m.feltGreenLight);
    cone.position.y = 0.48 + t * 0.3;
    cone.castShadow = true;
    cone.receiveShadow = true;
    const trim = new THREE.Mesh(createAccordionConeGeo(0.47 - t * 0.1, 0.1, 8, 0.8), m.paperSnow);
    trim.position.y = 0.25 + t * 0.3;
    g.add(cone, trim);
  }
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.18, 8), m.paperSnow);
  tip.position.y = 1.38;
  g.add(tip);
  g.scale.setScalar(scale);
  return g;
}

/** 游园彩旗串（挂在旋转木马前侧呼应参考图） */
function addCarouselBunting(parent, p0, p1, p2) {
  const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
  parent.add(
    new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(16)), new THREE.LineBasicMaterial({ color: 0x6c4830 }))
  );
  const colors = [0x9e4a3b, 0xd9a04b, 0x3d6a53, 0xf5efeb];
  for (let i = 1; i <= 7; i++) {
    const p = curve.getPoint(i / 8);
    const flag = new THREE.Mesh(
      new THREE.ConeGeometry(0.062, 0.14, 3),
      new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.88 })
    );
    flag.position.set(p.x, p.y - 0.06, p.z);
    flag.rotation.z = Math.PI;
    parent.add(flag);
  }
}

/**
 * 构建全套 Nano Banana 参考图微缩细节层（严格按左右书页分离，零穿模）。
 */
export function buildNanoBananaDetails(leftTerrain, rightTerrain, leftArch, rightArch, m, emissiveWindows, markIgnore) {
  const pathMat = makePathMat(m);

  // 1. 暖色石板步道（连接广场、铁轨、冰湖、市集、后方小屋与风车）
  addStonePath(leftTerrain, [[-0.28, 1.4], [-0.45, 2.55], [-0.28, 3.85]], 0.56, 7, pathMat, markIgnore);
  addStonePath(rightTerrain, [[0.28, 1.4], [0.42, 2.55], [0.28, 3.85]], 0.56, 7, pathMat, markIgnore);
  addStonePath(leftTerrain, [[-1.65, 0.35], [-2.2, 0.72], [-2.6, 1.05]], 0.44, 5, pathMat, markIgnore);
  addStonePath(rightTerrain, [[1.62, 0.45], [2.15, 0.92], [2.65, 1.38]], 0.44, 5, pathMat, markIgnore);
  addStonePath(rightTerrain, [[4.65, -2.95], [5.45, -3.1], [6.25, -3.35]], 0.4, 5, pathMat, markIgnore);
  addStonePath(leftTerrain, [[-3.85, -3.05], [-5.0, -2.8], [-5.8, -2.55]], 0.4, 5, pathMat, markIgnore);

  // 2. 2 位红围巾煤球小雪人
  const smLeft = createSnowman(m, m.crimson);
  smLeft.position.set(-2.15, 0.04, 0.05);
  smLeft.rotation.y = 0.55;
  markIgnore(smLeft);
  leftArch.add(smLeft);

  const smRight = createSnowman(m, m.feltGreen);
  smRight.position.set(3.2, 0.12, -3.55);
  smRight.rotation.y = -0.35;
  markIgnore(smRight);
  rightArch.add(smRight);

  // 3. 2 架复古木质礼盒雪橇
  const sleigh1 = createWoodSleigh(m);
  sleigh1.position.set(1.25, 0.04, 1.02);
  sleigh1.rotation.y = 0.72;
  markIgnore(sleigh1);
  rightArch.add(sleigh1);

  const sleigh2 = createWoodSleigh(m);
  sleigh2.position.set(2.55, 0.12, -3.35);
  sleigh2.rotation.y = -0.45;
  markIgnore(sleigh2);
  rightArch.add(sleigh2);

  // 4. 积雪冬青灌木丛（红浆果点缀，填补雪地留白）
  const leftShrubs = [
    [-6.65, 0.02, -0.3, 1.05],
    [-6.55, 0.02, 2.75, 0.92],
    [-5.05, 0.02, 0.45, 0.85],
    [-1.42, 0.02, 3.35, 0.78],
    [-3.15, 0.1, -3.85, 0.9],
    [-5.35, 0.08, -3.15, 0.88],
  ];
  for (const [x, y, z, s] of leftShrubs) {
    const sh = createSnowyShrub(m, s);
    sh.position.set(x, y, z);
    markIgnore(sh);
    leftArch.add(sh);
  }
  const rightShrubs = [
    [6.65, 0.02, -0.25, 1.05],
    [6.65, 0.02, 2.65, 0.9],
    [3.12, 0.1, -3.95, 0.82],
    [5.65, 0.1, -3.4, 0.92],
    [6.2, 0.02, 0.95, 0.78],
    [1.65, 0.02, 3.45, 0.76],
  ];
  for (const [x, y, z, s] of rightShrubs) {
    const sh = createSnowyShrub(m, s);
    sh.position.set(x, y, z);
    markIgnore(sh);
    rightArch.add(sh);
  }

  // 5. 铁路交叉口红白警示道口牌
  const signR = createRailCrossingSign(m, emissiveWindows);
  signR.position.set(5.42, 0.02, 4.72);
  signR.rotation.y = -0.35;
  markIgnore(signR);
  rightArch.add(signR);

  const signL = createRailCrossingSign(m, emissiveWindows);
  signL.position.set(-6.45, 0.02, 0.65);
  signL.rotation.y = 0.48;
  markIgnore(signL);
  leftArch.add(signL);

  // 6. 市集复古 A 字黑板菜单牌 + 补位观景木长椅
  const chalk = createChalkSign(m);
  chalk.position.set(2.38, 0.06, 3.48);
  chalk.rotation.y = 0.35;
  markIgnore(chalk);
  rightArch.add(chalk);

  const benchPond = createMiniBench(m);
  benchPond.position.set(-2.95, 0.04, 3.68);
  benchPond.rotation.y = Math.PI;
  markIgnore(benchPond);
  leftArch.add(benchPond);

  const benchEast = createMiniBench(m);
  benchEast.position.set(4.85, 0.04, -0.02);
  benchEast.rotation.y = -0.55;
  markIgnore(benchEast);
  rightArch.add(benchEast);

  // 7. 增补自然小岩石块与边缘错落小松树（告别单调白边）
  const rocks = [
    [leftArch, -5.65, 0.02, 4.75, 0.95],
    [leftArch, -2.5, 0.02, 4.82, 0.8],
    [rightArch, 2.75, 0.02, 4.82, 0.88],
    [rightArch, 6.25, 0.02, 4.65, 0.92],
  ];
  for (const [parent, x, y, z, s] of rocks) {
    const rk = createSnowRock(m, s);
    rk.position.set(x, y, z);
    markIgnore(rk);
    parent.add(rk);
  }

  const extraPines = [
    [leftArch, -6.85, 0.04, -0.65, 0.6],
    [leftArch, -5.8, 0.06, -4.42, 0.62],
    [rightArch, 6.85, 0.04, -0.65, 0.58],
    [rightArch, 5.75, 0.06, -4.42, 0.6],
  ];
  for (const [parent, x, y, z, s] of extraPines) {
    const tp = createSmallPine(m, s);
    tp.position.set(x, y, z);
    addContactAO(tp, m, 0.9, 0.9, 0.008, markIgnore);
    markIgnore(tp);
    parent.add(tp);
  }

  // 8. 旋转木马前方悬链彩色剪纸三角旗串
  addCarouselBunting(
    leftArch,
    new THREE.Vector3(-5.15, 0.86, -3.55),
    new THREE.Vector3(-4.15, 0.58, -3.05),
    new THREE.Vector3(-3.12, 0.86, -3.55)
  );
}
