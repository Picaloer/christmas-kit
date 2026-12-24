/**
 * 模块职责：V5 精细化英雄建筑与载具资产库（严格对齐 Nano Banana 参考图 hero_assets_ref.jpg）。
 * 设计原则：
 *   1. 保持与 V4.2 完全一致的世界坐标、缩放比例、碰撞包络与 markEntity/markIgnore 标记契约；
 *   2. 全面启用鱼鳞木瓦、半木筋暖灰泥墙、砌石地基、横向搭接木板、石砖广场、跑马灯画板与金线车厢等 PBR 材质；
 *   3. 所有构件优先使用圆角 rbox 与真实立体木筋/辐条/格栅，避免塑料方块感。
 */
import * as THREE from 'three';
import { lerp } from '../utils/math.js';
import { rbox } from './roundedGeo.js';

/** 在实体底部铺设极薄柔和接触 AO 阴影片，消除模型浮在纸面上的塑料感 */
export function addContactAO(parent, m, w, d, y = 0.008, markIgnore) {
  const ao = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m.contactShadow);
  ao.rotation.x = -Math.PI * 0.5;
  ao.position.y = y;
  ao.renderOrder = 1;
  if (markIgnore) markIgnore(ao);
  parent.add(ao);
}

/** 迷你圆角板条木长椅（对应参考图圣诞树广场与湖畔长椅） */
export function createMiniBench(m) {
  const g = new THREE.Group();
  for (const sz of [-0.06, 0.06]) {
    const seatSlat = new THREE.Mesh(rbox(0.68, 0.042, 0.095, 0.015, 2), m.woodClapboard);
    seatSlat.position.set(0, 0.16, sz);
    seatSlat.castShadow = true;
    g.add(seatSlat);
  }
  for (const by of [0.25, 0.34]) {
    const slat = new THREE.Mesh(rbox(0.68, 0.055, 0.036, 0.014, 2), m.woodClapboard);
    slat.position.set(0, by, -0.1);
    slat.rotation.x = -0.14;
    g.add(slat);
  }
  for (const lx of [-0.28, 0.28]) {
    const leg = new THREE.Mesh(rbox(0.052, 0.18, 0.22, 0.016, 2), m.barkDark);
    leg.position.set(lx, 0.09, 0);
    const arm = new THREE.Mesh(rbox(0.048, 0.038, 0.22, 0.014, 2), m.barkDark);
    arm.position.set(lx, 0.24, 0);
    const backPost = new THREE.Mesh(rbox(0.044, 0.24, 0.044, 0.014, 2), m.barkDark);
    backPost.position.set(lx, 0.26, -0.1);
    backPost.rotation.x = -0.14;
    g.add(leg, arm, backPost);
  }
  return g;
}

/** 六角玻璃提灯铁艺复古路灯（对应参考图广场与冰湖旁灯柱） */
export function createLampPost(m, emissiveWindows, localLights) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.105, 0.14, 6), m.metalDark);
  base.position.y = 0.07;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.068, 0.08, 6), m.metalDark);
  collar.position.y = 0.17;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.88, 6), m.metalDark);
  pole.position.y = 0.62;
  pole.castShadow = true;
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.06, 0.05, 6), m.metalDark);
  tray.position.y = 1.05;

  const bulbMat = m.lanternBulb.clone();
  emissiveWindows.push({ mat: bulbMat, day: 0.22, night: 2.6 });
  // 六角发光灯笼玻璃罩
  const lanternGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.078, 0.18, 6), bulbMat);
  lanternGlass.position.y = 1.16;
  // 六角外框架细柱
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.2, 0.012), m.metalDark);
    rib.position.set(Math.cos(a) * 0.095, 1.16, Math.sin(a) * 0.095);
    g.add(rib);
  }
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.155, 0.12, 6), m.metalDark);
  cap.position.y = 1.3;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), m.brass);
  finial.position.y = 1.38;
  void localLights;
  g.add(base, collar, pole, tray, lanternGlass, cap, finial);
  return g;
}

/** 创建一位精致羊毛毡小人（含圆润小靴子、围巾垂尾、针织绒球帽、双臂动作） */
export function createDetailedFeltPerson(m, coatColor, isSkater) {
  const root = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.92 });

  const legL = new THREE.Mesh(rbox(0.052, 0.16, 0.058, 0.016, 1), m.twilightBlue);
  legL.position.set(-0.045, 0.08, 0);
  const legR = new THREE.Mesh(rbox(0.052, 0.16, 0.058, 0.016, 1), m.twilightBlue);
  legR.position.set(0.045, 0.08, 0);
  if (isSkater) {
    const bladeGeo = new THREE.BoxGeometry(0.016, 0.024, 0.16);
    const blL = new THREE.Mesh(bladeGeo, m.paperSnow);
    blL.position.set(0, -0.08, 0.025);
    const blR = blL.clone();
    legL.add(blL);
    legR.add(blR);
  }

  const coat = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.34, 10), coatMat);
  coat.position.y = 0.28;
  coat.castShadow = true;

  const armL = new THREE.Mesh(rbox(0.048, 0.2, 0.048, 0.016, 1), coatMat);
  armL.position.set(-0.13, 0.32, 0);
  armL.rotation.z = isSkater ? 0.65 : 0.3;
  const armR = new THREE.Mesh(rbox(0.048, 0.2, 0.048, 0.016, 1), coatMat);
  armR.position.set(0.13, 0.32, 0);
  armR.rotation.z = isSkater ? -0.65 : -0.3;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), m.kraft);
  head.position.y = 0.51;
  head.castShadow = true;

  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.15, 10), coatMat);
  hat.position.y = 0.62;
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.018, 6, 10), m.cotton);
  hatBrim.rotation.x = Math.PI * 0.5;
  hatBrim.position.y = 0.56;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), m.cotton);
  pom.position.y = 0.7;

  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.024, 6, 12), m.cotton);
  scarf.rotation.x = Math.PI * 0.5;
  scarf.position.y = 0.44;
  const tail = new THREE.Mesh(rbox(0.04, 0.16, 0.022, 0.008, 1), m.cotton);
  tail.position.set(0.06, 0.37, -0.08);
  tail.rotation.x = 0.25;

  root.add(legL, legR, coat, armL, armR, head, hat, hatBrim, pom, scarf, tail);
  return { root, legL, legR, armL, armR };
}

/** 生成手风琴折纸放射状锥体几何（真实折痕棱线） */
export function createAccordionConeGeo(radius, height, pleats, innerRatio) {
  const count = pleats * 2;
  const positions = [];
  const top = [0, height * 0.5, 0];
  const baseY = -height * 0.5;
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const r = i % 2 === 0 ? radius : radius * innerRatio;
    const y = baseY + (i % 2 === 0 ? -0.055 : 0.075);
    pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  for (let i = 0; i < count; i++) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % count];
    positions.push(...top, ...p2, ...p1);
    positions.push(0, baseY + 0.05, 0, ...p1, ...p2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

/** 生成立体挤压五角星 */
export function createFivePointStarGeo(outerR, innerR, depth) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 + Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 2 });
  geo.center();
  return geo;
}

