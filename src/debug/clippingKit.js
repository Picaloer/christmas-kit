/**
 * 模块职责：通用 3D 穿模回归检测工具库（Clipping Regression Kit）。
 * 可在 Node CLI（真实场景树无头校验）与浏览器运行时（?clipping=1 可视化标注）双端共用。
 *
 * 检测维度：
 *   1. book-back：任何书内可见网格顶点穿出左/右书壳背面（y_local < -tolerance）
 *   2. page-overflow：任何书内可见实体网格悬出书页外边界（|x| > halfW / |z| > halfD）
 *   3. vfold-clip：V-Fold 圣诞树顶点在翻书过程中穿入左/右书页或实体内
 *   4. solid-overlap：语义实体（木屋/屋顶/摊位/火车/松树/滑冰人/木马/风车/长椅）两两 3D 重叠穿透
 *   5. closed-leak：0° 合拢态下仍存在可见内部构件或顶点溢出空腔
 *
 * 所有检测结果均附带画面可见性判定（visibleInCamera 与屏幕 NDC 坐标），
 * 便于回归测试严格执行「画面中禁止出现能看到的穿模」。
 */
import * as THREE from 'three';

/** 判断对象及其祖先链是否全部可见 */
function isEffectivelyVisible(obj) {
  let cur = obj;
  while (cur) {
    if (!cur.visible) return false;
    cur = cur.parent;
  }
  return true;
}

/** 判断对象或其祖先是否标记为忽略穿模检测（如飘雪、纸烟、光环、折痕蓝图线） */
function isIgnored(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData && cur.userData.clipIgnore) return true;
    cur = cur.parent;
  }
  return false;
}

/**
 * 采样网格的真实世界顶点（含均匀采样上限控制，兼顾精度与速度）。
 * 对非 Mesh（如 LineSegments/Points）直接跳过。
 */
function sampleWorldVertices(mesh, maxSamples = 64, outArr = []) {
  const geo = mesh.geometry;
  if (!geo || !geo.attributes || !geo.attributes.position) return outArr;
  const pos = geo.attributes.position;
  const count = pos.count;
  if (count === 0) return outArr;
  const step = Math.max(1, Math.floor(count / maxSamples));
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i += step) {
    v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
    outArr.push(v.clone());
  }
  return outArr;
}

/**
 * 计算某个语义实体组（仅聚合其可见、非忽略的实心 Mesh）的紧凑世界包围盒。
 * 相比粗糙的整体 Box3，自动排除 LineSegments、Points 与透明辅助体，避免误报。
 */
function computeEntityWorldBox(entityRoot, shrink = 0.04) {
  const box = new THREE.Box3();
  const tmp = new THREE.Box3();
  let hasMesh = false;

  entityRoot.traverse((child) => {
    if (!child.isMesh || !isEffectivelyVisible(child) || isIgnored(child)) return;
    if (child.material && child.material.transparent && child.material.opacity < 0.35) return;
    if (!child.geometry) return;
    if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
    tmp.copy(child.geometry.boundingBox).applyMatrix4(child.matrixWorld);
    if (!tmp.isEmpty()) {
      box.union(tmp);
      hasMesh = true;
    }
  });

  if (!hasMesh || box.isEmpty()) return null;
  if (shrink > 0) {
    box.expandByVector(new THREE.Vector3(-shrink, -shrink * 0.5, -shrink));
    if (box.min.x >= box.max.x || box.min.y >= box.max.y || box.min.z >= box.max.z) return null;
  }
  return box;
}

/** 计算两个 Box3 的重叠深度（返回最小轴穿透深度与交集中心点；无交集返回 null） */
function intersectBoxDepth(a, b) {
  const ox = Math.min(a.max.x, b.max.x) - Math.max(a.min.x, b.min.x);
  const oy = Math.min(a.max.y, b.max.y) - Math.max(a.min.y, b.min.y);
  const oz = Math.min(a.max.z, b.max.z) - Math.max(a.min.z, b.min.z);
  if (ox <= 0 || oy <= 0 || oz <= 0) return null;
  const depth = Math.min(ox, oy, oz);
  const center = new THREE.Vector3(
    (Math.max(a.min.x, b.min.x) + Math.min(a.max.x, b.max.x)) * 0.5,
    (Math.max(a.min.y, b.min.y) + Math.min(a.max.y, b.max.y)) * 0.5,
    (Math.max(a.min.z, b.min.z) + Math.min(a.max.z, b.max.z)) * 0.5
  );
  return { depth, overlap: [ox, oy, oz], center };
}

