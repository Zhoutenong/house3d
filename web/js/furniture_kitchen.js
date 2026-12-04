// furniture_kitchen.js —— 程序化家具模型库【厨房 + 卫生间】
// 约定：原点 = 占地矩形中心、地面 y=0；宽沿 X、进深沿 Z；正面（柜门/使用者面对的一面）朝 +Z，靠墙背面在 -Z。
//       单位 = 米。所有几何体都由代码生成（无外部模型/贴图），每件家具用 Builder 按材质合并成少量 Mesh。
import * as THREE from './lib/three.js';
import { Builder, rbox, box, cyl, sph, lathe, tube, torus, extrude, capsule, xf } from './lib/geo.js';
import { M } from './lib/materials.js';

const PI = Math.PI;
const _col = new THREE.Color();

/* ============================== 小工具 ============================== */

/** 颜色明度缩放（k<1 变暗、k>1 提亮）→ CSS 颜色字符串 */
const shade = (c, k) => '#' + _col.set(c).multiplyScalar(k).getHexString();
/** 两个颜色按比例混合 → CSS 颜色字符串 */
const mix = (a, b, t) => '#' + _col.set(a).lerp(new THREE.Color(b), t).getHexString();
/** 是否浅色（决定面板用烤漆还是拉丝金属） */
const isPale = (c) => {
  const h = {};
  _col.set(c).getHSL(h, THREE.SRGBColorSpace);
  return h.l > 0.86 && h.s < 0.3;
};

/**
 * 圆角矩形截面点（俯视逆时针：+X → -Z → -X → +Z），每个圆角 n 段；前后圆角半径可不同。
 * 直边两端各补一个贴边点，让平面保持平直、只有圆角处法线过渡。
 * @returns {Array<[number, number]>} [x, z] 列表
 */
function rrRing(w, d, rF, rB = rF, n = 3, zc = 0, xc = 0) {
  const hw = w / 2;
  const hd = d / 2;
  rF = Math.max(0.0005, Math.min(rF, hw, hd));
  rB = Math.max(0.0005, Math.min(rB, hw, hd));
  const corners = [
    [hw - rB, -(hd - rB), rB, 0], // 右后
    [-(hw - rB), -(hd - rB), rB, PI / 2], // 左后
    [-(hw - rF), hd - rF, rF, PI], // 左前
    [hw - rF, hd - rF, rF, PI * 1.5], // 右前
  ];
  const arcs = corners.map(([cx, cz, r, a0]) => {
    const a = [];
    for (let i = 0; i <= n; i++) {
      const t = a0 + ((i / n) * PI) / 2;
      a.push([xc + cx + r * Math.cos(t), zc + cz - r * Math.sin(t)]);
    }
    return a;
  });
  const pts = [];
  for (let k = 0; k < 4; k++) {
    const a = arcs[k];
    const nx = arcs[(k + 1) % 4];
    for (const p of a) pts.push(p);
    const p = a[n];
    const q = nx[0];
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (L > 1e-6) {
      const e = Math.min(0.004, L / 3);
      const ux = (q[0] - p[0]) / L;
      const uz = (q[1] - p[1]) / L;
      pts.push([p[0] + ux * e, p[1] + uz * e], [q[0] - ux * e, q[1] - uz * e]);
    } else {
      pts.push([p[0], p[1]], [p[0], p[1]]);
    }
  }
  return pts;
}

/** 蛋形截面（马桶盆体）：前窄后宽，俯视逆时针（+Z → +X → -Z → -X） */
function eggRing(wBack, wFront, d, n = 28, zc = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * PI * 2;
    const s = Math.sin(t);
    const c = Math.cos(t);
    const hw = wFront / 2 + ((wBack - wFront) / 2) * ((1 - c) / 2);
    pts.push([hw * Math.sign(s) * Math.pow(Math.abs(s), 0.85), zc + (d / 2) * c]);
  }
  return pts;
}

/**
 * 截面放样：rings = [[ [x,y,z], ... ], ...]（相邻截面点数相同、俯视逆时针排列 → 外表面朝外）。
 * 沿截面序列连续蒙皮（平滑法线）；首尾封口与蒙皮朝向一致：
 * 自下而上建实体 → 首端朝下、末端朝上；翻过缸沿再往下建内腔 → 末端封口自然朝上。
 */
function loft(rings, { capStart = true, capEnd = true } = {}) {
  const m = rings[0].length;
  const pos = [];
  const idx = [];
  for (const r of rings) for (const p of r) pos.push(p[0], p[1], p[2]);
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < m; j++) {
      const a = i * m + j;
      const b = i * m + ((j + 1) % m);
      const c = (i + 1) * m + ((j + 1) % m);
      const d = (i + 1) * m + j;
      idx.push(a, b, d, b, c, d);
    }
  }
  const cap = (ringIndex, reverse) => {
    const base = ringIndex * m;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (let j = 0; j < m; j++) {
      cx += pos[(base + j) * 3];
      cy += pos[(base + j) * 3 + 1];
      cz += pos[(base + j) * 3 + 2];
    }
    const ci = pos.length / 3;
    pos.push(cx / m, cy / m, cz / m);
    for (let j = 0; j < m; j++) {
      const a = base + j;
      const b = base + ((j + 1) % m);
      if (reverse) idx.push(ci, b, a);
      else idx.push(ci, a, b);
    }
  };
  if (capStart) cap(0, true);
  if (capEnd) cap(rings.length - 1, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * 水平截面放样的便捷写法：secs = [{ y, w, d, r | rf,rb, zc, xc, n } | { y, pts:[[x,z]…] }, ...]
 */
function loftSec(secs, opts) {
  return loft(
    secs.map((s) => {
      const ring = s.pts || rrRing(s.w, s.d, s.rf ?? s.r ?? 0.01, s.rb ?? s.r ?? 0.01, s.n ?? 3, s.zc ?? 0, s.xc ?? 0);
      return ring.map(([x, z]) => [x, s.y, z]);
    }),
    opts,
  );
}

/** 按位置焊接并重算平滑法线（让 extrude 出来的布料/软体件边角柔和） */
function smooth(geom, tol = 2e-4) {
  const g = geom.index ? geom.toNonIndexed() : geom;
  const p = g.attributes.position;
  const n = p.count;
  const key = (i) => `${Math.round(p.getX(i) / tol)}_${Math.round(p.getY(i) / tol)}_${Math.round(p.getZ(i) / tol)}`;
  const acc = new Map();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1);
    c.fromBufferAttribute(p, i + 2);
    e1.subVectors(b, a);
    e2.subVectors(c, a);
    e1.cross(e2); // 面积加权的面法线
    for (let k = 0; k < 3; k++) {
      const kk = key(i + k);
      let v = acc.get(kk);
      if (!v) {
        v = [0, 0, 0];
        acc.set(kk, v);
      }
      v[0] += e1.x;
      v[1] += e1.y;
      v[2] += e1.z;
    }
  }
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = acc.get(key(i));
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    out[i * 3] = v[0] / l;
    out[i * 3 + 1] = v[1] / l;
    out[i * 3 + 2] = v[2] / l;
  }
  g.setAttribute('normal', new THREE.BufferAttribute(out, 3));
  return g;
}