/** Layer 3A: 欧式半木筋都铎风暖心小屋群 + 03 号掀顶剖面主故事屋 */
export function buildCottagesAsset(
  leftParent,
  rightParent,
  m,
  foldLinesOut,
  emissiveWindows,
  localLights,
  chimneyTips,
  tagLandmark,
  markEntity,
  markIgnore
) {
  const specs = [
    { parent: leftParent, x: -1.85, z: -4.08, rot: 0.16, scale: 0.78, interactive: false },
    { parent: leftParent, x: -6.35, z: -2.35, rot: 0.9, scale: 0.72, interactive: false },
    { parent: rightParent, x: 1.85, z: -4.08, rot: -0.16, scale: 0.78, interactive: false },
    { parent: rightParent, x: 4.48, z: -3.85, rot: -0.32, scale: 0.82, interactive: true },
  ];

  let mainRoofPivot = null;
  let fireplaceLight = null;
  let fireplaceFlameOuter = null;
  let fireplaceFlameInner = null;

  specs.forEach((sp, idx) => {
    const root = new THREE.Group();
    root.position.set(sp.x, 0.16, sp.z);
    root.rotation.y = sp.rot;
    root.scale.setScalar(sp.scale);
    markEntity(root, sp.interactive ? 'cottage-03' : `cottage-${idx}`, 'cottage', ['terrain'], 0.06);
    addContactAO(root, m, 2.35, 1.98, 0.01, markIgnore);

    const W = 1.72;
    const H = 1.06;
    const D = 1.36;
    const baseY = 0.18;

    // 1. 砌石纹理圆角底座 + 双级前石阶（贴近墙面，不扩宽碰撞包络）
    const plinth = new THREE.Mesh(rbox(W + 0.16, 0.2, D + 0.16, 0.045, 2), m.stonePlinth);
    plinth.position.y = 0.1;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    root.add(plinth);

    const stepLow = new THREE.Mesh(rbox(0.56, 0.075, 0.22, 0.02, 2), m.stonePlinth);
    stepLow.position.set(0, 0.038, D * 0.5 + 0.13);
    const stepTop = new THREE.Mesh(rbox(0.5, 0.09, 0.16, 0.022, 2), m.stonePlinth);
    stepTop.position.set(0, 0.11, D * 0.5 + 0.08);
    root.add(stepLow, stepTop);

    // 2. 暖奶油灰泥都铎墙体（03 号主屋做空心内壁 + 全套参考图剖面内景）
    if (sp.interactive) {
      const wt = 0.11;
      const front = new THREE.Mesh(rbox(W, H, wt, 0.03, 2), m.tudorWall);
      front.position.set(0, baseY + H * 0.5, D * 0.5 - wt * 0.5);
      const back = new THREE.Mesh(rbox(W, H, wt, 0.03, 2), m.tudorWall);
      back.position.set(0, baseY + H * 0.5, -D * 0.5 + wt * 0.5);
      const left = new THREE.Mesh(rbox(wt, H, D - wt * 2, 0.03, 2), m.tudorWall);
      left.position.set(-W * 0.5 + wt * 0.5, baseY + H * 0.5, 0);
      const right = new THREE.Mesh(rbox(wt, H, D - wt * 2, 0.03, 2), m.tudorWall);
      right.position.set(W * 0.5 - wt * 0.5, baseY + H * 0.5, 0);
      const floor = new THREE.Mesh(rbox(W - 0.1, 0.055, D - 0.1, 0.018, 2), m.woodClapboard);
      floor.position.set(0, baseY + 0.028, 0);
      [front, back, left, right, floor].forEach((p) => {
        p.castShadow = true;
        p.receiveShadow = true;
        root.add(p);
      });

      // 室内木板内墙装饰贴片（提升掀顶后的温馨度）
      const backWainscot = new THREE.Mesh(new THREE.BoxGeometry(W - 0.24, 0.28, 0.02), m.woodClapboard);
      backWainscot.position.set(0, baseY + 0.18, -D * 0.5 + 0.115);
      root.add(backWainscot);

      // 编织圆地毯（绯红+暖米同心圆环）
      const rugOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.02, 20), m.crimson);
      rugOuter.position.set(0.06, baseY + 0.065, 0.12);
      const rugMid = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.024, 20), m.kraft);
      rugMid.position.set(0.06, baseY + 0.067, 0.12);
      const rugIn = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.028, 20), m.feltGreen);
      rugIn.position.set(0.06, baseY + 0.069, 0.12);
      root.add(rugOuter, rugMid, rugIn);

      // 左侧红砖壁炉 + 2 根小蜡烛 + 3 只白绒边圣诞袜 + 柴火双层火焰
      const hearth = new THREE.Mesh(rbox(0.56, 0.62, 0.26, 0.036, 2), m.brick);
      hearth.position.set(-0.22, baseY + 0.33, -D * 0.5 + 0.23);
      const mantel = new THREE.Mesh(rbox(0.68, 0.075, 0.32, 0.024, 2), m.barkDark);
      mantel.position.set(-0.22, baseY + 0.66, -D * 0.5 + 0.24);
      // 3 只白绒边红圣诞袜
      for (const sx of [-0.18, 0.0, 0.18]) {
        const sock = new THREE.Mesh(rbox(0.068, 0.13, 0.044, 0.018, 2), m.crimson);
        sock.position.set(-0.22 + sx, baseY + 0.55, -D * 0.5 + 0.38);
        const cuff = new THREE.Mesh(rbox(0.082, 0.036, 0.052, 0.012, 2), m.cotton);
        cuff.position.set(-0.22 + sx, baseY + 0.61, -D * 0.5 + 0.38);
        root.add(sock, cuff);
      }
      // 壁炉架 2 根小蜡烛
      for (const cx of [-0.24, 0.24]) {
        const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.11, 8), m.paperSnow);
        candle.position.set(-0.22 + cx, baseY + 0.74, -D * 0.5 + 0.24);
        const wick = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), m.lanternBulb);
        wick.position.set(-0.22 + cx, baseY + 0.81, -D * 0.5 + 0.24);
        root.add(candle, wick);
      }
      const fireBox = new THREE.Mesh(
        rbox(0.3, 0.24, 0.08, 0.025, 2),
        new THREE.MeshBasicMaterial({ color: 0x2f180e })
      );
      fireBox.position.set(-0.22, baseY + 0.18, -D * 0.5 + 0.34);
      const fireLog = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.22, 6), m.barkDark);
      fireLog.rotation.z = Math.PI * 0.5;
      fireLog.position.set(-0.22, baseY + 0.12, -D * 0.5 + 0.37);
      fireplaceFlameOuter = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.26, 6),
        new THREE.MeshBasicMaterial({ color: 0xff8c2b })
      );
      fireplaceFlameOuter.position.set(-0.22, baseY + 0.22, -D * 0.5 + 0.37);
      fireplaceFlameInner = new THREE.Mesh(
        new THREE.ConeGeometry(0.065, 0.18, 6),
        new THREE.MeshBasicMaterial({ color: 0xffe478 })
      );
      fireplaceFlameInner.position.set(-0.22, baseY + 0.2, -D * 0.5 + 0.38);
      fireplaceLight = new THREE.PointLight(0xff9b3d, 0.8, 4.0, 1.5);
      fireplaceLight.position.set(-0.1, baseY + 0.56, 0.0);
      root.add(hearth, mantel, fireBox, fireLog, fireplaceFlameOuter, fireplaceFlameInner, fireplaceLight);

      // 壁炉上方主金框画 + 右侧内墙 3 幅微缩画框画廊
      const addPainting = (px, py, pz, rotY, pw, ph, artMat) => {
        const g = new THREE.Group();
        g.position.set(px, py, pz);
        g.rotation.y = rotY;
        const fr = new THREE.Mesh(rbox(pw, ph, 0.03, 0.008, 1), m.goldFoil);
        const cv = new THREE.Mesh(new THREE.PlaneGeometry(pw - 0.06, ph - 0.06), artMat);
        cv.position.z = 0.017;
        g.add(fr, cv);
        root.add(g);
      };
      addPainting(-0.22, baseY + 0.87, -D * 0.5 + 0.125, 0, 0.32, 0.22, m.ice);
      addPainting(W * 0.5 - 0.125, baseY + 0.72, -0.26, -Math.PI * 0.5, 0.22, 0.18, m.kraft);
      addPainting(W * 0.5 - 0.125, baseY + 0.74, 0.04, -Math.PI * 0.5, 0.2, 0.22, m.feltGreenLight);
      addPainting(W * 0.5 - 0.125, baseY + 0.54, 0.28, -Math.PI * 0.5, 0.22, 0.16, m.crimson);

      // 角落迷你室内挂灯圣诞树
      const miniTree = new THREE.Group();
      miniTree.position.set(0.5, baseY + 0.06, -0.34);
      const mtTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.12, 6), m.barkDark);
      mtTrunk.position.y = 0.06;
      const mt1 = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.26, 7), m.feltGreen);
      mt1.position.y = 0.22;
      const mt2 = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 7), m.feltGreenLight);
      mt2.position.y = 0.38;
      const mtStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), m.goldFoil);
      mtStar.position.y = 0.53;
      miniTree.add(mtTrunk, mt1, mt2, mtStar);
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const mb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), k % 2 === 0 ? m.lanternBulb : m.crimson);
        mb.position.set(Math.cos(a) * 0.11, 0.26 + (k % 2) * 0.08, Math.sin(a) * 0.11);
        miniTree.add(mb);
      }
      root.add(miniTree);

      // 圆润绯红毛毡扶手椅（含暖米色小靠枕）
      const chair = new THREE.Group();
      const cSeat = new THREE.Mesh(rbox(0.32, 0.16, 0.28, 0.05, 2), m.crimson);
      cSeat.position.y = 0.08;
      const cBack = new THREE.Mesh(rbox(0.32, 0.3, 0.09, 0.042, 2), m.crimson);
      cBack.position.set(0, 0.24, -0.09);
      const cushion = new THREE.Mesh(rbox(0.16, 0.12, 0.055, 0.025, 2), m.kraft);
      cushion.position.set(0, 0.2, -0.02);
      cushion.rotation.x = -0.25;
      for (const ax of [-0.155, 0.155]) {
        const arm = new THREE.Mesh(rbox(0.068, 0.19, 0.26, 0.028, 2), m.crimson);
        arm.position.set(ax, 0.15, 0);
        chair.add(arm);
      }
      chair.add(cSeat, cBack, cushion);
      chair.position.set(0.46, baseY + 0.06, 0.16);
      chair.rotation.y = -0.85;
      root.add(chair);

      // 小圆桌 + 2 个热可可杯 + 点心盘
      const table = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.2, 12), m.barkDark);
      table.position.set(0.04, baseY + 0.16, 0.14);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.02, 10), m.paperSnow);
      plate.position.set(0.02, baseY + 0.27, 0.12);
      const mug1 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.065, 8), m.crimson);
      mug1.position.set(0.12, baseY + 0.29, 0.17);
      const mug2 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.065, 8), m.paperSnow);
      mug2.position.set(-0.04, baseY + 0.29, 0.21);
      root.add(table, plate, mug1, mug2);

      // 室内后墙一排暖光小灯串
      for (let b = -3; b <= 3; b++) {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), m.lanternBulb);
        bulb.position.set(b * 0.21, baseY + 0.96 - Math.cos(b * 0.45) * 0.04, -D * 0.5 + 0.14);
        root.add(bulb);
      }

      const outline = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D), 24),
        new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.72 })
      );
      outline.position.y = baseY + H * 0.5;
      outline.visible = false;
      root.add(outline);
      foldLinesOut.push(outline);
    } else {
      const body = new THREE.Mesh(rbox(W, H, D, 0.055, 2), m.tudorWall);
      body.position.y = baseY + H * 0.5;
      body.castShadow = true;
      body.receiveShadow = true;
      root.add(body);

      const outline = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D), 24),
        new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.58 })
      );
      outline.position.y = baseY + H * 0.5;
      outline.visible = false;
      root.add(outline);
      foldLinesOut.push(outline);
    }

    // 3. 四角深棕木筋立柱、横向腰梁与山墙斜撑木架
    for (const cx of [-W * 0.5, W * 0.5]) {
      for (const cz of [-D * 0.5, D * 0.5]) {
        const beam = new THREE.Mesh(rbox(0.105, H + 0.04, 0.105, 0.024, 2), m.barkDark);
        beam.position.set(cx, baseY + H * 0.5, cz);
        root.add(beam);
      }
    }
    const midBeamF = new THREE.Mesh(rbox(W + 0.06, 0.072, 0.08, 0.02, 2), m.barkDark);
    midBeamF.position.set(0, baseY + H - 0.04, D * 0.5 + 0.01);
    const midBeamB = midBeamF.clone();
    midBeamB.position.z = -D * 0.5 - 0.01;
    const lowTrim = new THREE.Mesh(rbox(W + 0.07, 0.055, D + 0.07, 0.018, 2), m.barkDark);
    lowTrim.position.set(0, baseY + 0.028, 0);
    root.add(midBeamF, midBeamB, lowTrim);

    // 两侧山墙垂直立柱 + 斜向人字半木筋（还原参考图都铎墙面）
    for (const sideX of [-1, 1]) {
      const centerPost = new THREE.Mesh(rbox(0.05, H, 0.06, 0.014, 1), m.barkDark);
      centerPost.position.set(sideX * (W * 0.5 + 0.015), baseY + H * 0.5, 0);
      root.add(centerPost);
      for (const tilt of [-0.46, 0.46]) {
        const diag = new THREE.Mesh(rbox(0.048, 0.86, 0.048, 0.014, 1), m.barkDark);
        diag.position.set(sideX * (W * 0.5 + 0.015), baseY + H * 0.54, tilt > 0 ? 0.34 : -0.34);
        diag.rotation.x = tilt;
        root.add(diag);
      }
    }

    // 4. 拼板木门 + 积雪小门檐雨棚 + 双侧托架 + 花环蝴蝶结 + 门灯
    const doorFrame = new THREE.Mesh(rbox(0.46, 0.64, 0.065, 0.028, 2), m.barkDark);
    doorFrame.position.set(0, baseY + 0.32, D * 0.5 + 0.02);
    const door = new THREE.Mesh(rbox(0.36, 0.56, 0.062, 0.022, 2), m.woodClapboard);
    door.position.set(0, baseY + 0.29, D * 0.5 + 0.036);
    const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), m.goldFoil);
    doorKnob.position.set(0.11, baseY + 0.28, D * 0.5 + 0.075);
    const hoodWood = new THREE.Mesh(rbox(0.56, 0.055, 0.22, 0.018, 2), m.shingleRoof);
    hoodWood.position.set(0, baseY + 0.66, D * 0.5 + 0.1);
    hoodWood.rotation.x = 0.22;
    const hoodSnow = new THREE.Mesh(rbox(0.54, 0.068, 0.18, 0.03, 2), m.paperSnow);
    hoodSnow.position.set(0, baseY + 0.71, D * 0.5 + 0.09);
    hoodSnow.rotation.x = 0.22;
    for (const bx of [-0.22, 0.22]) {
      const brace = new THREE.Mesh(rbox(0.04, 0.16, 0.04, 0.01, 1), m.barkDark);
      brace.position.set(bx, baseY + 0.59, D * 0.5 + 0.08);
      brace.rotation.x = -0.6;
      root.add(brace);
    }
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.03, 8, 14), m.feltGreen);
    wreath.position.set(0, baseY + 0.44, D * 0.5 + 0.076);
    const wreathBow = new THREE.Mesh(rbox(0.085, 0.05, 0.03, 0.012, 1), m.crimson);
    wreathBow.position.set(0, baseY + 0.525, D * 0.5 + 0.084);
    const porchMat = m.lanternBulb.clone();
    emissiveWindows.push({ mat: porchMat, day: 0.25, night: 2.5 });
    const porchLamp = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), porchMat);
    porchLamp.position.set(0.28, baseY + 0.56, D * 0.5 + 0.086);
    root.add(doorFrame, door, doorKnob, hoodWood, hoodSnow, wreath, wreathBow, porchLamp);

    // 5. 圆角窗框 + 3D 十字窗棂 + 墨绿百叶窗板 + 积雪窗台
    const winMat = m.windowGlow.clone();
    emissiveWindows.push({ mat: winMat, day: 0.32, night: 2.5 });
    const addDetailedWindow = (wx, wy, wz, rotY, sc = 1) => {
      const wg = new THREE.Group();
      wg.position.set(wx, wy, wz);
      wg.rotation.y = rotY;
      wg.scale.setScalar(sc);
      const frame = new THREE.Mesh(rbox(0.4, 0.4, 0.038, 0.018, 2), m.paperSnow);
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), winMat);
      pane.position.z = 0.021;
      const barH = new THREE.Mesh(rbox(0.32, 0.026, 0.026, 0.008, 1), m.barkDark);
      barH.position.z = 0.026;
      const barV = new THREE.Mesh(rbox(0.026, 0.32, 0.026, 0.008, 1), m.barkDark);
      barV.position.z = 0.026;
      const sill = new THREE.Mesh(rbox(0.46, 0.07, 0.11, 0.028, 2), m.paperSnow);
      sill.position.set(0, -0.2, 0.035);
      for (const sx of [-0.23, 0.23]) {
        const shutter = new THREE.Mesh(rbox(0.09, 0.35, 0.034, 0.014, 2), m.feltGreen);
        shutter.position.set(sx, 0, 0.018);
        wg.add(shutter);
      }
      wg.add(frame, pane, barH, barV, sill);
      root.add(wg);
    };
    addDetailedWindow(-0.54, baseY + 0.56, D * 0.5 + 0.022, 0);
    addDetailedWindow(0.54, baseY + 0.56, D * 0.5 + 0.022, 0);
    addDetailedWindow(W * 0.5 + 0.022, baseY + 0.56, 0, Math.PI * 0.5);
    addDetailedWindow(-W * 0.5 - 0.022, baseY + 0.56, 0, -Math.PI * 0.5);

    // 墙边迷你劈柴堆
    for (let log = 0; log < 3; log++) {
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.28, 6), m.barkDark);
      lg.rotation.x = Math.PI * 0.5;
      lg.position.set(-W * 0.5 - 0.07, baseY + 0.055 + (log === 2 ? 0.07 : 0), 0.32 + (log === 1 ? 0.1 : log === 2 ? 0.05 : 0));
      root.add(lg);
    }

    // 6. 双层鱼鳞木瓦屋顶 + 真实三角形木筋山墙 + 75% 覆雪毯（檐口清晰露出暖木瓦）+ 老虎窗 + 阶梯砖烟囱
    const roofPivot = new THREE.Group();
    roofPivot.position.set(0, baseY + H, sp.interactive ? -D * 0.5 : 0);
    const roofLocal = new THREE.Group();
    roofLocal.position.set(0, 0, sp.interactive ? D * 0.5 : 0);

    // 真实三角形山墙（左右两端，彻底消除平顶墙与人字屋顶间的空隙）
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-D * 0.5, 0);
    gableShape.lineTo(0, 0.72);
    gableShape.lineTo(D * 0.5, 0);
    gableShape.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.08, bevelEnabled: false });
    gableGeo.rotateY(Math.PI * 0.5);
    for (const sideX of [-1, 1]) {
      const gable = new THREE.Mesh(gableGeo, m.tudorWall);
      gable.position.set(sideX * (W * 0.5 - 0.04) - 0.04, 0, 0);
      roofLocal.add(gable);
      // 山墙中心垂直木筋与人字斜撑
      const gPost = new THREE.Mesh(rbox(0.05, 0.64, 0.05, 0.012, 1), m.barkDark);
      gPost.position.set(sideX * (W * 0.5 + 0.012), 0.32, 0);
      roofLocal.add(gPost);
      // 山墙小圆窗
      const gWin = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.2), winMat);
      gWin.position.set(sideX * (W * 0.5 + 0.025), 0.3, 0);
      gWin.rotation.y = sideX > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      roofLocal.add(gWin);
    }

    // 掀顶主屋内部木椽（翻开屋顶后可见 5 根深棕屋架梁）
    if (sp.interactive) {
      for (let rx = -2; rx <= 2; rx++) {
        const rafterL = new THREE.Mesh(rbox(0.06, 0.06, 1.0, 0.012, 1), m.barkDark);
        rafterL.position.set(rx * 0.38, 0.38, -0.34);
        rafterL.rotation.x = -0.68;
        const rafterR = rafterL.clone();
        rafterR.position.z = 0.34;
        rafterR.rotation.x = 0.68;
        roofLocal.add(rafterL, rafterR);
      }
    }

    // 下层鱼鳞木瓦斜坡板（左右两坡，外露檐口清晰可见木瓦纹理）
    const slopeLen = 1.18;
    const slopeAng = 0.7;
    const roofW = W + 0.36;
    const shingleL = new THREE.Mesh(rbox(roofW, 0.075, slopeLen, 0.022, 2), m.shingleRoof);
    shingleL.position.set(0, 0.38, -0.44);
    shingleL.rotation.x = -slopeAng;
    shingleL.castShadow = true;
    shingleL.receiveShadow = true;
    const shingleR = new THREE.Mesh(rbox(roofW, 0.075, slopeLen, 0.022, 2), m.shingleRoof);
    shingleR.position.set(0, 0.38, 0.44);
    shingleR.rotation.x = slopeAng;
    shingleR.castShadow = true;
    shingleR.receiveShadow = true;
    roofLocal.add(shingleL, shingleR);

    // 深棕封檐板（屋脊与山墙斜木边框）
    const ridgeBeam = new THREE.Mesh(rbox(roofW + 0.04, 0.09, 0.09, 0.02, 2), m.barkDark);
    ridgeBeam.position.y = 0.76;
    roofLocal.add(ridgeBeam);

    // 上层部分覆雪毯（沿法线精确贴合木瓦外表面并向屋脊上移，稳定覆盖上 70% 露出暖木瓦檐口）
    const snowL = new THREE.Mesh(rbox(roofW + 0.03, 0.088, 0.84, 0.04, 2), m.paperSnow);
    snowL.position.set(0, 0.53, -0.37);
    snowL.rotation.x = -slopeAng;
    snowL.castShadow = true;
    snowL.receiveShadow = true;
    const snowR = new THREE.Mesh(rbox(roofW + 0.03, 0.088, 0.84, 0.04, 2), m.paperSnow);
    snowR.position.set(0, 0.53, 0.37);
    snowR.rotation.x = slopeAng;
    snowR.castShadow = true;
    snowR.receiveShadow = true;
    const ridgeSnow = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, roofW + 0.08, 12), m.paperSnow);
    ridgeSnow.rotation.z = Math.PI * 0.5;
    ridgeSnow.position.y = 0.83;
    roofLocal.add(snowL, snowR, ridgeSnow);

    // 屋坡波浪积雪下沿（自然堆积感）
    for (let sx = -3; sx <= 3; sx++) {
      for (const sideZ of [-1, 1]) {
        const drift = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 6), m.paperSnow);
        drift.scale.set(1.3, 0.58, 0.85);
        drift.position.set(sx * 0.28, 0.28 + (Math.abs(sx) % 2) * 0.04, sideZ * 0.61);
        roofLocal.add(drift);
      }
    }

    // 精细阁楼老虎窗（木瓦侧翼 + 小十字窗 + 积雪双坡顶）
    const dormer = new THREE.Group();
    dormer.position.set(0, 0.44, D * 0.28);
    const dBox = new THREE.Mesh(rbox(0.44, 0.36, 0.44, 0.032, 2), m.tudorWall);
    const dWin = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), winMat);
    dWin.position.set(0, 0.0, 0.226);
    const dBarH = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.02, 0.02), m.barkDark);
    dBarH.position.set(0, 0, 0.232);
    const dBarV = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.23, 0.02), m.barkDark);
    dBarV.position.set(0, 0, 0.232);
    const dRoofW = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.24, 4), m.shingleRoof);
    dRoofW.position.set(0, 0.28, 0.02);
    dRoofW.rotation.y = Math.PI * 0.25;
    const dRoofS = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.21, 4), m.paperSnow);
    dRoofS.position.set(0, 0.33, 0.04);
    dRoofS.rotation.y = Math.PI * 0.25;
    dormer.add(dBox, dWin, dBarH, dBarV, dRoofW, dRoofS);
    roofLocal.add(dormer);

    // 阶梯红砖烟囱 + 石质压顶 + 双赤陶烟管
    const chBase = new THREE.Mesh(rbox(0.32, 0.38, 0.32, 0.03, 2), m.brick);
    chBase.position.set(0.52, 0.56, -0.22);
    chBase.castShadow = true;
    const chTop = new THREE.Mesh(rbox(0.26, 0.36, 0.26, 0.028, 2), m.brick);
    chTop.position.set(0.52, 0.88, -0.22);
    chTop.castShadow = true;
    const chCap = new THREE.Mesh(rbox(0.34, 0.075, 0.34, 0.024, 2), m.stonePlinth);
    chCap.position.set(0.52, 1.08, -0.22);
    for (const px of [-0.06, 0.06]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.048, 0.12, 8), m.crimson);
      pot.position.set(0.52 + px, 1.15, -0.22);
      roofLocal.add(pot);
    }
    const chSnow = new THREE.Mesh(rbox(0.3, 0.045, 0.18, 0.02, 2), m.paperSnow);
    chSnow.position.set(0.52, 1.12, -0.16);
    roofLocal.add(chBase, chTop, chCap, chSnow);

    const tip = new THREE.Object3D();
    tip.position.set(0.52, 1.22, -0.22);
    roofLocal.add(tip);
    chimneyTips.push(tip);

    roofPivot.add(roofLocal);
    root.add(roofPivot);

    if (sp.interactive) {
      mainRoofPivot = roofPivot;
      const pt = new THREE.PointLight(0xffb554, 0.15, 4.6, 1.8);
      pt.position.set(0, baseY + 0.72, 1.18);
      root.add(pt);
      localLights.push({ light: pt, day: 0.0, night: 1.8 });
      tagLandmark(root, 'cottage');
    }

    sp.parent.add(root);
  });

  return {
    update(roofProgress, elapsed, nightFactor) {
      if (mainRoofPivot) {
        mainRoofPivot.rotation.x = -roofProgress * 0.98;
      }
      if (fireplaceFlameOuter && fireplaceFlameInner && fireplaceLight) {
        const flick = 0.85 + Math.sin(elapsed * 14) * 0.14 + Math.cos(elapsed * 21) * 0.08;
        fireplaceFlameOuter.scale.set(1, flick, 1);
        fireplaceFlameInner.scale.set(1, 0.8 + flick * 0.25, 1);
        fireplaceLight.intensity = (0.9 + nightFactor * 2.1 + roofProgress * 2.4) * flick;
      }
    },
  };
}

