// furniture_living.js —— 程序化家具模型库【客厅 + 卧室】
// 约定：原点 = 占地矩形中心、地面 y=0；宽沿 X，进深沿 Z，正面朝 +Z；单位 = 米。
// 每个 build() 都是纯函数：用 Builder 按材质收集几何体，最后合并成少量 Mesh。
// 所有几何体都由代码生成（无外部模型 / 贴图），材质全部来自共享材质库 M。

import * as THREE from './lib/three.js';
import { Builder, rbox, box, cyl, sph, lathe, tube, torus, extrude, capsule, xf } from './lib/geo.js';
import { M } from './lib/materials.js';

// ════════════════════════════════════════════════════════════════════
// 局部 helper
// ════════════════════════════════════════════════════════════════════

/** 调色板：低饱和暖中性色 + 少量点缀 */
const C = {
  oak: '#c79a66',
  white: '#f1ede4',
  oat: '#d8cdb9',
  terracotta: '#c4866a',
  sage: '#8fa39a',
  charcoal: '#3a3d42',
  ink: '#15181c',
};

const clamp01 = (v) => Math.max(0, Math.min(1, v));
function rgb(c) {
  let s = String(c).trim().replace('#', '');
  if (s.length === 3) s = s.split('').map((x) => x + x).join('');
  const n = parseInt(s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const hex = (r, g, b) =>
  '#' + [r, g, b].map((v) => Math.round(clamp01(v / 255) * 255).toString(16).padStart(2, '0')).join('');
/** k>0 向白提亮，k<0 向黑压暗（用来从主色派生辅助色） */
function shade(c, k) {
  const [r, g, b] = rgb(c);
  const t = k >= 0 ? 255 : 0;
  const a = Math.abs(k);
  return hex(r + (t - r) * a, g + (t - g) * a, b + (t - b) * a);
}

/** 可复现伪随机（书架摆书用） */
function rnd(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 按"米"重写 UV，让织纹 / 木纹密度与零件尺寸无关（默认 UV 是每个面 0..1）。
 * grain: 木纹方向 'x' | 'y' | 'z'（布料传 null）。
 */
function uvWorld(g0, scale = 1, grain = null) {
  const g = g0.index ? g0.toNonIndexed() : g0;
  const P = g.attributes.position;
  const U = g.attributes.uv;
  for (let i = 0; i < P.count; i += 3) {
    const ax = P.getX(i), ay = P.getY(i), az = P.getZ(i);
    const bx = P.getX(i + 1), by = P.getY(i + 1), bz = P.getZ(i + 1);
    const cx = P.getX(i + 2), cy = P.getY(i + 2), cz = P.getZ(i + 2);
    // 用三角形面法线选投影面，避免圆角处 UV 撕裂
    const fx = Math.abs((by - ay) * (cz - az) - (bz - az) * (cy - ay));
    const fy = Math.abs((bz - az) * (cx - ax) - (bx - ax) * (cz - az));
    const fz = Math.abs((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
    const top = fy >= fx && fy >= fz;
    const side = !top && fx >= fz;
    const swap = grain === 'y' ? !top : grain === 'z' ? top : false;
    for (let k = 0; k < 3; k++) {
      const x = P.getX(i + k), y = P.getY(i + k), z = P.getZ(i + k);
      let u = top ? x : side ? z : x;
      let v = top ? z : y;
      if (swap) { const t = u; u = v; v = t; }
      U.setXY(i + k, u * scale, v * scale);
    }
  }
  return g;
}

/**
 * 超椭球：x = a·C(v)^e1·C(u)^e2 … e 越小越接近圆角盒，e=1 接近椭球。
 * 相比"圆角盒 + 顶面鼓起"，它的顶点分布更适合做蓬松软包，法线解析计算、接缝处无折痕。
 */
function pillow(w, h, d, e1 = 0.55, e2 = 0.55, segU = 18, segV = 10) {
  const g = new THREE.SphereGeometry(1, segU, segV);
  const P = g.attributes.position;
  const N = g.attributes.normal;
  const sp = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
  const a = w / 2, b = h / 2, c = d / 2;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const st = Math.hypot(x, z);
    const ct = Math.max(-1, Math.min(1, y));
    // 注意保持与原球面同号（否则三角形绕序翻转、正面被剔除）
    const cx = st > 1e-6 ? x / st : 1, sz = st > 1e-6 ? z / st : 0;
    P.setXYZ(i, a * sp(st, e1) * sp(cx, e2), b * sp(ct, e1), c * sp(st, e1) * sp(sz, e2));
    const nx = (sp(st, 2 - e1) * sp(cx, 2 - e2)) / a;
    const ny = sp(ct, 2 - e1) / b;
    const nz = (sp(st, 2 - e1) * sp(sz, 2 - e2)) / c;
    const l = Math.hypot(nx, ny, nz) || 1;
    N.setXYZ(i, nx / l, ny / l, nz / l);
  }
  return g;
}

/** 蓬松布艺软包（坐垫 / 靠背垫 / 扶手 / 被子），带织纹 UV */
const puff = (w, h, d, e = 0.3, segU = 20, segV = 10) => uvWorld(pillow(w, h, d, e, e, segU, segV), 1.2);

/** 抱枕：先立起来（rx），再绕竖轴转向（ry），中心在 (x,y,z) */
function throwPillow(w, h, d, x, y, z, rx, ry) {
  const g = uvWorld(pillow(w, h, d, 0.6, 0.6), 1.2);
  xf(g, 0, 0, 0, rx, 0, 0);
  return xf(g, x, y, z, 0, ry, 0);
}

/** 把多边形的指定角倒圆（凸角 / 凹角都支持）。radii 可为数字或逐顶点数组 */
function roundPoly(pts, radii, seg = 5) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const r = Array.isArray(radii) ? radii[i] : radii;
    const p = pts[i], a = pts[(i + n - 1) % n], c = pts[(i + 1) % n];
    if (!r) { out.push([p[0], p[1]]); continue; }
    const v1 = [a[0] - p[0], a[1] - p[1]], v2 = [c[0] - p[0], c[1] - p[1]];
    const l1 = Math.hypot(v1[0], v1[1]), l2 = Math.hypot(v2[0], v2[1]);
    const u1 = [v1[0] / l1, v1[1] / l1], u2 = [v2[0] / l2, v2[1] / l2];
    const ang = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1])));
    const t = Math.min(r / Math.tan(ang / 2), l1 / 2, l2 / 2);
    const rr = t * Math.tan(ang / 2);
    const bx = u1[0] + u2[0], bz = u1[1] + u2[1], bl = Math.hypot(bx, bz) || 1;
    const cd = rr / Math.sin(ang / 2);
    const cen = [p[0] + (bx / bl) * cd, p[1] + (bz / bl) * cd];
    const s = [p[0] + u1[0] * t, p[1] + u1[1] * t], e = [p[0] + u2[0] * t, p[1] + u2[1] * t];
    const a0 = Math.atan2(s[1] - cen[1], s[0] - cen[0]);
    let da = Math.atan2(e[1] - cen[1], e[0] - cen[0]) - a0;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    for (let k = 0; k <= seg; k++) {
      const aa = a0 + (da * k) / seg;
      out.push([cen[0] + Math.cos(aa) * rr, cen[1] + Math.sin(aa) * rr]);
    }
  }
  return out;
}
/** 圆角矩形轮廓（x-z 平面） */
const rrect = (w, d, r, seg = 6) =>
  roundPoly([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], r, seg);
