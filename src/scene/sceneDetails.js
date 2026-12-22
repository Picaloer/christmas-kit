/**
 * 模块职责：严格对照 details_ref_v3.jpg（Nano Banana 2×2 资产拆分图）打造全套微缩叙事细节。
 * 零新增贴图、复用现有材质、严格按左右书页分离挂载确保翻书 0°~180° 零穿模。
 * 包含：暖色石板步道、羊毛毡红围巾小雪人、弧形铁刀礼盒雪橇、积雪冬青灌木、
 * 双红灯红白斜条铁路道口牌、复古 A 字黑板菜单、礼盒/热可可木板箱、劈柴架配小木桶、
 * 积雪自然岩石簇、补位观景长椅与旋转木马彩旗串。
 */
import * as THREE from 'three';
import { rbox } from './roundedGeo.js';
import { createMiniBench, createAccordionConeGeo, addContactAO } from './architecturalAssets.js';

/** 贴地柔和暖灰石砖材质（低饱和自然融入雪地，开启 polygonOffset 防闪烁） */
function makePathMat(m, shade = 0xdad0c2) {
  const mat = m.paperSnow.clone();
  mat.color = new THREE.Color(shade);
  mat.roughness = 0.94;
  mat.polygonOffset = true;
  mat.polygonOffsetFactor = -2;
  mat.polygonOffsetUnits = -2;
  return mat;
}

/** 沿样条铺设紧凑错缝拼接的小石砖步道（告别孤立散落的黄色方块） */
function addStonePath(parent, pts, width, rows, pathMatA, pathMatB, markIgnore) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0.014, z)));
  for (let i = 0; i < rows; i++) {
    const t = rows === 1 ? 0.5 : i / (rows - 1);
    const p = curve.getPointAt(t);
    const tan = curve.getTangentAt(t).normalize();
    const right = new THREE.Vector3(-tan.z, 0, tan.x);
    const cols = i % 2 === 0 ? 3 : 2;
    const brickW = (width * 0.92) / (cols === 3 ? 3 : 2.15);
    for (let c = 0; c < cols; c++) {
      const off = (c - (cols - 1) * 0.5) * (brickW + 0.025);
      const stone = new THREE.Mesh(
        rbox(brickW, 0.022, 0.165, 0.01, 1),
        (i + c) % 2 === 0 ? pathMatA : pathMatB
      );
      stone.position.set(p.x + right.x * off, 0.013, p.z + right.z * off);
      stone.rotation.y = Math.atan2(tan.x, tan.z) + (((i * 7 + c * 3) % 5) - 2) * 0.02;
      stone.receiveShadow = true;
      markIgnore(stone);
      parent.add(stone);
    }
  }
}

/** 左上格：可爱红围巾红针织帽羊毛毡小雪人（微笑煤点嘴 + 胡萝卜鼻 + 分叉树枝手） */
function createSnowman(m, hatMat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), m.paperSnow);
  base.position.y = 0.14;
  base.scale.set(1.06, 0.88, 1.06);
  base.castShadow = true;
  base.receiveShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), m.paperSnow);
  head.position.y = 0.35;
  head.castShadow = true;

  // 红色针织围巾 + 流苏垂尾
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.028, 7, 14), m.crimson);
  scarf.rotation.x = Math.PI * 0.5;
  scarf.position.y = 0.268;
  const tail = new THREE.Mesh(rbox(0.046, 0.145, 0.024, 0.008, 1), m.crimson);
  tail.position.set(0.068, 0.195, 0.088);
  tail.rotation.set(-0.26, 0.18, -0.22);

  // 针织帽 + 白绒滚边 + 绒球
  const hat = new THREE.Mesh(new THREE.SphereGeometry(0.116, 12, 8), hatMat);
  hat.scale.set(1.02, 0.86, 1.02);
  hat.position.set(0, 0.43, -0.01);
  hat.rotation.x = -0.18;
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.024, 7, 14), m.paperSnow);
  brim.rotation.x = Math.PI * 0.5;
  brim.position.set(0, 0.41, -0.008);
  brim.rotation.x = Math.PI * 0.5 - 0.16;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), m.paperSnow);
  pom.position.set(0, 0.525, -0.032);

  // 胡萝卜鼻 + 煤球眼 + 5 颗微笑点嘴 + 2 颗胸前大纽扣
  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.022, 0.11, 7),
    new THREE.MeshStandardMaterial({ color: 0xd97336, roughness: 0.85 })
  );
  nose.rotation.x = Math.PI * 0.5;
  nose.position.set(0, 0.345, 0.142);
  for (const ex of [-0.044, 0.044]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), m.coal);
    eye.position.set(ex, 0.378, 0.114);
    g.add(eye);
  }
  for (let i = -2; i <= 2; i++) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 5, 4), m.coal);
    dot.position.set(i * 0.024, 0.305 + Math.abs(i) * 0.006, 0.12 - Math.abs(i) * 0.008);
    g.add(dot);
  }
  for (const by of [0.185, 0.12]) {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), m.coal);
    btn.position.set(0, by, 0.178);
    g.add(btn);
  }
  // 分叉树枝小手臂
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.015, 0.22, 5), m.barkDark);
    arm.position.set(sx * 0.195, 0.225, 0.01);
    arm.rotation.z = sx * -0.95;
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.075, 4), m.barkDark);
    twig.position.set(sx * 0.26, 0.275, 0.01);
    twig.rotation.z = sx * -0.35;
    g.add(arm, twig);
  }

  g.add(base, head, scarf, tail, hat, brim, pom, nose);
  return g;
}

