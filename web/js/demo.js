// demo.js —— 内置"实景样板间"：默认户型 + 照片同款材质 + 标志性家具（可撤销替换）
// 参照：用户提供的实景照片（暖米大板 / 木饰面 / 岩板电视墙 / 通顶衣柜 / 镜柜 / 吊柜）
import { defaultPlan } from './plan.js';
import { applyPhotoStyle } from './style.js';

const ITEMS = [
  // 客厅西墙：岩板电视墙（木饰面 + 岩板 + 悬浮地台），门洞以南的整面墙
  { id: 'demo-tv', type: 'tv-wall', x: 4.142, z: 7.9, rot: 90, y: 0 },
  // 客厅北墙：木饰面墙板（推拉门左侧的实墙段）
  { id: 'demo-panel', type: 'wall-panel', x: 5.0, z: 2.271, rot: 0, y: 0 },
  // 卫生间B：悬浮浴室柜 + 智能镜柜（东墙）
  { id: 'demo-vanity', type: 'vanity-float', x: 6.119, z: 1.5, rot: 270, y: 0 },
  { id: 'demo-mirror', type: 'mirror-cabinet', x: 6.319, z: 1.5, rot: 270, y: 0 },
  // 厨房：吊柜（水槽上方）
  { id: 'demo-upper', type: 'kitchen-upper', x: 7.85, z: 0.368, rot: 0, y: 0 },
];

export function photoDemoPlan() {
  const plan = defaultPlan();
  applyPhotoStyle(plan);
  plan.meta.name = '实景样板间 · 暖调轻奢';
  plan.items.push(...ITEMS.map((it) => ({ ...it })));
  // 衣帽间：把普通衣柜换成通顶款（浅橡木 + 长拉手暗槽）
  for (const it of plan.items) {
    if (it.type === 'wardrobe') {
      it.type = 'wardrobe-tall';
      it.x = 10.971;
      it.z = 5.5;
    }
  }
  return plan;
}