/** 圆轮廓 */
const circle = (r, seg = 32) =>
  Array.from({ length: seg }, (_, i) => [Math.cos((i / seg) * Math.PI * 2) * r, Math.sin((i / seg) * Math.PI * 2) * r]);
/** 弧形板条轮廓（椅背用）：中线半径 R、厚 t、张角 ±th，中点最靠 -Z，两端向前收 */
function arcBand(R, t, th, seg = 10, zMid = 0) {
  const pts = [];
  const cz = zMid + R;
  for (let i = 0; i <= seg; i++) {
    const a = -th + (2 * th * i) / seg;
    pts.push([(R + t / 2) * Math.sin(a), cz - (R + t / 2) * Math.cos(a)]);
  }
  for (let i = seg; i >= 0; i--) {
    const a = -th + (2 * th * i) / seg;
    pts.push([(R - t / 2) * Math.sin(a), cz - (R - t / 2) * Math.cos(a)]);
  }
  return pts;
}

/**
 * 轮廓棱柱（底面 y=0、顶面 y=h）：侧壁法线沿轮廓平滑，尖角自动断开，
 * 顶边带 1/4 圆倒角（高光倒角），顶 / 底盖支持凹多边形。
 * opt: { bottom: 是否封底, swap: 交换 UV（木纹转向）, uvs: UV 缩放 }
 */
function prism(pts, h, bevel = 0.006, opt = {}) {
  const { bottom = true, swap = false, uvs = 1 } = opt;
  const P = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length];
    if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 1e-6) P.push([p[0], p[1]]);
  }
  let area = 0;
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    area += a[0] * b[1] - b[0] * a[1];
  }
  if (area < 0) P.reverse();
  const n = P.length;
  const EN = [];
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    EN.push([dz / l, -dx / l]);
  }
  const MIT = [], NS = new Array(n), NE = new Array(n);
  for (let i = 0; i < n; i++) {
    const n1 = EN[(i + n - 1) % n], n2 = EN[i];
    const dot = n1[0] * n2[0] + n1[1] * n2[1];
    const k = 1 / Math.max(0.3, 1 + dot);
    MIT.push([(n1[0] + n2[0]) * k, (n1[1] + n2[1]) * k]);
    if (dot > 0.7) {
      const sx = n1[0] + n2[0], sz = n1[1] + n2[1], l = Math.hypot(sx, sz) || 1;
      const s = [sx / l, sz / l];
      NS[i] = s;
      NE[(i + n - 1) % n] = s;
    } else {
      NS[i] = n2;
      NE[(i + n - 1) % n] = n1;
    }
  }
  const pos = [], nor = [], uv = [];
  const push = (v) => {
    pos.push(v.p[0], v.p[1], v.p[2]);
    nor.push(v.n[0], v.n[1], v.n[2]);
    uv.push(swap ? v.t[1] : v.t[0], swap ? v.t[0] : v.t[1]);
  };
  const tri = (a, b, c) => { push(a); push(b); push(c); };
  const bev = Math.max(0, Math.min(bevel, h / 2 - 1e-4));
  const K = Math.SQRT1_2;
  const ring = (p, m, off, y, nrm, ny, u) => {
    const s = Math.sqrt(Math.max(0, 1 - ny * ny));
    return { p: [p[0] - m[0] * off, y, p[1] - m[1] * off], n: [nrm[0] * s, ny, nrm[1] * s], t: [u * uvs, y * uvs] };
  };
  let run = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const a = P[i], b = P[j], na = NS[i], nb = NE[i], ma = MIT[i], mb = MIT[j];
    const u0 = run, u1 = run + Math.hypot(b[0] - a[0], b[1] - a[1]);
    run = u1;
    const rings = bev > 0 ? [
      [ring(a, ma, 0, 0, na, 0, u0), ring(b, mb, 0, 0, nb, 0, u1)],
      [ring(a, ma, 0, h - bev, na, 0, u0), ring(b, mb, 0, h - bev, nb, 0, u1)],
      [ring(a, ma, bev * (1 - K), h - bev * (1 - K), na, K, u0), ring(b, mb, bev * (1 - K), h - bev * (1 - K), nb, K, u1)],
      [ring(a, ma, bev, h, na, 1, u0), ring(b, mb, bev, h, nb, 1, u1)],
    ] : [
      [ring(a, ma, 0, 0, na, 0, u0), ring(b, mb, 0, 0, nb, 0, u1)],
      [ring(a, ma, 0, h, na, 0, u0), ring(b, mb, 0, h, nb, 0, u1)],
    ];
    for (let r = 0; r + 1 < rings.length; r++) {
      const A = rings[r][0], Bq = rings[r][1], C = rings[r + 1][1], D = rings[r + 1][0];
      tri(A, C, Bq);
      tri(A, D, C);
    }
  }
  const cap = (Q, y, up) => {
    const faces = THREE.ShapeUtils.triangulateShape(Q.map((p) => new THREE.Vector2(p[0], p[1])), []);
    for (const f of faces) {
      const A = Q[f[0]], Bq = Q[f[1]], Cc = Q[f[2]];
      const s = (Bq[0] - A[0]) * (Cc[1] - A[1]) - (Bq[1] - A[1]) * (Cc[0] - A[0]);
      const order = (s < 0) === up ? [A, Bq, Cc] : [A, Cc, Bq];
      for (const p of order) push({ p: [p[0], y, p[1]], n: [0, up ? 1 : -1, 0], t: [p[0] * uvs, p[1] * uvs] });
    }
  };
  cap(P.map((p, i) => [p[0] - MIT[i][0] * bev, p[1] - MIT[i][1] * bev]), h, true);
  if (bottom) cap(P, 0, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}
/** 圆角台面板（圆角矩形轮廓 + 倒角） */
const slab = (w, d, h, r = 0.05, bevel = 0.008, seg = 6) => prism(rrect(w, d, r, seg), h, bevel);

/** 圆锥腿：从地面点 (bx,0,bz) 斜撑到 (tx,h,tz)；capMat 给出时在脚底加一圈金属脚套 */
function leg(b, mat, tx, h, tz, bx, bz, rTop = 0.026, rBot = 0.018, seg = 12, capMat = null) {
  const vx = tx - bx, vy = h, vz = tz - bz;
  const L = Math.hypot(vx, vy, vz);
  const rx = Math.atan2(vz, vy), rz = -Math.asin(vx / L);
  const lift = rBot * Math.sin(Math.acos(vy / L)); // 斜腿底面最低点抬回地面
  b.add(xf(uvWorld(cyl(rTop, rBot, L, seg), 1, 'y'), (tx + bx) / 2, h / 2 + lift, (tz + bz) / 2, rx, 0, rz), mat);
  if (capMat) {
    const k = 0.036 / L;
    b.add(xf(cyl(rBot + 0.003, rBot + 0.002, 0.036, seg), bx + (vx * k) / 2, (vy * k) / 2 + lift, bz + (vz * k) / 2, rx, 0, rz), capMat);
  }
}

