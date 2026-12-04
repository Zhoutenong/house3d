// engine/camera.js —— 环绕相机（带阻尼的目标/方位角/俯仰/距离）
import * as THREE from '../lib/three.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const _v = new THREE.Vector3();

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.target = new THREE.Vector3(0, 0.8, 0);
    this.theta = -0.42; // 方位角：0 = 相机在正南(+Z)，正值偏东
    this.phi = 0.72; // 与竖直方向夹角
    this.dist = 40;
    this.g = { target: this.target.clone(), theta: this.theta, phi: this.phi, dist: this.dist };
    this.minPhi = 0.08;
    this.maxPhi = 1.46;
    this.minDist = 2.5;
    this.maxDist = 140;
    this.fov = 30;
    this.apply();
  }
  setFov(f) {
    if (Math.abs(f - this.fov) < 0.01) return;
    this.fov = f;
    this.camera.fov = f;
    this.camera.updateProjectionMatrix();
  }
  jump() {
    this.target.copy(this.g.target);
    this.theta = this.g.theta;
    this.phi = this.g.phi;
    this.dist = this.g.dist;
    this.apply();
  }
  /** 返回是否仍在运动 */
  update(dt) {
    const k = 1 - Math.exp(-dt * 11);
    let moved = false;
    if (this.target.distanceToSquared(this.g.target) > 1e-8) {
      this.target.lerp(this.g.target, k);
      moved = true;
    } else this.target.copy(this.g.target);
    for (const key of ['theta', 'phi', 'dist']) {
      const d = this.g[key] - this[key];
      if (Math.abs(d) > 1e-4) {
        this[key] += d * k;
        moved = true;
      } else this[key] = this.g[key];
    }
    this.apply();
    return moved;
  }
  apply() {
    const s = Math.sin(this.phi);
    const c = Math.cos(this.phi);
    this.camera.position.set(this.target.x + this.dist * s * Math.sin(this.theta), this.target.y + this.dist * c, this.target.z + this.dist * s * Math.cos(this.theta));
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld();
  }
  orbit(dTheta, dPhi) {
    this.g.theta += dTheta;
    this.g.phi = clamp(this.g.phi + dPhi, this.minPhi, this.maxPhi);
  }
  /** factor<1 拉近；anchor 为地面上的注视点（可选） */
  zoomBy(factor, anchor) {
    const nd = clamp(this.g.dist * factor, this.minDist, this.maxDist);
    const f = nd / this.g.dist;
    if (anchor) this.g.target.lerp(anchor, 1 - f);
    this.g.dist = nd;
  }
  panBy(dx, dz) {
    this.g.target.x += dx;
    this.g.target.z += dz;
  }
  focus(x, z, dist) {
    this.g.target.set(x, 0.8, z);
    if (dist) this.g.dist = clamp(dist, this.minDist, this.maxDist);
  }

  /**
   * 让户型包围盒完整、居中地落在"未被界面遮挡的区域"里。
   * @param b      planBounds()
   * @param view   {w,h} 画布像素尺寸
   * @param inset  {l,r,t,b} 四周被界面占用的像素
   */
  fit(b, view, inset = {}, keepAngles = true) {
    const cam = this.camera;
    const W = view.w;
    const H = view.h;
    const pad = 0.35;
    const corners = [];
    for (const x of [b.x0 - pad, b.x1 + pad]) for (const z of [b.z0 - pad, b.z1 + pad]) for (const y of [0, 3.0]) corners.push(new THREE.Vector3(x, y, z));
    const nx0 = -1 + (2 * (inset.l || 0)) / W;
    const nx1 = 1 - (2 * (inset.r || 0)) / W;
    const ny0 = -1 + (2 * (inset.b || 0)) / H;
    const ny1 = 1 - (2 * (inset.t || 0)) / H;
    if (!keepAngles) {
      this.g.theta = -0.42;
      this.g.phi = 0.72;
    }
    const th = this.g.theta;
    const ph = this.g.phi;
    const s = Math.sin(ph);
    const c = Math.cos(ph);
    const place = (t, d) => {
      cam.position.set(t.x + d * s * Math.sin(th), t.y + d * c, t.z + d * s * Math.cos(th));
      cam.lookAt(t);
      cam.updateMatrixWorld();
    };
    const measure = (t, d) => {
      place(t, d);
      let x0 = Infinity;
      let x1 = -Infinity;
      let y0 = Infinity;
      let y1 = -Infinity;
      for (const p of corners) {
        _v.copy(p).project(cam);
        x0 = Math.min(x0, _v.x);
        x1 = Math.max(x1, _v.x);
        y0 = Math.min(y0, _v.y);
        y1 = Math.max(y1, _v.y);
      }
      return { x0, x1, y0, y1 };
    };
    const fits = (m) => m.x0 >= nx0 && m.x1 <= nx1 && m.y0 >= ny0 && m.y1 <= ny1;
    const t = new THREE.Vector3(b.cx, 0.8, b.cz);
    const tv = Math.tan(THREE.MathUtils.degToRad(this.fov) / 2);
    const th2 = Math.atan(tv * cam.aspect);
    let d = this.g.dist;
    for (let iter = 0; iter < 4; iter++) {
      let lo = this.minDist;
      let hi = this.maxDist;
      for (let k = 0; k < 26; k++) {
        const mid = (lo + hi) / 2;
        if (fits(measure(t, mid))) hi = mid;
        else lo = mid;
      }
      d = hi;
      const m = measure(t, d);
      // 把投影中心挪到可用区域中心
      const dx = (nx0 + nx1) / 2 - (m.x0 + m.x1) / 2;
      const dy = (ny0 + ny1) / 2 - (m.y0 + m.y1) / 2;
      const rx = Math.cos(th);
      const rz = -Math.sin(th); // 屏幕右方向（地面）
      const gx = -Math.sin(th);
      const gz = -Math.cos(th); // 屏幕"上"对应的地面方向
      const mr = -dx * d * th2;
      const mf = (-dy * d * tv) / Math.max(0.2, c);
      t.x += rx * mr + gx * mf;
      t.z += rz * mr + gz * mf;
    }
    this.g.target.copy(t);
    this.g.dist = clamp(d, this.minDist, this.maxDist);
    this.apply();
  }
}