/** Layer 3B: 木屋式冬日市集摊位（竖木柜台 + 松枝花环 + 三色波浪篷 + 双层货架） */
export function buildMarketAsset(rightParent, m, foldLinesOut, emissiveWindows, localLights, tagLandmark, markEntity, markIgnore) {
  const marketRoot = new THREE.Group();
  marketRoot.position.set(3.25, 0.06, 2.25);

  const stalls = [
    { x: -0.82, z: -0.55, rot: 0.16, red: true },
    { x: 0.72, z: -0.62, rot: -0.16, red: false },
    { x: -0.78, z: 0.65, rot: 2.9, red: false },
    { x: 0.8, z: 0.58, rot: -2.75, red: true },
  ];

  const stringBulbMats = [];

  stalls.forEach((st, stIdx) => {
    const sg = new THREE.Group();
    sg.position.set(st.x, 0, st.z);
    sg.rotation.y = st.rot;
    markEntity(sg, `market-stall-${stIdx}`, 'market', ['terrain'], 0.05);
    addContactAO(sg, m, 1.56, 1.0, 0.008, markIgnore);

    // 搭接木板柜台 + 台沿装饰木板
    const counter = new THREE.Mesh(rbox(1.18, 0.44, 0.58, 0.036, 2), m.woodClapboard);
    counter.position.y = 0.22;
    counter.castShadow = true;
    counter.receiveShadow = true;
    const topLedge = new THREE.Mesh(rbox(1.26, 0.065, 0.66, 0.025, 2), m.kraft);
    topLedge.position.y = 0.46;

    // 摊位后背双层木货架 + 马克杯/罐头/小礼盒
    const backWall = new THREE.Mesh(rbox(1.1, 0.52, 0.05, 0.014, 1), m.woodClapboard);
    backWall.position.set(0, 0.72, -0.25);
    sg.add(counter, topLedge, backWall);

    for (const sy of [0.64, 0.84]) {
      const shelf = new THREE.Mesh(rbox(1.04, 0.038, 0.14, 0.012, 1), m.barkDark);
      shelf.position.set(0, sy, -0.18);
      sg.add(shelf);
      for (let j = -1; j <= 1; j++) {
        const item =
          sy > 0.7
            ? new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.1, 8), j === 0 ? m.goldFoil : j < 0 ? m.crimson : m.feltGreen)
            : new THREE.Mesh(rbox(0.11, 0.1, 0.1, 0.018, 1), j === 0 ? m.crimson : j < 0 ? m.kraft : m.feltGreen);
        item.position.set(j * 0.28, sy + 0.07, -0.18);
        sg.add(item);
      }
    }

    // 4 根木立柱 + 山墙斜桁架
    const poleGeo = rbox(0.065, 0.98, 0.065, 0.018, 2);
    for (const [px, pz] of [[-0.53, -0.24], [0.53, -0.24], [-0.53, 0.24], [0.53, 0.24]]) {
      const pole = new THREE.Mesh(poleGeo, m.barkDark);
      pole.position.set(px, 0.49, pz);
      sg.add(pole);
    }
    for (const sx of [-0.53, 0.53]) {
      const truss = new THREE.Mesh(rbox(0.05, 0.05, 0.54, 0.012, 1), m.barkDark);
      truss.position.set(sx, 0.96, 0);
      sg.add(truss);
    }

    // 红白绿三色双坡人字顶遮阳篷（对应参考图 chalet 市场摊位）
    const awningMat = st.red ? m.awningTri : m.awningGreen;
    const slopeF = new THREE.Mesh(rbox(1.36, 0.08, 0.58, 0.032, 2), awningMat);
    slopeF.position.set(0, 1.07, 0.22);
    slopeF.rotation.x = 0.42;
    slopeF.castShadow = true;
    const slopeB = new THREE.Mesh(rbox(1.36, 0.08, 0.54, 0.032, 2), awningMat);
    slopeB.position.set(0, 1.07, -0.2);
    slopeB.rotation.x = -0.42;
    slopeB.castShadow = true;
    const ridgeCap = new THREE.Mesh(rbox(1.38, 0.068, 0.085, 0.024, 2), m.paperSnow);
    ridgeCap.position.set(0, 1.19, 0.01);
    // 缩小雪斑并挪到屋脊一角，让红白绿三色条纹清晰展露
    const snowPatch = new THREE.Mesh(rbox(0.56, 0.062, 0.28, 0.028, 2), m.paperSnow);
    snowPatch.position.set(-0.34, 1.13, -0.14);
    snowPatch.rotation.x = -0.42;
    sg.add(slopeF, slopeB, ridgeCap, snowPatch);

    // 前檐波浪圆瓣垂边
    for (let sc = -3; sc <= 3; sc++) {
      const lobe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.038, 10),
        sc % 2 === 0 ? (st.red ? m.crimson : m.feltGreen) : m.paperSnow
      );
      lobe.rotation.x = Math.PI * 0.5;
      lobe.position.set(sc * 0.18, 0.91, 0.46);
      sg.add(lobe);
    }

    // 屋脊双短支架稳固承托的木雕招牌框（消除悬空感）
    for (const spx of [-0.14, 0.14]) {
      const sPost = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.14, 0.028), m.barkDark);
      sPost.position.set(spx, 1.22, 0.04);
      sg.add(sPost);
    }
    const signCenter = new THREE.Mesh(rbox(0.42, 0.17, 0.038, 0.014, 2), m.marketSign);
    signCenter.position.set(0, 1.3, 0.04);
    sg.add(signCenter);

    // 柜台礼盒与热可可杯
    const g1 = new THREE.Mesh(rbox(0.16, 0.15, 0.15, 0.022, 1), m.crimson);
    g1.position.set(-0.34, 0.565, 0.02);
    const g1Rib = new THREE.Mesh(rbox(0.175, 0.165, 0.032, 0.008, 1), m.goldFoil);
    g1.add(g1Rib);
    const g2 = new THREE.Mesh(rbox(0.15, 0.13, 0.15, 0.02, 1), m.goldFoil);
    g2.position.set(-0.08, 0.555, 0.05);
    const cocoa1 = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.1, 8), m.paperSnow);
    cocoa1.position.set(0.22, 0.54, 0.02);
    const cocoa2 = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.042, 0.1, 8), m.crimson);
    cocoa2.position.set(0.38, 0.54, -0.02);
    sg.add(g1, g2, cocoa1, cocoa2);

    // 柜台前缘松枝彩灯花环饰条
    const garlandFront = new THREE.Mesh(rbox(1.16, 0.095, 0.085, 0.038, 2), m.feltGreen);
    garlandFront.position.set(0, 0.34, 0.31);
    for (const gx of [-0.38, -0.18, 0, 0.18, 0.38]) {
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), Math.abs(gx) === 0.18 ? m.lanternBulb : m.crimson);
      berry.position.set(gx, 0.34, 0.355);
      sg.add(berry);
    }
    sg.add(garlandFront);

    // 檐下暖光串灯
    for (let b = -2; b <= 2; b++) {
      const bm = new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffb347, emissiveIntensity: 0.7, roughness: 0.3 });
      stringBulbMats.push(bm);
      emissiveWindows.push({ mat: bm, day: 0.22, night: 2.3 });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), bm);
      bulb.position.set(b * 0.24, 0.87, 0.44);
      sg.add(bulb);
    }

    const line = new THREE.LineSegments(
      new THREE.EdgesGeometry(counter.geometry, 24),
      new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.65 })
    );
    line.visible = false;
    counter.add(line);
    foldLinesOut.push(line);

    marketRoot.add(sg);
  });

  // 双排悬链彩色剪纸三角旗串
  const buntingColors = [0x9e4a3b, 0xd9a04b, 0x3d6a53, 0xf5efeb];
  const makeBunting = (p0, p1, p2) => {
    const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
    marketRoot.add(
      new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(16)), new THREE.LineBasicMaterial({ color: 0x6c4830 }))
    );
    for (let i = 1; i <= 5; i++) {
      const p = curve.getPoint(i / 6);
      const flag = new THREE.Mesh(
        new THREE.ConeGeometry(0.068, 0.14, 3),
        new THREE.MeshStandardMaterial({ color: buntingColors[i % buntingColors.length], roughness: 0.85 })
      );
      flag.position.set(p.x, p.y - 0.06, p.z);
      flag.rotation.z = Math.PI;
      marketRoot.add(flag);
    }
  };
  makeBunting(new THREE.Vector3(-1.18, 1.0, -0.45), new THREE.Vector3(-0.26, 0.78, -0.3), new THREE.Vector3(0.58, 1.0, -0.7));
  makeBunting(new THREE.Vector3(-0.7, 1.0, 0.82), new THREE.Vector3(0.24, 0.78, 0.56), new THREE.Vector3(1.16, 1.0, 0.54));

  const villagers = [];
  const vCoords = [
    [-0.12, 0.08, 0x9e4a3b],
    [0.28, 0.24, 0x3d6a53],
    [-1.45, 0.35, 0xd9a04b],
    [0.92, -0.05, 0x233446],
    [0.06, -0.52, 0x9e4a3b],
    [-0.22, 0.62, 0x3d6a53],
  ];
  vCoords.forEach(([vx, vz, col], i) => {
    const v = createDetailedFeltPerson(m, col, false);
    v.root.position.set(vx, 0, vz);
    v.root.rotation.y = i * 1.05;
    marketRoot.add(v.root);
    villagers.push(v);
  });

  const pt = new THREE.PointLight(0xffb85c, 0.0, 5.2, 1.7);
  pt.position.set(0, 1.32, 0);
  marketRoot.add(pt);
  localLights.push({ light: pt, day: 0.0, night: 2.3 });

  tagLandmark(marketRoot, 'market');
  rightParent.add(marketRoot);

  return {
    woodPoles: [],
    update(elapsed, nightFactor, cheering) {
      villagers.forEach((v, idx) => {
        const amp = cheering ? 0.16 : 0.04;
        const speed = cheering ? 9.5 : 2.1;
        v.root.rotation.z = Math.sin(elapsed * speed + idx * 1.4) * amp;
        v.root.position.y = cheering ? Math.abs(Math.sin(elapsed * 8 + idx)) * 0.09 : 0;
      });
      if (cheering) {
        stringBulbMats.forEach((bm, idx) => {
          bm.emissiveIntensity = 1.6 + Math.sin(elapsed * 16 + idx * 0.8) * 1.1;
        });
      } else {
        stringBulbMats.forEach((bm) => {
          bm.emissiveIntensity = lerp(0.25, 2.3, nightFactor);
        });
      }
    },
  };
}

