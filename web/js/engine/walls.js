// engine/walls.js —— 墙体与洞口：几何生成、墙体显示模式（全高/剖切/半高/隐藏）、洞口构件
import * as THREE from '../lib/three.js';
import { merge, box, cyl } from '../lib/geo.js';
import { WALL_PAINTS } from '../lib/materials.js';

const TOL = 0.1; // 端点吸附到其他墙中心线的容差（米）
const EPS = 0.005;
export const LOW_H = 0.32;
export const HALF_H = 1.3;

const paint = (id) => {
  const p = WALL_PAINTS.find((q) => q.id === id);
  return new THREE.Color(p ? p.color : '#f4f1ea');
};
const C_CAP = new THREE.Color('#fbf9f4');
const C_BASE = new THREE.Color('#f8f6f1');
const C_BASE_DARK = new THREE.Color('#2c2e32'); // 实景风格：黑钛踢脚线
const C_REVEAL = new THREE.Color('#f3f0ea');

/** 四边形写入器：自动修正绕序，保证法线朝向 nHint */
class QuadWriter {
  constructor() {
    this.p = [];
    this.n = [];
    this.c = [];
  }
  quad(a, b, c, d, nHint, color) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let nx = e1[1] * e2[2] - e1[2] * e2[1];
    let ny = e1[2] * e2[0] - e1[0] * e2[2];
    let nz = e1[0] * e2[1] - e1[1] * e2[0];
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    if (nx * nHint[0] + ny * nHint[1] + nz * nHint[2] < 0) {
      [b, d] = [d, b];
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
    for (const v of [a, b, c, a, c, d]) {
      this.p.push(v[0], v[1], v[2]);
      this.n.push(nx, ny, nz);
      this.c.push(color.r, color.g, color.b);
    }
  }
  toGeometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    return g;
  }
}

function distPointSeg(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const l2 = vx * vx + vz * vz;
  let t = l2 > 0 ? ((px - ax) * vx + (pz - az) * vz) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return { d: Math.hypot(px - (ax + vx * t), pz - (az + vz * t)), t };
}

/** 计算每面墙的走向、法线、两端外伸量与是否需要端面 */
export function analyzeWalls(walls) {
  const info = new Map();
  for (const w of walls) {
    const dx = w.x2 - w.x1;
    const dz = w.z2 - w.z1;
    const len = Math.hypot(dx, dz) || 1e-6;
    info.set(w.id, {
      dir: { x: dx / len, z: dz / len },
      len,
      nA: { x: -dz / len, z: dx / len },
      ext0: 0,
      ext1: 0,
      cap0: true,
      cap1: true,
    });
  }
  const covered = (pt, self) => {
    for (const o of walls) {
      if (o === self) continue;
      const i = info.get(o.id);
      const rx = pt[0] - o.x1;
      const rz = pt[1] - o.z1;
      const u = rx * i.dir.x + rz * i.dir.z;
      const v = rx * i.nA.x + rz * i.nA.z;
      if (Math.abs(v) <= o.t / 2 + EPS && u >= -i.ext0 - EPS && u <= i.len + i.ext1 + EPS) return true;
    }
    return false;
  };
  for (const w of walls) {
    const i = info.get(w.id);
    [0, 1].forEach((e) => {
      const px = e ? w.x2 : w.x1;
      const pz = e ? w.z2 : w.z1;
      let ext = 0;
      let collinear = false;
      for (const o of walls) {
        if (o === w) continue;
        const j = info.get(o.id);
        const seg = distPointSeg(px, pz, o.x1, o.z1, o.x2, o.z2);
        const dEnd = Math.min(Math.hypot(px - o.x1, pz - o.z1), Math.hypot(px - o.x2, pz - o.z2));
        if (seg.d > TOL && dEnd > TOL) continue;
        if (Math.abs(i.dir.x * j.dir.x + i.dir.z * j.dir.z) > 0.98) {
          collinear = true;
          continue;
        }
        ext = Math.max(ext, o.t / 2);
      }
      if (collinear) ext = 0;
      if (e === 0) i.ext0 = ext;
      else i.ext1 = ext;
      // 端面是否外露
      const s = e ? 1 : -1;
      const ex = px + i.dir.x * ext * s;
      const ez = pz + i.dir.z * ext * s;
      const c1 = [ex + i.nA.x * (w.t / 2), ez + i.nA.z * (w.t / 2)];
      const c2 = [ex - i.nA.x * (w.t / 2), ez - i.nA.z * (w.t / 2)];
      const cap = !(covered(c1, w) && covered(c2, w));
      if (e === 0) i.cap0 = cap;
      else i.cap1 = cap;
    });
  }
  return info;
}

