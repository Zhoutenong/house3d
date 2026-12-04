// plan.js —— 默认户型（由户型图 1:1 量取）
// 坐标系：X 向东（户型图向右），Z 向南（户型图向下），单位米；原点 = 户型图外轮廓左上角。
// 户型图像素 → 米：13.87 mm/px（由图上标注的净尺寸链 2842/2491/3074… 与各房间面积标注交叉校验得到）。
const S = 0.01387;
const PX0 = 231;
const PY0 = 185;
const X = (px) => Math.round((px - PX0) * S * 1000) / 1000;
const Z = (py) => Math.round((py - PY0) * S * 1000) / 1000;
const R = (v) => Math.round(v * 1000) / 1000;

/** 墙体：a→b 为中心线（像素坐标），t 厚度，ca/cb 为 A/B 两侧墙漆 id（A = 沿走向的左侧，即 nA=(-dz,dx)） */
function W(id, a, b, t, ca = 'white', cb = 'white') {
  return { id, x1: X(a[0]), z1: Z(a[1]), x2: X(b[0]), z2: Z(b[1]), t, ca, cb };
}
/** 洞口：u = 洞口中心到墙起点的距离（米） */
function O(id, wall, px, py, w, extra = {}) {
  const wallDef = WALLS.find((w) => w.id === wall);
  const dx = wallDef.x2 - wallDef.x1;
  const dz = wallDef.z2 - wallDef.z1;
  const len = Math.hypot(dx, dz);
  const u = ((X(px) - wallDef.x1) * dx + (Z(py) - wallDef.z1) * dz) / len;
  return { id, wall, u: R(u), w, ...extra };
}

const WALLS = [
  // —— 外墙（240 厚）——
  W('top', [291.5, 193.5], [931.5, 193.5], 0.24, 'white', 'facade'),
  W('left', [240, 422.5], [240, 885.5], 0.24, 'facade', 'sage'),
  W('v2', [291.5, 193.5], [291.5, 422.5], 0.24, 'facade', 'mist'),
  W('h3a', [240, 422.5], [291.5, 422.5], 0.24, 'white', 'mist'),
  W('v6', [931.5, 193.5], [931.5, 378.5], 0.24, 'white', 'facade'),
  W('h4', [931.5, 378.5], [1092.5, 378.5], 0.24, 'white', 'facade'),
  W('v8', [1092.5, 378.5], [1092.5, 653.5], 0.24, 'white', 'facade'),
  W('h7', [1092.5, 653.5], [1199, 653.5], 0.24, 'white', 'facade'),
  W('v9', [1199, 653.5], [1199, 885.5], 0.24, 'blush', 'facade'),
  W('bottom', [240, 885.5], [1199, 885.5], 0.24, 'facade', 'white'),
  // —— 内墙（120 厚；h5a 为衣帽间门洞处加厚段）——
  W('h3b', [291.5, 427.5], [509.5, 427.5], 0.12, 'white', 'mist'),
  W('v3', [395.5, 422.5], [395.5, 638.5], 0.12),
  W('h9', [240, 638.5], [395.5, 638.5], 0.12),
  W('v4', [509.5, 193.5], [509.5, 885.5], 0.12),
  W('v5', [697.5, 193.5], [697.5, 341.5], 0.12),
  W('h2', [509.5, 341.5], [931.5, 341.5], 0.12),
  W('v7', [951.5, 490], [951.5, 885.5], 0.12),
  W('h5a', [951.5, 490], [1036, 490], 0.3),
  W('h5b', [1036, 496.5], [1092.5, 496.5], 0.12),
  W('h6', [951.5, 610], [1092.5, 610], 0.12),
];