/** Layer 3C: 八角烫金跑马灯旋转木马（Frieze 雕花檐口 + 双排 16 颗跑马灯珠） */
export function buildCarouselAsset(leftParent, m, foldLinesOut, tagLandmark, markEntity, markIgnore) {
  const root = new THREE.Group();
  root.position.set(-4.15, 0.12, -4.08);
  root.scale.setScalar(0.65);
  markEntity(root, 'carousel', 'carousel', ['terrain'], 0.08);
  addContactAO(root, m, 3.0, 3.0, 0.008, markIgnore);

  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.34, 0.18, 8), m.woodClapboard);
  base1.position.y = 0.09;
  base1.castShadow = true;
  base1.receiveShadow = true;
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.2, 0.12, 8), m.goldFoil);
  base2.position.y = 0.22;
  root.add(base1, base2);

  const deck = new THREE.Group();
  deck.position.y = 0.28;
  root.add(deck);

  const centerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.56, 8), m.goldFoil);
  centerPole.position.y = 0.78;
  deck.add(centerPole);

  // 烫金边框 Frieze 檐口装饰环带（外扩下移，确保斜俯视角完整展露金框画板）
  const frieze = new THREE.Mesh(new THREE.CylinderGeometry(1.27, 1.27, 0.28, 8, 1, true), m.carouselFrieze);
  frieze.position.y = 1.46;
  deck.add(frieze);
  const friezeTopRim = new THREE.Mesh(new THREE.TorusGeometry(1.29, 0.042, 8, 8), m.goldFoil);
  friezeTopRim.rotation.x = Math.PI * 0.5;
  friezeTopRim.rotation.z = Math.PI / 8;
  friezeTopRim.position.y = 1.6;
  const friezeBotRim = friezeTopRim.clone();
  friezeBotRim.position.y = 1.32;
  deck.add(friezeTopRim, friezeBotRim);

  // 8 瓣红白绿三色条纹帐篷顶 + 顶饰金球
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.36, 0.82, 8), m.awningTri);
  roof.position.y = 2.02;
  roof.castShadow = true;
  deck.add(roof);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), m.goldFoil);
  finial.position.y = 2.48;
  const finialSpike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 8), m.goldFoil);
  finialSpike.position.y = 2.62;
  deck.add(finial, finialSpike);

  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(roof.geometry, 20),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.65 })
  );
  line.visible = false;
  roof.add(line);
  foldLinesOut.push(line);

  // 顶檐与底座各 16 颗跑马灯珠
  const bulbs = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const bm = new THREE.MeshStandardMaterial({ color: 0xffefc2, emissive: 0xffb84c, emissiveIntensity: 0.85 });
    bulbs.push(bm);
    const bTop = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 6), bm);
    bTop.position.set(Math.cos(a) * 1.29, 1.32, Math.sin(a) * 1.29);
    const bBot = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), bm);
    bBot.position.set(Math.cos(a) * 1.2, 0.01, Math.sin(a) * 1.2);
    deck.add(bTop, bBot);
  }

  // 6 匹圆润奔马（彩色马鞍、金鬃金尾）
  const horses = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const r = 0.82;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.36, 6), m.brass);
    pole.position.set(Math.cos(ang) * r, 0.68, Math.sin(ang) * r);
    deck.add(pole);

    const horse = new THREE.Group();
    const hMat = i % 2 === 0 ? m.paperSnow : m.kraft;
    const hBody = new THREE.Mesh(rbox(0.15, 0.17, 0.38, 0.06, 2), hMat);
    const hNeck = new THREE.Mesh(rbox(0.12, 0.22, 0.13, 0.045, 2), hMat);
    hNeck.position.set(0, 0.14, 0.14);
    hNeck.rotation.x = 0.35;
    const hHead = new THREE.Mesh(rbox(0.11, 0.12, 0.19, 0.045, 2), hMat);
    hHead.position.set(0, 0.23, 0.23);
    hHead.rotation.x = 0.2;
    const mane = new THREE.Mesh(rbox(0.05, 0.16, 0.06, 0.02, 2), m.goldFoil);
    mane.position.set(0, 0.19, 0.09);
    const tail = new THREE.Mesh(rbox(0.05, 0.14, 0.05, 0.02, 2), m.goldFoil);
    tail.position.set(0, 0.02, -0.2);
    tail.rotation.x = 0.4;
    const saddle = new THREE.Mesh(rbox(0.175, 0.072, 0.175, 0.03, 2), i % 2 === 0 ? m.crimson : m.feltGreen);
    saddle.position.y = 0.1;
    const legGeo = rbox(0.045, 0.18, 0.048, 0.018, 2);
    for (const [lx, lz, rx] of [[-0.04, 0.12, -0.45], [0.04, 0.12, -0.25], [-0.04, -0.12, 0.45], [0.04, -0.12, 0.25]]) {
      const leg = new THREE.Mesh(legGeo, hMat);
      leg.position.set(lx, -0.12, lz);
      leg.rotation.x = rx;
      horse.add(leg);
    }
    horse.add(hBody, hNeck, hHead, mane, tail, saddle);
    horse.position.set(Math.cos(ang) * r, 0.44, Math.sin(ang) * r);
    horse.rotation.y = -ang;
    deck.add(horse);
    horses.push({ group: horse, phase: i * 1.05 });
  }

  tagLandmark(root, 'carousel');
  leftParent.add(root);

  return {
    update(angle, elapsed, nightFactor, boosted) {
      deck.rotation.y = angle;
      horses.forEach((h) => {
        h.group.position.y = 0.44 + Math.sin(angle * 2.5 + h.phase) * 0.16;
      });
      bulbs.forEach((bm, idx) => {
        const chase = boosted ? (Math.sin(elapsed * 18 + idx * 0.9) * 0.5 + 0.5) * 2.2 : 0;
        bm.emissiveIntensity = lerp(0.32, 2.2, nightFactor) + chase;
      });
    },
  };
}