/**
 * 水平圆角板（可带孔）：外形 w×d（X×Z），厚 h，底面在 y0；bevel = 上下边倒角。
 * holes = [[宽, 深, 圆角, 中心z], ...]
 */
function slab(w, d, h, { r = 0.01, bevel = 0.004, y0 = 0, zc = 0, holes = null, n = 3 } = {}) {
  const bv = Math.max(0, Math.min(bevel, h / 2 - 1e-4));
  const P = (rw, rd, rr, zz, inset) =>
    rrRing(rw - 2 * inset, rd - 2 * inset, Math.max(0.0005, rr - inset), Math.max(0.0005, rr - inset), n, zz).map(([x, z]) => [x, -z]);
  const g = extrude(
    P(w, d, r, zc, bv),
    h - 2 * bv,
    bv,
    holes ? holes.map(([hw, hd, hr, hz]) => P(hw, hd, hr, hz, 0)) : null,
  );
  g.rotateX(-PI / 2); // 挤出方向 +Z → +Y
  g.translate(0, y0 + bv, 0);
  return g;
}

/* ============================== 通用部件 ============================== */

/** 细金属条拉手（贴在 z 面上）：vertical=true 竖装、否则横装；proj = 拉手总投影（不得超出占地） */
function barHandle(b, mat, x, y, z, len, vertical = false, proj = 0.016, r = 0.0045) {
  const off = proj - r;
  const bar = capsule(r, len - 2 * r, 3, 8);
  if (vertical) xf(bar, x, y, z + off);
  else xf(bar, x, y, z + off, 0, 0, PI / 2);
  b.add(bar, mat);
  for (const s of [-1, 1]) {
    const k = s * (len / 2 - Math.min(0.03, len * 0.2));
    b.add(xf(cyl(r * 0.85, r * 0.85, off + 0.002, 8), vertical ? x : x + k, vertical ? y + k : y, z + off / 2, PI / 2), mat);
  }
}

/** 圆钮 */
function knob(b, mat, x, y, z, r = 0.011) {
  b.add(xf(cyl(r, r * 0.8, 0.008, 14), x, y, z + 0.012, PI / 2), mat);
  b.add(xf(cyl(r * 0.45, r * 0.45, 0.01, 8), x, y, z + 0.005, PI / 2), mat);
}

/**
 * 搭在横杆上的毛巾：杆心 (x,y,z)，沿 axis 方向宽 len；front/back = 前/后片下垂长度。
 * axis='x' 时前片朝 +Z，axis='z' 时前片朝 +X。
 */
function drapedTowel(b, mat, { x, y, z, r = 0.008, len = 0.2, front = 0.3, back = 0.26, t = 0.012, drift = 0.003, axis = 'x' }) {
  const R = r + t / 2 + 0.001;
  const Ri = Math.max(0.001, r - t / 2 + 0.001);
  const n = 6;
  const pts = [];
  pts.push([-R - drift, -back], [-R, -back * 0.45]);
  for (let i = 0; i <= n; i++) {
    const a = PI - (i / n) * PI;
    pts.push([R * Math.cos(a), R * Math.sin(a)]);
  }
  pts.push([R, -front * 0.45], [R + drift, -front]);
  pts.push([R + drift - t, -front], [Ri, -front * 0.45]);
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * PI;
    pts.push([Ri * Math.cos(a), Ri * Math.sin(a)]);
  }
  pts.push([-Ri, -back * 0.45], [-R - drift + t, -back]);
  const g = extrude(pts, len - 0.004, 0.002);
  g.translate(0, 0, -(len - 0.004) / 2);
  smooth(g);
  if (axis === 'x') xf(g, x, y, z, 0, -PI / 2, 0);
  else xf(g, x, y, z);
  b.add(g, mat);
}

/** 鹅颈水龙头：底座在 (x, y, z)，出水嘴朝 +Z 伸出 reach */
function gooseneckFaucet(b, mat, x, y, z, { hgt = 0.27, reach = 0.15, r = 0.011 } = {}) {
  const p = (dy, dz) => [x, y + dy, z + dz];
  b.all(
    [
      xf(cyl(0.024, 0.027, 0.012, 16), x, y + 0.006, z),
      xf(cyl(0.016, 0.017, 0.075, 12), x, y + 0.0495, z),
      tube([p(0.08, 0), p(0.19, 0), p(hgt - 0.012, 0.018), p(hgt, reach * 0.55), p(hgt - 0.035, reach * 0.95), p(hgt - 0.075, reach)], r, 26, 8),
      xf(cyl(r + 0.002, r + 0.002, 0.016, 10), x, y + hgt - 0.083, z + reach),
      xf(cyl(0.011, 0.011, 0.03, 10), x + 0.03, y + 0.045, z, 0, 0, PI / 2),
      xf(capsule(0.005, 0.055, 3, 8), x + 0.047, y + 0.078, z),
    ],
    mat,
  );
}

/** 洗手液瓶（陶瓷瓶身 + 金属压泵） */
function soapBottle(b, x, y, z, bodyMat, pumpMat) {
  b.add(
    xf(
      lathe(
        [
          [0.001, 0],
          [0.026, 0],
          [0.031, 0.012],
          [0.031, 0.085],
          [0.024, 0.105],
          [0.012, 0.112],
          [0.012, 0.118],
          [0.001, 0.118],
        ],
        14,
      ),
      x,
      y,
      z,
    ),
    bodyMat,
  );
  b.add(xf(cyl(0.009, 0.009, 0.024, 10), x, y + 0.129, z), pumpMat);
  b.add(xf(rbox(0.012, 0.008, 0.05, 0.003, 1), x, y + 0.143, z + 0.016), pumpMat);
}

/* ============================== 厨房 ============================== */

const KICK_H = 0.1; // 踢脚高
const TOP_T = 0.04; // 台面厚
const DOOR_T = 0.018; // 门板厚
const GAP = 0.005; // 门板缝
const STONE = '#ebe7df'; // 台面石色