function buildWallGeometry(w, i, ops, H, baseColor = C_BASE) {
  const q = new QuadWriter();
  const P = (u, y, v) => [w.x1 + i.dir.x * u + i.nA.x * v, y, w.z1 + i.dir.z * u + i.nA.z * v];
  const N = (v) => [i.nA.x * v, 0, i.nA.z * v];
  const t2 = w.t / 2;
  const cA = paint(w.ca);
  const cB = paint(w.cb);
  const uMin = -i.ext0;
  const uMax = i.len + i.ext1;

  // —— 侧面：整面减去洞口，按矩形分解 ——
  const segs = [];
  let uc = uMin;
  for (const o of ops) {
    const u0 = o.u - o.w / 2;
    const u1 = o.u + o.w / 2;
    if (u1 <= uc + 1e-4) continue;
    const a = Math.max(u0, uc);
    if (a > uc + 1e-4) segs.push({ u0: uc, u1: a, y0: 0, y1: H, base: true });
    const sill = o.sill || 0;
    const top = sill + o.h;
    if (sill > 1e-3) segs.push({ u0: a, u1, y0: 0, y1: Math.min(sill, H), base: false });
    if (top < H - 1e-3) segs.push({ u0: a, u1, y0: top, y1: H, base: false });
    uc = u1;
  }
  if (uMax > uc + 1e-4) segs.push({ u0: uc, u1: uMax, y0: 0, y1: H, base: true });

  for (const s of segs) {
    if (s.y1 - s.y0 < 1e-4 || s.u1 - s.u0 < 1e-4) continue;
    for (const side of [1, -1]) {
      const v = side * t2;
      q.quad(P(s.u0, s.y0, v), P(s.u1, s.y0, v), P(s.u1, s.y1, v), P(s.u0, s.y1, v), N(side), side > 0 ? cA : cB);
      // 踢脚线
      if (s.base && H >= 0.12) {
        const bb = 0.012;
        const bh = 0.08;
        const v0 = v;
        const v1 = v + side * bb;
        q.quad(P(s.u0, 0, v1), P(s.u1, 0, v1), P(s.u1, bh, v1), P(s.u0, bh, v1), N(side), baseColor);
        q.quad(P(s.u0, bh, v0), P(s.u1, bh, v0), P(s.u1, bh, v1), P(s.u0, bh, v1), [0, 1, 0], baseColor);
        q.quad(P(s.u0, 0, v0), P(s.u0, 0, v1), P(s.u0, bh, v1), P(s.u0, bh, v0), [-i.dir.x, 0, -i.dir.z], baseColor);
        q.quad(P(s.u1, 0, v0), P(s.u1, 0, v1), P(s.u1, bh, v1), P(s.u1, bh, v0), [i.dir.x, 0, i.dir.z], baseColor);
      }
    }
  }

  // —— 顶面：被"切开的洞口"（窗台低于 H 且洞口顶高于 H）截断 ——
  let tc = uMin;
  const capSeg = (a, b) => {
    if (b - a < 1e-4) return;
    q.quad(P(a, H, -t2), P(b, H, -t2), P(b, H, t2), P(a, H, t2), [0, 1, 0], C_CAP);
  };
  for (const o of ops) {
    const sill = o.sill || 0;
    const u0 = Math.max(o.u - o.w / 2, uMin);
    const u1 = Math.min(o.u + o.w / 2, uMax);
    if (sill < H - 1e-3 && sill + o.h >= H - 1e-3 && u1 > tc) {
      capSeg(tc, u0);
      tc = u1;
    }
  }
  capSeg(tc, uMax);

  // —— 端面 ——
  if (i.cap0) q.quad(P(uMin, 0, -t2), P(uMin, 0, t2), P(uMin, H, t2), P(uMin, H, -t2), [-i.dir.x, 0, -i.dir.z], C_CAP);
  if (i.cap1) q.quad(P(uMax, 0, -t2), P(uMax, 0, t2), P(uMax, H, t2), P(uMax, H, -t2), [i.dir.x, 0, i.dir.z], C_CAP);

  // —— 洞口侧壁 / 顶 / 窗台 ——
  for (const o of ops) {
    const u0 = o.u - o.w / 2;
    const u1 = o.u + o.w / 2;
    const sill = o.sill || 0;
    if (sill >= H - 1e-3) continue;
    const yb = Math.max(0, sill);
    const yt = Math.min(sill + o.h, H);
    if (u0 > uMin + 1e-3) q.quad(P(u0, yb, -t2), P(u0, yb, t2), P(u0, yt, t2), P(u0, yt, -t2), [i.dir.x, 0, i.dir.z], C_REVEAL);
    if (u1 < uMax - 1e-3) q.quad(P(u1, yb, -t2), P(u1, yb, t2), P(u1, yt, t2), P(u1, yt, -t2), [-i.dir.x, 0, -i.dir.z], C_REVEAL);
    if (sill + o.h < H - 1e-3) q.quad(P(u0, yt, -t2), P(u1, yt, -t2), P(u1, yt, t2), P(u0, yt, t2), [0, -1, 0], C_REVEAL);
    if (sill > 1e-3) q.quad(P(u0, yb, -t2), P(u1, yb, -t2), P(u1, yb, t2), P(u0, yb, t2), [0, 1, 0], C_REVEAL);
  }
  return q.toGeometry();
}