/** 判断某世界坐标点是否在相机视锥体内，并返回屏幕归一化坐标 */
function projectVisibility(worldPoint, camera) {
  if (!camera) return { visibleInCamera: true, ndc: null };
  const p = worldPoint.clone().project(camera);
  const inBounds = p.z >= -1 && p.z <= 1 && Math.abs(p.x) <= 1.02 && Math.abs(p.y) <= 1.02;
  return {
    visibleInCamera: inBounds,
    ndc: [Number(p.x.toFixed(3)), Number(p.y.toFixed(3)), Number(p.z.toFixed(3))],
  };
}

/**
 * 在当前帧姿态下执行一次完整的穿模扫描。
 * @param {object} opts
 * @param {THREE.Object3D} opts.bookRoot 书根容器
 * @param {THREE.Object3D} opts.leftPageSurface 左页内表面容器
 * @param {THREE.Object3D} opts.rightPageSurface 右页内表面容器
 * @param {THREE.Object3D} [opts.spineCenterGroup] 中央 V-Fold 组
 * @param {THREE.Object3D} [opts.fxRoot] 特效根容器（用于检测跨页行驶火车）
 * @param {number} opts.bookAngleDeg 当前立体书开合角
 * @param {number} opts.bookHalfW 单页宽
 * @param {number} opts.bookDepth 书深
 * @param {THREE.Camera} [opts.camera] 可选相机（用于判断画面可见性）
 * @param {string} [opts.label] 当前测试工况标签
 * @param {number} [opts.backTol=0.05] 书背穿透容差
 * @param {number} [opts.overflowTol=0.08] 书页外边缘溢出容差
 * @param {number} [opts.overlapTol=0.14] 实体互穿最小穿透深度容差
 * @param {boolean} [opts.checkSolidOverlap=true] 是否检测实体间互穿
 * @returns {Array<object>} 检出的穿模问题列表
 */