/**
 * 厨房地柜通用结构：踢脚（内缩、偏深）+ 柜体 + 深色缝衬 + 门板/抽屉面板 + 拉手。
 * cols: [{ w, kind:'door'|'drawers', hinge:'L'|'R', drawers:[权重…] }]
 * open=true 时柜体不封顶（给水槽留出下沉空间）。
 */
function baseCabinet(b, { w, d, h, color, cols, handleMat, zFront = d / 2 - 0.02, open = false }) {
  const body = M.satin(color);
  const yT = h - TOP_T;
  const zB = -d / 2;
  const zC = zFront - DOOR_T;
  const hh = yT - KICK_H;
  const ym = (KICK_H + yT) / 2;
  const zK = zC - 0.05;
  b.add(xf(rbox(w - 0.006, KICK_H, zK - zB, 0.004, 1), 0, KICK_H / 2, (zB + zK) / 2), M.matte(shade(color, 0.5)));
  if (open) {
    const t = 0.018;
    b.add(xf(rbox(t, hh, zC - zB, 0.004, 1), -w / 2 + t / 2, ym, (zB + zC) / 2), body);
    b.add(xf(rbox(t, hh, zC - zB, 0.004, 1), w / 2 - t / 2, ym, (zB + zC) / 2), body);
    b.add(xf(rbox(w - 2 * t, hh, t, 0.004, 1), 0, ym, zB + t / 2), body);
  } else {
    b.add(xf(rbox(w, hh, zC - zB, 0.006, 1), 0, ym, (zB + zC) / 2), body);
  }
  b.add(xf(box(w - 0.03, hh - 0.02, 0.004), 0, ym, zC + 0.002), M.matte('#2c2f33'));
  const y0 = KICK_H + 0.004;
  const y1 = yT - 0.004;
  let x = -w / 2;
  for (const c of cols) {
    const x0 = x + GAP / 2;
    const x1 = x + c.w - GAP / 2;
    const xm = (x0 + x1) / 2;
    const cw = x1 - x0;
    if (c.kind === 'door') {
      b.add(xf(rbox(cw, y1 - y0, DOOR_T, 0.006, 1), xm, (y0 + y1) / 2, zC + DOOR_T / 2), body);
      barHandle(b, handleMat, c.hinge === 'L' ? x1 - 0.045 : x0 + 0.045, y1 - 0.2, zFront, 0.2, true);
    } else {
      const sum = c.drawers.reduce((s, v) => s + v, 0);
      let yy = y1;
      for (const wgt of c.drawers) {
        const hgt = (wgt / sum) * (y1 - y0);
        const ya = yy - hgt + GAP / 2;
        const yb = yy - GAP / 2;
        b.add(xf(rbox(cw, yb - ya, DOOR_T, 0.006, 1), xm, (ya + yb) / 2, zC + DOOR_T / 2), body);
        barHandle(b, handleMat, xm, (ya + yb) / 2, zFront, Math.min(0.2, cw * 0.5), false);
        yy -= hgt;
      }
    }
    x += c.w;
  }
}

/** 灶头：不锈钢底盘 + 铸铁炉头 + 铜火盖 + 十字锅架 */
function burner(b, cx, y, cz, steel, iron, brass) {
  b.add(xf(cyl(0.062, 0.066, 0.004, 20), cx, y + 0.002, cz), steel);
  b.add(xf(cyl(0.042, 0.046, 0.008, 18), cx, y + 0.008, cz), iron);
  b.add(xf(cyl(0.032, 0.036, 0.004, 16), cx, y + 0.014, cz), brass);
  b.add(xf(cyl(0.036, 0.03, 0.003, 16), cx, y + 0.0175, cz), iron);
  b.add(xf(torus(0.086, 0.005, 6, 24), cx, y + 0.011, cz), iron);
  for (let k = 0; k < 4; k++) {
    const a = k * (PI / 2) + PI / 4;
    b.add(xf(rbox(0.052, 0.012, 0.01, 0.003, 1), cx + Math.cos(a) * 0.104, y + 0.009, cz + Math.sin(a) * 0.104, 0, -a, 0), iron);
  }
}

const KITCHEN_COLORS = ['#f1ede4', '#6f7f86', '#c9b79c'];