/** Layer 3D: 八角木搭接板收分风车（角木筋 + 拱门 + 牛腿阳台 + 真木格栅透空四叶帆） */
export function buildWindmillAsset(rightParent, m, foldLinesOut, tagLandmark, markEntity, markIgnore) {
  const root = new THREE.Group();
  root.position.set(6.55, 0.02, -3.95);
  root.rotation.y = -0.65;
  root.scale.setScalar(0.76);
  markEntity(root, 'windmill', 'windmill', ['terrain'], 0.08);
  addContactAO(root, m, 1.85, 1.85, 0.008, markIgnore);

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.24, 8), m.stonePlinth);
  plinth.position.y = 0.12;
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.58, 1.85, 8), m.woodClapboard);
  tower.position.y = 1.12;
  tower.castShadow = true;
  tower.receiveShadow = true;

  // 8 条深棕角木筋棱柱
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.86, 0.045), m.barkDark);
    rib.position.set(Math.cos(a) * 0.47, 1.12, Math.sin(a) * 0.47);
    rib.rotation.y = -a;
    // 随塔身收分略微内倾
    rib.rotation.z = Math.cos(a) * 0.115;
    rib.rotation.x = -Math.sin(a) * 0.115;
    root.add(rib);
  }

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.62, 8), m.shingleRoof);
  cap.position.y = 2.34;
  cap.castShadow = true;
  const capFinial = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), m.brass);
  capFinial.position.y = 2.66;

  // 窗棂暖窗 + 拱形木门框
  const win = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.28), m.windowGlow);
  win.position.set(0, 1.48, 0.43);
  const wFrame = new THREE.Mesh(rbox(0.28, 0.32, 0.03, 0.01, 1), m.barkDark);
  wFrame.position.set(0, 1.48, 0.41);
  const doorFrame = new THREE.Mesh(rbox(0.32, 0.5, 0.055, 0.024, 2), m.barkDark);
  doorFrame.position.set(0, 0.46, 0.55);
  const wDoor = new THREE.Mesh(rbox(0.24, 0.42, 0.06, 0.02, 2), m.woodClapboard);
  wDoor.position.set(0, 0.43, 0.56);
  const wKnob = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), m.goldFoil);
  wKnob.position.set(0.07, 0.41, 0.6);
  root.add(plinth, tower, cap, capFinial, wFrame, win, doorFrame, wDoor, wKnob);

  // 牛腿托架支撑的八角木廊阳台 + 细柱护栏
  const balcony = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.6, 0.055, 8), m.barkDark);
  balcony.position.y = 1.04;
  const railRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.022, 6, 8), m.barkDark);
  railRing.rotation.x = Math.PI * 0.5;
  railRing.rotation.z = Math.PI / 8;
  railRing.position.y = 1.24;
  root.add(balcony, railRing);
  for (let p = 0; p < 8; p++) {
    const a = (p / 8) * Math.PI * 2 + Math.PI / 8;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 6), m.barkDark);
    post.position.set(Math.cos(a) * 0.57, 1.14, Math.sin(a) * 0.57);
    const corbel = new THREE.Mesh(rbox(0.04, 0.14, 0.12, 0.01, 1), m.barkDark);
    corbel.position.set(Math.cos(a) * 0.5, 0.96, Math.sin(a) * 0.5);
    corbel.rotation.y = -a + Math.PI * 0.5;
    corbel.rotation.x = 0.45;
    root.add(post, corbel);
  }

  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(tower.geometry, 24),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.6 })
  );
  line.visible = false;
  tower.add(line);
  foldLinesOut.push(line);

  // 真木格栅透空 4 叶风帆（前伸水平轴推出至 z=0.62，360° 转动完全零穿模塔身与中层阳台）
  const rotor = new THREE.Group();
  rotor.position.set(0, 1.84, 0.62);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.36, 10), m.barkDark);
  hub.rotation.x = Math.PI * 0.5;
  hub.position.z = -0.11;
  rotor.add(hub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = (i * Math.PI) / 2;
    // 主梁
    const mainSpar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.04, 0.036), m.barkDark);
    mainSpar.position.y = 0.55;
    // 外框纵梁
    const outerSpar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.78, 0.024), m.barkDark);
    outerSpar.position.set(0.27, 0.62, 0.015);
    const midSpar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.78, 0.02), m.woodClapboard);
    midSpar.position.set(0.14, 0.62, 0.015);
    blade.add(mainSpar, outerSpar, midSpar);
    // 6 道横档木格栅 + 薄透布衬
    for (let r = 0; r < 6; r++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.018, 0.024), m.barkDark);
      slat.position.set(0.145, 0.25 + r * 0.145, 0.018);
      blade.add(slat);
    }
    const sailBacking = new THREE.Mesh(
      new THREE.PlaneGeometry(0.24, 0.76),
      new THREE.MeshStandardMaterial({ color: 0xf5efeb, roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.42 })
    );
    sailBacking.position.set(0.145, 0.62, 0.008);
    blade.add(sailBacking);
    rotor.add(blade);
  }
  root.add(rotor);

  tagLandmark(root, 'carousel');
  rightParent.add(root);

  return {
    root,
    update(angle) {
      rotor.rotation.z = -angle;
    },
  };
}