/** 左上格：复古弧形铁刀木质雪橇（3 盒金丝带红绿礼盒 + 小翠绿松枝） */
function createWoodSleigh(m) {
  const g = new THREE.Group();
  for (const sx of [-0.145, 0.145]) {
    const runner = new THREE.Mesh(rbox(0.024, 0.024, 0.56, 0.008, 1), m.metalDark);
    runner.position.set(sx, 0.025, 0);
    const curl = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI * 1.05), m.metalDark);
    curl.rotation.y = Math.PI * 0.5;
    curl.position.set(sx, 0.078, 0.26);
    for (const sz of [-0.17, 0.11]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.09, 0.022), m.barkDark);
      strut.position.set(sx, 0.07, sz);
      g.add(strut);
    }
    g.add(runner, curl);
  }
  const frontBar = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.3, 6), m.barkDark);
  frontBar.rotation.z = Math.PI * 0.5;
  frontBar.position.set(0, 0.115, 0.28);
  g.add(frontBar);

  for (let i = -1; i <= 1; i++) {
    const slat = new THREE.Mesh(rbox(0.092, 0.024, 0.46, 0.008, 1), m.woodClapboard);
    slat.position.set(i * 0.104, 0.12, -0.02);
    slat.castShadow = true;
    g.add(slat);
  }
  // 3 盒错落堆叠的金丝带红绿礼盒
  const gifts = [
    { x: -0.04, y: 0.185, z: -0.08, s: [0.15, 0.12, 0.15], r: 0.16, mat: m.crimson },
    { x: 0.08, y: 0.175, z: 0.06, s: [0.12, 0.1, 0.12], r: -0.28, mat: m.feltGreen },
    { x: -0.02, y: 0.285, z: -0.06, s: [0.1, 0.095, 0.1], r: 0.45, mat: m.crimson },
  ];
  for (const gf of gifts) {
    const box = new THREE.Mesh(rbox(gf.s[0], gf.s[1], gf.s[2], 0.012, 1), gf.mat);
    box.position.set(gf.x, gf.y, gf.z);
    box.rotation.y = gf.r;
    box.castShadow = true;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(gf.s[0] + 0.012, gf.s[1] + 0.008, 0.022), m.goldFoil);
    rib.position.copy(box.position);
    rib.rotation.y = gf.r;
    g.add(box, rib);
  }
  // 小束翠绿松枝
  const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 6), m.feltGreenLight);
  sprig.rotation.set(0.9, 0.4, 0.25);
  sprig.position.set(0.09, 0.16, -0.14);
  g.add(sprig);
  return g;
}