/** 细长金属拉手：横杆 + 两个支脚。z = 面板正面 */
function barHandle(b, mat, x, y, z, len = 0.12, vertical = false, off = 0.011, r = 0.0045) {
  const bar = cyl(r, r, len, 8);
  b.add(vertical ? xf(bar, x, y, z + off + r) : xf(bar, x, y, z + off + r, 0, 0, Math.PI / 2), mat);
  const d = len / 2 - r * 2.2;
  for (const s of [-1, 1]) {
    const post = cyl(r * 0.8, r * 0.8, off, 6);
    b.add(xf(post, vertical ? x : x + s * d, vertical ? y + s * d : y, z + off / 2, Math.PI / 2), mat);
  }
}
/** 圆钮拉手 */
function knob(b, mat, x, y, z, r = 0.009, off = 0.005) {
  b.add(xf(cyl(r * 0.5, r * 0.5, off, 6), x, y, z + off / 2, Math.PI / 2), mat);
  b.add(xf(sph(r, 8, 6), x, y, z + off + r * 0.5, 0, 0, 0, 1, 1, 0.7), mat);
}

/** 一本书（封面 + 书页）。竖放：厚度沿 X、书脊朝 +Z、底边中点在 (x,y,z)；lying=true 时平放，底面在 y */
function book(b, cover, paper, x, y, z, t, h, d, o = {}) {
  const { ry = 0, rz = 0, lying = false } = o;
  const tb = 0.003, sb = 0.004;
  const parts = [
    [box(tb, h, d), -t / 2 + tb / 2, 0, 0, cover],
    [box(tb, h, d), t / 2 - tb / 2, 0, 0, cover],
    [box(t, h, sb), 0, 0, d / 2 - sb / 2, cover],
    [box(t - 2 * tb, h - 0.008, d - sb - 0.004), 0, -0.002, -sb / 2 + 0.001, paper],
  ];
  for (const [g, ox, oy, oz, m] of parts) {
    xf(g, ox, oy, oz);
    if (lying) b.add(xf(g, x, y + t / 2, z, 0, ry, Math.PI / 2), m);
    else b.add(xf(g, x, y + h / 2, z, 0, ry, rz), m);
  }
}
/** 一排竖放的书：从 x0 排到 x1，lean=true 时末尾加一本斜靠的 */
function bookRow(b, covers, paper, x0, x1, y, zf, seed, lean = true) {
  const R = rnd(seed);
  let x = x0;
  while (true) {
    const t = 0.024 + R() * 0.022, h = 0.19 + R() * 0.075, d = 0.16 + R() * 0.05;
    if (x + t > x1 - (lean ? 0.085 : 0)) break;
    book(b, covers[Math.floor(R() * covers.length)], paper, x + t / 2, y, zf - d / 2, t, h, d);
    x += t + 0.0015;
  }
  if (lean) {
    const t = 0.026, h = 0.23, d = 0.18;
    book(b, covers[Math.floor(R() * covers.length)], paper, x + t / 2 + 0.014, y, zf - d / 2, t, h, d, { rz: -0.22 });
  }
}

/** 小盆栽：陶盆 + 一圈叶片。底部中心 (x,y,z)，s = 缩放 */
function plant(b, potMat, leafMat, x, y, z, s = 1, n = 11) {
  const prof = [[0, 0], [0.036, 0], [0.05, 0.068], [0.054, 0.072], [0.054, 0.086], [0.047, 0.086], [0.044, 0.07], [0, 0.07]];
  b.add(xf(lathe(prof.map(([r, h]) => [r * s, h * s]), 16), x, y, z), potMat);
  for (let i = 0; i < n; i++) {
    const az = (i / n) * Math.PI * 2 + (i % 2) * 0.4;
    const tilt = 0.45 + ((i * 7) % 5) * 0.17;
    const len = (0.085 + ((i * 13) % 4) * 0.015) * s;
    const g = sph(0.5, 8, 5);
    xf(g, 0, 0, 0, 0, 0, 0, 0.036 * s, 0.01 * s, len);
    xf(g, 0, 0, len / 2);
    xf(g, 0, 0, 0, -tilt, 0, 0);
    b.add(xf(g, x, y + 0.068 * s, z, 0, az, 0), leafMat);
  }
}
/** 陶瓷花瓶（kind=0）/ 浅口碗（kind=1） */
function vase(b, mat, x, y, z, s = 1, kind = 0) {
  const prof = kind === 1
    ? [[0, 0], [0.03, 0], [0.052, 0.012], [0.074, 0.036], [0.08, 0.05], [0.074, 0.05], [0.064, 0.03], [0, 0.03]]
    : [[0, 0], [0.028, 0], [0.046, 0.03], [0.05, 0.065], [0.04, 0.11], [0.022, 0.14], [0.02, 0.165], [0.027, 0.18], [0.021, 0.18], [0.016, 0.165], [0, 0.165]];
  b.add(xf(lathe(prof.map(([r, h]) => [r * s, h * s]), 16), x, y, z), mat);
}

// ════════════════════════════════════════════════════════════════════
// 床（双人 / 单人共用）
// ════════════════════════════════════════════════════════════════════
function bedBuild(b, { W, H, color, pillows = 2, panels = 4 }) {
  const duv = M.fabric(color);
  const white = M.fabric(C.white);
  const oat = M.fabric(C.oat);
  const acc = M.fabric(C.terracotta);
  const thr = M.fabric(shade(color, -0.35));
  const wood = M.wood(C.oak);
  const x0 = -W / 2;
  // 腿 + 床架
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    leg(b, wood, sx * (W / 2 - 0.08), 0.1, sz * 0.88, sx * (W / 2 - 0.07), sz * 0.89, 0.032, 0.024);
  }
  b.add(xf(uvWorld(rbox(W - 0.02, 0.2, 1.9, 0.02, 2), 1, 'x'), 0, 0.2, 0.04), wood);
  // 床头板：木质背板 + 软包分格
  b.add(xf(uvWorld(rbox(W, H - 0.1, 0.04, 0.012, 1), 1, 'y'), 0, 0.1 + (H - 0.1) / 2, -0.98), wood);
  const pw = (W - 0.04) / panels, ph = H - 0.36;
  for (let i = 0; i < panels; i++) {
    b.add(xf(puff(pw - 0.006, ph, 0.07, 0.25), x0 + 0.02 + pw / 2 + i * pw, 0.3 + ph / 2, -0.93), oat);
  }
  // 床垫
  b.add(xf(uvWorld(rbox(W - 0.1, 0.22, 1.86, 0.05, 2), 1.2), 0, 0.39, 0.045), white);
  // 被子（4 道绗缝分格，蓬松）+ 被头反折
  const dw = W - 0.04;
  const seg = 1.36 / 4;
  for (let i = 0; i < 4; i++) b.add(xf(puff(dw, 0.17, seg), 0, 0.525, -0.38 + seg / 2 + i * seg), duv);
  b.add(xf(uvWorld(rbox(dw + 0.02, 0.06, 0.27, 0.03, 2), 1.2), 0, 0.615, -0.27), white);
  // 枕头 + 点缀抱枕
  const px = pillows === 2 ? (W - 0.1) / 4 : 0;
  for (const s of pillows === 2 ? [-1, 1] : [0]) {
    b.add(xf(uvWorld(pillow(0.68, 0.15, 0.4, 0.55, 0.6), 1.2), s * px, 0.575, -0.66, 0.22, 0, 0), white);
    b.add(throwPillow(0.4, 0.12, 0.4, s * px * 0.95, 0.66, -0.47, 0.55, -s * 0.12), acc);
  }
  // 床尾搭毯（主体 + 两侧垂边）
  b.add(xf(uvWorld(rbox(dw + 0.03, 0.045, 0.4, 0.02, 2), 1.2), 0, 0.632, 0.74), thr);
  for (const s of [-1, 1]) b.add(xf(uvWorld(rbox(0.04, 0.17, 0.4, 0.02, 2), 1.2), s * (dw / 2 - 0.002), 0.58, 0.74), thr);
}

