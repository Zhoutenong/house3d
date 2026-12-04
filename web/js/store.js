// store.js —— 户型数据状态：撤销/重做、持久化、变更广播
import { defaultPlan } from './plan.js';

const PLAN_KEY = 'house3d.plan.v1';
const VIEW_KEY = 'house3d.view.v1';
const MAX_UNDO = 80;

const clone = (o) => JSON.parse(JSON.stringify(o));

function sanitizePlan(p) {
  if (!p || typeof p !== 'object') return null;
  for (const k of ['walls', 'openings', 'rooms', 'items']) {
    if (!Array.isArray(p[k])) return null;
  }
  p.meta = p.meta && typeof p.meta === 'object' ? p.meta : {};
  if (typeof p.meta.wallHeight !== 'number') p.meta.wallHeight = 2.8;
  if (typeof p.meta.seq !== 'number') p.meta.seq = 1000;
  for (const w of p.walls) {
    for (const k of ['x1', 'z1', 'x2', 'z2', 't']) if (!Number.isFinite(w[k])) return null;
  }
  for (const r of p.rooms) {
    if (!Array.isArray(r.poly) || r.poly.length < 3) return null;
    for (const pt of r.poly) if (!Array.isArray(pt) || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return null;
  }
  for (const it of p.items) {
    for (const k of ['x', 'z']) if (!Number.isFinite(it[k])) return null;
    if (!Number.isFinite(it.rot)) it.rot = 0;
    if (!Number.isFinite(it.y)) it.y = 0;
  }
  for (const o of p.openings) {
    if (!Number.isFinite(o.u) || !Number.isFinite(o.w)) return null;
  }
  return p;
}

export const DEFAULT_VIEW = {
  wallMode: 'cut', // full | cut | half | none
  time: 'day', // day | dusk | night
  labels: true,
  quality: 'auto', // auto | high | mid | low
  grid: true,
};

export class Store {
  constructor() {
    this.listeners = new Set();
    this.undoStack = [];
    this.redoStack = [];
    this.plan = this._load() || defaultPlan();
    this.view = { ...DEFAULT_VIEW, ...this._loadView() };
    this._timer = null;
  }

  on(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  emit(type, payload) {
    for (const fn of this.listeners) fn(type, payload);
  }

  // —— 持久化 ——
  _load() {
    try {
      const s = localStorage.getItem(PLAN_KEY);
      return s ? sanitizePlan(JSON.parse(s)) : null;
    } catch (e) {
      return null;
    }
  }
  _loadView() {
    try {
      return JSON.parse(localStorage.getItem(VIEW_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }
  save() {
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify(this.plan));
      return true;
    } catch (e) {
      return false;
    }
  }
  _scheduleSave() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.save(), 350);
  }
  setView(patch) {
    Object.assign(this.view, patch);
    try {
      localStorage.setItem(VIEW_KEY, JSON.stringify(this.view));
    } catch (e) {
      /* ignore */
    }
    this.emit('view', patch);
  }

  // —— 修改 ——
  /** 以可撤销的方式修改户型。mutator 直接改 plan；返回 false 表示放弃本次修改 */
  commit(mutator, reason = '') {
    const before = clone(this.plan);
    const res = mutator(this.plan);
    if (res === false) return false;
    this.undoStack.push(before);
    if (this.undoStack.length > MAX_UNDO) this.undoStack.shift();
    this.redoStack.length = 0;
    this._scheduleSave();
    this.emit('plan', { reason });
    return true;
  }
  /** 拖动类操作：先实时改 plan（用 touch 广播），松手时用拖动前的快照入撤销栈 */
  commitFrom(before, reason = '') {
    this.undoStack.push(before);
    if (this.undoStack.length > MAX_UNDO) this.undoStack.shift();
    this.redoStack.length = 0;
    this._scheduleSave();
    this.emit('plan', { reason, quiet: true });
  }
  /** 仅广播"数据变了"（不入撤销栈） */
  touch(reason = 'live') {
    this._scheduleSave();
    this.emit('plan', { reason, quiet: true, live: true });
  }
  get canUndo() {
    return this.undoStack.length > 0;
  }
  get canRedo() {
    return this.redoStack.length > 0;
  }
  undo() {
    if (!this.canUndo) return false;
    this.redoStack.push(clone(this.plan));
    this.plan = this.undoStack.pop();
    this._scheduleSave();
    this.emit('plan', { reason: 'undo' });
    return true;
  }
  redo() {
    if (!this.canRedo) return false;
    this.undoStack.push(clone(this.plan));
    this.plan = this.redoStack.pop();
    this._scheduleSave();
    this.emit('plan', { reason: 'redo' });
    return true;
  }
  /** 整体替换（导入 / 重置），同样可撤销 */
  replace(plan, reason = 'replace') {
    const p = sanitizePlan(clone(plan));
    if (!p) return false;
    this.commit((cur) => {
      for (const k of Object.keys(cur)) delete cur[k];
      Object.assign(cur, p);
    }, reason);
    return true;
  }
  reset() {
    return this.replace(defaultPlan(), 'reset');
  }
  exportJSON() {
    return JSON.stringify(this.plan, null, 2);
  }
  importJSON(text) {
    let p;
    try {
      p = JSON.parse(text);
    } catch (e) {
      return false;
    }
    return this.replace(p, 'import');
  }
}