// ———————————————————————————— 洞口构件 ————————————————————————————

function leafParts(lw, lh, m) {
  const th = 0.04;
  const out = [];
  out.push([box(lw, lh, th).translate(lw / 2, lh / 2 + 0.008, 0), m.leaf]);
  const pw = Math.max(0.12, lw - 0.22);
  for (const [y0, y1] of [
    [0.16, Math.min(0.8, lh - 0.5)],
    [Math.min(0.92, lh - 0.4), lh - 0.14],
  ]) {
    if (y1 - y0 < 0.1) continue;
    for (const s of [-1, 1]) out.push([box(pw, y1 - y0, 0.01).translate(lw / 2, (y0 + y1) / 2, s * (th / 2 + 0.003)), m.leaf]);
  }
  const hx = lw - 0.07;
  const hy = Math.min(1.0, lh - 0.15);
  for (const s of [-1, 1]) {
    out.push([cyl(0.024, 0.024, 0.012, 16).rotateX(Math.PI / 2).translate(hx, hy, s * (th / 2 + 0.006)), m.handle]);
    out.push([cyl(0.008, 0.008, 0.04, 10).rotateX(Math.PI / 2).translate(hx, hy, s * (th / 2 + 0.026)), m.handle]);
    out.push([box(0.11, 0.016, 0.014).translate(hx - 0.05, hy, s * (th / 2 + 0.046)), m.handle]);
  }
  return out;
}