export const ITEMS = [
  /* ---------- 1. 单门橱柜 ---------- */
  {
    id: 'counter-1',
    name: '单门橱柜',
    cat: 'kitchen',
    w: 0.9,
    d: 0.6,
    h: 0.9,
    colors: KITCHEN_COLORS,
    build({ color = '#f1ede4' } = {}) {
      const b = new Builder();
      baseCabinet(b, {
        w: 0.9,
        d: 0.6,
        h: 0.9,
        color,
        handleMat: M.brass(),
        cols: [
          { w: 0.52, kind: 'door', hinge: 'L' },
          { w: 0.38, kind: 'drawers', drawers: [2, 2, 6] },
        ],
      });
      b.add(xf(rbox(0.9, TOP_T, 0.6, 0.008, 2), 0, 0.9 - TOP_T / 2, 0), M.stone(STONE));
      return b.build('counter-1');
    },
  },

  /* ---------- 2. 双门橱柜 ---------- */
  {
    id: 'counter-2',
    name: '双门橱柜',
    cat: 'kitchen',
    w: 1.8,
    d: 0.6,
    h: 0.9,
    colors: KITCHEN_COLORS,
    build({ color = '#f1ede4' } = {}) {
      const b = new Builder();
      baseCabinet(b, {
        w: 1.8,
        d: 0.6,
        h: 0.9,
        color,
        handleMat: M.brass(),
        cols: [
          { w: 0.45, kind: 'door', hinge: 'L' },
          { w: 0.45, kind: 'door', hinge: 'R' },
          { w: 0.45, kind: 'door', hinge: 'R' },
          { w: 0.45, kind: 'drawers', drawers: [2, 2, 6] },
        ],
      });
      b.add(xf(rbox(1.8, TOP_T, 0.6, 0.008, 2), 0, 0.9 - TOP_T / 2, 0), M.stone(STONE));
      return b.build('counter-2');
    },
  },

  /* ---------- 3. 水槽橱柜 ---------- */
  {
    id: 'counter-sink',
    name: '水槽橱柜',
    cat: 'kitchen',
    w: 1.8,
    d: 0.6,
    h: 0.9,
    colors: KITCHEN_COLORS,
    build({ color = '#f1ede4' } = {}) {
      const b = new Builder();
      const w = 1.8;
      const d = 0.6;
      const h = 0.9;
      const brass = M.brass();
      const steel = M.metal('#c5cad0', 0.24);
      baseCabinet(b, {
        w,
        d,
        h,
        color,
        handleMat: brass,
        open: true,
        cols: [
          { w: 0.9, kind: 'door', hinge: 'L' },
          { w: 0.9, kind: 'door', hinge: 'R' },
        ],
      });
      // 台面（带水槽开孔）
      const sw = 0.7;
      const sd = 0.4;
      const sr = 0.075;
      const sz = 0.03;
      b.add(slab(w, d, TOP_T, { r: 0.01, bevel: 0.005, y0: h - TOP_T, holes: [[sw + 0.012, sd + 0.012, sr + 0.006, sz]] }), M.stone(STONE));
      // 不锈钢水槽：法兰边 + 下沉盆体（内壁朝里）
      b.add(
        loftSec([
          { y: h, w: sw + 0.06, d: sd + 0.06, r: sr + 0.025, zc: sz },
          { y: h + 0.003, w: sw + 0.06, d: sd + 0.06, r: sr + 0.025, zc: sz },
          { y: h + 0.003, w: sw, d: sd, r: sr, zc: sz },
          { y: h - 0.045, w: sw, d: sd, r: sr, zc: sz },
          { y: h - 0.165, w: sw - 0.05, d: sd - 0.05, r: sr - 0.015, zc: sz },
          { y: h - 0.18, w: sw - 0.11, d: sd - 0.11, r: sr - 0.035, zc: sz },
        ], { capStart: false }),
        steel,
      );
      b.add(xf(cyl(0.036, 0.036, 0.004, 16), 0, h - 0.178, sz), M.chrome());
      b.add(xf(cyl(0.022, 0.022, 0.006, 12), 0, h - 0.177, sz), M.darkMetal());
      // 鹅颈水龙头
      gooseneckFaucet(b, brass, 0, h, sz - sd / 2 - 0.055);
      // 右侧沥水纹
      for (let i = 0; i < 7; i++) b.add(xf(rbox(0.3, 0.005, 0.014, 0.002, 1), 0.62, h + 0.0015, -0.15 + i * 0.06), M.stone(STONE));
      // 左侧洗手液
      soapBottle(b, -0.6, h, -0.17, M.ceramic('#f4f2ec'), brass);
      return b.build('counter-sink');
    },
  },

  /* ---------- 4. 灶台烤箱 ---------- */
  {
    id: 'stove-unit',
    name: '灶台烤箱',
    cat: 'kitchen',
    w: 0.9,
    d: 0.6,
    h: 0.9,
    colors: KITCHEN_COLORS,
    build({ color = '#f1ede4' } = {}) {
      const b = new Builder();
      const w = 0.9;
      const d = 0.6;
      const body = M.satin(color);
      const steel = M.metal('#c9cdd1', 0.3);
      const glass = M.gloss('#15171a');
      const iron = M.darkMetal();
      const brass = M.brass();
      const yT = 0.878; // 机身顶（其上 1.2cm 玻璃灶面）
      const zF = d / 2 - 0.036; // 面板正面
      const zB = -d / 2;
      const zC = zF - 0.02;
      const ym = (KICK_H + yT) / 2;
      b.add(xf(rbox(w, yT - KICK_H, zC - zB, 0.006, 1), 0, ym, (zB + zC) / 2), body);
      b.add(xf(rbox(w - 0.006, KICK_H, zC - zB - 0.05, 0.004, 1), 0, KICK_H / 2, (zB + zC - 0.05) / 2), M.matte(shade(color, 0.5)));
      b.add(xf(box(w - 0.03, yT - KICK_H - 0.02, 0.004), 0, ym, zC + 0.002), M.matte('#2c2f33'));
      // 黑色玻璃灶面 + 双眼灶
      b.add(xf(rbox(w, 0.012, d, 0.006, 1), 0, yT + 0.006, 0), glass);
      for (const sx of [-1, 1]) burner(b, sx * 0.22, yT + 0.012, -0.03, steel, iron, brass);
      // 控制面板 + 旋钮
      b.add(xf(rbox(w - 0.006, 0.135, 0.02, 0.005, 1), 0, 0.8025, zC + 0.01), steel);
      for (const kx of [-0.27, -0.09, 0.09, 0.27]) {
        b.add(xf(cyl(0.022, 0.025, 0.018, 18), kx, 0.8025, zF + 0.009, PI / 2), M.chrome());
        b.add(xf(box(0.004, 0.016, 0.003), kx, 0.812, zF + 0.0185), iron);
      }
      // 烤箱门 + 玻璃视窗 + 把手
      const yd0 = 0.115;
      const yd1 = 0.725;
      b.add(xf(rbox(w - 0.006, yd1 - yd0, 0.02, 0.008, 1), 0, (yd0 + yd1) / 2, zC + 0.01), body);
      const win = rrRing(0.56, 0.3, 0.03, 0.03, 4).map(([x, z]) => [x, z]);
      const frm = rrRing(0.61, 0.35, 0.045, 0.045, 4).map(([x, z]) => [x, z]);
      b.add(xf(extrude(win, 0.006, 0), 0, 0.39, zF - 0.002), glass);
      b.add(xf(extrude(frm, 0.004, 0.001, [win]), 0, 0.39, zF), steel);
      barHandle(b, steel, 0, 0.672, zF, 0.7, false, 0.03, 0.01);
      return b.build('stove-unit');
    },
  },

  /* ---------- 5. 冰箱 ---------- */
  {
    id: 'fridge',
    name: '冰箱',
    cat: 'kitchen',
    w: 0.7,
    d: 0.7,
    h: 1.85,
    colors: ['#c9cdd1', '#f3f1ec', '#4b4f55'],
    build({ color = '#c9cdd1' } = {}) {
      const b = new Builder();
      const w = 0.7;
      const d = 0.7;
      const h = 1.85;
      const panel = isPale(color) ? M.satin(color) : M.metal(color, 0.36);
      const chrome = M.chrome();
      const tD = 0.032;
      const zF = d / 2 - 0.034;
      const zC = zF - tD;
      const zB = -d / 2;
      const yK = 0.05;
      // 机身 + 底座
      b.add(xf(rbox(w, h - yK - 0.004, zC - zB, 0.018, 2), 0, yK + (h - yK - 0.004) / 2, (zB + zC) / 2), panel);
      b.add(xf(box(w - 0.03, yK, zC - zB - 0.05), 0, yK / 2, (zB + zC - 0.05) / 2), M.darkMetal());
      // 上冷藏 / 下冷冻
      const xw = w - 0.008;
      b.add(xf(rbox(xw, 0.76 - (yK + 0.004), tD, 0.012, 2), 0, (yK + 0.004 + 0.76) / 2, zC + tD / 2), panel);
      b.add(xf(rbox(xw, h - 0.002 - 0.768, tD, 0.012, 2), 0, (0.768 + h - 0.002) / 2, zC + tD / 2), panel);
      b.add(xf(box(w - 0.02, 0.03, 0.004), 0, 0.764, zC + 0.004), M.matte('#2c2f33'));
      // 竖向长拉手
      barHandle(b, chrome, xw / 2 - 0.06, 1.2, zF, 0.62, true, 0.03, 0.011);
      barHandle(b, chrome, xw / 2 - 0.06, 0.42, zF, 0.4, true, 0.03, 0.011);
      // 门上的小显示条
      b.add(xf(rbox(0.05, 0.11, 0.004, 0.002, 1), -xw / 2 + 0.07, 1.5, zF + 0.001), M.gloss('#1b1e22'));
      return b.build('fridge');
    },
  },

  /* ---------- 6. 油烟机（壁挂） ---------- */
  {
    id: 'range-hood',
    name: '油烟机',
    cat: 'kitchen',
    w: 0.9,
    d: 0.5,
    h: 0.5,
    mount: 1.55,
    colors: ['#e9e6e0', '#6f7f86', '#c9cdd1'],
    build({ color = '#e9e6e0' } = {}) {
      const b = new Builder();
      const y0 = 1.55;
      const w = 0.9;
      const d = 0.5;
      const h = 0.5;
      const body = M.satin(color);
      const steel = M.metal('#c9cdd1', 0.3);
      const zB = -d / 2;
      // 集烟罩：下沿钢边 + 斜坡棱台
      b.add(loftSec([{ y: y0, w, d, r: 0.028 }, { y: y0 + 0.016, w, d, r: 0.028 }]), steel);
      b.add(
        loftSec(
          [
            { y: y0 + 0.016, w: w - 0.008, d: d - 0.008, r: 0.024 },
            { y: y0 + 0.067, w: w - 0.008, d: d - 0.008, r: 0.024 },
            { y: y0 + 0.07, w: w - 0.008, d: d - 0.008, r: 0.024 },
            { y: y0 + 0.167, w: 0.36, d: 0.29, r: 0.022, zc: zB + 0.149 },
            { y: y0 + 0.17, w: 0.36, d: 0.29, r: 0.022, zc: zB + 0.149 },
          ],
          { capStart: false },
        ),
        body,
      );
      // 排烟罩
      b.add(
        loftSec(
          [
            { y: y0 + 0.17, w: 0.33, d: 0.27, r: 0.018, zc: zB + 0.139 },
            { y: y0 + 0.47, w: 0.33, d: 0.27, r: 0.018, zc: zB + 0.139 },
          ],
          { capStart: false, capEnd: false },
        ),
        body,
      );
      // 顶部装饰罩
      b.add(
        loftSec([
          { y: y0 + 0.46, w: 0.35, d: 0.29, r: 0.02, zc: zB + 0.147 },
          { y: y0 + 0.494, w: 0.35, d: 0.29, r: 0.02, zc: zB + 0.147 },
          { y: y0 + h, w: 0.325, d: 0.265, r: 0.016, zc: zB + 0.147 },
        ]),
        steel,
      );
      // 触控条
      b.add(xf(box(0.2, 0.024, 0.004), 0, y0 + 0.042, d / 2 - 0.002), M.gloss('#1b1e22'));
      for (const kx of [-0.06, 0, 0.06]) b.add(xf(cyl(0.005, 0.005, 0.002, 10), kx, y0 + 0.042, d / 2 + 0.0005, PI / 2), steel);
      return b.build('range-hood');
    },
  },

  /* ---------- 7. 厨房中岛 ---------- */
  {
    id: 'island',
    name: '厨房中岛',
    cat: 'kitchen',
    w: 1.4,
    d: 0.8,
    h: 0.9,
    colors: ['#6f7f86', '#f1ede4', '#c9b79c'],
    build({ color = '#6f7f86' } = {}) {
      const b = new Builder();
      const brass = M.brass();
      // 柜体靠后，前侧台面悬空 16cm 可坐人
      baseCabinet(b, {
        w: 1.28,
        d: 0.76,
        h: 0.9,
        color,
        zFront: 0.2,
        handleMat: brass,
        cols: [
          { w: 0.42, kind: 'door', hinge: 'L' },
          { w: 0.42, kind: 'door', hinge: 'R' },
          { w: 0.44, kind: 'drawers', drawers: [2, 2, 6] },
        ],
      });
      b.add(xf(rbox(1.4, TOP_T, 0.8, 0.012, 2), 0, 0.9 - TOP_T / 2, 0), M.stone(STONE));
      // 侧面挂杆 + 搭着的毛巾
      const rx = 0.68;
      const ry = 0.8;
      b.add(xf(capsule(0.008, 0.44, 3, 8), rx, ry, -0.08, PI / 2), brass);
      for (const pz of [-0.28, 0.12]) b.add(xf(cyl(0.006, 0.006, 0.046, 8), 0.661, ry, pz, 0, 0, PI / 2), brass);
      drapedTowel(b, M.fabric('#d9cdb6'), { x: rx, y: ry, z: -0.08, r: 0.008, len: 0.26, front: 0.42, back: 0.36, axis: 'z', drift: 0.002 });
      return b.build('island');
    },
  },

  /* ============================== 卫生间 ============================== */

  /* ---------- 8. 马桶 ---------- */
  {
    id: 'toilet',
    name: '马桶',
    cat: 'bath',
    w: 0.4,
    d: 0.7,
    h: 0.8,
    colors: ['#f6f5f1', '#ebe6da', '#dfe5e6'],
    build({ color = '#f6f5f1' } = {}) {
      const b = new Builder();
      const cer = M.ceramic(color);
      const brass = M.brass();
      // 底座 → 收腰 → 盆体（后部一直延伸到墙，承托水箱）
      b.add(
        loftSec([
          { y: 0, w: 0.27, d: 0.64, rf: 0.11, rb: 0.03, zc: 0.0 },
          { y: 0.035, w: 0.27, d: 0.64, rf: 0.11, rb: 0.03, zc: 0.0 },
          { y: 0.12, w: 0.21, d: 0.5, rf: 0.1, rb: 0.05, zc: 0.07 },
          { y: 0.21, w: 0.235, d: 0.52, rf: 0.11, rb: 0.05, zc: 0.07 },
          { y: 0.31, w: 0.34, d: 0.62, rf: 0.16, rb: 0.05, zc: 0.03 },
          { y: 0.372, w: 0.385, d: 0.67, rf: 0.19, rb: 0.045, zc: 0.012 },
          { y: 0.385, w: 0.375, d: 0.66, rf: 0.185, rb: 0.04, zc: 0.012 },
        ]),
        cer,
      );
      // 座圈 + 盖板
      b.add(
        loftSec([
          { y: 0.385, w: 0.388, d: 0.515, rf: 0.19, rb: 0.06, zc: 0.092 },
          { y: 0.404, w: 0.388, d: 0.515, rf: 0.19, rb: 0.06, zc: 0.092 },
          { y: 0.408, w: 0.375, d: 0.5, rf: 0.185, rb: 0.055, zc: 0.092 },
        ]),
        cer,
      );
      b.add(
        loftSec([
          { y: 0.408, w: 0.372, d: 0.5, rf: 0.185, rb: 0.055, zc: 0.094 },
          { y: 0.428, w: 0.372, d: 0.5, rf: 0.185, rb: 0.055, zc: 0.094 },
          { y: 0.442, w: 0.335, d: 0.462, rf: 0.165, rb: 0.05, zc: 0.094 },
        ]),
        cer,
      );
      for (const s of [-1, 1]) b.add(xf(cyl(0.011, 0.011, 0.05, 10), s * 0.07, 0.412, -0.172, 0, 0, PI / 2), brass);
      // 水箱 + 箱盖 + 冲水钮
      b.add(
        loftSec([
          { y: 0.385, w: 0.355, d: 0.16, r: 0.035, zc: -0.27 },
          { y: 0.76, w: 0.385, d: 0.17, r: 0.04, zc: -0.265 },
        ]),
        cer,
      );
      b.add(
        loftSec([
          { y: 0.76, w: 0.392, d: 0.176, r: 0.042, zc: -0.262 },
          { y: 0.788, w: 0.392, d: 0.176, r: 0.042, zc: -0.262 },
          { y: 0.8, w: 0.36, d: 0.145, r: 0.035, zc: -0.262 },
        ]),
        cer,
      );
      b.add(xf(cyl(0.024, 0.024, 0.008, 18), 0, 0.802, -0.262), brass);
      return b.build('toilet');
    },
  },

  /* ---------- 9. 洗手台（浴室柜 + 圆角镜） ---------- */
  {
    id: 'vanity',
    name: '洗手台',
    cat: 'bath',
    w: 0.8,
    d: 0.5,
    h: 1.85,
    colors: ['#f1ede4', '#6f7f86', '#c9b79c'],
    build({ color = '#f1ede4' } = {}) {
      const b = new Builder();
      const w = 0.8;
      const d = 0.5;
      const hT = 0.85; // 浴室柜（含台面）高度
      const body = M.satin(color);
      const brass = M.brass();
      const cer = M.ceramic('#f7f6f2');
      const wood = M.wood('#b98d5f');
      const zB = -d / 2;
      const zF = d / 2 - 0.02;
      const zC = zF - DOOR_T;
      const y0 = 0.16;
      const yT = hT - TOP_T;
      const hh = yT - y0;
      const ym = (y0 + yT) / 2;
      // 细木腿
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.add(xf(cyl(0.024, 0.015, y0 + 0.01, 10), sx * 0.345, (y0 + 0.01) / 2, sz * 0.19, sz * 0.07, 0, -sx * 0.07), wood);
        }
      }
      // 柜体（不封顶，台下盆要露出来）
      const t = 0.018;
      b.add(xf(rbox(t, hh, zC - zB, 0.004, 1), -w / 2 + t / 2, ym, (zB + zC) / 2), body);
      b.add(xf(rbox(t, hh, zC - zB, 0.004, 1), w / 2 - t / 2, ym, (zB + zC) / 2), body);
      b.add(xf(rbox(w - 2 * t, hh, t, 0.004, 1), 0, ym, zB + t / 2), body);
      b.add(xf(rbox(w - 2 * t, t, zC - zB - t, 0.004, 1), 0, y0 + t / 2, (zB + t + zC) / 2), body);
      b.add(xf(box(w - 0.03, hh - 0.02, 0.004), 0, ym, zC + 0.002), M.matte('#2c2f33'));
      // 两扇门
      const dw = w / 2 - GAP / 2;
      for (const s of [-1, 1]) {
        b.add(xf(rbox(dw, hh - 0.008, DOOR_T, 0.006, 1), s * (w / 4 + GAP / 4), ym, zC + DOOR_T / 2), body);
        barHandle(b, brass, s * 0.04, yT - 0.12, zF, 0.14, true);
      }
      // 台面（带盆孔）+ 陶瓷台下盆
      const bw = 0.44;
      const bd = 0.28;
      const br = 0.11;
      const bz = 0.03;
      b.add(slab(w, d, TOP_T, { r: 0.012, bevel: 0.005, y0: yT, holes: [[bw + 0.012, bd + 0.012, br + 0.006, bz]] }), M.stone(STONE));
      b.add(
        loftSec([
          { y: hT, w: bw + 0.05, d: bd + 0.05, r: br + 0.02, zc: bz },
          { y: hT + 0.01, w: bw + 0.05, d: bd + 0.05, r: br + 0.02, zc: bz },
          { y: hT + 0.012, w: bw, d: bd, r: br, zc: bz },
          { y: hT - 0.045, w: bw, d: bd, r: br, zc: bz },
          { y: hT - 0.125, w: bw - 0.05, d: bd - 0.05, r: br - 0.02, zc: bz },
          { y: hT - 0.14, w: bw - 0.11, d: bd - 0.11, r: br - 0.045, zc: bz },
        ], { capStart: false }),
        cer,
      );
      b.add(xf(cyl(0.026, 0.026, 0.004, 14), 0, hT - 0.138, bz), brass);
      // 龙头
      const fz = bz - bd / 2 - 0.05;
      b.all(
        [
          xf(cyl(0.022, 0.025, 0.01, 14), 0, hT + 0.005, fz),
          xf(cyl(0.015, 0.016, 0.15, 12), 0, hT + 0.085, fz),
          tube(
            [
              [0, hT + 0.125, fz],
              [0, hT + 0.15, fz + 0.035],
              [0, hT + 0.145, fz + 0.085],
              [0, hT + 0.118, fz + 0.105],
            ],
            0.01,
            14,
            8,
          ),
          xf(capsule(0.006, 0.06, 3, 8), 0.012, hT + 0.166, fz, 0, 0, PI / 2),
        ],
        brass,
      );
      // 洗手液
      soapBottle(b, 0.31, hT, -0.13, M.ceramic('#e6ddd0'), brass);
      // 圆角镜（黄铜细框）
      const my = 1.48;
      const mo = rrRing(0.714, 0.734, 0.127, 0.127, 4).map(([x, z]) => [x, z]);
      const mi = rrRing(0.66, 0.68, 0.1, 0.1, 4).map(([x, z]) => [x, z]);
      b.add(xf(extrude(mo, 0.02, 0.003, [mi]), 0, my, zB + 0.003), brass);
      b.add(xf(extrude(rrRing(0.67, 0.69, 0.105, 0.105, 4).map(([x, z]) => [x, z]), 0.008, 0), 0, my, zB + 0.008), M.mirror());
      return b.build('vanity');
    },
  },

  /* ---------- 10. 淋浴房 ---------- */
  {
    id: 'shower',
    name: '淋浴房',
    cat: 'bath',
    w: 0.9,
    d: 0.9,
    h: 2.0,
    colors: ['#3b3e43', '#c9a45c', '#d8dde1'],
    build({ color = '#3b3e43' } = {}) {
      const b = new Builder();
      const frame = M.metal(color, 0.36);
      const brass = M.brass();
      const glass = M.glass('#cfe9ee', 0.2);
      const cer = M.ceramic('#f4f3ef');
      const w = 0.9;
      const d = 0.9;
      const h = 2.0;
      // 底座托盘（带一圈凸沿 + 下凹盆底）
      b.add(
        loftSec([
          { y: 0, w, d, r: 0.03 },
          { y: 0.045, w, d, r: 0.03 },
          { y: 0.055, w: w - 0.02, d: d - 0.02, r: 0.03 },
          { y: 0.055, w: w - 0.09, d: d - 0.09, r: 0.045 },
          { y: 0.032, w: w - 0.11, d: d - 0.11, r: 0.045 },
        ]),
        cer,
      );
      b.add(xf(cyl(0.04, 0.04, 0.004, 16), 0, 0.034, 0), M.chrome());
      // 金属框架：四根立柱 + 顶框
      const px = w / 2 - 0.012;
      const pz = d / 2 - 0.012;
      const yb = 0.05;
      const yt = h - 0.024;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add(xf(box(0.024, yt - yb, 0.024), sx * px, (yb + yt) / 2, sz * pz), frame);
      b.add(xf(box(w, 0.024, 0.024), 0, h - 0.012, pz), frame);
      for (const sx of [-1, 1]) b.add(xf(box(0.024, 0.024, d), sx * px, h - 0.012, 0), frame);
      // 玻璃隔断（三面：左、右、前门）
      const gx = w / 2 - 0.026;
      const gh = yt - yb;
      const gy = (yb + yt) / 2;
      b.add(xf(box(w - 0.05, gh, 0.008), 0, gy, gx), glass, true);
      for (const sx of [-1, 1]) b.add(xf(box(0.008, gh, d - 0.05), sx * gx, gy, 0), glass, true);
      // 门把手 + 合页
      barHandle(b, brass, 0.24, 1.05, gx + 0.004, 0.32, true, 0.02, 0.008);
      for (const hy of [0.35, 1.65]) b.add(xf(box(0.05, 0.07, 0.014), -gx + 0.02, hy, gx + 0.004), frame);
      // 花洒套装（靠 -Z 墙）
      const wz = -d / 2 + 0.03;
      b.add(xf(cyl(0.011, 0.011, 0.93, 10), 0, 1.485, wz), brass);
      b.add(
        tube(
          [
            [0, 1.93, wz],
            [0, 1.962, wz + 0.05],
            [0, 1.955, wz + 0.2],
            [0, 1.93, wz + 0.25],
          ],
          0.011,
          12,
          8,
        ),
        brass,
      );
      b.add(xf(cyl(0.02, 0.02, 0.03, 10), 0, 1.915, wz + 0.25), brass);
      b.add(xf(cyl(0.115, 0.115, 0.012, 24), 0, 1.9, wz + 0.25), brass);
      b.add(xf(cyl(0.1, 0.1, 0.004, 24), 0, 1.893, wz + 0.25), M.matte('#8f9499'));
      // 混水阀
      b.add(xf(capsule(0.02, 0.2, 4, 10), 0, 1.05, wz + 0.012, 0, 0, PI / 2), brass);
      for (const sx of [-1, 1]) b.add(xf(cyl(0.03, 0.03, 0.012, 14), sx * 0.08, 1.05, wz - 0.018, PI / 2), brass);
      // 手持花洒 + 软管
      b.add(xf(cyl(0.012, 0.015, 0.17, 10), 0.13, 1.27, wz + 0.01, 0, 0, -0.2), brass);
      b.add(xf(cyl(0.03, 0.03, 0.012, 14), 0.113, 1.36, wz + 0.02, PI / 2 - 0.2, 0, 0), brass);
      b.add(
        tube(
          [
            [0.05, 1.03, wz + 0.01],
            [0.07, 0.86, wz + 0.015],
            [0.12, 0.92, wz + 0.015],
            [0.148, 1.185, wz + 0.01],
          ],
          0.007,
          18,
          6,
        ),
        brass,
      );
      return b.build('shower');
    },
  },

  /* ---------- 11. 浴缸 ---------- */
  {
    id: 'bathtub',
    name: '浴缸',
    cat: 'bath',
    w: 1.6,
    d: 0.75,
    h: 0.6,
    colors: ['#f6f5f1', '#e6ecf0', '#ebe4d6'],
    build({ color = '#f6f5f1' } = {}) {
      const b = new Builder();
      const cer = M.ceramic(color);
      const brass = M.brass();
      // 缸体：外壁自下而上外扩 → 圆润缸沿 → 内腔下凹
      b.add(
        loftSec([
          { y: 0.09, w: 1.42, d: 0.62, r: 0.12 },
          { y: 0.16, w: 1.46, d: 0.65, r: 0.13 },
          { y: 0.5, w: 1.585, d: 0.735, r: 0.15 },
          { y: 0.575, w: 1.6, d: 0.75, r: 0.16 },
          { y: 0.6, w: 1.585, d: 0.735, r: 0.155 },
          { y: 0.6, w: 1.5, d: 0.65, r: 0.12 },
          { y: 0.575, w: 1.47, d: 0.62, r: 0.11 },
          { y: 0.22, w: 1.36, d: 0.52, r: 0.1 },
          { y: 0.17, w: 1.3, d: 0.46, r: 0.09 },
        ]),
        cer,
      );
      // 黄铜支脚
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.add(
            xf(
              lathe(
                [
                  [0.001, 0],
                  [0.03, 0],
                  [0.036, 0.018],
                  [0.022, 0.05],
                  [0.03, 0.1],
                  [0.001, 0.1],
                ],
                12,
              ),
              sx * 0.55,
              0,
              sz * 0.21,
            ),
            brass,
          );
        }
      }
      // 缸沿龙头（-X 端）
      const fx = -0.772;
      b.all(
        [
          xf(cyl(0.02, 0.022, 0.012, 12), fx, 0.606, 0),
          xf(cyl(0.014, 0.015, 0.06, 10), fx, 0.64, 0),
          tube(
            [
              [fx, 0.66, 0],
              [fx + 0.01, 0.705, 0],
              [fx + 0.06, 0.71, 0],
              [fx + 0.105, 0.69, 0],
              [fx + 0.125, 0.66, 0],
            ],
            0.011,
            14,
            8,
          ),
          xf(cyl(0.013, 0.013, 0.016, 10), fx + 0.127, 0.652, 0),
        ],
        brass,
      );
      for (const s of [-1, 1]) {
        b.add(xf(cyl(0.012, 0.014, 0.03, 10), fx, 0.615, s * 0.075), brass);
        b.add(xf(capsule(0.006, 0.05, 3, 8), fx, 0.645, s * 0.075, PI / 2, 0, 0), brass);
      }
      // 排水口
      b.add(xf(cyl(0.03, 0.03, 0.004, 14), 0.5, 0.172, 0), brass);
      return b.build('bathtub');
    },
  },

  /* ---------- 12. 洗衣机 ---------- */
  {
    id: 'washer',
    name: '洗衣机',
    cat: 'bath',
    w: 0.6,
    d: 0.6,
    h: 0.85,
    colors: ['#f4f3ef', '#cfd4d8', '#5a6068'],
    build({ color = '#f4f3ef' } = {}) {
      const b = new Builder();
      const body = M.satin(color);
      const chrome = M.chrome();
      const dark = M.gloss('#1b1d20');
      const zF = 0.262;
      const zB = -0.3;
      const yT = 0.82;
      // 机身 + 顶盖板 + 底座
      b.add(xf(rbox(0.6, yT - 0.02, zF - zB, 0.02, 2), 0, 0.02 + (yT - 0.02) / 2, (zB + zF) / 2), body);
      b.add(xf(rbox(0.6, 0.03, 0.6, 0.01, 2), 0, yT + 0.015, 0), body);
      b.add(xf(box(0.56, 0.03, 0.5), 0, 0.015, -0.02), M.matte('#2c2f33'));
      // 滚筒视窗：金属圈 + 深色玻璃
      const dy = 0.4;
      b.add(
        xf(
          lathe(
            [
              [0.15, 0],
              [0.205, 0],
              [0.216, 0.01],
              [0.216, 0.024],
              [0.2, 0.031],
              [0.172, 0.031],
              [0.156, 0.024],
              [0.15, 0],
            ],
            32,
          ),
          0,
          dy,
          zF,
          PI / 2,
        ),
        chrome,
      );
      b.add(
        xf(
          lathe(
            [
              [0.156, 0.022],
              [0.12, 0.027],
              [0.06, 0.032],
              [0.001, 0.034],
            ],
            32,
          ),
          0,
          dy,
          zF,
          PI / 2,
        ),
        dark,
      );
      b.add(xf(rbox(0.03, 0.09, 0.008, 0.003, 1), 0.19, dy, zF + 0.03), dark);
      // 控制面板：洗涤剂盒 + 旋钮 + 显示屏 + 按键
      const py = 0.755;
      b.add(xf(rbox(0.57, 0.1, 0.006, 0.003, 1), 0, py, zF + 0.001), body);
      b.add(xf(rbox(0.17, 0.07, 0.006, 0.003, 1), -0.19, py, zF + 0.004), body);
      b.add(xf(rbox(0.09, 0.014, 0.006, 0.003, 1), -0.19, py - 0.018, zF + 0.006), dark);
      b.add(xf(cyl(0.028, 0.031, 0.02, 20), 0, py, zF + 0.012, PI / 2), chrome);
      b.add(xf(box(0.004, 0.02, 0.003), 0, py + 0.012, zF + 0.0225), dark);
      b.add(xf(rbox(0.13, 0.045, 0.005, 0.002, 1), 0.145, py, zF + 0.005), dark);
      for (let i = 0; i < 3; i++) b.add(xf(cyl(0.008, 0.008, 0.006, 10), 0.1 + i * 0.045, py - 0.036, zF + 0.005, PI / 2), chrome);
      // 排污口
      b.add(xf(cyl(0.03, 0.03, 0.004, 16), 0.2, 0.085, zF + 0.001, PI / 2), body);
      return b.build('washer');
    },
  },

  /* ---------- 13. 毛巾架（壁挂） ---------- */
  {
    id: 'towel-rack',
    name: '毛巾架',
    cat: 'bath',
    w: 0.6,
    d: 0.12,
    h: 0.5,
    mount: 1.0,
    colors: ['#c9a45c', '#d8dde1', '#3b3e43'],
    build({ color = '#c9a45c' } = {}) {
      const b = new Builder();
      const y0 = 1.0;
      const metal = M.metal(color, 0.3);
      const wood = M.wood('#b98d5f');
      // 置物板 + 墙托 + 横杆
      b.add(xf(rbox(0.6, 0.018, 0.12, 0.006, 1), 0, y0 + 0.491, 0), wood);
      for (const s of [-1, 1]) b.add(xf(rbox(0.02, 0.15, 0.1, 0.005, 1), s * 0.27, y0 + 0.425, -0.01), metal);
      const by = y0 + 0.4;
      const bz = 0.02;
      b.add(xf(capsule(0.008, 0.52, 3, 8), 0, by, bz, 0, 0, PI / 2), metal);
      // 两条毛巾
      drapedTowel(b, M.fabric('#a9b8a4'), { x: -0.135, y: by, z: bz, len: 0.22, front: 0.34, back: 0.3 });
      drapedTowel(b, M.fabric('#e6dccb'), { x: 0.13, y: by, z: bz, len: 0.2, front: 0.27, back: 0.24 });
      // 毛巾下摆的织带
      b.add(xf(box(0.216, 0.022, 0.003), -0.135, by - 0.3, bz + 0.0165), M.fabric('#f2efe8'));
      b.add(xf(box(0.196, 0.022, 0.003), 0.13, by - 0.23, bz + 0.0165), M.fabric('#b7c6d2'));
      return b.build('towel-rack');
    },
  },
];