export function scanClippingFrame(opts) {
  const {
    bookRoot,
    leftPageSurface,
    rightPageSurface,
    spineCenterGroup,
    fxRoot,
    bookAngleDeg,
    bookHalfW,
    bookDepth,
    camera = null,
    label = `angle=${bookAngleDeg}`,
    backTol = 0.05,
    overflowTol = 0.08,
    overlapTol = 0.14,
    checkSolidOverlap = true,
  } = opts;

  bookRoot.updateMatrixWorld(true);
  if (fxRoot) fxRoot.updateMatrixWorld(true);

  const invLeft = leftPageSurface.matrixWorld.clone().invert();
  const invRight = rightPageSurface.matrixWorld.clone().invert();
  const findings = [];

  // 记录某组最严重的书背/溢出穿模，避免同一 Mesh 报几十条重复项
  const pushWorst = (map, key, entry) => {
    const prev = map.get(key);
    if (!prev || entry.depth > prev.depth) map.set(key, entry);
  };

  const backIssues = new Map();
  const overflowIssues = new Map();

  // 1. 0° 合拢防泄漏检测：所有书内内容必须不可见
  if (bookAngleDeg <= 5) {
    const rootsToCheck = [
      { tag: 'left-content', node: leftPageSurface },
      { tag: 'right-content', node: rightPageSurface },
      { tag: 'spine-content', node: spineCenterGroup },
    ];
    for (const r of rootsToCheck) {
      if (!r.node) continue;
      r.node.traverse((child) => {
        if (!child.isMesh || isIgnored(child)) return;
        if (isEffectivelyVisible(child)) {
          const wp = new THREE.Vector3();
          child.getWorldPosition(wp);
          findings.push({
            kind: 'closed-leak',
            label,
            subject: child.name || r.tag,
            target: 'closed-cover',
            depth: 1.0,
            worldPos: [wp.x, wp.y, wp.z],
            ...projectVisibility(wp, camera),
            message: `0° 合拢态下仍存在可见内部网格 ${child.name || r.tag}`,
          });
        }
      });
    }
    return findings;
  }

  // 2. 书壳背面穿出 & 书页外边缘溢出检测
  const inspectSurface = (surface, side) => {
    const invSelf = side === 'left' ? invLeft : invRight;
    surface.traverse((child) => {
      if (!child.isMesh || !isEffectivelyVisible(child) || isIgnored(child)) return;
      const entityName = findEntityName(child) || `${side}-mesh`;
      const verts = sampleWorldVertices(child, 48);
      for (const wp of verts) {
        const local = wp.clone().applyMatrix4(invSelf);
        // 穿出书页内表面下方（即从书壳背面捅出！）
        if (local.y < -backTol) {
          const depth = -local.y;
          const vis = projectVisibility(wp, camera);
          pushWorst(backIssues, `${side}:${entityName}`, {
            kind: 'book-back',
            label,
            subject: entityName,
            target: `${side}-book-back`,
            depth,
            worldPos: [wp.x, wp.y, wp.z],
            ...vis,
            message: `${entityName} 穿出${side === 'left' ? '左' : '右'}书页背面 depth=${depth.toFixed(3)}`,
          });
        }
        // 越过书页外框边界（仅在展开态或接近平铺时检查外边；中缝一侧检查是否越过 X=0）
        if (bookAngleDeg >= 165) {
          const overX = Math.abs(local.x) - (bookHalfW + overflowTol);
          const overZ = Math.abs(local.z) - (bookDepth * 0.5 + overflowTol);
          const over = Math.max(overX, overZ);
          if (over > 0) {
            const vis = projectVisibility(wp, camera);
            pushWorst(overflowIssues, `${side}:${entityName}`, {
              kind: 'page-overflow',
              label,
              subject: entityName,
              target: `${side}-page-edge`,
              depth: over,
              worldPos: [wp.x, wp.y, wp.z],
              ...vis,
              message: `${entityName} 溢出${side === 'left' ? '左' : '右'}书页边缘 over=${over.toFixed(3)}`,
            });
          }
        } else {
          // 翻书过程中左页构件不能越过 X > +0.18，右页构件不能越过 X < -0.18（否则穿过另一页！）
          const cross = side === 'left' ? local.x - 0.18 : -0.18 - local.x;
          if (cross > overflowTol) {
            const vis = projectVisibility(wp, camera);
            pushWorst(backIssues, `${side}-cross:${entityName}`, {
              kind: 'vfold-clip',
              label,
              subject: entityName,
              target: `${side === 'left' ? 'right' : 'left'}-page-plane`,
              depth: cross,
              worldPos: [wp.x, wp.y, wp.z],
              ...vis,
              message: `${entityName} 翻书时越过书脊中缝 cross=${cross.toFixed(3)}`,
            });
          }
        }
      }
    });
  };

  inspectSurface(leftPageSurface, 'left');
  inspectSurface(rightPageSurface, 'right');

  // 3. 中央 V-Fold 圣诞树穿左右书页检测
  if (spineCenterGroup && bookAngleDeg >= 25) {
    spineCenterGroup.traverse((child) => {
      if (!child.isMesh || !isEffectivelyVisible(child) || isIgnored(child)) return;
      const entityName = findEntityName(child) || 'vfold-tree';
      const verts = sampleWorldVertices(child, 36);
      for (const wp of verts) {
        const lPt = wp.clone().applyMatrix4(invLeft);
        const rPt = wp.clone().applyMatrix4(invRight);
        // 仅检查可能越过书背的明显穿透（允许靠近树根折痕 0.12 缓冲）
        if (lPt.x < -0.12 && lPt.y < -0.14) {
          const depth = -lPt.y;
          pushWorst(backIssues, `vfold-l:${entityName}`, {
            kind: 'vfold-clip',
            label,
            subject: entityName,
            target: 'left-page-back',
            depth,
            worldPos: [wp.x, wp.y, wp.z],
            ...projectVisibility(wp, camera),
            message: `${entityName} 穿入左书页背面 depth=${depth.toFixed(3)}`,
          });
        }
        if (rPt.x > 0.12 && rPt.y < -0.14) {
          const depth = -rPt.y;
          pushWorst(backIssues, `vfold-r:${entityName}`, {
            kind: 'vfold-clip',
            label,
            subject: entityName,
            target: 'right-page-back',
            depth,
            worldPos: [wp.x, wp.y, wp.z],
            ...projectVisibility(wp, camera),
            message: `${entityName} 穿入右书页背面 depth=${depth.toFixed(3)}`,
          });
        }
      }
    });
  }

  for (const v of backIssues.values()) findings.push(v);
  for (const v of overflowIssues.values()) findings.push(v);

  // 4. 语义实体两两可见互穿检测（通过 userData.clipEntity 收集）
  if (checkSolidOverlap && bookAngleDeg >= 165) {
    const entities = [];
    const seen = new Set();
    const collect = (root) => {
      if (!root) return;
      root.traverse((obj) => {
        if (!obj.userData || !obj.userData.clipEntity) return;
        if (seen.has(obj) || !isEffectivelyVisible(obj) || isIgnored(obj)) return;
        seen.add(obj);
        const box = computeEntityWorldBox(obj, Number(obj.userData.clipShrink ?? 0.05));
        if (!box) return;
        entities.push({
          name: obj.userData.clipEntity,
          category: obj.userData.clipCategory || 'solid',
          allowWith: obj.userData.clipAllowWith || [],
          box,
        });
      });
    };
    collect(leftPageSurface);
    collect(rightPageSurface);
    collect(spineCenterGroup);
    collect(fxRoot);

    for (let i = 0; i < entities.length; i++) {
      for (let j = i + 1; j < entities.length; j++) {
        const A = entities[i];
        const B = entities[j];
        if (shouldSkipPair(A, B)) continue;
        const hit = intersectBoxDepth(A.box, B.box);
        if (!hit || hit.depth < overlapTol) continue;
        const vis = projectVisibility(hit.center, camera);
        findings.push({
          kind: 'solid-overlap',
          label,
          subject: A.name,
          target: B.name,
          depth: hit.depth,
          overlap: hit.overlap.map((n) => Number(n.toFixed(3))),
          worldPos: [hit.center.x, hit.center.y, hit.center.z],
          ...vis,
          message: `实体穿模 ${A.name} <-> ${B.name} depth=${hit.depth.toFixed(3)}`,
        });
      }
    }
  }

  return findings;
}

