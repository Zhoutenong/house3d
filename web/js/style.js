// style.js —— 一键套用"实景同款"风格（参照用户提供的实景照片）
// 只改材质（地板 / 墙漆），不动布局与家具，可撤销。
export const PHOTO_STYLE = {
  id: 'photo-warm',
  name: '实景同款 · 暖调轻奢',
  desc: '暖米大板 + 浅橡木 + 象牙白墙面',
  /** 房间名 → 地板材质（按前缀匹配，自定义房间名不命中则保持原样） */
  floors: [
    ['客厅', 'slab-sand'],
    ['厨房', 'slab-grey'],
    ['卫生间', 'slab-grey'],
    ['卧室', 'oak-natural'],
    ['衣帽间', 'oak-natural'],
  ],
  paint: 'white',
};

/** 直接修改 plan（供 store.commit 使用） */
export function applyPhotoStyle(plan) {
  for (const r of plan.rooms) {
    const hit = PHOTO_STYLE.floors.find(([k]) => String(r.name || '').startsWith(k));
    if (hit) r.floor = hit[1];
  }
  for (const w of plan.walls) {
    w.ca = PHOTO_STYLE.paint;
    w.cb = PHOTO_STYLE.paint;
  }
  plan.meta = plan.meta || {};
  plan.meta.style = PHOTO_STYLE.id;
  plan.meta.skirting = 'dark';
}
