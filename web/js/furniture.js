// furniture.js —— 家具目录聚合入口
import { ITEMS as LIVING } from './furniture_living.js';
import { ITEMS as KITCHEN } from './furniture_kitchen.js';
import { ITEMS as DECOR } from './furniture_decor.js';
import { ITEMS as PHOTO } from './furniture_photo.js';

export const CATEGORIES = [
  { id: 'living', name: '客厅', icon: 'sofa' },
  { id: 'bedroom', name: '卧室', icon: 'bed' },
  { id: 'kitchen', name: '厨房', icon: 'kitchen' },
  { id: 'bath', name: '卫生间', icon: 'bath' },
  { id: 'decor', name: '装饰', icon: 'plant' },
  { id: 'light', name: '灯具', icon: 'lamp' },
];

export const CATALOG = [...LIVING, ...KITCHEN, ...DECOR, ...PHOTO];
const byId = new Map(CATALOG.map((d) => [d.id, d]));

export function itemById(id) {
  return byId.get(id) || null;
}
export function itemsOfCat(cat) {
  return CATALOG.filter((d) => d.cat === cat);
}
/** 生成家具模型（原点=占地中心/地面，正面朝 +Z） */
export function buildItem(id, opts = {}) {
  const d = byId.get(id);
  if (!d) throw new Error('未知家具: ' + id);
  const g = d.build({ color: opts.color || (d.colors && d.colors[0]) });
  g.userData.def = d;
  return g;
}