/** 右上格：饱满蓬松、带冬青叶瓣、厚雪帽与亮红浆果簇的积雪冬青灌木 */
function createSnowyShrub(m, scale = 1.0) {
  const g = new THREE.Group();
  const offsets = [
    [0, 0.16, 0, 0.21],
    [-0.16, 0.12, 0.07, 0.15],
    [0.16, 0.12, -0.06, 0.16],
  ];
  offsets.forEach(([ox, oy, oz, r], i) => {
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), i === 0 ? m.feltGreen : m.feltGreenLight);
    bush.scale.set(1.12, 0.94, 1.06);
    bush.position.set(ox, oy, oz);
    bush.castShadow = true;
    bush.receiveShadow = true;
    g.add(bush);
    for (let li = 0; li < 5; li++) {
      const a = (li / 5) * Math.PI * 2 + i * 0.5;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(r * 0.44, r * 0.92, 4), m.feltGreen);
      leaf.position.set(ox + Math.cos(a) * r * 0.72, oy + 0.01, oz + Math.sin(a) * r * 0.72);
      leaf.rotation.set(Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15);
      g.add(leaf);
    }
    const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 0.78, 10, 8), m.paperSnow);
    cap.scale.set(1.08, 0.42, 0.96);
    cap.position.set(ox, oy + r * 0.68, oz);
    g.add(cap);
  });
  for (const [bx, by, bz] of [
    [-0.08, 0.22, 0.17],
    [-0.03, 0.25, 0.18],
    [0.1, 0.19, 0.16],
    [0.02, 0.27, -0.13],
  ]) {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 5), m.crimson);
    berry.position.set(bx, by, bz);
    g.add(berry);
  }
  g.scale.setScalar(scale * 1.18);
  return g;
}

/** 右上格：红白斜条 X 交叉 + 双暖红圆灯铁路道口警示牌 */
function createRailCrossingSign(m, emissiveWindows) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.07, 8), m.stoneBase);
  base.position.y = 0.035;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.78, 6), m.metalDark);
  pole.position.y = 0.42;
  pole.castShadow = true;

  // X 交叉红白分段牌
  for (const rotZ of [0.74, -0.74]) {
    const bar = new THREE.Mesh(rbox(0.36, 0.056, 0.026, 0.008, 1), m.paperSnow);
    bar.position.set(0, 0.72, 0.02);
    bar.rotation.z = rotZ;
    g.add(bar);
    for (const off of [-0.12, 0.12]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.059, 0.028), m.crimson);
      stripe.position.set(Math.cos(rotZ) * off, 0.72 + Math.sin(rotZ) * off, 0.02);
      stripe.rotation.z = rotZ;
      g.add(stripe);
    }
  }
  // 左右双横臂圆形红信号灯
  const crossArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.026, 0.026), m.metalDark);
  crossArm.position.set(0, 0.5, 0.02);
  g.add(crossArm);

  const lampMat = m.lanternBulb.clone();
  lampMat.color = new THREE.Color(0xe84d3f);
  lampMat.emissive = new THREE.Color(0xe63c2e);
  emissiveWindows.push({ mat: lampMat, day: 0.35, night: 2.2 });
  for (const sx of [-0.11, 0.11]) {
    const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 10), m.metalDark);
    housing.rotation.x = Math.PI * 0.5;
    housing.position.set(sx, 0.49, 0.026);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), lampMat);
    lens.position.set(sx, 0.49, 0.048);
    g.add(housing, lens);
  }

  g.add(base, pole);
  return g;
}

/** 左下格：深胡桃木框复古 A 字黑板菜单立牌（正面朝 +Z，带粉笔菜单简笔横线） */
function createChalkSign(m) {
  const g = new THREE.Group();
  const frontBoard = new THREE.Mesh(rbox(0.24, 0.35, 0.026, 0.008, 1), m.barkDark);
  frontBoard.position.set(0, 0.175, 0.048);
  frontBoard.rotation.x = -0.18;
  frontBoard.castShadow = true;
  const backBoard = new THREE.Mesh(rbox(0.24, 0.35, 0.026, 0.008, 1), m.barkDark);
  backBoard.position.set(0, 0.175, -0.048);
  backBoard.rotation.x = 0.18;
  backBoard.castShadow = true;
  g.add(frontBoard, backBoard);

  // 挂在正面木板局部坐标系下，确保黑板面与粉笔字完全平行贴合
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.24), m.twilightBlue);
  face.position.set(0, 0.015, 0.016);
  frontBoard.add(face);
  for (const [ly, lw] of [
    [0.065, 0.11],
    [0.02, 0.13],
    [-0.025, 0.095],
    [-0.065, 0.12],
  ]) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(lw, 0.012), m.paperSnow);
    line.position.set(0, ly, 0.002);
    face.add(line);
  }
  return g;
}