/** Layer 4: 双半圆石砖广场（带边缘小石阶） + 7 层手风琴圣诞树（InstancedMesh 真实金珠链） */
export function buildAccordionTreePlazaAsset(
  parent,
  leftPlazaParent,
  rightPlazaParent,
  m,
  glowHaloMap,
  foldLinesOut,
  emissiveWindows,
  treeFairyMats,
  localLights,
  tagLandmark,
  markEntity,
  markIgnore
) {
  const leftPlazaGroup = new THREE.Group();
  leftPlazaGroup.position.set(0, 0.0, -0.35);
  markEntity(leftPlazaGroup, 'plaza-left', 'plaza', ['terrain', 'tree-center'], 0.06);
  const rightPlazaGroup = new THREE.Group();
  rightPlazaGroup.position.set(0, 0.0, -0.35);
  markEntity(rightPlazaGroup, 'plaza-right', 'plaza', ['terrain', 'tree-center'], 0.06);

  // 放射拼砖石台 + 内圈白雪圆盘
  const outerLeft = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 18, 1, false, Math.PI, Math.PI), m.plazaTile);
  outerLeft.position.y = 0.06;
  outerLeft.receiveShadow = true;
  const innerLeft = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.24, 0.15, 18, 1, false, Math.PI, Math.PI), m.paperSnow);
  innerLeft.position.y = 0.075;
  innerLeft.receiveShadow = true;
  leftPlazaGroup.add(outerLeft, innerLeft);

  const outerRight = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 18, 1, false, 0, Math.PI), m.plazaTile);
  outerRight.position.y = 0.06;
  outerRight.receiveShadow = true;
  const innerRight = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.24, 0.15, 18, 1, false, 0, Math.PI), m.paperSnow);
  innerRight.position.y = 0.075;
  innerRight.receiveShadow = true;
  rightPlazaGroup.add(outerRight, innerRight);

  // 4 组紧凑边缘小石阶（极薄不越出广场安全圈）
  for (const ang of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75]) {
    const sx = Math.cos(ang) * 1.76;
    const sz = Math.sin(ang) * 1.76;
    const step = new THREE.Mesh(rbox(0.46, 0.065, 0.16, 0.016, 1), m.stonePlinth);
    step.position.set(sx, 0.035, sz);
    step.rotation.y = -ang + Math.PI * 0.5;
    (sx < 0 ? leftPlazaGroup : rightPlazaGroup).add(step);
  }

  for (const side of [-1, 1]) {
    const targetHalf = side < 0 ? leftPlazaGroup : rightPlazaGroup;
    const b = createMiniBench(m);
    b.position.set(side * 1.42, 0.12, 0.42);
    b.rotation.y = side > 0 ? -Math.PI * 0.6 : Math.PI * 0.6;
    targetHalf.add(b);

    const lamp = createLampPost(m, emissiveWindows, localLights);
    lamp.position.set(side * 1.38, 0.12, -0.78);
    targetHalf.add(lamp);
  }

  // 树下 12 个带蝴蝶结礼盒
  const boxColors = [m.crimson, m.goldFoil, m.feltGreen, m.kraft, m.twilightBlue];
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + 0.18;
    const gx = Math.cos(ang) * (0.78 + (i % 2) * 0.18);
    const gz = Math.sin(ang) * (0.78 + (i % 2) * 0.18);
    const safeX = Math.abs(gx) < 0.22 ? (gx >= 0 ? 0.26 : -0.26) : gx;
    const w = 0.22 + (i % 3) * 0.05;
    const h = 0.18 + ((i + 1) % 3) * 0.07;
    const box = new THREE.Mesh(rbox(w, h, w, 0.028, 2), boxColors[i % boxColors.length]);
    box.position.set(safeX, h * 0.5 + 0.14, gz);
    box.rotation.y = ang * 0.65;
    box.castShadow = true;
    const rib1 = new THREE.Mesh(rbox(w + 0.02, h + 0.02, 0.04, 0.01, 1), m.goldFoil);
    const rib2 = new THREE.Mesh(rbox(0.04, h + 0.02, w + 0.02, 0.01, 1), m.goldFoil);
    const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.014, 6, 10), m.goldFoil);
    bowL.position.set(-0.036, h * 0.5 + 0.028, 0);
    const bowR = bowL.clone();
    bowR.position.x = 0.036;
    box.add(rib1, rib2, bowL, bowR);
    (safeX < 0 ? leftPlazaGroup : rightPlazaGroup).add(box);
  }
  leftPlazaParent.add(leftPlazaGroup);
  rightPlazaParent.add(rightPlazaGroup);

  const treeWrap = new THREE.Group();
  treeWrap.position.set(0, 0.16, -0.35);
  markEntity(treeWrap, 'tree-center', 'tree', ['plaza', 'terrain'], 0.1);
  const treeSpinGroup = new THREE.Group();
  treeWrap.add(treeSpinGroup);

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 0.68, 10), m.barkDark);
  trunk.position.y = 0.34;
  trunk.castShadow = true;
  treeSpinGroup.add(trunk);

  // 独立克隆树冠两层绿与折边材质：避免污染周围小松树与地面雪地，供多主题独立调色
  const treeGreenDarkMat = m.feltGreen.clone();
  const treeGreenLightMat = m.feltGreenLight.clone();
  const baseGreenDarkColor = treeGreenDarkMat.color.clone();
  const baseGreenLightColor = treeGreenLightMat.color.clone();
  const tiers = [
    { r: 1.48, h: 0.96, y: 1.02, mat: treeGreenDarkMat },
    { r: 1.3, h: 0.9, y: 1.54, mat: treeGreenLightMat },
    { r: 1.12, h: 0.85, y: 2.04, mat: treeGreenDarkMat },
    { r: 0.94, h: 0.8, y: 2.52, mat: treeGreenLightMat },
    { r: 0.76, h: 0.74, y: 2.98, mat: treeGreenDarkMat },
    { r: 0.58, h: 0.68, y: 3.4, mat: treeGreenLightMat },
    { r: 0.39, h: 0.6, y: 3.78, mat: treeGreenDarkMat },
  ];
  const waistTier = [];
  const treeTrimMat = m.paperSnow.clone();
  tiers.forEach((tier, idx) => {
    const geo = createAccordionConeGeo(tier.r, tier.h, 14, 0.74);
    const mesh = new THREE.Mesh(geo, tier.mat);
    mesh.position.y = tier.y;
    mesh.rotation.y = idx * 0.22;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    treeSpinGroup.add(mesh);

    // 饱满折边裙摆（纸艺白雪 ↔ 朋克鎏金）
    const snowEdge = new THREE.Mesh(
      createAccordionConeGeo(tier.r + 0.032, 0.155, 14, 0.77),
      treeTrimMat
    );
    snowEdge.position.y = tier.y - tier.h * 0.45;
    snowEdge.rotation.y = idx * 0.22;
    treeSpinGroup.add(snowEdge);

    // 记录第 2、3 层树冠（idx===1, 2），供蒸汽朋克过渡时平滑内收让出高耸齿轮灯笼机械主体空间（严格对照母图比例）
    if (idx === 1 || idx === 2) {
      waistTier.push(mesh, snowEdge);
    }

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo, 16),
      new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.7 })
    );
    edges.visible = false;
    mesh.add(edges);
    foldLinesOut.push(edges);
  });

  // InstancedMesh 真实 3D 螺旋垂坠金珠串（加密至 220 颗覆盖全部 7 层；树腰区 y∈[0.96, 2.08] 朋克态自动收隐）
  const WAIST_Y_MIN = 0.96;
  const WAIST_Y_MAX = 2.08;
  const waistInstEntries = []; // { inst, index, x, y, z, baseScale }
  const beadCount = 220;
  const beadGeo = new THREE.SphereGeometry(0.033, 7, 7);
  const beadInst = new THREE.InstancedMesh(beadGeo, m.goldFoil, beadCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < beadCount; i++) {
    const t = i / (beadCount - 1);
    const a = t * Math.PI * 13;
    const y = 0.68 + t * 3.16 + Math.sin(a * 3.2) * 0.05;
    const r = lerp(1.48, 0.28, t) + 0.048;
    const bx = Math.cos(a) * r;
    const bz = Math.sin(a) * r;
    const sc = lerp(1.12, 0.72, t);
    dummy.position.set(bx, y, bz);
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    beadInst.setMatrixAt(i, dummy.matrix);
    if (y >= WAIST_Y_MIN && y <= WAIST_Y_MAX) {
      waistInstEntries.push({ inst: beadInst, index: i, x: bx, y, z: bz, baseScale: sc });
    }
  }
  beadInst.instanceMatrix.needsUpdate = true;
  treeSpinGroup.add(beadInst);

  // 108 颗全局暖金/奶油白主调呼吸彩灯串（3 倍密度，按 4 色合批；树腰区随朋克态自动收起零穿模）
  const fairyColors = [0xffd66e, 0xfff3c8, 0xffbe52, 0xff7d62];
  const fairyMats = fairyColors.map((col, ci) => {
    const cMat = new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 1.05,
      roughness: 0.18,
    });
    treeFairyMats.push({ mat: cMat, phase: ci * 1.4 });
    return cMat;
  });
  const sharedBulbGeo = new THREE.SphereGeometry(0.048, 7, 6);
  const bulbGroups = [[], [], [], []];
  const haloSprites = [];
  for (let i = 0; i < 108; i++) {
    const t = i / 107;
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const angle = t * Math.PI * 13.5 + strand + 0.35;
    const y = 0.66 + t * 3.22 + Math.sin(t * Math.PI * 14) * 0.04;
    const r = lerp(1.48, 0.25, t) + 0.036;
    const ci = i % fairyColors.length;
    const px = Math.cos(angle) * r;
    const pz = Math.sin(angle) * r;
    bulbGroups[ci].push([px, y, pz]);
    if (i % 5 === 0) {
      const spMat = new THREE.SpriteMaterial({
        map: glowHaloMap,
        color: fairyColors[ci],
        transparent: true,
        opacity: 0.26,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(spMat);
      sp.scale.set(0.38, 0.38, 1);
      sp.position.set(px, y, pz);
      markIgnore(sp);
      treeSpinGroup.add(sp);
      haloSprites.push({ mat: spMat, phase: i * 0.48, inWaist: y >= WAIST_Y_MIN && y <= WAIST_Y_MAX });
    }
  }
  bulbGroups.forEach((pts, ci) => {
    const inst = new THREE.InstancedMesh(sharedBulbGeo, fairyMats[ci], pts.length);
    pts.forEach(([px, py, pz], idx) => {
      dummy.position.set(px, py, pz);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
      if (py >= WAIST_Y_MIN && py <= WAIST_Y_MAX) {
        waistInstEntries.push({ inst, index: idx, x: px, y: py, z: pz, baseScale: 1 });
      }
    });
    inst.instanceMatrix.needsUpdate = true;
    treeSpinGroup.add(inst);
  });

  // 30 颗带金帽立体圣诞球（绯红 12 + 香槟金 12 + 冰蓝珍珠 6，错落挂满 7 层）
  const ballGeo = new THREE.SphereGeometry(0.092, 9, 8);
  const capGeo = new THREE.CylinderGeometry(0.030, 0.030, 0.036, 6);
  const pearlBallMat = new THREE.MeshStandardMaterial({ color: 0xe6f2ff, roughness: 0.22, metalness: 0.35 });
  const redBalls = new THREE.InstancedMesh(ballGeo, m.crimson, 12);
  const goldBalls = new THREE.InstancedMesh(ballGeo, m.goldFoil, 12);
  const pearlBalls = new THREE.InstancedMesh(ballGeo, pearlBallMat, 6);
  const ballCaps = new THREE.InstancedMesh(capGeo, m.brass, 30);
  let rCnt = 0;
  let gCnt = 0;
  let pCnt = 0;
  for (let i = 0; i < 30; i++) {
    const t = (i + 0.35) / 30;
    const ang = i * 2.39996; // 黄金角均匀分布，视觉上不重合不排竖列
    const y = 0.78 + t * 2.86;
    const r = lerp(1.42, 0.38, t);
    const bx = Math.cos(ang) * r;
    const bz = Math.sin(ang) * r;
    const mod = i % 5;
    let ballInst;
    let ballIdx;
    if (mod === 0 || mod === 2) {
      ballInst = redBalls;
      ballIdx = rCnt++;
    } else if (mod === 1 || mod === 3) {
      ballInst = goldBalls;
      ballIdx = gCnt++;
    } else {
      ballInst = pearlBalls;
      ballIdx = pCnt++;
    }
    const sc = lerp(1.06, 0.78, t);
    dummy.position.set(bx, y, bz);
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    ballInst.setMatrixAt(ballIdx, dummy.matrix);
    dummy.position.set(bx, y + 0.095 * sc, bz);
    dummy.updateMatrix();
    ballCaps.setMatrixAt(i, dummy.matrix);
    if (y >= WAIST_Y_MIN && y <= WAIST_Y_MAX) {
      waistInstEntries.push({ inst: ballInst, index: ballIdx, x: bx, y, z: bz, baseScale: sc });
      waistInstEntries.push({ inst: ballCaps, index: i, x: bx, y: y + 0.095 * sc, z: bz, baseScale: sc });
    }
  }
  redBalls.instanceMatrix.needsUpdate = true;
  goldBalls.instanceMatrix.needsUpdate = true;
  pearlBalls.instanceMatrix.needsUpdate = true;
  ballCaps.instanceMatrix.needsUpdate = true;
  treeSpinGroup.add(redBalls, goldBalls, pearlBalls, ballCaps);

  const topSnowCap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.28, 10), m.paperSnow);
  topSnowCap.position.y = 4.02;
  const starOuter = new THREE.Mesh(createFivePointStarGeo(0.42, 0.18, 0.13), m.goldFoil);
  const starInner = new THREE.Mesh(createFivePointStarGeo(0.28, 0.11, 0.18), m.goldFoil);
  starInner.rotation.z = Math.PI / 5;
  const starGroup = new THREE.Group();
  starGroup.position.y = 4.38;
  starGroup.add(starOuter, starInner);
  treeSpinGroup.add(topSnowCap, starGroup);

  const starLight = new THREE.PointLight(0xffcf6e, 0.25, 9.0, 1.45);
  starLight.position.set(0, 4.3, 0);
  treeWrap.add(starLight);
  // 星座态保留克制暖金光晕照亮树冠与金盘，避免过强洗灰孔雀青金带
  localLights.push({ light: starLight, day: 0.25, night: 3.4, zodMult: 0.56 });

  const bodyLight = new THREE.PointLight(0xffb85c, 0.15, 7.6, 1.5);
  bodyLight.position.set(0, 2.2, 1.4);
  treeWrap.add(bodyLight);
  localLights.push({ light: bodyLight, day: 0.08, night: 2.5, zodMult: 0.26 });

  tagLandmark(treeWrap, 'tree');
  tagLandmark(leftPlazaGroup, 'tree');
  tagLandmark(rightPlazaGroup, 'tree');
  parent.add(treeWrap);

  let spinAngle = 0;
  let waistClearScale = 1;
  let lastWaistClearAmt = -1;
  const dirtyInsts = new Set();

  /** 蒸汽朋克过渡时平滑收起树腰机械区（y∈[0.96, 2.08]）内的挂球、金珠串与彩灯，避免穿插齿轮与提灯 */
  const setWaistClearance = (amount) => {
    const clamped = Math.max(0, Math.min(1, amount));
    if (Math.abs(clamped - lastWaistClearAmt) < 0.002) return;
    lastWaistClearAmt = clamped;
    waistClearScale = Math.max(0, Math.min(1, 1 - clamped * 1.25));
    dirtyInsts.clear();
    for (const item of waistInstEntries) {
      dummy.position.set(item.x, item.y, item.z);
      dummy.scale.setScalar(item.baseScale * waistClearScale);
      dummy.updateMatrix();
      item.inst.setMatrixAt(item.index, dummy.matrix);
      dirtyInsts.add(item.inst);
    }
    dirtyInsts.forEach((inst) => {
      inst.instanceMatrix.needsUpdate = true;
    });
  };

  return {
    treeWrap,
    treeSpinGroup,
    starGroup,
    topSnowCap,
    waistTier,
    treeTrimMat,
    treeGreenDarkMat,
    treeGreenLightMat,
    baseGreenDarkColor,
    baseGreenLightColor,
    leftPlazaGroup,
    rightPlazaGroup,
    setWaistClearance,
    update(dt, elapsed, nightFactor, spinBoost, musicActive) {
      spinAngle += dt * (0.04 + spinBoost * 0.85);
      treeSpinGroup.rotation.y = musicActive ? spinAngle : Math.sin(elapsed * 0.3) * 0.04;
      starGroup.rotation.y = elapsed * (musicActive ? 2.8 : 0.72);
      treeFairyMats.forEach(({ mat, phase }) => {
        const pulse = Math.sin(elapsed * (musicActive ? 9.0 : 3.2) + phase) * 0.5 + 0.5;
        mat.emissiveIntensity = lerp(0.35, 2.3, nightFactor) + pulse * (musicActive ? 1.8 : 0.65);
      });
      haloSprites.forEach(({ mat, phase, inWaist }) => {
        const pulse = Math.sin(elapsed * (musicActive ? 9.0 : 3.2) + phase) * 0.5 + 0.5;
        const baseOp = lerp(0.06, 0.55, nightFactor) * (0.65 + 0.45 * pulse) + (musicActive ? 0.25 : 0);
        mat.opacity = inWaist ? baseOp * waistClearScale : baseOp;
      });
    },
  };
}