const OPENINGS = [
  // 窗
  O('win-bedC', 'top', 411.5, 193.5, 1.37, { kind: 'window', sill: 0.9, h: 1.4 }),
  O('win-bathB', 'top', 620.5, 193.5, 0.76, { kind: 'window', sill: 1.4, h: 0.7 }),
  O('win-kitchen', 'top', 811, 193.5, 1.28, { kind: 'window', sill: 1.05, h: 1.25 }),
  O('win-bathA', 'left', 240, 465.5, 0.76, { kind: 'window', sill: 1.4, h: 0.7 }),
  O('win-bedB', 'bottom', 361.5, 885.5, 1.96, { kind: 'window', sill: 0.9, h: 1.4 }),
  O('win-living', 'bottom', 767, 885.5, 4.05, { kind: 'window', sill: 0.45, h: 1.95 }),
  O('win-bedA', 'bottom', 1055, 885.5, 1.75, { kind: 'window', sill: 0.9, h: 1.4 }),
  // 门
  O('door-bedC', 'v4', 509.5, 381.5, 0.78, { kind: 'door', h: 2.1, swing: 1, hinge: 'end' }),
  O('door-corridor', 'v4', 509.5, 594, 0.78, { kind: 'door', h: 2.1, swing: 1, hinge: 'end' }),
  O('door-bathA', 'v3', 395.5, 535, 0.78, { kind: 'door', h: 2.1, swing: 1, hinge: 'start' }),
  O('door-bathB', 'h2', 610, 341.5, 0.78, { kind: 'door', h: 2.1, swing: -1, hinge: 'end' }),
  O('door-entrance', 'h4', 1034.5, 378.5, 0.78, { kind: 'door', h: 2.1, swing: 1, hinge: 'end', entry: true }),
  O('door-bedA', 'v7', 951.5, 825.5, 0.78, { kind: 'door', h: 2.1, swing: -1, hinge: 'end' }),
  O('door-cloak', 'h5a', 1000.5, 490, 0.72, { kind: 'double', h: 2.1, swing: 1 }),
  O('sliding-kitchen', 'h2', 815, 341.5, 3.0, { kind: 'sliding', h: 2.2 }),
];

/** 房间：poly 为墙中心线围成的多边形（像素坐标），floor 为地板材质 id */
function room(id, name, pts, floor, labelPx) {
  return {
    id,
    name,
    poly: pts.map((p) => [X(p[0]), Z(p[1])]),
    floor,
    label: labelPx ? [X(labelPx[0]), Z(labelPx[1])] : null,
  };
}
const ROOMS = [
  room('bedC', '卧室C', [[291.5, 193.5], [509.5, 193.5], [509.5, 427.5], [291.5, 427.5]], 'oak-natural', [395, 290]),
  room('bathB', '卫生间B', [[509.5, 193.5], [697.5, 193.5], [697.5, 341.5], [509.5, 341.5]], 'slab-grey', [580, 262]),
  room('kitchen', '厨房', [[697.5, 193.5], [931.5, 193.5], [931.5, 341.5], [697.5, 341.5]], 'slab-grey', [845, 262]),
  room(
    'living',
    '客厅',
    [
      [509.5, 341.5],
      [931.5, 341.5],
      [931.5, 378.5],
      [1092.5, 378.5],
      [1092.5, 496.5],
      [951.5, 496.5],
      [951.5, 885.5],
      [509.5, 885.5],
    ],
    'slab-sand',
    [700, 620]
  ),
  room('bathA', '卫生间A', [[240, 422.5], [395.5, 422.5], [395.5, 638.5], [240, 638.5]], 'slab-grey', [320, 520]),
  room(
    'bedB',
    '卧室B',
    [
      [240, 638.5],
      [395.5, 638.5],
      [395.5, 427.5],
      [509.5, 427.5],
      [509.5, 885.5],
      [240, 885.5],
    ],
    'oak-natural',
    [430, 740]
  ),
  room('cloak', '衣帽间', [[951.5, 496.5], [1092.5, 496.5], [1092.5, 610], [951.5, 610]], 'oak-natural', [1022, 553]),
  room(
    'bedA',
    '卧室A',
    [
      [951.5, 610],
      [1092.5, 610],
      [1092.5, 653.5],
      [1199, 653.5],
      [1199, 885.5],
      [951.5, 885.5],
    ],
    'oak-natural',
    [1040, 690]
  ),
];