/** 左下格：市集板条木箱（模式：'gifts' 礼盒堆 / 'cocoa' 陶土热可可杯） */
function createMarketCrate(m, mode = 'gifts') {
  const g = new THREE.Group();
  const base = new THREE.Mesh(rbox(0.32, 0.14, 0.24, 0.012, 1), m.woodClapboard);
  base.position.y = 0.07;
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);
  const rim = new THREE.Mesh(rbox(0.34, 0.028, 0.26, 0.008, 1), m.barkDark);
  rim.position.y = 0.138;
  g.add(rim);

  if (mode === 'gifts') {
    for (const [gx, gy, gz, s, mat] of [
      [-0.07, 0.2, 0.01, [0.11, 0.11, 0.11], m.crimson],
      [0.07, 0.19, -0.02, [0.1, 0.1, 0.1], m.feltGreen],
      [0.0, 0.26, 0.01, [0.09, 0.09, 0.09], m.crimson],
    ]) {
      const box = new THREE.Mesh(rbox(s[0], s[1], s[2], 0.01, 1), mat);
      box.position.set(gx, gy, gz);
      box.castShadow = true;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(s[0] + 0.01, s[1] + 0.008, 0.018), m.goldFoil);
      rib.position.copy(box.position);
      g.add(box, rib);
    }
  } else {
    for (const [cx, cz] of [
      [-0.08, -0.04],
      [0.02, -0.04],
      [-0.05, 0.05],
      [0.06, 0.04],
    ]) {
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.072, 8), m.crimson);
      mug.position.set(cx, 0.17, cz);
      const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.012, 8), m.paperSnow);
      foam.position.set(cx, 0.208, cz);
      g.add(mug, foam);
    }
  }
  return g;
}

/** 右下格：独立四柱劈柴架 + 双铁箍弧腹小橡木桶 */
function createFirewoodRackAndBarrel(m) {
  const g = new THREE.Group();
  // 劈柴木架（独立坐地，不穿墙不悬空）
  for (const sx of [-0.17, 0.17]) {
    for (const sz of [-0.07, 0.07]) {
      const post = new THREE.Mesh(rbox(0.032, 0.34, 0.032, 0.008, 1), m.barkDark);
      post.position.set(sx, 0.17, sz);
      post.castShadow = true;
      g.add(post);
    }
  }
  const bottom = new THREE.Mesh(rbox(0.37, 0.026, 0.17, 0.006, 1), m.barkDark);
  bottom.position.y = 0.026;
  g.add(bottom);
  for (let row = 0; row < 3; row++) {
    const n = row === 2 ? 3 : 4;
    for (let i = 0; i < n; i++) {
      const log = new THREE.Mesh(
        new THREE.CylinderGeometry(0.034, 0.034, 0.16, 7),
        (i + row) % 2 === 0 ? m.cottageWood : m.woodClapboard
      );
      log.rotation.x = Math.PI * 0.5;
      log.position.set(-((n - 1) * 0.074) * 0.5 + i * 0.074, 0.072 + row * 0.068, 0);
      g.add(log);
    }
  }
  // 旁边小橡木桶
  const barrel = new THREE.Group();
  barrel.position.set(0.32, 0.135, 0.01);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.26, 12), m.woodClapboard);
  body.scale.set(1.06, 1, 1.06);
  body.castShadow = true;
  barrel.add(body);
  for (const hy of [-0.075, 0.075]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.011, 6, 14), m.metalDark);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.y = hy;
    barrel.add(hoop);
  }
  g.add(barrel);
  return g;
}

/** 右下格：大中小积雪圆润灰岩石簇 */
function createSnowRockCluster(m, scale = 1) {
  const g = new THREE.Group();
  const specs = [
    [0, 0.08, 0, 0.16, 1.25, 0.72, 0.98],
    [0.18, 0.055, 0.08, 0.105, 1.18, 0.65, 1.0],
    [-0.14, 0.045, 0.11, 0.085, 1.12, 0.62, 0.95],
  ];
  for (const [ox, oy, oz, r, sx, sy, sz] of specs) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), m.stoneBase);
    rock.scale.set(sx, sy, sz);
    rock.position.set(ox, oy, oz);
    rock.castShadow = true;
    rock.receiveShadow = true;
    const snow = new THREE.Mesh(new THREE.SphereGeometry(r * 0.82, 8, 6), m.paperSnow);
    snow.scale.set(sx * 0.94, 0.3, sz * 0.9);
    snow.position.set(ox, oy + r * sy * 0.85, oz);
    g.add(rock, snow);
  }
  g.scale.setScalar(scale);
  return g;
}