// ════════════════════════════════════════════════════════════════════
// 家具清单
// ════════════════════════════════════════════════════════════════════
export const ITEMS = [
  // ───────────────────────── 客厅 ─────────────────────────
  {
    id: 'sofa-3',
    name: '三人沙发',
    cat: 'living',
    w: 2.2, d: 0.95, h: 0.82,
    colors: ['#8d9aa6', '#c9b79c', '#5f7f7a'],
    build({ color = '#8d9aa6' } = {}) {
      const b = new Builder();
      const fab = M.fabric(color), dark = M.fabric(shade(color, -0.2)), wood = M.wood(C.oak);
      const p1 = M.fabric(C.terracotta), p2 = M.fabric('#ece5d8');
      const W = 2.2, D = 0.95, armW = 0.18, tB = 0.15, legH = 0.1, baseH = 0.17, y1 = legH + baseH;
      const inner = W - armW * 2, gap = 0.012, n = 3;
      const cw = (inner - gap * (n - 1)) / n;
      // 底座 + 靠背框
      b.add(xf(uvWorld(rbox(W - 0.04, baseH, D - 0.03, 0.03, 2), 1.2), 0, legH + baseH / 2, 0), dark);
      b.add(xf(uvWorld(rbox(inner + 0.04, 0.48, tB, 0.05, 2), 1.2), 0, y1 + 0.24, -D / 2 + tB / 2), dark);
      // 扶手
      for (const s of [-1, 1]) b.add(xf(puff(armW, 0.5, D), (s * (W - armW)) / 2, legH + 0.25, 0), fab);
      // 坐垫 + 靠背垫
      const z0 = -D / 2 + tB - 0.01, z1 = D / 2 - 0.005;
      for (let i = 0; i < n; i++) {
        const x = -inner / 2 + cw / 2 + i * (cw + gap);
        b.add(xf(puff(cw, 0.17, z1 - z0), x, y1 + 0.085, (z0 + z1) / 2), fab);
        b.add(xf(puff(cw, 0.4, 0.19), x, 0.62, -D / 2 + tB + 0.12, -0.16), fab);
      }
      // 点缀抱枕
      b.add(throwPillow(0.38, 0.14, 0.36, -inner / 2 + 0.2, 0.6, 0.04, 1.15, 0.3), p1);
      b.add(throwPillow(0.38, 0.14, 0.36, inner / 2 - 0.2, 0.6, 0.04, 1.15, -0.3), p2);
      // 腿
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.98, legH, sz * 0.38, sx * 1.0, sz * 0.4);
      return b.build('sofa-3');
    },
  },
  {
    id: 'sofa-l',
    name: 'L 型转角沙发',
    cat: 'living',
    w: 2.5, d: 3.67, h: 0.82,
    colors: ['#c9b79c', '#8d9aa6', '#5f7f7a'],
    build({ color = '#c9b79c' } = {}) {
      const b = new Builder();
      const fab = M.fabric(color), dark = M.fabric(shade(color, -0.2)), wood = M.wood(C.oak);
      const p1 = M.fabric(C.terracotta), p2 = M.fabric('#ece5d8'), p3 = M.fabric(C.sage);
      const X0 = -1.25, X1 = 1.25, Z0 = -1.835, Z1 = 1.835;
      const armW = 0.18, tA = 0.18, tB = 0.1, legH = 0.1, baseH = 0.17, y1 = legH + baseH, gap = 0.012, n = 3;
      const xa = X0 + armW;      // A 段坐垫左端
      const xb = X1 - tB;        // B 段靠背板内侧面
      const xc = X1 - 0.76;      // B 段外沿
      const za = Z0 + 1.04;      // A 段前沿
      const zb = Z1 - armW;      // B 段坐垫末端
      // L 形底座
      const base = [[X0 + 0.015, Z0 + 0.015], [X1 - 0.015, Z0 + 0.015], [X1 - 0.015, Z1 - 0.015], [xc + 0.015, Z1 - 0.015], [xc + 0.015, za + 0.015], [X0 + 0.015, za + 0.015]];
      b.add(xf(uvWorld(prism(base, baseH, 0.012), 1.2), 0, legH, 0), dark);
      // L 形靠背框（外角倒圆）
      const back = roundPoly(
        [[xa - 0.02, Z0], [X1, Z0], [X1, zb + 0.02], [xb, zb + 0.02], [xb, Z0 + tA], [xa - 0.02, Z0 + tA]],
        [0, 0.06, 0, 0, 0.03, 0], 5,
      );
      b.add(xf(uvWorld(prism(back, 0.48, 0.02), 1.2), 0, y1, 0), dark);
      // 扶手：西端（A 段）+ 南端（B 段）
      b.add(xf(puff(armW, 0.5, 1.04), X0 + armW / 2, legH + 0.25, Z0 + 0.52), fab);
      b.add(xf(puff(0.76, 0.5, armW), X1 - 0.38, legH + 0.25, Z1 - armW / 2), fab);
      // A 段：3 坐垫 + 3 靠背垫
      const wA = (xb - xa - gap * (n - 1)) / n;
      const zA0 = Z0 + tA - 0.01, zA1 = za - 0.005;
      for (let i = 0; i < n; i++) {
        const x = xa + wA / 2 + i * (wA + gap);
        b.add(xf(puff(wA, 0.17, zA1 - zA0), x, y1 + 0.085, (zA0 + zA1) / 2), fab);
        b.add(xf(puff(wA, 0.4, 0.19), x, 0.62, Z0 + tA + 0.12, -0.16), fab);
      }
      // B 段：3 坐垫 + 3 靠背垫（外加转角 1 块靠背垫）
      const wB = (zb - za - gap * n) / n;
      const xB0 = xc + 0.005, xB1 = xb - 0.005;
      for (let i = 0; i < n; i++) {
        const z = za + gap + wB / 2 + i * (wB + gap);
        b.add(xf(puff(xB1 - xB0, 0.17, wB), (xB0 + xB1) / 2, y1 + 0.085, z), fab);
        b.add(xf(puff(0.15, 0.4, wB), xb - 0.111, 0.62, z, 0, 0, -0.16), fab);
      }
      const zc0 = Z0 + tA + 0.25, zc1 = za - gap;
      b.add(xf(puff(0.15, 0.4, zc1 - zc0), xb - 0.111, 0.62, (zc0 + zc1) / 2, 0, 0, -0.16), fab);
      // 点缀抱枕：转角 / 西端 / 南端
      b.add(throwPillow(0.38, 0.14, 0.38, 0.84, 0.62, -1.32, 1.1, -Math.PI / 4), p1);
      b.add(throwPillow(0.36, 0.14, 0.36, xa + 0.2, 0.6, -1.0, 1.15, 0.45), p2);
      b.add(throwPillow(0.36, 0.14, 0.36, 0.8, 0.6, zb - 0.2, 1.15, -0.9), p3);
      // 腿
      const L = [
        [X0 + 0.09, Z0 + 0.09], [X1 - 0.09, Z0 + 0.09], [X1 - 0.09, Z1 - 0.09], [xc + 0.09, Z1 - 0.09],
        [xc + 0.09, za - 0.09], [X0 + 0.09, za - 0.09], [0.1, Z0 + 0.09], [X1 - 0.09, 0.45],
      ];
      for (const [x, z] of L) {
        const sx = Math.sign(x) || 0, sz = Math.sign(z - 0.5) || 0;
        leg(b, wood, x, legH, z, x + sx * 0.02, z + sz * 0.02);
      }
      return b.build('sofa-l');
    },
  },
  {
    id: 'armchair',
    name: '单人沙发',
    cat: 'living',
    w: 0.8, d: 0.85, h: 0.8,
    colors: ['#c9b79c', '#5f7f7a', '#8d9aa6'],
    build({ color = '#c9b79c' } = {}) {
      const b = new Builder();
      const fab = M.fabric(color), dark = M.fabric(shade(color, -0.2)), wood = M.wood(C.oak), acc = M.fabric(C.terracotta);
      const W = 0.8, D = 0.85, armW = 0.14, tB = 0.13, legH = 0.12, baseH = 0.15, y1 = legH + baseH;
      const inner = W - armW * 2;
      b.add(xf(uvWorld(rbox(W - 0.04, baseH, D - 0.03, 0.03, 2), 1.2), 0, legH + baseH / 2, 0), dark);
      b.add(xf(uvWorld(rbox(inner + 0.04, 0.46, tB, 0.05, 2), 1.2), 0, y1 + 0.23, -D / 2 + tB / 2), dark);
      for (const s of [-1, 1]) b.add(xf(puff(armW, 0.48, D), (s * (W - armW)) / 2, legH + 0.24, 0), fab);
      const z0 = -D / 2 + tB - 0.01, z1 = D / 2 - 0.005;
      b.add(xf(puff(inner - 0.01, 0.17, z1 - z0), 0, y1 + 0.085, (z0 + z1) / 2), fab);
      b.add(xf(puff(inner - 0.01, 0.38, 0.19), 0, 0.61, -D / 2 + tB + 0.12, -0.16), fab);
      b.add(throwPillow(0.34, 0.12, 0.24, 0, 0.56, 0.03, 1.0, 0), acc);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.33, legH, sz * 0.36, sx * 0.35, sz * 0.38, 0.024, 0.017);
      return b.build('armchair');
    },
  },
  {
    id: 'coffee-table',
    name: '茶几',
    cat: 'living',
    w: 0.85, d: 1.25, h: 0.42,
    colors: ['#e9e5dc', '#cfc8bb', '#6b6f73'],
    build({ color = '#e9e5dc' } = {}) {
      const b = new Builder();
      const top = M.stone(color), wood = M.wood(C.oak), brass = M.brass(), cer = M.ceramic(), leaf = M.leaf();
      const b1 = M.matte('#5f7f7a'), b2 = M.matte(C.terracotta), paper = M.matte('#f3efe6');
      // 石材台面
      b.add(xf(slab(0.85, 1.25, 0.04, 0.09, 0.008), 0, 0.38, 0), top);
      // 腿 + 望板 + 下层搁板
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.34, 0.38, sz * 0.54, sx * 0.37, sz * 0.57, 0.024, 0.016);
      for (const s of [-1, 1]) {
        b.add(xf(uvWorld(rbox(0.66, 0.045, 0.022, 0.006, 1), 1, 'x'), 0, 0.3575, s * 0.54), wood);
        b.add(xf(uvWorld(rbox(0.022, 0.045, 1.06, 0.006, 1), 1, 'z'), s * 0.34, 0.3575, 0), wood);
      }
      b.add(xf(prism(rrect(0.7, 1.1, 0.05), 0.022, 0.006, { swap: true }), 0, 0.13, 0), wood);
      // 托盘 + 小花瓶
      b.add(xf(prism(circle(0.15, 28), 0.008, 0.003), -0.14, 0.42, -0.2), brass);
      b.add(xf(torus(0.148, 0.007, 6, 28), -0.14, 0.428, -0.2), brass);
      vase(b, cer, -0.17, 0.428, -0.23, 0.62);
      // 两本书
      book(b, b1, paper, 0.17, 0.42, 0.36, 0.028, 0.26, 0.19, { lying: true, ry: 0.12 });
      book(b, b2, paper, 0.17, 0.448, 0.36, 0.022, 0.24, 0.17, { lying: true, ry: -0.2 });
      // 小盆栽
      plant(b, cer, leaf, 0.17, 0.42, -0.38, 1.1);
      return b.build('coffee-table');
    },
  },
  {
    id: 'side-table',
    name: '边几',
    cat: 'living',
    w: 0.6, d: 0.6, h: 0.55,
    colors: ['#c79a66', '#8a6244', '#dcc09a'],
    build({ color = '#c79a66' } = {}) {
      const b = new Builder();
      const wood = M.wood(color), brass = M.brass();
      b.add(xf(prism(circle(0.3, 40), 0.03, 0.008), 0, 0.52, 0), wood);
      b.add(xf(prism(circle(0.222, 32), 0.016, 0.005), 0, 0.19, 0), wood);
      for (const a of [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6]) {
        leg(b, wood, Math.cos(a) * 0.19, 0.525, Math.sin(a) * 0.19, Math.cos(a) * 0.255, Math.sin(a) * 0.255, 0.02, 0.013, 10, brass);
      }
      return b.build('side-table');
    },
  },
  {
    id: 'tv-console',
    name: '电视柜',
    cat: 'living',
    w: 2.0, d: 0.45, h: 1.3,
    colors: ['#e9e4da', '#8d9aa6', '#5f7f7a'],
    build({ color = '#e9e4da' } = {}) {
      const b = new Builder();
      const lac = M.satin(color), wood = M.wood(C.oak), brass = M.brass(), metal = M.darkMetal(), screen = M.gloss(C.ink);
      const b1 = M.matte('#5f7f7a'), paper = M.matte('#f3efe6'), cer = M.ceramic();
      const legH = 0.14, y0 = legH, y1 = 0.5, zF = 0.185, t = 0.024;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.9, legH, sz * 0.15, sx * 0.93, sz * 0.17, 0.026, 0.018);
      // 柜体：顶板 / 底板 / 侧板 / 隔板 / 背板 / 中层搁板
      b.add(xf(rbox(1.99, t, 0.41, 0.008, 1), 0, y0 + t / 2, -0.02), lac);
      b.add(xf(rbox(2.0, 0.026, 0.45, 0.01, 1), 0, y1 - 0.013, 0), lac);
      for (const s of [-1, 1]) {
        b.add(xf(rbox(t, 0.31, 0.41, 0.008, 1), s * 0.983, 0.32, -0.02), lac);
        b.add(xf(rbox(0.02, 0.31, 0.39, 0.006, 1), s * 0.33, 0.32, -0.025), lac);
      }
      b.add(xf(rbox(1.95, 0.31, 0.012, 0.004, 1), 0, 0.32, -0.212), lac);
      b.add(xf(rbox(0.64, 0.018, 0.37, 0.006, 1), 0, 0.32, -0.035), lac);
      // 两侧柜门 + 拉手
      for (const s of [-1, 1]) {
        b.add(xf(rbox(0.628, 0.301, 0.018, 0.006, 1), s * 0.658, 0.3195, zF + 0.009), lac);
        barHandle(b, brass, s * 0.658, 0.435, zF + 0.018, 0.14, false, 0.011, 0.0045);
      }
      // 中间开放格：机顶盒 + 书 + 花瓶
      b.add(xf(rbox(0.34, 0.05, 0.24, 0.008, 1), -0.08, 0.189, -0.03), metal);
      book(b, b1, paper, 0.13, 0.329, -0.03, 0.03, 0.24, 0.17, { lying: true, ry: 0.06 });
      vase(b, cer, -0.2, 0.329, -0.03, 0.7);
      // 平板电视
      b.add(xf(rbox(0.46, 0.014, 0.22, 0.006, 1), 0, 0.507, -0.06), metal);
      b.add(xf(rbox(0.07, 0.07, 0.03, 0.006, 1), 0, 0.545, -0.085), metal);
      b.add(xf(rbox(1.32, 0.74, 0.03, 0.008, 1), 0, 0.93, -0.085), metal);
      b.add(xf(rbox(1.29, 0.71, 0.006, 0.003, 1), 0, 0.93, -0.069), screen);
      return b.build('tv-console');
    },
  },
  {
    id: 'dining-table',
    name: '餐桌',
    cat: 'living',
    w: 1.6, d: 0.9, h: 0.75,
    colors: ['#c79a66', '#8a6244', '#dcc09a'],
    build({ color = '#c79a66' } = {}) {
      const b = new Builder();
      const wood = M.wood(color), linen = M.fabric('#e9e2d3'), stripe = M.fabric(C.sage);
      b.add(xf(prism(rrect(1.6, 0.9, 0.07), 0.04, 0.01), 0, 0.71, 0), wood);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.7, 0.71, sz * 0.35, sx * 0.745, sz * 0.395, 0.034, 0.024, 14);
      for (const s of [-1, 1]) {
        b.add(xf(uvWorld(rbox(1.36, 0.07, 0.024, 0.006, 1), 1, 'x'), 0, 0.675, s * 0.34), wood);
        b.add(xf(uvWorld(rbox(0.024, 0.07, 0.66, 0.006, 1), 1, 'z'), s * 0.69, 0.675, 0), wood);
      }
      // 亚麻桌旗（两端各一道灰绿条纹）
      b.add(xf(uvWorld(rbox(1.5, 0.006, 0.28, 0.003, 1), 1.2), 0, 0.752, 0), linen);
      for (const s of [-1, 1]) b.add(xf(uvWorld(rbox(0.025, 0.007, 0.28, 0.003, 1), 1.2), s * 0.66, 0.7525, 0), stripe);
      return b.build('dining-table');
    },
  },
  {
    id: 'dining-chair',
    name: '餐椅',
    cat: 'living',
    w: 0.46, d: 0.5, h: 0.85,
    colors: ['#8d9aa6', '#c9b79c', '#5f7f7a'],
    build({ color = '#8d9aa6' } = {}) {
      const b = new Builder();
      const wood = M.wood(C.oak), fab = M.fabric(color);
      for (const s of [-1, 1]) {
        leg(b, wood, s * 0.185, 0.43, 0.215, s * 0.19, 0.22, 0.017, 0.013, 10);     // 前腿
        leg(b, wood, s * 0.185, 0.85, -0.232, s * 0.19, -0.215, 0.013, 0.018, 10);   // 后腿（略后倾）
        b.add(xf(uvWorld(rbox(0.016, 0.02, 0.4, 0.005, 1), 1, 'z'), s * 0.187, 0.17, 0), wood);
      }
      b.add(xf(uvWorld(rbox(0.4, 0.04, 0.4, 0.008, 1), 1, 'x'), 0, 0.43, 0), wood);
      b.add(xf(puff(0.44, 0.055, 0.43), 0, 0.465, 0.01), fab);
      // 弧形软包靠背（以底边中点为轴略后仰）
      const back = prism(arcBand(0.32, 0.046, 0.62, 8, 0), 0.26, 0.018);
      xf(back, 0, -0.13, 0);
      b.add(xf(uvWorld(back, 1.2), 0, 0.72, -0.205, -0.14, 0, 0), fab);
      return b.build('dining-chair');
    },
  },
  {
    id: 'bookshelf',
    name: '书架',
    cat: 'living',
    w: 0.9, d: 0.35, h: 1.9,
    colors: ['#c79a66', '#dcc09a', '#8a6244'],
    build({ color = '#c79a66' } = {}) {
      const b = new Builder();
      const wood = M.wood(color), dark = M.wood(shade(color, -0.25));
      const covers = [M.matte('#5f7f7a'), M.matte(C.terracotta), M.matte('#e6dccb')];
      const paper = M.matte('#f3efe6'), cer = M.ceramic(), leaf = M.leaf();
      const W = 0.9, T = 0.022, zc = 0, wi = W - 2 * T, zf = 0.13;
      for (const s of [-1, 1]) b.add(xf(uvWorld(rbox(T, 1.82, 0.35, 0.008, 1), 1, 'y'), (s * (W - T)) / 2, 0.99, zc), wood);
      b.add(xf(uvWorld(rbox(wi, T, 0.35, 0.006, 1), 1, 'x'), 0, 1.9 - T / 2, zc), wood);
      b.add(xf(uvWorld(rbox(wi, T, 0.35, 0.006, 1), 1, 'x'), 0, 0.091, zc), wood);
      b.add(xf(rbox(wi, 1.78, 0.008, 0.002, 1), 0, 0.99, -0.168), dark);
      b.add(xf(rbox(wi, 0.08, 0.3, 0.004, 1), 0, 0.04, -0.025), dark);
      for (const y of [0.45, 0.8, 1.15, 1.5]) b.add(xf(uvWorld(rbox(wi, 0.02, 0.31, 0.006, 1), 1, 'x'), 0, y, -0.02), wood);
      // 第 1 层：大开本书 + 收纳盒
      bookRow(b, covers, paper, -0.42, 0.0, 0.102, zf, 11);
      b.add(xf(rbox(0.28, 0.2, 0.25, 0.012, 1), 0.25, 0.202, -0.02), covers[2]);
      // 第 2 层：花瓶 + 平放书堆 + 一排书
      vase(b, cer, -0.3, 0.46, -0.01, 0.95);
      book(b, covers[0], paper, -0.03, 0.46, -0.01, 0.03, 0.25, 0.18, { lying: true, ry: 0.05 });
      book(b, covers[1], paper, -0.03, 0.49, -0.01, 0.026, 0.24, 0.17, { lying: true, ry: -0.08 });
      book(b, covers[2], paper, -0.03, 0.516, -0.01, 0.022, 0.22, 0.16, { lying: true, ry: 0.1 });
      bookRow(b, covers, paper, 0.14, 0.42, 0.46, zf, 23, false);
      // 第 3 层：一排书 + 小盆栽
      bookRow(b, covers, paper, -0.42, 0.12, 0.81, zf, 37);
      plant(b, cer, leaf, 0.3, 0.81, -0.01, 1.05);
      // 第 4 层：相框 + 书堆 + 浅口碗
      const frame = rbox(0.2, 0.26, 0.016, 0.004, 1);
      const pic = rbox(0.15, 0.21, 0.004, 0.001, 1);
      xf(pic, 0, 0, 0.008);
      b.add(xf(frame, -0.27, 1.29, -0.09, -0.14, 0, 0), wood);
      b.add(xf(pic, -0.27, 1.29, -0.09, -0.14, 0, 0), covers[1]);
      book(b, covers[2], paper, 0.03, 1.16, -0.01, 0.028, 0.25, 0.18, { lying: true, ry: -0.06 });
      book(b, covers[0], paper, 0.03, 1.188, -0.01, 0.024, 0.23, 0.17, { lying: true, ry: 0.09 });
      vase(b, cer, 0.3, 1.16, -0.01, 0.9, 1);
      // 第 5 层：一排书 + 高花瓶 + 书堆
      bookRow(b, covers, paper, -0.42, -0.1, 1.51, zf, 53);
      vase(b, cer, 0.08, 1.51, -0.01, 1.1);
      book(b, covers[1], paper, 0.3, 1.51, -0.01, 0.03, 0.24, 0.18, { lying: true, ry: 0.07 });
      book(b, covers[2], paper, 0.3, 1.54, -0.01, 0.024, 0.22, 0.16, { lying: true, ry: -0.12 });
      return b.build('bookshelf');
    },
  },
  {
    id: 'shoe-cabinet',
    name: '玄关柜',
    cat: 'living',
    w: 1.0, d: 0.35, h: 1.05,
    colors: ['#e9e4da', '#8fa39a', '#c9b79c'],
    build({ color = '#e9e4da' } = {}) {
      const b = new Builder();
      const lac = M.satin(color), wood = M.wood(C.oak), brass = M.brass(), cer = M.ceramic();
      const b1 = M.matte('#5f7f7a'), b2 = M.matte(C.terracotta), paper = M.matte('#f3efe6');
      const legH = 0.14;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.44, legH, sz * 0.11, sx * 0.46, sz * 0.125, 0.024, 0.016);
      // 下柜 + 三扇门
      b.add(xf(rbox(0.99, 0.66, 0.315, 0.012, 1), 0, 0.47, -0.0175), lac);
      const dw = (0.99 - 0.016) / 3;
      for (let i = -1; i <= 1; i++) {
        const x = i * (dw + 0.004);
        b.add(xf(rbox(dw, 0.648, 0.018, 0.006, 1), x, 0.47, 0.149), lac);
        knob(b, brass, x, 0.74, 0.158, 0.009, 0.005);
      }
      // 上部开放格（放钥匙）+ 木质台面
      for (const s of [-1, 1]) b.add(xf(rbox(0.02, 0.19, 0.315, 0.006, 1), s * 0.485, 0.895, -0.0175), lac);
      b.add(xf(rbox(0.95, 0.19, 0.012, 0.004, 1), 0, 0.895, -0.169), lac);
      b.add(xf(uvWorld(rbox(1.0, 0.025, 0.35, 0.008, 1), 1, 'x'), 0, 0.9875, 0), wood);
      // 台面小物：钥匙碗 + 两本书
      vase(b, cer, 0.27, 1.0, 0.01, 0.95, 1);
      book(b, b1, paper, -0.26, 1.0, 0.0, 0.026, 0.24, 0.17, { lying: true, ry: 0.1 });
      book(b, b2, paper, -0.26, 1.026, 0.0, 0.02, 0.22, 0.16, { lying: true, ry: -0.15 });
      return b.build('shoe-cabinet');
    },
  },
  {
    id: 'pouf',
    name: '脚凳',
    cat: 'living',
    w: 0.5, d: 0.5, h: 0.4,
    colors: ['#c9b79c', '#5f7f7a', '#c47f5a'],
    build({ color = '#c9b79c' } = {}) {
      const b = new Builder();
      const fab = M.fabric(color), dark = M.fabric(shade(color, -0.25)), wood = M.wood(C.oak);
      b.add(xf(cyl(0.19, 0.19, 0.03, 28), 0, 0.015, 0), wood);
      const prof = [[0, 0.03], [0.17, 0.03], [0.222, 0.05], [0.247, 0.1], [0.25, 0.2], [0.245, 0.29], [0.222, 0.345], [0.17, 0.38], [0.1, 0.396], [0, 0.4]];
      b.add(uvWorld(lathe(prof, 32), 1.2), fab);
      b.add(xf(torus(0.243, 0.006, 5, 36), 0, 0.1, 0), dark);
      b.add(xf(torus(0.222, 0.006, 5, 36), 0, 0.345, 0), dark);
      b.add(xf(sph(0.024, 10, 6), 0, 0.396, 0, 0, 0, 0, 1, 0.35, 1), dark);
      return b.build('pouf');
    },
  },

  // ───────────────────────── 卧室 ─────────────────────────
  {
    id: 'bed-double',
    name: '双人床',
    cat: 'bedroom',
    w: 1.8, d: 2.0, h: 1.0,
    colors: ['#8d9aa6', '#c9b79c', '#5f7f7a'],
    build({ color = '#8d9aa6' } = {}) {
      const b = new Builder();
      bedBuild(b, { W: 1.8, H: 1.0, color, pillows: 2, panels: 4 });
      return b.build('bed-double');
    },
  },
  {
    id: 'bed-single',
    name: '单人床',
    cat: 'bedroom',
    w: 1.2, d: 2.0, h: 0.9,
    colors: ['#c9b79c', '#8d9aa6', '#5f7f7a'],
    build({ color = '#c9b79c' } = {}) {
      const b = new Builder();
      bedBuild(b, { W: 1.2, H: 0.9, color, pillows: 1, panels: 3 });
      return b.build('bed-single');
    },
  },
  {
    id: 'nightstand',
    name: '床头柜',
    cat: 'bedroom',
    w: 0.45, d: 0.4, h: 0.5,
    colors: ['#e9e4da', '#8fa39a', '#c9b79c'],
    build({ color = '#e9e4da' } = {}) {
      const b = new Builder();
      const lac = M.satin(color), body = M.satin(shade(color, -0.12)), wood = M.wood(C.oak), brass = M.brass();
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.185, 0.15, sz * 0.15, sx * 0.195, sz * 0.16, 0.02, 0.014);
      b.add(xf(rbox(0.44, 0.325, 0.36, 0.012, 1), 0, 0.3125, -0.015), body);
      b.add(xf(uvWorld(rbox(0.45, 0.025, 0.4, 0.008, 1), 1, 'x'), 0, 0.4875, 0), wood);
      for (const y of [0.235, 0.395]) {
        b.add(xf(rbox(0.42, 0.15, 0.018, 0.006, 1), 0, y, 0.174), lac);
        barHandle(b, brass, 0, y, 0.183, 0.12, false, 0.009, 0.004);
      }
      return b.build('nightstand');
    },
  },
  {
    id: 'wardrobe',
    name: '衣柜',
    cat: 'bedroom',
    w: 1.6, d: 0.6, h: 2.2,
    colors: ['#e9e4da', '#8fa39a', '#8d9aa6'],
    build({ color = '#e9e4da' } = {}) {
      const b = new Builder();
      const lac = M.satin(color), kick = M.satin(shade(color, -0.35)), wood = M.wood(C.oak), brass = M.brass();
      b.add(xf(rbox(1.56, 0.08, 0.52, 0.004, 1), 0, 0.04, -0.04), kick);
      b.add(xf(rbox(1.59, 2.09, 0.55, 0.012, 1), 0, 1.125, -0.025), lac);
      b.add(xf(uvWorld(rbox(1.6, 0.03, 0.59, 0.008, 1), 1, 'x'), 0, 2.185, -0.005), wood);
      const dw = (1.59 - 0.02) / 4;
      for (let i = 0; i < 4; i++) {
        const x = -0.791 + dw / 2 + i * (dw + 0.004);
        b.add(xf(rbox(dw, 2.07, 0.02, 0.006, 1), x, 1.125, 0.26), lac);
      }
      for (const cx of [-0.3965, 0.3965]) for (const s of [-1, 1]) barHandle(b, brass, cx + s * 0.035, 1.15, 0.27, 0.7, true, 0.014, 0.006);
      return b.build('wardrobe');
    },
  },
  {
    id: 'dresser',
    name: '梳妆台',
    cat: 'bedroom',
    w: 1.0, d: 0.45, h: 1.3,
    colors: ['#e9e4da', '#c9b79c', '#8fa39a'],
    build({ color = '#e9e4da' } = {}) {
      const b = new Builder();
      const lac = M.satin(color), wood = M.wood(C.oak), brass = M.brass(), mirror = M.mirror(), cer = M.ceramic(), box = M.matte(C.terracotta);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.44, 0.12, sz * 0.165, sx * 0.455, sz * 0.175, 0.024, 0.016);
      b.add(xf(rbox(0.99, 0.66, 0.4, 0.012, 1), 0, 0.45, -0.025), lac);
      b.add(xf(uvWorld(rbox(1.0, 0.022, 0.45, 0.008, 1), 1, 'x'), 0, 0.789, 0), wood);
      // 2 列 × 3 行抽屉
      const dw = (0.99 - 0.012) / 2, dh = (0.66 - 0.016) / 3;
      for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) {
        const x = sx * (dw / 2 + 0.002), y = 0.124 + dh / 2 + j * (dh + 0.004);
        b.add(xf(rbox(dw, dh, 0.018, 0.006, 1), x, y, 0.184), lac);
        barHandle(b, brass, x, y, 0.193, 0.16, false, 0.014, 0.005);
      }
      // 圆镜：细黄铜框 + 支杆 + 底座
      b.add(xf(torus(0.232, 0.008, 8, 44), 0, 1.06, -0.15, Math.PI / 2), brass);
      b.add(xf(cyl(0.23, 0.23, 0.008, 44), 0, 1.06, -0.152, Math.PI / 2), mirror);
      b.add(xf(cyl(0.007, 0.007, 0.06, 8), 0, 0.825, -0.15), brass);
      b.add(xf(cyl(0.06, 0.07, 0.012, 20), 0, 0.806, -0.15), brass);
      // 台面小物：花瓶 + 首饰盒
      vase(b, cer, -0.3, 0.8, 0.0, 0.75);
      b.add(xf(rbox(0.13, 0.05, 0.09, 0.008, 1), 0.3, 0.825, 0.02), box);
      return b.build('dresser');
    },
  },
  {
    id: 'desk',
    name: '书桌',
    cat: 'bedroom',
    w: 1.2, d: 0.6, h: 0.75,
    colors: ['#c79a66', '#8a6244', '#dcc09a'],
    build({ color = '#c79a66' } = {}) {
      const b = new Builder();
      const wood = M.wood(color), white = M.satin(C.white), brass = M.brass();
      b.add(xf(prism(rrect(1.2, 0.6, 0.05), 0.035, 0.008), 0, 0.715, 0), wood);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.54, 0.715, sz * 0.24, sx * 0.565, sz * 0.26, 0.028, 0.02);
      b.add(xf(uvWorld(rbox(1.04, 0.07, 0.02, 0.006, 1), 1, 'x'), 0, 0.68, -0.235), wood);
      for (const s of [-1, 1]) b.add(xf(uvWorld(rbox(0.02, 0.07, 0.46, 0.006, 1), 1, 'z'), s * 0.53, 0.68, 0), wood);
      // 抽屉
      b.add(xf(rbox(0.46, 0.13, 0.44, 0.008, 1), 0.26, 0.65, 0.03), white);
      b.add(xf(rbox(0.44, 0.114, 0.016, 0.006, 1), 0.26, 0.65, 0.258), white);
      knob(b, brass, 0.26, 0.65, 0.266, 0.009, 0.005);
      return b.build('desk');
    },
  },
  {
    id: 'desk-chair',
    name: '书桌椅',
    cat: 'bedroom',
    w: 0.5, d: 0.5, h: 0.9,
    colors: ['#5f7f7a', '#8d9aa6', '#c9b79c'],
    build({ color = '#5f7f7a' } = {}) {
      const b = new Builder();
      const fab = M.fabric(color), shell = M.satin(C.charcoal), metal = M.darkMetal();
      // 五星脚 + 脚轮
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + Math.PI / 10;
        b.add(xf(rbox(0.23, 0.02, 0.036, 0.006, 1), Math.cos(a) * 0.115, 0.06, Math.sin(a) * 0.115, 0, -a, 0), metal);
        b.add(xf(sph(0.022, 8, 6), Math.cos(a) * 0.218, 0.022, Math.sin(a) * 0.218), metal);
      }
      b.add(xf(cyl(0.035, 0.045, 0.05, 12), 0, 0.07, 0), metal);
      b.add(xf(cyl(0.02, 0.02, 0.3, 10), 0, 0.24, 0), metal);
      // 坐垫 + 托壳
      b.add(xf(rbox(0.46, 0.03, 0.44, 0.012, 1), 0, 0.4, 0), shell);
      b.add(xf(puff(0.44, 0.06, 0.42), 0, 0.44, 0), fab);
      // 弧形靠背 + 支撑
      const back = prism(arcBand(0.3, 0.045, 0.66, 8, 0), 0.34, 0.014);
      xf(back, 0, -0.17, 0);
      b.add(xf(uvWorld(back, 1.2), 0, 0.72, -0.185, -0.1, 0, 0), fab);
      b.add(xf(rbox(0.06, 0.22, 0.02, 0.006, 1), 0, 0.5, -0.218, -0.1, 0, 0), shell);
      return b.build('desk-chair');
    },
  },
  {
    id: 'bench',
    name: '床尾凳',
    cat: 'bedroom',
    w: 1.2, d: 0.4, h: 0.45,
    colors: ['#c9b79c', '#8d9aa6', '#5f7f7a'],
    build({ color = '#c9b79c' } = {}) {
      const b = new Builder();
      const fab = M.fabric(color), wood = M.wood(C.oak);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) leg(b, wood, sx * 0.54, 0.33, sz * 0.14, sx * 0.56, sz * 0.15, 0.024, 0.017);
      for (const s of [-1, 1]) {
        b.add(xf(uvWorld(rbox(1.06, 0.05, 0.022, 0.006, 1), 1, 'x'), 0, 0.305, s * 0.135), wood);
        b.add(xf(uvWorld(rbox(0.022, 0.05, 0.25, 0.006, 1), 1, 'z'), s * 0.53, 0.305, 0), wood);
      }
      b.add(xf(uvWorld(rbox(1.08, 0.02, 0.02, 0.006, 1), 1, 'x'), 0, 0.12, 0), wood);
      for (const x of [-0.4, 0, 0.4]) b.add(xf(puff(0.392, 0.1, 0.4), x, 0.385, 0), fab);
      return b.build('bench');
    },
  },
];