/** Layer 5A: 复古铜箍蒸汽机车（7 栅格排障器 + 辐条动轮 + 双铜圆顶 + 支架前灯 + 金线车厢） */
export function buildToyTrainAsset(fxRoot, leftKinetic, rightKinetic, m, foldLinesOut, curve, localLights, tagLandmark, markEntity, markIgnore, EXPLODED_LAYERS) {
  const engine = new THREE.Group();
  engine.scale.setScalar(1.22);
  markEntity(engine, 'train-engine', 'train', ['terrain', 'plaza', 'pond-base'], 0.04);

  const chassis = new THREE.Mesh(rbox(0.48, 0.13, 1.12, 0.032, 2), m.metalDark);
  chassis.position.y = 0.2;
  chassis.castShadow = true;
  for (const sx of [-0.26, 0.26]) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.26, 10), m.brass);
    cyl.rotation.x = Math.PI * 0.5;
    cyl.position.set(sx, 0.18, 0.36);
    engine.add(cyl);
  }
  engine.add(chassis);

  // 绯红锅炉 + 墨绿烟箱前盖 + 黄铜中心徽章/锁轮 + 4 道黄铜箍圈
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.66, 16), m.crimson);
  boiler.rotation.x = Math.PI * 0.5;
  boiler.position.set(0, 0.44, 0.2);
  boiler.castShadow = true;
  const smokeboxCap = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.18, 16), m.feltGreen);
  smokeboxCap.rotation.x = Math.PI * 0.5;
  smokeboxCap.position.set(0, 0.44, 0.49);
  const smokeDoorEmblem = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.014, 6, 12), m.brass);
  smokeDoorEmblem.position.set(0, 0.44, 0.585);
  const smokeDoorHub = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.03, 8), m.goldFoil);
  smokeDoorHub.rotation.x = Math.PI * 0.5;
  smokeDoorHub.position.set(0, 0.44, 0.59);
  engine.add(boiler, smokeboxCap, smokeDoorEmblem, smokeDoorHub);

  for (const bz of [-0.06, 0.1, 0.28, 0.44]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.016, 6, 16), m.brass);
    band.position.set(0, 0.44, bz);
    engine.add(band);
  }
  for (const sx of [-0.23, 0.23]) {
    const handrail = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.58, 6), m.brass);
    handrail.rotation.x = Math.PI * 0.5;
    handrail.position.set(sx, 0.5, 0.2);
    engine.add(handrail);
  }

  // 双黄铜圆顶（蒸汽包 + 沙包）+ 黄铜汽笛管
  const domeSteam = new THREE.Mesh(new THREE.SphereGeometry(0.098, 10, 10), m.goldFoil);
  domeSteam.scale.set(1, 1.15, 1);
  domeSteam.position.set(0, 0.65, 0.06);
  const domeSand = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 10), m.brass);
  domeSand.position.set(0, 0.63, 0.26);
  const whistle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 6), m.goldFoil);
  whistle.position.set(0.08, 0.68, -0.02);
  engine.add(domeSteam, domeSand, whistle);

  // 圆角拱亮窗驾驶室（带金色框线）
  const cab = new THREE.Mesh(rbox(0.5, 0.54, 0.42, 0.05, 2), m.coachSideRed);
  cab.position.set(0, 0.54, -0.3);
  cab.castShadow = true;
  const cabRoof = new THREE.Mesh(rbox(0.58, 0.075, 0.52, 0.032, 2), m.goldFoil);
  cabRoof.position.set(0, 0.83, -0.3);
  for (const sx of [-0.255, 0.255]) {
    const cWin = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.2), m.windowGlow);
    cWin.position.set(sx, 0.58, -0.3);
    cWin.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    engine.add(cWin);
  }
  engine.add(cab, cabRoof);

  // 喇叭口墨绿高烟囱
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.06, 0.36, 12), m.feltGreen);
  chimney.position.set(0, 0.74, 0.43);
  const chRim = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 6, 12), m.brass);
  chRim.rotation.x = Math.PI * 0.5;
  chRim.position.set(0, 0.91, 0.43);
  engine.add(chimney, chRim);

  const chimneyAnchor = new THREE.Object3D();
  chimneyAnchor.position.set(0, 0.96, 0.43);
  engine.add(chimneyAnchor);

  // 支架式黄铜复古前大灯
  const lampBracket = new THREE.Mesh(rbox(0.08, 0.08, 0.1, 0.015, 1), m.brass);
  lampBracket.position.set(0, 0.62, 0.58);
  const lampBody = new THREE.Mesh(rbox(0.12, 0.12, 0.11, 0.025, 2), m.goldFoil);
  lampBody.position.set(0, 0.66, 0.58);
  const headlight = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 10), m.lanternBulb);
  headlight.position.set(0, 0.66, 0.635);
  const headPt = new THREE.PointLight(0xffd27a, 0.2, 4.2, 1.8);
  headPt.position.set(0, 0.56, 1.0);
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.85, 16, 1, true), m.headlampBeam);
  beamCone.rotation.x = -Math.PI * 0.5;
  beamCone.position.set(0, 0.46, 1.48);
  markIgnore(beamCone);
  engine.add(lampBracket, lampBody, headlight, headPt, beamCone);
  localLights.push({ light: headPt, day: 0.0, night: 2.5 });

  // 7 片独立斜栅格绯红排障器（替换实心四棱锥，对齐参考图）
  const cowBar = new THREE.Mesh(rbox(0.46, 0.04, 0.05, 0.01, 1), m.crimson);
  cowBar.position.set(0, 0.18, 0.57);
  engine.add(cowBar);
  for (let i = -3; i <= 3; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.22, 0.028), m.crimson);
    slat.position.set(i * 0.064, 0.11, 0.64 - Math.abs(i) * 0.018);
    slat.rotation.x = -0.52;
    slat.rotation.y = i * 0.12;
    engine.add(slat);
  }

  // 真辐条金色大动轮（金轮辋 + 绯红轮毂 + 6 根辐条）
  const wheels = [];
  const rods = [];
  const makeSpokedWheel = (radius, thickness) => {
    const wg = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.022, 6, 16), m.goldFoil);
    rim.rotation.y = Math.PI * 0.5;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.34, radius * 0.34, thickness, 10), m.crimson);
    hub.rotation.z = Math.PI * 0.5;
    wg.add(rim, hub);
    for (let s = 0; s < 6; s++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(thickness * 0.65, radius * 1.85, 0.016), m.goldFoil);
      sp.rotation.x = (s / 6) * Math.PI;
      wg.add(sp);
    }
    return wg;
  };

  for (const sx of [-0.27, 0.27]) {
    for (const wz of [-0.32, 0.04, 0.36]) {
      const wheel = makeSpokedWheel(0.122, 0.048);
      wheel.position.set(sx, 0.14, wz);
      engine.add(wheel);
      wheels.push(wheel);
    }
    const rod = new THREE.Mesh(rbox(0.028, 0.038, 0.72, 0.008, 1), m.paperSnow);
    rod.position.set(sx + (sx > 0 ? 0.035 : -0.035), 0.14, 0.02);
    engine.add(rod);
    rods.push(rod);
  }

  const line = new THREE.LineSegments(
    new THREE.EdgesGeometry(cab.geometry, 24),
    new THREE.LineBasicMaterial({ color: 0x9e4a3b, transparent: true, opacity: 0.7 })
  );
  line.visible = false;
  cab.add(line);
  foldLinesOut.push(line);
  tagLandmark(engine, 'train');

  // 煤水车（墨绿镶金线车斗 + 满堆黑煤块）
  const tender = new THREE.Group();
  tender.scale.setScalar(1.22);
  markEntity(tender, 'train-tender', 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
  const tBase = new THREE.Mesh(rbox(0.46, 0.12, 0.66, 0.032, 2), m.metalDark);
  tBase.position.y = 0.18;
  const tBody = new THREE.Mesh(rbox(0.48, 0.34, 0.62, 0.048, 2), m.coachSideGreen);
  tBody.position.y = 0.38;
  tBody.castShadow = true;
  const tLip = new THREE.Mesh(rbox(0.51, 0.038, 0.65, 0.014, 1), m.goldFoil);
  tLip.position.y = 0.55;
  for (let c = 0; c < 8; c++) {
    const lump = new THREE.Mesh(new THREE.IcosahedronGeometry(0.082, 0), m.coal);
    lump.scale.set(1.12, 0.68, 1.08);
    lump.position.set(((c % 4) - 1.5) * 0.08, 0.54 + (c % 2) * 0.028, (Math.floor(c / 4) - 0.5) * 0.18);
    tender.add(lump);
  }
  for (const wz of [-0.18, 0.18]) {
    for (const sx of [-0.25, 0.25]) {
      const wh = makeSpokedWheel(0.095, 0.04);
      wh.position.set(sx, 0.12, wz);
      tender.add(wh);
    }
  }
  tender.add(tBase, tBody, tLip);
  tagLandmark(tender, 'train');

  // 2 节双层采光高顶长客车厢（金线护板 + 米白窗框 + 端面平台栏杆）
  const carriages = [0, 1].map((idx) => {
    const c = new THREE.Group();
    c.scale.setScalar(1.22);
    markEntity(c, `train-car-${idx}`, 'train', ['terrain', 'plaza', 'pond-base'], 0.04);
    const base = new THREE.Mesh(rbox(0.46, 0.12, 0.96, 0.032, 2), m.metalDark);
    base.position.y = 0.18;
    const body = new THREE.Mesh(rbox(0.48, 0.44, 0.92, 0.048, 2), idx === 0 ? m.coachSideRed : m.coachSideGreen);
    body.position.y = 0.46;
    body.castShadow = true;
    const roof = new THREE.Mesh(rbox(0.54, 0.072, 0.98, 0.032, 2), m.paperSnow);
    roof.position.y = 0.7;
    const clerestory = new THREE.Mesh(rbox(0.28, 0.1, 0.74, 0.036, 2), m.goldFoil);
    clerestory.position.y = 0.76;
    for (const vz of [-0.22, 0.22]) {
      const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.06, 8), m.brass);
      vent.position.set(0, 0.83, vz);
      c.add(vent);
    }
    // 端面平台小栏杆
    for (const ez of [-0.47, 0.47]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.022), m.brass);
      rail.position.set(0, 0.34, ez);
      c.add(rail);
      for (const rx of [-0.18, 0.18]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.02), m.brass);
        post.position.set(rx, 0.28, ez);
        c.add(post);
      }
    }

    for (const wz of [-0.3, -0.1, 0.1, 0.3]) {
      for (const sx of [-0.244, 0.244]) {
        const wFrame = new THREE.Mesh(rbox(0.018, 0.22, 0.165, 0.008, 1), m.goldFoil);
        wFrame.position.set(sx, 0.48, wz);
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.135, 0.175), m.windowGlow);
        win.position.set(sx + (sx > 0 ? 0.011 : -0.011), 0.48, wz);
        win.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        c.add(wFrame, win);
      }
    }
    for (const wz of [-0.28, 0.28]) {
      for (const sx of [-0.25, 0.25]) {
        const wh = makeSpokedWheel(0.095, 0.04);
        wh.position.set(sx, 0.12, wz);
        c.add(wh);
      }
    }
    c.add(base, body, roof, clerestory);
    tagLandmark(c, 'train');
    return c;
  });

  const units = [
    { obj: engine, offset: 0 },
    { obj: tender, offset: 0.96 },
    { obj: carriages[0], offset: 2.02 },
    { obj: carriages[1], offset: 3.3 },
  ];
  units.forEach((u) => rightKinetic.add(u.obj));

  const currentPos = new THREE.Vector3();
  const trackLen = curve.getLength();

  return {
    chimneyAnchor,
    currentPos,
    update(progress, elapsed, speedMult, isFlatOpen, openAngleDeg, explodedAmt, nightFactor = 0) {
      m.headlampBeam.opacity = isFlatOpen ? lerp(0.0, 0.2, nightFactor) : 0.0;
      units.forEach((u, idx) => {
        const t = (((progress - u.offset / trackLen) % 1) + 1) % 1;
        const pos = curve.getPointAt(t);
        const tangent = curve.getTangentAt(t);

        const targetParent = isFlatOpen ? (explodedAmt > 0.05 ? (pos.x < 0 ? leftKinetic : rightKinetic) : fxRoot) : pos.x < 0 ? leftKinetic : rightKinetic;
        if (u.obj.parent !== targetParent) {
          targetParent.add(u.obj);
        }

        const nearCrease = !isFlatOpen && Math.abs(pos.x) < 0.98;
        u.obj.visible = openAngleDeg > 35 && !nearCrease;

        const baseY = targetParent === fxRoot ? pos.y + 0.02 + explodedAmt * EXPLODED_LAYERS[4].offsetY : pos.y + 0.02;
        u.obj.position.set(pos.x, baseY, pos.z);
        u.obj.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);

        if (idx === 0) currentPos.set(pos.x, baseY, pos.z);
      });

      const spin = elapsed * 5.2 * speedMult;
      wheels.forEach((w) => (w.rotation.x = spin));
      rods.forEach((r) => {
        r.position.y = 0.14 + Math.sin(spin) * 0.045;
        r.position.z = 0.02 + Math.cos(spin) * 0.05;
      });
    },
  };
}