/** 紧凑三层圆润积雪小松树 */
function createSmallPine(m, scale = 0.65) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.3, 6), m.barkDark);
  trunk.position.y = 0.15;
  g.add(trunk);
  for (let t = 0; t < 3; t++) {
    const cone = new THREE.Mesh(
      createAccordionConeGeo(0.46 - t * 0.1, 0.56 - t * 0.06, 8, 0.76),
      t % 2 === 0 ? m.feltGreen : m.feltGreenLight
    );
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

/** 游园彩旗串 */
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
 * 构建全套 details_ref_v3.jpg + market_layout_v4.jpg 精细微缩场景细节层。
 * 所有坐标均对照真实建筑/广场/冰湖/铁轨包围盒做净空校验，杜绝穿插与不合理遮挡。
 */
export function buildNanoBananaDetails(leftTerrain, rightTerrain, leftArch, rightArch, m, emissiveWindows, markIgnore) {
  const pathMatA = makePathMat(m, 0xc0b19e);
  const pathMatB = makePathMat(m, 0xaa9a86);

  // 1. 合理动线的暖灰石砖步道（起点严格在广场外缘 z=1.55，终点精准止于冰湖东沿与市集庭院西口，零穿插！）
  // 主中轴石砖道（左/右两半紧贴书脊无缝衔接，通往铁轨前直道）
  addStonePath(leftTerrain, [[-0.22, 1.56], [-0.22, 2.58], [-0.22, 3.62]], 0.42, 11, pathMatA, pathMatB, markIgnore);
  addStonePath(rightTerrain, [[0.22, 1.56], [0.22, 2.58], [0.22, 3.62]], 0.42, 11, pathMatB, pathMatA, markIgnore);
  // 向左分支：从主道 z=2.35 精准连至冰湖东侧外缘（x=-0.91 之外留 0.14 安全收口，不插护栏/冰湖）
  addStonePath(leftTerrain, [[-0.46, 2.38], [-0.68, 2.38], [-0.88, 2.36]], 0.34, 4, pathMatA, pathMatB, markIgnore);
  // 向右分支：从主道 z=2.68 平滑连至冬日市集开放中庭入口（x=1.82 外沿收口，绝不撞摊位！）
  addStonePath(rightTerrain, [[0.46, 2.68], [1.14, 2.66], [1.82, 2.62]], 0.36, 7, pathMatB, pathMatA, markIgnore);

  // 2. 羊毛毡红围巾小雪人（与小屋/广场/铁轨保持安全净空，全落地面 y=0.02）
  const smLeft = createSnowman(m, m.crimson);
  smLeft.position.set(-2.12, 0.02, -0.02);
  smLeft.rotation.y = 0.55;
  markIgnore(smLeft);
  leftArch.add(smLeft);

  const smRight = createSnowman(m, m.feltGreen);
  smRight.position.set(2.42, 0.02, -0.32);
  smRight.rotation.y = -0.45;
  markIgnore(smRight);
  rightArch.add(smRight);

  // 3. 复古弧形铁刀礼盒雪橇（避开广场圆盘、市集与铁轨）
  const sleigh1 = createWoodSleigh(m);
  sleigh1.position.set(1.22, 0.02, 1.92);
  sleigh1.rotation.y = 0.62;
  markIgnore(sleigh1);
  rightArch.add(sleigh1);

  const sleigh2 = createWoodSleigh(m);
  sleigh2.position.set(3.85, 0.02, 0.34);
  sleigh2.rotation.y = -0.35;
  markIgnore(sleigh2);
  rightArch.add(sleigh2);

  // 4. 独立劈柴架 + 双铁箍小橡木桶（放在小屋前侧开阔处，绝不卡进墙缝或贴铁轨）
  const rackRight = createFirewoodRackAndBarrel(m);
  rackRight.position.set(5.48, 0.02, -2.62);
  rackRight.rotation.y = -0.32;
  markIgnore(rackRight);
  rightArch.add(rackRight);

  const rackLeft = createFirewoodRackAndBarrel(m);
  rackLeft.position.set(-2.22, 0.02, -2.96);
  rackLeft.rotation.y = 0.16;
  markIgnore(rackLeft);
  leftArch.add(rackLeft);

  // 5. 积雪尖叶冬青灌木丛（全部校验离开旋转木马/冰湖/风车/小屋/轨道安全净空）
  const leftShrubs = [
    [-6.62, 0.02, 0.18, 0.85],
    [-6.38, 0.02, -0.78, 0.76],
  ];
  for (const [x, y, z, s] of leftShrubs) {
    const sh = createSnowyShrub(m, s);
    sh.position.set(x, y, z);
    markIgnore(sh);
    leftArch.add(sh);
  }
  const rightShrubs = [
    [6.62, 0.02, 0.22, 0.85],
    [6.35, 0.02, -2.62, 0.82],
    [1.32, 0.02, 3.42, 0.74],
  ];
  for (const [x, y, z, s] of rightShrubs) {
    const sh = createSnowyShrub(m, s);
    sh.position.set(x, y, z);
    markIgnore(sh);
    rightArch.add(sh);
  }

  // 6. 双红灯红白斜条铁路道口警示牌（位于前直道弯口与左弯道外侧，醒目且不挡铁轨）
  const signR = createRailCrossingSign(m, emissiveWindows);
  signR.position.set(5.16, 0.02, 4.84);
  signR.rotation.y = -0.3;
  signR.scale.setScalar(1.2);
  markIgnore(signR);
  rightArch.add(signR);

  const signL = createRailCrossingSign(m, emissiveWindows);
  signL.position.set(-6.42, 0.02, 2.32);
  signL.rotation.y = 0.45;
  signL.scale.setScalar(1.12);
  markIgnore(signL);
  leftArch.add(signL);

  // 7. 市集 U 型开放庭院入口细节：复古 A 字黑板菜单 + 礼盒与热可可木板箱（严格在摊位前缘 z=3.42，零压边）
  const chalk = createChalkSign(m);
  chalk.position.set(3.44, 0.02, 3.46);
  chalk.rotation.y = -0.18;
  markIgnore(chalk);
  rightArch.add(chalk);

  const crateGifts = createMarketCrate(m, 'gifts');
  crateGifts.position.set(2.46, 0.02, 3.44);
  crateGifts.rotation.y = 0.35;
  markIgnore(crateGifts);
  rightArch.add(crateGifts);

  const crateCocoa = createMarketCrate(m, 'cocoa');
  crateCocoa.position.set(4.38, 0.02, 3.44);
  crateCocoa.rotation.y = -0.32;
  markIgnore(crateCocoa);
  rightArch.add(crateCocoa);

  // 8. 补位观景木长椅（移至远离铁轨的安全北侧雪地观景位，不再贴铁轨擦火车）
  const benchNorth = createMiniBench(m);
  benchNorth.position.set(4.12, 0.02, -2.35);
  benchNorth.rotation.y = -0.22;
  markIgnore(benchNorth);
  rightArch.add(benchNorth);

  // 9. 积雪灰岩石簇与补位小松树（全落 y=0.02，与主松树/小屋零重叠）
  const rocks = [
    [leftArch, -5.65, 0.02, 4.74, 0.92],
    [leftArch, -2.5, 0.02, 4.82, 0.8],
    [rightArch, 2.75, 0.02, 4.82, 0.88],
    [rightArch, 5.62, 0.02, 4.78, 0.86],
  ];
  for (const [parent, x, y, z, s] of rocks) {
    const rk = createSnowRockCluster(m, s);
    rk.position.set(x, y, z);
    markIgnore(rk);
    parent.add(rk);
  }

  const extraPines = [
    [leftArch, -6.96, 0.02, -0.92, 0.56],
    [leftArch, -5.85, 0.02, -4.42, 0.6],
    [rightArch, 6.96, 0.02, -0.92, 0.56],
  ];
  for (const [parent, x, y, z, s] of extraPines) {
    const tp = createSmallPine(m, s);
    tp.position.set(x, y, z);
    addContactAO(tp, m, 0.9, 0.9, 0.008, markIgnore);
    markIgnore(tp);
    parent.add(tp);
  }

  // 10. 旋转木马前方悬链彩色剪纸三角旗串（置于木马底座正前方，零穿插）
  addCarouselBunting(
    leftArch,
    new THREE.Vector3(-5.05, 0.72, -2.84),
    new THREE.Vector3(-4.15, 0.48, -2.58),
    new THREE.Vector3(-3.25, 0.72, -2.84)
  );
}