export class WallSystem {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'walls';
    this.entries = new Map(); // wallId -> { wall, info, mesh, opsGroup, curH, tgtH, cut }
    this.mode = 'cut';
    this.toCam = { x: 0, z: 1 };
    this.plan = null;
    this.rooms = [];
    this.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
    // 洞口专用材质（与家具材质分开，便于半高模式下统一裁切）
    this.clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e6);
    const clipPlanes = [this.clip];
    const mk = (p) => {
      const m = new THREE.MeshStandardMaterial(p);
      m.clippingPlanes = clipPlanes;
      return m;
    };
    this.mats = {
      frame: mk({ color: '#f7f4ee', roughness: 0.5 }),
      leaf: mk({ color: '#d9bf9a', roughness: 0.6 }),
      dark: mk({ color: '#3b3e43', roughness: 0.45, metalness: 0.6 }),
      glass: mk({ color: '#cfe9f3', roughness: 0.05, transparent: true, opacity: 0.3, depthWrite: false, envMapIntensity: 1.8 }),
      handle: mk({ color: '#dfe4e8', roughness: 0.15, metalness: 1 }),
    };
    this._needsTargets = true;
  }

  setPlan(plan) {
    this.plan = plan;
    this.rooms = plan.rooms;
    this.rebuild();
  }
  setMode(mode) {
    this.mode = mode;
    this._needsTargets = true;
  }
  setCamera(camPos) {
    if (!this.plan) return;
    const b = this._bounds();
    const dx = camPos.x - b.cx;
    const dz = camPos.z - b.cz;
    const l = Math.hypot(dx, dz) || 1;
    const nx = dx / l;
    const nz = dz / l;
    if (nx * this.toCam.x + nz * this.toCam.z > 0.9998) return;
    this.toCam = { x: nx, z: nz };
    if (this.mode === 'cut') this._needsTargets = true;
  }
  _bounds() {
    let x0 = Infinity;
    let z0 = Infinity;
    let x1 = -Infinity;
    let z1 = -Infinity;
    for (const w of this.plan.walls) {
      x0 = Math.min(x0, w.x1, w.x2);
      x1 = Math.max(x1, w.x1, w.x2);
      z0 = Math.min(z0, w.z1, w.z2);
      z1 = Math.max(z1, w.z1, w.z2);
    }
    if (!isFinite(x0)) return { cx: 0, cz: 0 };
    return { cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
  }
  _insideRoom(x, z) {
    for (const r of this.rooms) {
      let inside = false;
      const p = r.poly;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const xi = p[i][0];
        const zi = p[i][1];
        const xj = p[j][0];
        const zj = p[j][1];
        if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
      }
      if (inside) return true;
    }
    return false;
  }

  rebuild() {
    const plan = this.plan;
    const infos = analyzeWalls(plan.walls);
    const keep = new Set();
    for (const w of plan.walls) {
      keep.add(w.id);
      let e = this.entries.get(w.id);
      if (!e) {
        e = { mesh: new THREE.Mesh(new THREE.BufferGeometry(), this.material), opsGroup: new THREE.Group(), curH: plan.meta.wallHeight, tgtH: plan.meta.wallHeight, cut: false };
        e.mesh.castShadow = true;
        e.mesh.receiveShadow = true;
        e.mesh.userData = { type: 'wall', id: w.id };
        this.group.add(e.mesh);
        this.group.add(e.opsGroup);
        this.entries.set(w.id, e);
      }
      e.wall = w;
      e.info = infos.get(w.id);
      e.ops = plan.openings.filter((o) => o.wall === w.id).sort((a, b) => a.u - b.u);
      this._rebuildOpenings(e);
      e.dirty = true;
    }
    for (const [id, e] of this.entries) {
      if (!keep.has(id)) {
        this.group.remove(e.mesh);
        this.group.remove(e.opsGroup);
        e.mesh.geometry.dispose();
        this._disposeOpenings(e);
        this.entries.delete(id);
      }
    }
    this._needsTargets = true;
    this._targets();
    // 首次或大改：直接到位，不做动画
    for (const e of this.entries.values()) {
      e.curH = e.tgtH;
      this._rebuildMesh(e);
    }
  }

  _disposeOpenings(e) {
    for (const g of e.opsGroup.children) {
      g.traverse((o) => o.geometry && o.geometry.dispose());
    }
    e.opsGroup.clear();
  }

  _rebuildOpenings(e) {
    this._disposeOpenings(e);
    const w = e.wall;
    const t2 = w.t / 2;
    for (const o of e.ops) {
      const parts = new Map();
      const add = (geom, mat, noShadow = false) => {
        let a = parts.get(mat);
        if (!a) parts.set(mat, (a = { geoms: [], shadow: !noShadow }));
        a.geoms.push(geom);
      };
      const bx = (x0, x1, y0, y1, z0, z1) => box(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      const u0 = o.u - o.w / 2;
      const u1 = o.u + o.w / 2;
      const sill = o.sill || 0;
      const h = o.h;
      const m = this.mats;
      const g = new THREE.Group();
      g.userData = { type: 'opening', id: o.id, wall: w.id };

      if (o.kind === 'door' || o.kind === 'double' || o.kind === 'open') {
        const fl = 0.035;
        const zl = t2 + 0.008;
        add(bx(u0, u0 + fl, 0, h, -zl, zl), m.frame);
        add(bx(u1 - fl, u1, 0, h, -zl, zl), m.frame);
        add(bx(u0 + fl, u1 - fl, h - fl, h, -zl, zl), m.frame);
        // 门套线
        const cw = 0.07;
        const ct = 0.014;
        for (const s of [-1, 1]) {
          const z0 = s * t2;
          const z1 = s * (t2 + ct);
          add(bx(u0 - cw, u0, 0, h + cw, z0, z1), m.frame);
          add(bx(u1, u1 + cw, 0, h + cw, z0, z1), m.frame);
          add(bx(u0, u1, h, h + cw, z0, z1), m.frame);
        }
        if (o.kind !== 'open') {
          const swing = o.swing || 1;
          const lh = h - fl - 0.012;
          const leaf = (lw, hinge) => {
            const pre = hinge === 'end' ? Math.PI : 0;
            const beta = hinge === 'end' ? (swing * Math.PI) / 2 : (-swing * Math.PI) / 2;
            const hx = hinge === 'end' ? u1 - fl - 0.02 : u0 + fl + 0.02;
            const hz = swing * (t2 - 0.02);
            for (const [geom, mat] of leafParts(lw, lh, m)) {
              geom.rotateY(pre + beta).translate(hx, 0, hz);
              add(geom, mat);
            }
          };
          if (o.kind === 'double') {
            const lw = (o.w - 2 * fl) / 2 - 0.004;
            leaf(lw, 'start');
            leaf(lw, 'end');
          } else leaf(o.w - 2 * fl - 0.004, o.hinge || 'start');
        }
      } else if (o.kind === 'sliding') {
        const n = 4;
        const pw = o.w / n;
        const bar = 0.035;
        const fd = 0.028;
        add(bx(u0, u1, h - 0.05, h, -t2 + 0.01, t2 - 0.01), m.dark);
        add(bx(u0, u1, 0, 0.006, -0.045, 0.045), m.dark);
        const panel = (xa, xb, z) => {
          add(bx(xa, xa + bar, 0.012, h - 0.05, z - fd / 2, z + fd / 2), m.dark);
          add(bx(xb - bar, xb, 0.012, h - 0.05, z - fd / 2, z + fd / 2), m.dark);
          add(bx(xa + bar, xb - bar, 0.012, 0.012 + bar, z - fd / 2, z + fd / 2), m.dark);
          add(bx(xa + bar, xb - bar, h - 0.05 - bar, h - 0.05, z - fd / 2, z + fd / 2), m.dark);
          add(bx(xa + bar, xb - bar, 0.012 + bar, h - 0.05 - bar, z - 0.005, z + 0.005), m.glass, true);
        };
        panel(u0, u0 + pw, 0.022);
        panel(u1 - pw, u1, 0.022);
        panel(u0 + 0.02, u0 + pw + 0.02, -0.022);
        panel(u1 - pw - 0.02, u1 - 0.02, -0.022);
      } else {
        // 窗
        const fw = 0.05;
        const fd = Math.min(0.08, w.t * 0.6);
        const fm = o.style === 'white' ? m.frame : m.dark;
        add(bx(u0, u0 + fw, sill, sill + h, -fd / 2, fd / 2), fm);
        add(bx(u1 - fw, u1, sill, sill + h, -fd / 2, fd / 2), fm);
        add(bx(u0 + fw, u1 - fw, sill + h - fw, sill + h, -fd / 2, fd / 2), fm);
        add(bx(u0 + fw, u1 - fw, sill, sill + fw, -fd / 2, fd / 2), fm);
        const panes = Math.max(1, Math.round(o.w / 0.72));
        for (let k = 1; k < panes; k++) {
          const x = u0 + (k * o.w) / panes;
          add(bx(x - 0.02, x + 0.02, sill + fw, sill + h - fw, -fd / 2 + 0.008, fd / 2 - 0.008), fm);
        }
        if (h > 1.6) {
          const y = sill + h * 0.66;
          add(bx(u0 + fw, u1 - fw, y - 0.02, y + 0.02, -fd / 2 + 0.008, fd / 2 - 0.008), fm);
        }
        add(bx(u0 + fw, u1 - fw, sill + fw, sill + h - fw, -0.006, 0.006), m.glass, true);
        add(bx(u0 - 0.03, u1 + 0.03, sill - 0.03, sill, -t2 - 0.035, t2 + 0.035), m.frame);
      }

      for (const [mat, a] of parts) {
        const mesh = new THREE.Mesh(merge(a.geoms), mat);
        mesh.castShadow = a.shadow;
        mesh.receiveShadow = true;
        mesh.userData = { type: 'opening', id: o.id, wall: w.id };
        g.add(mesh);
      }
      g.position.set(w.x1, 0, w.z1);
      g.rotation.y = Math.atan2(-e.info.dir.z, e.info.dir.x);
      g.userData.sill = sill;
      g.userData.top = sill + h;
      e.opsGroup.add(g);
    }
  }

  _targets() {
    const full = this.plan.meta.wallHeight;
    let low = false;
    for (const e of this.entries.values()) {
      let t = full;
      if (this.mode === 'half') t = HALF_H;
      else if (this.mode === 'none') t = 0.04;
      else if (this.mode === 'cut') {
        const w = e.wall;
        const i = e.info;
        const mx = (w.x1 + w.x2) / 2;
        const mz = (w.z1 + w.z2) / 2;
        const off = w.t / 2 + 0.2;
        const inA = this._insideRoom(mx + i.nA.x * off, mz + i.nA.z * off);
        const inB = this._insideRoom(mx - i.nA.x * off, mz - i.nA.z * off);
        let cut = false;
        if (inA !== inB) {
          const s = inA ? -1 : 1; // 外法线方向
          const dot = (i.nA.x * this.toCam.x + i.nA.z * this.toCam.z) * s;
          cut = dot > (e.cut ? 0.12 : 0.34);
        }
        e.cut = cut;
        if (cut) {
          t = LOW_H;
          low = true;
        }
      }
      e.tgtH = t;
    }
    this.clip.constant = this.mode === 'half' ? HALF_H : 1e6;
    this._needsTargets = false;
    this.lowered = low;
  }

  _rebuildMesh(e) {
    e.mesh.geometry.dispose();
    const dark = this.plan && this.plan.meta && this.plan.meta.skirting === 'dark';
    e.mesh.geometry = buildWallGeometry(e.wall, e.info, e.ops, e.curH, dark ? C_BASE_DARK : C_BASE);
    e.mesh.visible = e.curH > 0.05;
    for (const g of e.opsGroup.children) g.visible = e.curH > g.userData.sill + 0.25;
  }

  /** 每帧调用：相机转动时更新剖切目标，并让墙高平滑过渡。返回本帧是否有变化 */
  update(dt) {
    if (!this.plan) return false;
    let changed = false;
    if (this._needsTargets) {
      this._targets();
      changed = true;
    }
    const k = 1 - Math.exp(-dt * 14);
    for (const e of this.entries.values()) {
      const d = e.tgtH - e.curH;
      if (Math.abs(d) < 0.004) {
        if (d !== 0) {
          e.curH = e.tgtH;
          this._rebuildMesh(e);
          changed = true;
        }
        continue;
      }
      e.curH += d * k;
      this._rebuildMesh(e);
      changed = true;
    }
    return changed;
  }

  /** 立即到位（截图/初始化用） */
  settle() {
    if (!this.plan) return;
    this._targets();
    for (const e of this.entries.values()) {
      e.curH = e.tgtH;
      this._rebuildMesh(e);
    }
  }

  pickables() {
    const out = [];
    for (const e of this.entries.values()) {
      if (e.mesh.visible) out.push(e.mesh);
      for (const g of e.opsGroup.children) if (g.visible) out.push(...g.children);
    }
    return out;
  }
  entry(id) {
    return this.entries.get(id);
  }
}