/** 向上查找最近的 userData.clipEntity 名称 */
function findEntityName(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData && cur.userData.clipEntity) return cur.userData.clipEntity;
    cur = cur.parent;
  }
  return null;
}

/** 判断两个实体是否允许正常相邻/同组贴合（例如同属火车前后节车厢、屋顶与本屋墙体、广场两半圆） */
function shouldSkipPair(a, b) {
  if (a.name === b.name) return true;
  if (a.allowWith.includes(b.name) || b.allowWith.includes(a.name)) return true;
  if (a.allowWith.includes(b.category) || b.allowWith.includes(a.category)) return true;
  // 同一列小火车相邻车厢允许挂钩贴近
  if (a.category === 'train' && b.category === 'train') return true;
  // 森林里边缘松树允许枝叶轻微交叠，只抓与其他建筑的穿模
  if (a.category === 'pine' && b.category === 'pine') return true;
  // 广场左右半圆紧贴无缝拼接
  if (a.category === 'plaza' && b.category === 'plaza') return true;
  return false;
}

/**
 * 浏览器运行时可视化叠加器：把检出的穿模点用红色发光球体直接标记在 3D 场景中。
 * 默认不创建任何物体；仅在 ?clipping=1 或调用 window.__clippingKit.highlight() 时激活。
 */
export function createClippingVisualizer(scene) {
  const group = new THREE.Group();
  group.name = 'clipping-debug-markers';
  group.userData.clipIgnore = true;
  scene.add(group);

  const markerGeo = new THREE.SphereGeometry(0.22, 12, 12);
  const markerMat = new THREE.MeshBasicMaterial({
    color: 0xff2b2b,
    transparent: true,
    opacity: 0.82,
    depthTest: false,
  });

  return {
    show(findings) {
      this.clear();
      for (const f of findings) {
        const m = new THREE.Mesh(markerGeo, markerMat);
        m.position.set(f.worldPos[0], f.worldPos[1], f.worldPos[2]);
        m.renderOrder = 999;
        group.add(m);
      }
    },
    clear() {
      while (group.children.length > 0) {
        group.remove(group.children[0]);
      }
    },
  };
}
