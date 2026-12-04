// editor/editor.js —— 建造模式：工具、手势、选中、吸附、预览、撤销友好的提交
import * as THREE from '../lib/three.js';
import { itemById, buildItem } from '../furniture.js';
import { ItemSystem } from '../engine/items.js';
import { nextId } from '../plan.js';
import { merge, box } from '../lib/geo.js';
import { event as logEvent } from '../lib/logger.js';

const snap = (v, g = 0.05) => Math.round(v / g) * g;
const r3 = (v) => Math.round(v * 1000) / 1000;
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const clone = (o) => JSON.parse(JSON.stringify(o));
const ACCENT = '#35e0a1';
const DANGER = '#ff6b6b';

export const DOOR_STYLES = [
  { key: 'door', id: 'door', name: '单开门', w: 0.78, h: 2.1 },
  { key: 'double', id: 'double', name: '双开门', w: 1.4, h: 2.1 },
  { key: 'sliding', id: 'sliding', name: '推拉门', w: 2.4, h: 2.2 },
  { key: 'open', id: 'open', name: '门洞', w: 0.9, h: 2.1 },
];
export const WINDOW_STYLES = [
  { key: 'std', id: 'window', name: '标准窗', w: 1.4, h: 1.4, sill: 0.9 },
  { key: 'tall', id: 'window', name: '落地窗', w: 2.4, h: 1.95, sill: 0.45 },
  { key: 'high', id: 'window', name: '小高窗', w: 0.76, h: 0.7, sill: 1.4 },
  { key: 'kitchen', id: 'window', name: '厨房窗', w: 1.28, h: 1.25, sill: 1.05 },
];

function wallInfo(w) {
  const dx = w.x2 - w.x1;
  const dz = w.z2 - w.z1;
  const len = Math.hypot(dx, dz) || 1e-6;
  return { dir: { x: dx / len, z: dz / len }, len, nA: { x: -dz / len, z: dx / len } };
}

/** 新增一面墙；若与已有墙共线重叠，则把旧墙裁掉重叠段（洞口跟着走） */
function addWall(plan, nw) {
  nw.id = nextId(plan, 'w');
  const n = wallInfo(nw);
  const walls = [];
  const moved = new Map();
  for (const w of plan.walls) {
    const i = wallInfo(w);
    const cos = i.dir.x * n.dir.x + i.dir.z * n.dir.z;
    if (Math.abs(cos) < 0.995) {
      walls.push(w);
      continue;
    }
    const rx = w.x1 - nw.x1;
    const rz = w.z1 - nw.z1;
    if (Math.abs(rx * n.nA.x + rz * n.nA.z) > 0.07) {
      walls.push(w);
      continue;
    }
    const u1 = rx * n.dir.x + rz * n.dir.z;
    const u2 = (w.x2 - nw.x1) * n.dir.x + (w.z2 - nw.z1) * n.dir.z;
    const a = Math.max(Math.min(u1, u2), 0);
    const b = Math.min(Math.max(u1, u2), n.len);
    if (b - a < 1e-3) {
      walls.push(w);
      continue;
    }
    const sA = (a - u1) / cos;
    const sB = (b - u1) / cos;
    const lo = Math.min(sA, sB);
    const hi = Math.max(sA, sB);
    const ops = plan.openings.filter((o) => o.wall === w.id);
    for (const [s0, s1] of [
      [0, lo],
      [hi, i.len],
    ]) {
      if (s1 - s0 < 0.08) continue;
      const part = { ...w, x1: r3(w.x1 + i.dir.x * s0), z1: r3(w.z1 + i.dir.z * s0), x2: r3(w.x1 + i.dir.x * s1), z2: r3(w.z1 + i.dir.z * s1) };
      if (s0 > 1e-6) part.id = nextId(plan, 'w');
      walls.push(part);
      for (const o of ops) {
        const h = o.w / 2;
        if (o.u - h >= s0 - 1e-3 && o.u + h <= s1 + 1e-3) moved.set(o.id, { ...o, wall: part.id, u: r3(o.u - s0) });
      }
    }
  }
  plan.walls = walls.concat([nw]);
  const keep = new Set(plan.walls.map((w) => w.id));
  plan.openings = plan.openings.filter((o) => keep.has(o.wall)).map((o) => moved.get(o.id) || o);
  return nw;
}

function bracketGeometry(b) {
  const s = new THREE.Vector3().subVectors(b.max, b.min);
  const th = 0.035;
  const L = (v) => clamp(v * 0.3, 0.03, 0.3);
  const lx = L(s.x);
  const ly = L(s.y);
  const lz = L(s.z);
  const geoms = [];
  for (const cx of [0, 1]) {
    for (const cy of [0, 1]) {
      for (const cz of [0, 1]) {
        const x = cx ? b.max.x : b.min.x;
        const y = cy ? b.max.y : b.min.y;
        const z = cz ? b.max.z : b.min.z;
        const sx = cx ? -1 : 1;
        const sy = cy ? -1 : 1;
        const sz = cz ? -1 : 1;
        geoms.push(box(lx, th, th).translate(x + (sx * lx) / 2, y, z));
        geoms.push(box(th, ly, th).translate(x, y + (sy * ly) / 2, z));
        geoms.push(box(th, th, lz).translate(x, y, z + (sz * lz) / 2));
      }
    }
  }
  return merge(geoms);
}

