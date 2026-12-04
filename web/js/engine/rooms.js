// engine/rooms.js —— 房间地板、面积与标签
import * as THREE from '../lib/three.js';
import { floorMaterial } from '../lib/materials.js';

function polyArea(p) {
  let a = 0;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1];
  return Math.abs(a) / 2;
}
function centroid(p) {
  let a = 0;
  let cx = 0;
  let cz = 0;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const f = p[j][0] * p[i][1] - p[i][0] * p[j][1];
    a += f;
    cx += (p[j][0] + p[i][0]) * f;
    cz += (p[j][1] + p[i][1]) * f;
  }
  if (Math.abs(a) < 1e-9) return [p[0][0], p[0][1]];
  return [cx / (3 * a), cz / (3 * a)];
}
export function pointInPoly(x, z, p) {
  let inside = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const xi = p[i][0];
    const zi = p[i][1];
    const xj = p[j][0];
    const zj = p[j][1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export class RoomSystem {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'rooms';
    this.entries = new Map();
    this.plan = null;
  }

  setPlan(plan) {
    this.plan = plan;
    const keep = new Set();
    for (const r of plan.rooms) {
      keep.add(r.id);
      let e = this.entries.get(r.id);
      if (!e) {
        e = { mesh: new THREE.Mesh(new THREE.BufferGeometry(), null) };
        e.mesh.receiveShadow = true;
        e.mesh.userData = { type: 'room', id: r.id };
        this.group.add(e.mesh);
        this.entries.set(r.id, e);
      }
      e.room = r;
      e.mesh.geometry.dispose();
      e.mesh.geometry = this._geometry(r.poly);
      e.mesh.material = floorMaterial(r.floor);
      e.area = this.areaOf(r);
      const c = centroid(r.poly);
      e.center = pointInPoly(c[0], c[1], r.poly) ? c : r.poly[0];
    }
    for (const [id, e] of this.entries) {
      if (!keep.has(id)) {
        this.group.remove(e.mesh);
        e.mesh.geometry.dispose();
        this.entries.delete(id);
      }
    }
  }

  _geometry(poly) {
    const contour = poly.map((p) => new THREE.Vector2(p[0], p[1]));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    const pos = [];
    const uv = [];
    const nor = [];
    for (const t of tris) {
      let [a, b, c] = t.map((i) => poly[i]);
      // 保证法线朝上
      const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (cross > 0) [b, c] = [c, b];
      for (const v of [a, b, c]) {
        pos.push(v[0], 0, v[1]);
        uv.push(v[0], v[1]);
        nor.push(0, 1, 0);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return g;
  }

  /** 净面积 ≈ 中心线多边形面积 − 各边墙体占去的一半 */
  areaOf(r) {
    let a = polyArea(r.poly);
    const walls = this.plan.walls;
    for (let i = 0, j = r.poly.length - 1; i < r.poly.length; j = i++) {
      const ax = r.poly[j][0];
      const az = r.poly[j][1];
      const bx = r.poly[i][0];
      const bz = r.poly[i][1];
      const len = Math.hypot(bx - ax, bz - az);
      const mx = (ax + bx) / 2;
      const mz = (az + bz) / 2;
      let best = null;
      let bd = 0.16;
      for (const w of walls) {
        const vx = w.x2 - w.x1;
        const vz = w.z2 - w.z1;
        const l2 = vx * vx + vz * vz;
        if (l2 < 1e-9) continue;
        let t = ((mx - w.x1) * vx + (mz - w.z1) * vz) / l2;
        t = Math.max(0, Math.min(1, t));
        const d = Math.hypot(mx - (w.x1 + vx * t), mz - (w.z1 + vz * t));
        if (d < bd) {
          bd = d;
          best = w;
        }
      }
      if (best) a -= (len * best.t) / 2;
    }
    return Math.max(0, a);
  }

  totalArea() {
    let s = 0;
    for (const e of this.entries.values()) s += e.area;
    return s;
  }
  roomAt(x, z) {
    for (const e of this.entries.values()) if (pointInPoly(x, z, e.room.poly)) return e.room;
    return null;
  }
  pickables() {
    return [...this.entries.values()].map((e) => e.mesh);
  }
}