/** 家具：rot 为绕 Y 轴的角度（度），0 = 正面朝南(+Z)，90 = 朝东，180 = 朝北，270 = 朝西 */
function I(id, type, x, z, rot = 0, extra = {}) {
  return { id, type, x: R(x), z: R(z), rot, y: 0, ...extra };
}
const ITEMS = [
  // 卧室C
  I('i-bedC', 'bed-double', 1.977, 1.17, 90),
  I('i-artC', 'wall-art', 0.977, 1.17, 90),
  // 卧室B
  I('i-bedB', 'bed-double', 1.27, 8.079, 90),
  I('i-artB', 'wall-art', 0.27, 8.079, 90),
  I('i-plantB', 'plant-large', 3.606, 9.279, 0),
  // 卧室A
  I('i-bedA', 'bed-double', 12.281, 8.532, 270),
  I('i-artA', 'wall-art', 13.281, 8.532, 270),
  I('i-plantA', 'plant-large', 12.95, 6.97, 0),
  // 卫生间
  I('i-toiletA', 'toilet', 1.165, 5.857, 180),
  I('i-toiletB', 'toilet', 6.039, 0.798, 270),
  // 厨房
  I('i-stove', 'stove-unit', 6.844, 0.696, 90),
  I('i-counter1', 'counter-1', 6.844, 1.596, 90),
  I('i-hood', 'range-hood', 6.794, 0.696, 90),
  I('i-sink', 'counter-sink', 7.998, 0.546, 0),
  I('i-fridge', 'fridge', 9.248, 0.596, 0),
  // 客厅
  I('i-sofa', 'sofa-l', 8.654, 5.862, 0),
  I('i-rug', 'rug-rect', 8.377, 7.33, 0),
  I('i-coffee', 'coffee-table', 8.446, 6.451, 0),
  I('i-arm1', 'armchair', 8.1, 8.114, 180),
  I('i-arm2', 'armchair', 8.95, 8.114, 180),
  I('i-side1', 'side-table', 7.08, 4.55, 0),
  I('i-side1p', 'plant-small', 7.08, 4.55, 0, { y: 0.55 }),
  I('i-side2', 'side-table', 9.66, 8.02, 0),
  I('i-side2l', 'table-lamp', 9.66, 8.02, 0, { y: 0.55 }),
  I('i-flamp', 'floor-lamp', 9.72, 8.8, 0),
  I('i-plantL', 'plant-large', 11.5, 3.95, 0),
  I('i-artW', 'wall-art', 3.946, 7.9, 90),
  I('i-artN', 'wall-art', 5.26, 2.253, 0),
  // 衣帽间
  I('i-wardrobe', 'wardrobe', 10.971, 5.529, 180),
];

export const WALL_HEIGHT = 2.8;

export function defaultPlan() {
  return {
    version: 1,
    meta: { name: '三室两厅两卫', wallHeight: WALL_HEIGHT, seq: 1000 },
    walls: JSON.parse(JSON.stringify(WALLS)),
    openings: JSON.parse(JSON.stringify(OPENINGS)),
    rooms: JSON.parse(JSON.stringify(ROOMS)),
    items: JSON.parse(JSON.stringify(ITEMS)),
  };
}

/** 户型外轮廓包围盒（米） */
export function planBounds(plan) {
  let x0 = Infinity;
  let z0 = Infinity;
  let x1 = -Infinity;
  let z1 = -Infinity;
  for (const w of plan.walls) {
    for (const [x, z] of [
      [w.x1, w.z1],
      [w.x2, w.z2],
    ]) {
      x0 = Math.min(x0, x);
      z0 = Math.min(z0, z);
      x1 = Math.max(x1, x);
      z1 = Math.max(z1, z);
    }
  }
  for (const r of plan.rooms) {
    for (const [x, z] of r.poly) {
      x0 = Math.min(x0, x);
      z0 = Math.min(z0, z);
      x1 = Math.max(x1, x);
      z1 = Math.max(z1, z);
    }
  }
  if (!isFinite(x0)) return { x0: 0, z0: 0, x1: 10, z1: 10, w: 10, d: 10, cx: 5, cz: 5 };
  return { x0, z0, x1, z1, w: x1 - x0, d: z1 - z0, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
}

export function nextId(plan, prefix) {
  plan.meta.seq = (plan.meta.seq || 1000) + 1;
  return `${prefix}${plan.meta.seq}`;
}