export class Editor {
  constructor(app) {
    this.app = app;
    this.engine = app.engine;
    this.store = app.store;
    this.pointers = new Map();
    this.gesture = null;
    this.pinch = null;
    this.cardDrag = null;
    this.ghost = null;
    this._live = false;
    this.lastTap = { t: 0, x: 0, y: 0 };
    this.selGroup = new THREE.Group();
    this.preGroup = new THREE.Group();
    this.engine.overlay.add(this.selGroup, this.preGroup);
    const basic = (color, opacity, depthTest) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthTest, depthWrite: false, toneMapped: false });
    this.mats = {
      accent: basic(ACCENT, 0.95, false),
      soft: basic(ACCENT, 0.22, true),
      ok: basic(ACCENT, 0.42, true),
      pre: basic('#19c98d', 0.72, true),
      bad: basic(DANGER, 0.45, true),
      white: basic('#ffffff', 0.9, false),
    };
    this._bind();
  }
  get plan() {
    return this.store.plan;
  }
  get state() {
    return this.app.state;
  }
  toast(msg, kind) {
    this.app.ui.toast(msg, kind);
  }
  haptic(kind) {
    this.app.haptic(kind);
  }

  _bind() {
    const c = this.engine.canvas;
    c.style.touchAction = 'none';
    c.addEventListener('pointerdown', (e) => this._down(e));
    c.addEventListener('pointermove', (e) => this._move(e));
    c.addEventListener('pointerup', (e) => this._up(e));
    c.addEventListener('pointercancel', (e) => this._cancel(e));
    c.addEventListener('pointerleave', () => {
      if (this.ghost && !this.cardDrag) this.ghost.holder.visible = false;
    });
    c.addEventListener('wheel', (e) => this._wheel(e), { passive: false });
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    // 禁掉 WebView 的页面级双指缩放（否则只放大 DOM 标签，不缩场景）
    const blockPinch = (e) => {
      if (e.touches && e.touches.length >= 2) e.preventDefault();
    };
    document.addEventListener('touchmove', blockPinch, { passive: false, capture: true });
    document.addEventListener(
      'gesturestart',
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );
    window.addEventListener('keydown', (e) => this._key(e));
    this.engine.onFrame(() => {
      if (this._live) {
        this._live = false;
        this.engine.setPlan(this.plan);
      }
    });
  }

  // ———————————————————————————— 指针 ————————————————————————————
  _down(e) {
    if (this.cardDrag) return;
    const c = this.engine.canvas;
    try {
      c.setPointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 2) {
      this._abortGesture();
      this._startPinch();
      return;
    }
    if (this.pointers.size > 2) return;
    const g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, button: e.button, moved: false, kind: null };
    if (e.button === 2) g.kind = { type: 'orbit' };
    else if (e.button === 1) g.kind = { type: 'pan', g0: this.engine.groundPoint(e.clientX, e.clientY) };
    else g.kind = this._dragKind(e.clientX, e.clientY);
    this.gesture = g;
  }

  _dragKind(cx, cy) {
    const st = this.state;
    const g = this.engine.groundPoint(cx, cy);
    if (st.mode === 'view') return { type: 'pan', g0: g };
    switch (st.tool) {
      case 'select': {
        const h = this.engine.pick(cx, cy, ['item', 'opening']);
        if (h && h.type === 'item') {
          const it = this.plan.items.find((i) => i.id === h.id);
          if (it) return { type: 'move-item', id: h.id, before: clone(this.plan), g0: g, off: g ? { x: it.x - g.x, z: it.z - g.z } : { x: 0, z: 0 }, changed: false };
        }
        if (h && h.type === 'opening') return { type: 'move-opening', id: h.id, before: clone(this.plan), changed: false };
        return { type: 'pan', g0: g };
      }
      case 'wall': {
        const node = g && this._nodeAt(g.x, g.z, 0.28);
        if (node) return { type: 'node', node, before: clone(this.plan), changed: false };
        return { type: 'draw-wall', start: g && this._snapPt(g.x, g.z) };
      }
      case 'room':
        return { type: 'draw-room', start: g && { x: snap(g.x, 0.1), z: snap(g.z, 0.1) } };
      default:
        return { type: 'pan', g0: g };
    }
  }

  _move(e) {
    const pt = this.pointers.get(e.pointerId);
    if (pt) {
      pt.x = e.clientX;
      pt.y = e.clientY;
    }
    if (this.pointers.size >= 2) {
      this._movePinch();
      return;
    }
    const g = this.gesture;
    if (!g) {
      if (e.pointerType === 'mouse' && this.state.mode === 'build' && this.state.tool === 'catalog' && this.state.itemId) {
        const def = itemById(this.state.itemId);
        const p = def && this._pointFor(e.clientX, e.clientY, def, null);
        if (p) {
          this._setGhost(this.state.itemId);
          this.ghost.holder.visible = true;
          this._ghostAt(p);
        }
      }
      return;
    }
    if (g.id !== e.pointerId) return;
    const dx = e.clientX - g.x0;
    const dy = e.clientY - g.y0;
    if (!g.moved) {
      if (Math.hypot(dx, dy) < (e.pointerType === 'mouse' ? 4 : 9)) return;
      g.moved = true;
      this._beginDrag(g);
    }
    this._drag(g, e.clientX, e.clientY, e.clientX - g.lx, e.clientY - g.ly);
    g.lx = e.clientX;
    g.ly = e.clientY;
  }

  _beginDrag(g) {
    const k = g.kind;
    if (k.type === 'move-item' || k.type === 'move-opening') this.select({ type: k.type === 'move-item' ? 'item' : 'opening', id: k.id });
    if (k.type === 'draw-wall' || k.type === 'draw-room') this.select(null);
    if (k.type === 'draw-wall' && k.start) this._showWallPreview(k.start, k.start, this.state.wallT);
  }

  _drag(g, cx, cy, dx, dy) {
    const k = g.kind;
    const rig = this.engine.rig;
    switch (k.type) {
      case 'orbit':
        rig.orbit(-dx * 0.006, -dy * 0.005);
        break;
      case 'pan': {
        const gNow = this.engine.groundPoint(cx, cy);
        if (gNow && k.g0) {
          rig.g.target.x += k.g0.x - gNow.x;
          rig.g.target.z += k.g0.z - gNow.z;
          rig.jump();
          // 锚点必须用移动后的相机重取：若沿用移动前算的 gNow，
          // 更新序列变为 Δn = −δn − Δn−1，产生不衰减的隔帧振荡（地图抖动）
          k.g0 = this.engine.groundPoint(cx, cy) || gNow;
        }
        break;
      }
      case 'move-item':
        this._dragItem(k, cx, cy);
        break;
      case 'move-opening':
        this._dragOpening(k, cx, cy);
        break;
      case 'draw-wall':
        this._dragWall(k, cx, cy);
        break;
      case 'draw-room':
        this._dragRoom(k, cx, cy);
        break;
      case 'node':
        this._dragNode(k, cx, cy);
        break;
      default:
        break;
    }
  }

  _up(e) {
    const before = [...this.pointers.values()];
    const wasPinch = this.pinch && this.pointers.size === 2;
    this.pointers.delete(e.pointerId);
    try {
      this.engine.canvas.releasePointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
    if (this.pointers.size >= 1) {
      if (wasPinch && before.length === 2) {
        const d = Math.hypot(before[0].x - before[1].x, before[0].y - before[1].y) || 1;
        const ang = ((Math.atan2(before[1].y - before[0].y, before[1].x - before[0].x) - this.pinch.ang0) * 180) / Math.PI;
        logEvent('gesture.pinch', `scale=${(d / this.pinch.d0).toFixed(2)} twist=${ang.toFixed(1)}° dist=${this.engine.rig.g.dist.toFixed(1)}`);
      }
      this.pinch = null;
      this.gesture = null;
      return;
    }
    const g = this.gesture;
    this.gesture = null;
    if (!g) return;
    if (!g.moved) {
      if (g.button === 0) this._tap(e.clientX, e.clientY, e);
      return;
    }
    if (g.kind && (g.kind.type === 'pan' || g.kind.type === 'orbit')) {
      logEvent('gesture.' + g.kind.type, `dx=${e.clientX - g.x0} dy=${e.clientY - g.y0} target=(${this.engine.rig.g.target.x.toFixed(1)},${this.engine.rig.g.target.z.toFixed(1)})`);
    }
    this._endDrag(g);
  }

  _cancel() {
    this.pointers.clear();
    this.pinch = null;
    this._abortGesture();
  }

  _abortGesture() {
    const g = this.gesture;
    this.gesture = null;
    this.pinch = null;
    if (g && g.kind && g.kind.before) {
      this.store.replace(g.kind.before, 'abort');
    }
    this._hidePreview();
    this.app.ui.dim(null);
  }

  _startPinch() {
    const [a, b] = [...this.pointers.values()];
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    this.pinch = {
      d0: Math.hypot(a.x - b.x, a.y - b.y) || 1,
      ang0: Math.atan2(b.y - a.y, b.x - a.x),
      dist: this.engine.rig.g.dist,
      theta: this.engine.rig.g.theta,
      g0: this.engine.groundPoint(mid.x, mid.y),
    };
  }
  _movePinch() {
    const p = this.pinch;
    if (!p) return;
    const [a, b] = [...this.pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const rig = this.engine.rig;
    rig.g.dist = clamp((p.dist * p.d0) / d, rig.minDist, rig.maxDist);
    rig.g.theta = p.theta - (ang - p.ang0) * 0.8; // 双指扭转 = 旋转（略降灵敏度防误触）
    if (p.g0) {
      rig.jump();
      const gNow = this.engine.groundPoint(mid.x, mid.y);
      if (gNow) {
        rig.g.target.x += p.g0.x - gNow.x;
        rig.g.target.z += p.g0.z - gNow.z;
      }
    }
    rig.jump();
    // 同单指 pan：锚点用移动后的相机重取，避免隔帧振荡
    if (p.g0) p.g0 = this.engine.groundPoint(mid.x, mid.y) || p.g0;
  }

  _wheel(e) {
    e.preventDefault();
    const rig = this.engine.rig;
    const anchor = this.engine.groundPoint(e.clientX, e.clientY);
    const f = Math.exp(clamp(e.deltaY, -240, 240) * 0.0014);
    rig.zoomBy(f, anchor ? { x: anchor.x, y: 0, z: anchor.z } : null);
  }

  _key(e) {
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) this.app.redo();
      else this.app.undo();
      return;
    }
    if (mod && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      this.app.redo();
      return;
    }
    if (this.state.mode !== 'build') return;
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      this.deleteSelected();
    } else if (e.key === 'Escape') this.select(null);
    else if (e.key.toLowerCase() === 'r') this.rotateSelected(e.shiftKey ? -90 : 90);
  }

  // ———————————————————————————— 点击 ————————————————————————————
  _tap(cx, cy, e) {
    const st = this.state;
    const now = performance.now();
    const dbl = now - this.lastTap.t < 320 && Math.hypot(cx - this.lastTap.x, cy - this.lastTap.y) < 36;
    this.lastTap = { t: now, x: cx, y: cy };
    if (st.mode === 'view') {
      if (dbl) {
        const g = this.engine.groundPoint(cx, cy);
        if (g) this.engine.rig.focus(g.x, g.z, this.engine.rig.g.dist * 0.55);
      } else {
        // 点房间聚焦：优先拾取房间地板，没打中（近水平视角）再用地面交点反查房间
        let room = null;
        const h = this.engine.pick(cx, cy, ['room']);
        if (h) room = this.engine.rooms.entries.get(h.id);
        if (!room) {
          const g = this.engine.groundPoint(cx, cy);
          const r = g && this.engine.rooms.roomAt(g.x, g.z);
          if (r) room = this.engine.rooms.entries.get(r.id);
        }
        if (room) {
          this.engine.rig.focus(room.center[0], room.center[1], Math.max(9, this.engine.rig.g.dist * 0.5));
          this.haptic('select');
          this.app.ui.toast(room.room.name);
        }
      }
      return;
    }
    if (dbl && st.tool === 'select') return;
    switch (st.tool) {
      case 'select': {
        const h = this.engine.pick(cx, cy);
        this.select(h ? { type: h.type, id: h.id } : null);
        if (h) this.haptic('select');
        break;
      }
      case 'wall': {
        const h = this.engine.pick(cx, cy, ['wall']);
        this.select(h ? { type: 'wall', id: h.id } : null);
        break;
      }
      case 'door':
      case 'window':
        this._placeOpening(cx, cy);
        break;
      case 'floor': {
        const h = this.engine.pick(cx, cy, ['room']);
        if (h) this.setRoomFloor(h.id, st.floor);
        else this.toast('点一个房间来更换地板');
        break;
      }
      case 'paint': {
        const h = this.engine.pick(cx, cy, ['wall']);
        if (h) this._paint(h);
        else this.toast('点一面墙来刷漆');
        break;
      }
      case 'catalog': {
        if (!st.itemId) {
          this.toast('先在下方选择一个家具');
          return;
        }
        const def = itemById(st.itemId);
        const p = def && this._pointFor(cx, cy, def, null);
        if (p) {
          this._placeAt(p);
          if (e.pointerType !== 'mouse') this._clearGhost();
        }
        break;
      }
      default:
        break;
    }
  }

  // ———————————————————————————— 拖动 ————————————————————————————
  _dragItem(k, cx, cy) {
    const it = this.plan.items.find((i) => i.id === k.id);
    if (!it) return;
    const def = itemById(it.type);
    let x;
    let z;
    let y = 0;
    const s = def.onTop ? this._supportAt(cx, cy, it.id) : null;
    if (s) {
      x = s.x;
      z = s.z;
      y = s.y;
    } else {
      const g = this.engine.groundPoint(cx, cy);
      if (!g) return;
      x = g.x + k.off.x;
      z = g.z + k.off.z;
      if (def.onTop) y = this.engine.items.topAt(x, z, it.id)?.y ?? 0;
    }
    const pose = this._pose(def, x, z, it.rot, it.id);
    if (pose.x === it.x && pose.z === it.z && pose.rot === it.rot && y === (it.y || 0)) return;
    it.x = r3(pose.x);
    it.z = r3(pose.z);
    it.rot = pose.rot;
    it.y = r3(y);
    k.changed = true;
    this.engine.items.refresh(it.id);
    this.engine.invalidate();
    this._updateSel();
  }

  _dragOpening(k, cx, cy) {
    const g = this.engine.groundPoint(cx, cy);
    if (!g) return;
    const o = this.plan.openings.find((q) => q.id === k.id);
    if (!o) return;
    const en = this.engine.walls.entry(o.wall);
    if (!en) return;
    const w = en.wall;
    const i = en.info;
    const u = clamp((g.x - w.x1) * i.dir.x + (g.z - w.z1) * i.dir.z, o.w / 2 + 0.03, Math.max(o.w / 2 + 0.03, i.len - o.w / 2 - 0.03));
    const uu = r3(snap(u, 0.05));
    if (uu === o.u) return;
    const others = this.plan.openings.filter((q) => q.wall === o.wall && q.id !== o.id);
    if (others.some((q) => Math.abs(q.u - uu) < (q.w + o.w) / 2 + 0.04)) return;
    o.u = uu;
    k.changed = true;
    this._live = true;
  }

  _dragWall(k, cx, cy) {
    const g = this.engine.groundPoint(cx, cy);
    if (!g || !k.start) return;
    let end = this._snapPt(g.x, g.z);
    // 角度吸附（0/45/90…）
    let dx = end.x - k.start.x;
    let dz = end.z - k.start.z;
    const len = Math.hypot(dx, dz);
    if (len > 0.2) {
      const ang = Math.atan2(dz, dx);
      const q = Math.round(ang / (Math.PI / 4)) * (Math.PI / 4);
      if (Math.abs(ang - q) < rad(7)) {
        const l = snap(dx * Math.cos(q) + dz * Math.sin(q), 0.05);
        end = { x: r3(k.start.x + Math.cos(q) * l), z: r3(k.start.z + Math.sin(q) * l), snap: true };
        dx = end.x - k.start.x;
        dz = end.z - k.start.z;
      }
    }
    k.end = end;
    this._showWallPreview(k.start, end, this.state.wallT);
    const L = Math.hypot(dx, dz);
    const p = this.engine.project((k.start.x + end.x) / 2, 0.9, (k.start.z + end.z) / 2);
    this.app.ui.dim(L > 0.05 ? `${L.toFixed(2)} m` : null, p.x, p.y);
  }

  _dragRoom(k, cx, cy) {
    const g = this.engine.groundPoint(cx, cy);
    if (!g || !k.start) return;
    const end = { x: snap(g.x, 0.1), z: snap(g.z, 0.1) };
    k.end = end;
    this._showRoomPreview(k.start, end);
    const w = Math.abs(end.x - k.start.x);
    const d = Math.abs(end.z - k.start.z);
    const p = this.engine.project((k.start.x + end.x) / 2, 0.6, (k.start.z + end.z) / 2);
    this.app.ui.dim(w > 0.05 && d > 0.05 ? `${w.toFixed(2)} × ${d.toFixed(2)} m` : null, p.x, p.y);
  }

  _dragNode(k, cx, cy) {
    const g = this.engine.groundPoint(cx, cy);
    if (!g) return;
    const p = this._snapPt(g.x, g.z);
    if (Math.abs(p.x - k.node.x) < 1e-4 && Math.abs(p.z - k.node.z) < 1e-4) return;
    for (const w of this.plan.walls) {
      if (Math.hypot(w.x1 - k.node.x, w.z1 - k.node.z) < 0.02) {
        w.x1 = r3(p.x);
        w.z1 = r3(p.z);
      }
      if (Math.hypot(w.x2 - k.node.x, w.z2 - k.node.z) < 0.02) {
        w.x2 = r3(p.x);
        w.z2 = r3(p.z);
      }
      const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
      for (const o of this.plan.openings) {
        if (o.wall !== w.id) continue;
        if (len >= o.w + 0.06) o.u = r3(clamp(o.u, o.w / 2 + 0.03, len - o.w / 2 - 0.03));
        else o.u = r3(len / 2);
      }
    }
    k.node = { x: r3(p.x), z: r3(p.z) };
    k.changed = true;
    this._live = true;
  }

  _endDrag(g) {
    const k = g.kind;
    this._hidePreview();
    this.app.ui.dim(null);
    switch (k.type) {
      case 'move-item':
      case 'move-opening':
      case 'node':
        if (k.changed) {
          this.engine.syncLamp();
          this.store.commitFrom(k.before, k.type);
          this.haptic('tap');
        }
        break;
      case 'draw-wall': {
        const len = k.end ? Math.hypot(k.end.x - k.start.x, k.end.z - k.start.z) : 0;
        if (len >= 0.3) {
          const st = this.state;
          const wall = { x1: k.start.x, z1: k.start.z, x2: k.end.x, z2: k.end.z, t: st.wallT, ca: st.paint, cb: st.paint };
          let id = null;
          this.store.commit((p) => {
            id = addWall(p, wall).id;
          }, 'wall');
          this.haptic('success');
          this.select({ type: 'wall', id });
        } else if (k.end) this.toast('墙太短了，按住拖动来画墙');
        break;
      }
      case 'draw-room': {
        const a = k.start;
        const b = k.end;
        if (a && b && Math.abs(b.x - a.x) >= 0.8 && Math.abs(b.z - a.z) >= 0.8) {
          const x0 = Math.min(a.x, b.x);
          const x1 = Math.max(a.x, b.x);
          const z0 = Math.min(a.z, b.z);
          const z1 = Math.max(a.z, b.z);
          const st = this.state;
          this.store.commit((p) => {
            const mk = (ax, az, bx, bz) => addWall(p, { x1: ax, z1: az, x2: bx, z2: bz, t: st.wallT, ca: st.paint, cb: st.paint });
            mk(x0, z0, x1, z0);
            mk(x1, z0, x1, z1);
            mk(x1, z1, x0, z1);
            mk(x0, z1, x0, z0);
            p.rooms.push({
              id: nextId(p, 'r'),
              name: '新房间',
              poly: [
                [x0, z0],
                [x1, z0],
                [x1, z1],
                [x0, z1],
              ],
              floor: st.floor,
              label: null,
            });
          }, 'room');
          this.haptic('success');
        } else this.toast('按住拖出一个矩形来建房间');
        break;
      }
      default:
        break;
    }
  }

  // ———————————————————————————— 吸附 / 碰撞 ————————————————————————————
  _nodeAt(x, z, r) {
    let best = null;
    let bd = r;
    for (const w of this.plan.walls) {
      for (const [px, pz] of [
        [w.x1, w.z1],
        [w.x2, w.z2],
      ]) {
        const d = Math.hypot(x - px, z - pz);
        if (d < bd) {
          bd = d;
          best = { x: px, z: pz };
        }
      }
    }
    return best;
  }
  _snapPt(x, z) {
    let best = null;
    let bd = 0.3;
    for (const w of this.plan.walls) {
      for (const [px, pz] of [
        [w.x1, w.z1],
        [w.x2, w.z2],
      ]) {
        const d = Math.hypot(x - px, z - pz);
        if (d < bd) {
          bd = d;
          best = { x: px, z: pz };
        }
      }
    }
    if (best) return { x: r3(best.x), z: r3(best.z) };
    bd = 0.2;
    for (const w of this.plan.walls) {
      const i = wallInfo(w);
      const u = clamp((x - w.x1) * i.dir.x + (z - w.z1) * i.dir.z, 0, i.len);
      const px = w.x1 + i.dir.x * u;
      const pz = w.z1 + i.dir.z * u;
      const d = Math.hypot(x - px, z - pz);
      if (d < bd) {
        bd = d;
        best = { x: px, z: pz };
      }
    }
    if (best) return { x: r3(best.x), z: r3(best.z) };
    return { x: r3(snap(x, 0.1)), z: r3(snap(z, 0.1)) };
  }

  /** 把家具贴到最近的墙上：返回 {x,z,rot} 或 null */
  _wallSnap(def, x, z, rot, force) {
    let best = null;
    const fx = Math.sin(rad(rot));
    const fz = Math.cos(rad(rot));
    for (const w of this.plan.walls) {
      const i = wallInfo(w);
      const rx = x - w.x1;
      const rz = z - w.z1;
      const u = rx * i.dir.x + rz * i.dir.z;
      const v = rx * i.nA.x + rz * i.nA.z;
      if (u < -0.1 || u > i.len + 0.1) continue;
      const side = v >= 0 ? 1 : -1;
      const face = Math.abs(v) - w.t / 2;
      const need = def.d / 2;
      if (force) {
        if (face < 1.3 && (!best || face < best.face)) best = { w, i, u: clamp(u, 0.05, i.len - 0.05), side, face };
      } else {
        const facing = fx * i.nA.x * side + fz * i.nA.z * side;
        const gap = face - need;
        if (facing > 0.5 && gap < 0.3 && gap > -need - 0.05 && (!best || gap < best.gap)) best = { w, i, u: clamp(u, 0.05, i.len - 0.05), side, face, gap };
      }
    }
    if (!best) return null;
    const nx = best.i.nA.x * best.side;
    const nz = best.i.nA.z * best.side;
    const d = best.w.t / 2 + def.d / 2 + 0.01;
    const u = snap(best.u, 0.05);
    return { x: r3(best.w.x1 + best.i.dir.x * u + nx * d), z: r3(best.w.z1 + best.i.dir.z * u + nz * d), rot: Math.round(deg(Math.atan2(nx, nz))), snapped: true };
  }

  _pose(def, x, z, rot, excludeId) {
    if (def.mount) {
      const s = this._wallSnap(def, x, z, rot, true);
      if (s) return s;
      return { x: r3(snap(x)), z: r3(snap(z)), rot, snapped: false };
    }
    if (!def.onTop && def.h >= 0.25) {
      const s = this._wallSnap(def, x, z, rot, false);
      if (s) return s;
    }
    return { x: r3(snap(x)), z: r3(snap(z)), rot, snapped: false };
  }

  _blocked(def, pose, excludeId, y) {
    if (def.mount) return !pose.snapped;
    if (def.h < 0.1) return false;
    const { hx, hz } = ItemSystem.halfExtents(def, pose.rot);
    for (const w of this.plan.walls) {
      for (let s = 0; s <= 6; s++) {
        const px = w.x1 + ((w.x2 - w.x1) * s) / 6;
        const pz = w.z1 + ((w.z2 - w.z1) * s) / 6;
        if (Math.abs(px - pose.x) < hx + w.t / 2 - 0.03 && Math.abs(pz - pose.z) < hz + w.t / 2 - 0.03) return true;
      }
    }
    if (def.onTop || y > 0) return false;
    for (const it of this.plan.items) {
      if (it.id === excludeId) continue;
      const d2 = itemById(it.type);
      if (!d2 || d2.mount || d2.h < 0.1 || d2.onTop || (it.y || 0) > 0) continue;
      const he = ItemSystem.halfExtents(d2, it.rot);
      if (Math.abs(it.x - pose.x) < hx + he.hx - 0.04 && Math.abs(it.z - pose.z) < hz + he.hz - 0.04) return true;
    }
    return false;
  }

  // ———————————————————————————— 放置 ————————————————————————————
  _setGhost(id) {
    if (this.ghost && this.ghost.id === id) return;
    this._clearGhost();
    if (!id) return;
    const def = itemById(id);
    if (!def) return;
    const obj = buildItem(id, { color: def.colors && def.colors[0] });
    obj.userData.baseY = new THREE.Box3().setFromObject(obj).min.y;
    obj.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = false;
        o.receiveShadow = false;
      }
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(def.w, def.d), this.mats.ok);
    quad.rotation.x = -Math.PI / 2;
    quad.position.y = 0.012;
    const holder = new THREE.Group();
    holder.add(obj, quad);
    this.preGroup.add(holder);
    this.ghost = { id, def, obj, quad, holder, pose: null };
  }
  _clearGhost() {
    if (!this.ghost) return;
    this.preGroup.remove(this.ghost.holder);
    this.ghost.obj.traverse((o) => o.geometry && o.geometry.dispose());
    this.ghost.quad.geometry.dispose();
    this.ghost = null;
  }
  /** 屏幕点 → 放置点。可"放到台面上"的小物件会优先落在指针所指家具的台面上 */
  _pointFor(cx, cy, def, excludeId) {
    if (def.onTop) {
      const s = this._supportAt(cx, cy, excludeId);
      if (s) return { x: s.x, z: s.z, y: s.y };
    }
    const g = this.engine.groundPoint(cx, cy);
    if (!g) return null;
    const y = def.onTop ? (this.engine.items.topAt(g.x, g.z, excludeId)?.y ?? 0) : 0;
    return { x: g.x, z: g.z, y };
  }
  /** 指针是否落在某件家具的台面上（射线与台面求交） */
  _supportAt(cx, cy, excludeId) {
    this.engine._setRay(cx, cy);
    const ray = this.engine.raycaster.ray;
    const o = ray.origin;
    const d = ray.direction;
    if (Math.abs(d.y) < 1e-6) return null;
    let best = null;
    for (const e of this.engine.items.entries.values()) {
      const def = e.def;
      if (!def || def.mount || def.onTop || def.h < 0.2 || e.data.id === excludeId) continue;
      const top = (e.data.y || 0) + def.h;
      const t = (top - o.y) / d.y;
      if (t <= 0) continue;
      const px = o.x + d.x * t;
      const pz = o.z + d.z * t;
      const { hx, hz } = ItemSystem.halfExtents(def, e.data.rot);
      if (Math.abs(px - e.data.x) <= hx && Math.abs(pz - e.data.z) <= hz && (!best || top > best.y)) best = { x: px, z: pz, y: top, id: e.data.id };
    }
    return best;
  }

  _ghostAt(p) {
    const g = this.ghost;
    if (!g || !p) return;
    const pose = this._pose(g.def, p.x, p.z, 0, null);
    let y = 0;
    if (g.def.mount) y = Math.max(0, g.def.mount - (g.obj.userData.baseY || 0));
    else if (g.def.onTop) y = p.y ?? this.engine.items.topAt(pose.x, pose.z, null)?.y ?? 0;
    const blocked = this._blocked(g.def, pose, null, y);
    g.holder.position.set(pose.x, y, pose.z);
    g.holder.rotation.y = rad(pose.rot);
    g.quad.position.y = g.def.mount ? 0.012 - y : 0.012;
    g.quad.material = blocked ? this.mats.bad : this.mats.ok;
    g.pose = { ...pose, y, blocked };
  }
  _placeAt(p) {
    const def = itemById(this.state.itemId);
    if (!def || !p) return;
    this._setGhost(def.id);
    this._ghostAt(p);
    const q = this.ghost.pose;
    if (q.blocked) {
      this.toast(def.mount ? '需要贴在一面墙上' : '这里放不下，换个位置', 'warn');
      this.haptic('error');
      return;
    }
    let id = null;
    this.store.commit((plan) => {
      id = nextId(plan, 'i');
      plan.items.push({ id, type: def.id, x: r3(q.x), z: r3(q.z), rot: q.rot, y: r3(q.y), color: def.colors && def.colors[0] });
    }, 'place');
    this.haptic('success');
    this.select({ type: 'item', id });
  }
  /** 从目录卡片直接拖进场景 */
  beginCardDrag(id, e) {
    if (this.state.mode !== 'build' || this.cardDrag) return;
    this.cardDrag = { id, pid: e.pointerId };
    this._setGhost(id);
    const mv = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      const p = this.ghost && this._pointFor(ev.clientX, ev.clientY, this.ghost.def, null);
      if (p) {
        this.ghost.holder.visible = true;
        this._ghostAt(p);
      } else if (this.ghost) this.ghost.holder.visible = false;
    };
    const up = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      const over = document.elementFromPoint(ev.clientX, ev.clientY);
      const def = itemById(id);
      const p = def && this._pointFor(ev.clientX, ev.clientY, def, null);
      this.cardDrag = null;
      if (p && over === this.engine.canvas) {
        this.state.itemId = id;
        this._placeAt(p);
      }
      if (ev.pointerType !== 'mouse') this._clearGhost();
      this.app.ui.refresh();
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    mv(e);
  }

  _placeOpening(cx, cy) {
    const st = this.state;
    const style = st.tool === 'door' ? DOOR_STYLES.find((d) => d.key === st.door) : WINDOW_STYLES.find((d) => d.key === st.window);
    if (!style) return;
    const h = this.engine.pick(cx, cy, ['wall', 'opening']);
    if (!h) {
      this.toast('请点在墙上');
      return;
    }
    if (h.type === 'opening') {
      this.toast('这里已经有门窗了', 'warn');
      return;
    }
    const en = this.engine.walls.entry(h.id);
    if (!en) return;
    const w = en.wall;
    const i = en.info;
    if (style.w > i.len + 1e-3) {
      this.toast('这面墙太短，放不下', 'warn');
      this.haptic('error');
      return;
    }
    let u = (h.point.x - w.x1) * i.dir.x + (h.point.z - w.z1) * i.dir.z;
    const lo = style.w / 2 + 0.02;
    const hi = i.len - style.w / 2 - 0.02;
    u = hi >= lo ? clamp(snap(u, 0.05), lo, hi) : i.len / 2;
    if (this.plan.openings.some((o) => o.wall === w.id && Math.abs(o.u - u) < (o.w + style.w) / 2 + 0.04)) {
      this.toast('和已有的门窗重叠了', 'warn');
      this.haptic('error');
      return;
    }
    const side = h.normal.x * i.nA.x + h.normal.z * i.nA.z >= 0 ? 1 : -1;
    let id = null;
    this.store.commit((p) => {
      id = nextId(p, 'o');
      p.openings.push({ id, wall: w.id, u: r3(u), w: style.w, h: style.h, sill: style.sill || 0, kind: style.id, swing: side, hinge: 'start' });
    }, 'opening');
    this.haptic('success');
    this.select({ type: 'opening', id });
  }

  _paint(h) {
    const en = this.engine.walls.entry(h.id);
    if (!en) return;
    const i = en.info;
    const sideA = h.normal.x * i.nA.x + h.normal.z * i.nA.z >= 0;
    const id = this.state.paint;
    this.store.commit((p) => {
      const w = p.walls.find((q) => q.id === h.id);
      if (this.state.paintBoth) {
        w.ca = id;
        w.cb = id;
      } else if (sideA) w.ca = id;
      else w.cb = id;
    }, 'paint');
    this.haptic('tap');
  }

  // ———————————————————————————— 选中与操作 ————————————————————————————
  select(sel) {
    const cur = this.state.selection;
    if ((cur && cur.id) === (sel && sel.id) && (cur && cur.type) === (sel && sel.type)) return;
    this.state.selection = sel;
    this._updateSel();
    this.app.ui.onSelect(sel);
  }
  /** 数据变化后校验选中项是否还在 */
  validateSelection() {
    const s = this.state.selection;
    if (!s) return;
    const p = this.plan;
    const ok =
      (s.type === 'item' && p.items.some((i) => i.id === s.id)) ||
      (s.type === 'opening' && p.openings.some((i) => i.id === s.id)) ||
      (s.type === 'wall' && p.walls.some((i) => i.id === s.id)) ||
      (s.type === 'room' && p.rooms.some((i) => i.id === s.id));
    if (!ok) {
      this.state.selection = null;
      this.app.ui.onSelect(null);
    }
  }

  _clearGroup(g) {
    for (const c of [...g.children]) {
      g.remove(c);
      if (c.geometry) c.geometry.dispose();
    }
  }
  _updateSel() {
    this._clearGroup(this.selGroup);
    const sel = this.state.selection;
    if (!sel || this.state.mode !== 'build') return;
    const plan = this.plan;
    let bx = null;
    if (sel.type === 'item') {
      const e = this.engine.items.entry(sel.id);
      if (!e) return;
      bx = new THREE.Box3().setFromObject(e.obj).expandByScalar(0.04);
    } else if (sel.type === 'wall') {
      const en = this.engine.walls.entry(sel.id);
      if (!en) return;
      const w = en.wall;
      const i = en.info;
      const t2 = w.t / 2 + 0.03;
      bx = new THREE.Box3();
      for (const u of [-i.ext0, i.len + i.ext1]) {
        for (const v of [-t2, t2]) {
          bx.expandByPoint(new THREE.Vector3(w.x1 + i.dir.x * u + i.nA.x * v, 0, w.z1 + i.dir.z * u + i.nA.z * v));
          bx.expandByPoint(new THREE.Vector3(w.x1 + i.dir.x * u + i.nA.x * v, Math.max(en.curH, 0.4) + 0.04, w.z1 + i.dir.z * u + i.nA.z * v));
        }
      }
      const fill = new THREE.Mesh(new THREE.BoxGeometry(bx.max.x - bx.min.x, bx.max.y - bx.min.y, bx.max.z - bx.min.z), this.mats.soft);
      fill.position.copy(bx.getCenter(new THREE.Vector3()));
      this.selGroup.add(fill);
    } else if (sel.type === 'opening') {
      const o = plan.openings.find((q) => q.id === sel.id);
      const en = o && this.engine.walls.entry(o.wall);
      if (!en) return;
      const w = en.wall;
      const i = en.info;
      const t2 = w.t / 2 + 0.06;
      bx = new THREE.Box3();
      for (const u of [o.u - o.w / 2 - 0.08, o.u + o.w / 2 + 0.08]) {
        for (const v of [-t2, t2]) {
          bx.expandByPoint(new THREE.Vector3(w.x1 + i.dir.x * u + i.nA.x * v, Math.max(0, (o.sill || 0) - 0.04), w.z1 + i.dir.z * u + i.nA.z * v));
          bx.expandByPoint(new THREE.Vector3(w.x1 + i.dir.x * u + i.nA.x * v, (o.sill || 0) + o.h + 0.1, w.z1 + i.dir.z * u + i.nA.z * v));
        }
      }
    } else if (sel.type === 'room') {
      const r = plan.rooms.find((q) => q.id === sel.id);
      if (!r) return;
      const contour = r.poly.map((p) => new THREE.Vector2(p[0], p[1]));
      const tris = THREE.ShapeUtils.triangulateShape(contour, []);
      const pos = [];
      for (const t of tris) {
        let [a, b, c] = t.map((k) => r.poly[k]);
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) [b, c] = [c, b];
        for (const v of [a, b, c]) pos.push(v[0], 0.02, v[1]);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      const m = new THREE.Mesh(g, this.mats.soft);
      m.renderOrder = 5;
      this.selGroup.add(m);
      const edges = [];
      for (let k = 0, j = r.poly.length - 1; k < r.poly.length; j = k++) {
        const a = r.poly[j];
        const b = r.poly[k];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 1e-3) continue;
        edges.push(box(len, 0.03, 0.06).rotateY(Math.atan2(-(b[1] - a[1]), b[0] - a[0])).translate((a[0] + b[0]) / 2, 0.03, (a[1] + b[1]) / 2));
      }
      if (edges.length) {
        const em = new THREE.Mesh(merge(edges), this.mats.accent);
        em.renderOrder = 999;
        this.selGroup.add(em);
      }
      return;
    }
    if (bx) {
      const m = new THREE.Mesh(bracketGeometry(bx), this.mats.accent);
      m.renderOrder = 999;
      this.selGroup.add(m);
    }
  }

  rotateSelected(delta = 90) {
    const s = this.state.selection;
    if (!s || s.type !== 'item') return;
    this.store.commit((p) => {
      const it = p.items.find((i) => i.id === s.id);
      if (!it) return false;
      let r = (it.rot + delta) % 360;
      if (r > 180) r -= 360;
      if (r <= -180) r += 360;
      it.rot = Math.round(r);
    }, 'rotate');
    this.haptic('tap');
  }
  setItemRotation(rot) {
    const s = this.state.selection;
    if (!s || s.type !== 'item') return;
    this.store.commit((p) => {
      const it = p.items.find((i) => i.id === s.id);
      if (!it) return false;
      it.rot = Math.round(rot);
    }, 'rotate');
  }
  /** 滑杆拖动中：实时预览，不入撤销栈 */
  previewRotation(rot) {
    const s = this.state.selection;
    if (!s || s.type !== 'item') return;
    const it = this.plan.items.find((i) => i.id === s.id);
    if (!it) return;
    if (!this._rotBefore) this._rotBefore = clone(this.plan);
    it.rot = Math.round(rot);
    this.engine.items.refresh(it.id);
    this.engine.invalidate();
    this._updateSel();
  }
  commitRotation() {
    if (!this._rotBefore) return;
    const before = this._rotBefore;
    this._rotBefore = null;
    this.store.commitFrom(before, 'rotate');
  }
  setItemColor(color) {
    const s = this.state.selection;
    if (!s || s.type !== 'item') return;
    this.store.commit((p) => {
      const it = p.items.find((i) => i.id === s.id);
      if (!it) return false;
      it.color = color;
    }, 'color');
    this.haptic('tap');
  }
  duplicateSelected() {
    const s = this.state.selection;
    if (!s || s.type !== 'item') return;
    let id = null;
    this.store.commit((p) => {
      const it = p.items.find((i) => i.id === s.id);
      if (!it) return false;
      const def = itemById(it.type);
      id = nextId(p, 'i');
      const x = r3(snap(it.x + 0.4));
      const z = r3(snap(it.z + 0.4));
      const y = def.onTop ? (this.engine.items.topAt(x, z, it.id)?.y ?? 0) : it.y || 0;
      p.items.push({ ...clone(it), id, x, z, y: r3(y) });
    }, 'duplicate');
    this.haptic('success');
    this.select({ type: 'item', id });
  }
  deleteSelected() {
    const s = this.state.selection;
    if (!s) return;
    this.store.commit((p) => {
      if (s.type === 'item') p.items = p.items.filter((i) => i.id !== s.id);
      else if (s.type === 'opening') p.openings = p.openings.filter((i) => i.id !== s.id);
      else if (s.type === 'wall') {
        p.walls = p.walls.filter((i) => i.id !== s.id);
        p.openings = p.openings.filter((o) => o.wall !== s.id);
      } else if (s.type === 'room') p.rooms = p.rooms.filter((i) => i.id !== s.id);
    }, 'delete');
    this.haptic('tap');
    this.select(null);
  }
  setWallPaint(side, paintId) {
    const s = this.state.selection;
    if (!s || s.type !== 'wall') return;
    this.store.commit((p) => {
      const w = p.walls.find((i) => i.id === s.id);
      if (!w) return false;
      if (side === 'a' || side === 'both') w.ca = paintId;
      if (side === 'b' || side === 'both') w.cb = paintId;
    }, 'paint');
    this.haptic('tap');
  }
  flipOpening(what) {
    const s = this.state.selection;
    if (!s || s.type !== 'opening') return;
    this.store.commit((p) => {
      const o = p.openings.find((i) => i.id === s.id);
      if (!o) return false;
      if (what === 'swing') o.swing = (o.swing || 1) * -1;
      else o.hinge = o.hinge === 'end' ? 'start' : 'end';
    }, 'flip');
    this.haptic('tap');
  }
  setRoomFloor(roomId, floorId) {
    this.store.commit((p) => {
      const r = p.rooms.find((i) => i.id === roomId);
      if (!r) return false;
      r.floor = floorId;
    }, 'floor');
    this.haptic('tap');
  }
  renameRoom(roomId, name) {
    this.store.commit((p) => {
      const r = p.rooms.find((i) => i.id === roomId);
      if (!r) return false;
      r.name = String(name).slice(0, 12) || r.name;
    }, 'rename');
  }

  // ———————————————————————————— 预览 ————————————————————————————
  _hidePreview() {
    this._clearGroup(this.preGroup);
    this._setGhost(null);
  }
  _showWallPreview(a, b, t) {
    this._clearGroup(this.preGroup);
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz);
    const m = new THREE.Mesh(new THREE.BoxGeometry(len + t, 0.7, t), this.mats.pre);
    m.position.set((a.x + b.x) / 2, 0.35, (a.z + b.z) / 2);
    m.rotation.y = Math.atan2(-dz, dx);
    this.preGroup.add(m);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(len + t, 0.03, t + 0.03), this.mats.white);
    cap.position.set((a.x + b.x) / 2, 0.715, (a.z + b.z) / 2);
    cap.rotation.y = m.rotation.y;
    this.preGroup.add(cap);
    for (const p of [a, b]) {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.76, 24), this.mats.white);
      d.position.set(p.x, 0.38, p.z);
      d.renderOrder = 999;
      this.preGroup.add(d);
    }
  }
  _showRoomPreview(a, b) {
    this._clearGroup(this.preGroup);
    const w = Math.abs(b.x - a.x);
    const d = Math.abs(b.z - a.z);
    if (w < 0.02 || d < 0.02) return;
    const cx = (a.x + b.x) / 2;
    const cz = (a.z + b.z) / 2;
    const t = this.state.wallT;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), this.mats.soft);
    f.rotation.x = -Math.PI / 2;
    f.position.set(cx, 0.02, cz);
    this.preGroup.add(f);
    for (const [x, z, lx, lz] of [
      [cx, a.z, w + t, t],
      [cx, b.z, w + t, t],
      [a.x, cz, t, d + t],
      [b.x, cz, t, d + t],
    ]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(lx, 0.7, lz), this.mats.pre);
      m.position.set(x, 0.35, z);
      this.preGroup.add(m);
    }
  }

  /** 工具/模式切换时清理现场 */
  reset() {
    this._abortGesture();
    this._clearGhost();
    this._hidePreview();
    this.app.ui.dim(null);
    this._updateSel();
  }
}
