// engine/items.js —— 家具实例管理（创建 / 同步 / 台面堆叠）
import * as THREE from '../lib/three.js';
import { buildItem, itemById } from '../furniture.js';

export class ItemSystem {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'items';
    this.entries = new Map();
  }

  setPlan(plan) {
    this.plan = plan;
    const keep = new Set();
    for (const it of plan.items) {
      if (!itemById(it.type)) continue;
      keep.add(it.id);
      let e = this.entries.get(it.id);
      if (!e) {
        const obj = new THREE.Group();
        obj.userData = { type: 'item', id: it.id };
        this.group.add(obj);
        e = { obj, key: '' };
        this.entries.set(it.id, e);
      }
      e.data = it;
      this._sync(e);
    }
    for (const [id, e] of this.entries) {
      if (!keep.has(id)) {
        this.group.remove(e.obj);
        this._dispose(e);
        this.entries.delete(id);
      }
    }
  }

  _dispose(e) {
    e.obj.traverse((o) => {
      if (o.isMesh) o.geometry.dispose();
    });
    e.obj.clear();
  }

  _sync(e) {
    const it = e.data;
    const def = itemById(it.type);
    const key = `${it.type}|${it.color || ''}`;
    if (e.key !== key) {
      this._dispose(e);
      const model = buildItem(it.type, { color: it.color });
      model.traverse((o) => {
        if (o.isMesh) o.userData = { type: 'item', id: it.id };
      });
      // 壁挂/吊装件：模型可能自带绝对高度，也可能从本地 y=0 起建 —— 用包围盒统一成"离地 mount"
      model.userData.baseY = new THREE.Box3().setFromObject(model).min.y;
      e.obj.add(model);
      e.model = model;
      e.key = key;
    }
    e.def = def;
    const y = def.mount ? Math.max(0, def.mount - (e.model.userData.baseY || 0)) : it.y || 0;
    e.obj.position.set(it.x, y, it.z);
    e.obj.rotation.y = ((it.rot || 0) * Math.PI) / 180;
    e.obj.updateMatrixWorld(true);
  }

  /** 单独刷新一个实例（拖动时用） */
  refresh(id) {
    const e = this.entries.get(id);
    if (!e || !this.plan) return;
    const it = this.plan.items.find((q) => q.id === id);
    if (!it) return;
    e.data = it;
    const y = e.def && e.def.mount ? Math.max(0, e.def.mount - (e.model.userData.baseY || 0)) : it.y || 0;
    e.obj.position.set(it.x, y, it.z);
    e.obj.rotation.y = ((it.rot || 0) * Math.PI) / 180;
    e.obj.updateMatrixWorld(true);
  }

  entry(id) {
    return this.entries.get(id);
  }
  pickables() {
    const out = [];
    for (const e of this.entries.values()) out.push(...e.obj.children);
    return out;
  }

  /** 旋转后占地包围盒半宽/半深 */
  static halfExtents(def, rotDeg) {
    const r = ((rotDeg || 0) * Math.PI) / 180;
    const c = Math.abs(Math.cos(r));
    const s = Math.abs(Math.sin(r));
    return { hx: (c * def.w) / 2 + (s * def.d) / 2, hz: (s * def.w) / 2 + (c * def.d) / 2 };
  }

  /** (x,z) 处最高的可承托台面高度（供台灯/花瓶等"放到台面上"） */
  topAt(x, z, excludeId = null, ignoreId = null) {
    let best = null;
    for (const e of this.entries.values()) {
      if (e.data.id === excludeId || e.data.id === ignoreId) continue;
      const def = e.def;
      if (!def || def.mount || def.onTop || def.h < 0.2) continue;
      const { hx, hz } = ItemSystem.halfExtents(def, e.data.rot);
      if (Math.abs(x - e.data.x) <= hx && Math.abs(z - e.data.z) <= hz) {
        const y = (e.data.y || 0) + def.h;
        if (!best || y > best.y) best = { y, id: e.data.id };
      }
    }
    return best;
  }
}
