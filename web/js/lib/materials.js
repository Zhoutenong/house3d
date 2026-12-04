// materials.js —— 共享材质库（全部缓存复用，保证风格统一、减少 shader 编译）
import * as THREE from 'three';
import * as T from './textures.js';

const cache = new Map();
const once = (k, f) => {
  if (!cache.has(k)) cache.set(k, f());
  return cache.get(k);
};
const std = (key, params) => once('std:' + key, () => new THREE.MeshStandardMaterial(params));

let _fabricBump = null;
let _grain = null;
const fabricTex = () => {
  if (!_fabricBump) {
    _fabricBump = T.fabricBump();
    _fabricBump.repeat.set(6, 6);
  }
  return _fabricBump;
};
const grainTex = () => {
  if (!_grain) {
    _grain = T.woodGrain();
    _grain.repeat.set(2, 2);
  }
  return _grain;
};

/**
 * 家具 / 门窗用的材质工厂。颜色参数都是 CSS 颜色字符串。
 * 约定：roughness 越高越哑光；metal 只有金属件用；玻璃用 glass()。
 */
export const M = {
  /** 哑光漆面 / 塑料 / 墙面 */
  matte: (c) => std(`matte:${c}`, { color: c, roughness: 0.88, metalness: 0 }),
  /** 半哑光（家具面板、烤漆） */
  satin: (c) => std(`satin:${c}`, { color: c, roughness: 0.55, metalness: 0 }),
  /** 高光（陶瓷、亮面漆） */
  gloss: (c) => std(`gloss:${c}`, { color: c, roughness: 0.16, metalness: 0 }),
  /** 金属（反射主要来自环境贴图，所以单独提高环境反射强度） */
  metal: (c, rough = 0.3) => std(`metal:${c}:${rough}`, { color: c, roughness: rough, metalness: 1, envMapIntensity: 2.4 }),
  chrome: () => M.metal('#dfe4e8', 0.12),
  brass: () => M.metal('#c9a45c', 0.28),
  darkMetal: () => M.metal('#33363b', 0.42),
  /** 布艺（带细密织纹凹凸） */
  fabric: (c) => std(`fabric:${c}`, { color: c, roughness: 0.96, metalness: 0, bumpMap: fabricTex(), bumpScale: 0.35 }),
  /** 皮革 */
  leather: (c) => std(`leather:${c}`, { color: c, roughness: 0.42, metalness: 0 }),
  /** 木质（带木纹，颜色由参数着色） */
  wood: (c) => std(`wood:${c}`, { color: c, roughness: 0.62, metalness: 0, map: grainTex() }),
  /** 玻璃 / 亚克力（不投射阴影，调用方需传 noShadow=true） */
  glass: (c = '#d6eef2', op = 0.3) =>
    std(`glass:${c}:${op}`, {
      color: c,
      roughness: 0.04,
      metalness: 0,
      transparent: true,
      opacity: op,
      envMapIntensity: 1.8,
      depthWrite: false,
    }),
  /** 镜面 */
  mirror: () => std('mirror', { color: '#e9eff3', roughness: 0.03, metalness: 1, envMapIntensity: 1.4 }),
  /** 卫浴镜 / 镜柜：保留一点漫反射，避免环境贴图偏暗时整块发黑 */
  mirrorLit: () => std('mirrorLit', { color: '#eef4f6', roughness: 0.03, metalness: 0.35, envMapIntensity: 2.8 }),
  /** 自发光（灯罩、灯带、屏幕）。材质带 userData.glow=true，引擎会按昼夜调节亮度 */
  emissive: (c, intensity = 1.6) => {
    const key = `emit:${c}:${intensity}`;
    if (!cache.has('std:' + key)) {
      const m = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: c, emissiveIntensity: intensity, roughness: 0.6 });
      m.userData.glow = true;
      m.userData.base = intensity;
      cache.set('std:' + key, m);
    }
    return cache.get('std:' + key);
  },
  /** 白瓷（洁具） */
  ceramic: (c = '#f4f3ef') => M.gloss(c),
  /** 人造石 / 金属拉丝台面 */
  stone: (c = '#e7e3db') => std(`stone:${c}`, { color: c, roughness: 0.32, metalness: 0 }),
  /** 大板岩板 / 大理石背景墙：带程序化石纹（UV 0..1 正好一整块板，无砖缝） */
  slab: (c = '#e9e3d6') => {
    const key = `slab:${c}`;
    if (!cache.has(key)) {
      const { map, bump } = T.marble({
        base: c,
        cloud: ['rgba(255,252,246,A)', 'rgba(188,182,170,A)', 'rgba(142,135,124,A)'],
        vein: ['rgba(118,110,98,A)', 'rgba(255,253,248,A)'],
        tiles: 0,
        seed: 83,
      });
      map.repeat.set(1, 1);
      bump.repeat.set(1, 1);
      cache.set(key, new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 0.5, roughness: 0.16, metalness: 0 }));
    }
    return cache.get(key);
  },
  /** 绿植叶片 */
  leaf: (c = '#4c8f48') => std(`leaf:${c}`, { color: c, roughness: 0.75, metalness: 0 }),
  /** 水 */
  water: (c = '#8fd3e8') =>
    std(`water:${c}`, { color: c, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.55, envMapIntensity: 2 }),
};

/** 地板材质目录：id → { name, swatch, meters(一个贴图周期的物理尺寸), ... } */
export const FLOORS = {
  oak: { name: '原木地板', swatch: '#c99b68', meters: 2.4, rough: 0.5, gen: () => T.woodFloor({ hue: 30, sat: 42, light: 56, seed: 7 }) },
  walnut: { name: '胡桃木', swatch: '#7b5438', meters: 2.4, rough: 0.48, gen: () => T.woodFloor({ hue: 22, sat: 36, light: 36, seed: 21 }) },
  maple: { name: '枫木', swatch: '#e3c99e', meters: 2.4, rough: 0.5, gen: () => T.woodFloor({ hue: 38, sat: 46, light: 71, seed: 33 }) },
  'marble-beige': {
    name: '米黄大理石',
    swatch: '#e6d8bc',
    meters: 2.4,
    rough: 0.2,
    gen: () => T.marble({ base: '#e6d8bc', tiles: 3, seed: 3 }),
  },
  'marble-grey': {
    name: '云灰大理石',
    swatch: '#cfd2d4',
    meters: 2.4,
    rough: 0.2,
    gen: () =>
      T.marble({
        base: '#d3d6d8',
        cloud: ['rgba(255,255,255,A)', 'rgba(150,158,166,A)', 'rgba(110,118,128,A)'],
        vein: ['rgba(96,104,114,A)', 'rgba(250,252,254,A)'],
        tiles: 3,
        seed: 41,
      }),
  },
  'tile-grey': { name: '灰瓷砖', swatch: '#d6d5d0', meters: 2.4, rough: 0.28, gen: () => T.ceramic({ color: '#d6d5d0', grout: '#b0ada5', tiles: 4, seed: 5 }) },
  'tile-white': { name: '白瓷砖', swatch: '#f1f0ec', meters: 2.4, rough: 0.25, gen: () => T.ceramic({ color: '#f1f0ec', grout: '#c9c7c1', tiles: 4, seed: 6 }) },
  'tile-dark': { name: '深灰砖', swatch: '#5f6368', meters: 2.4, rough: 0.32, gen: () => T.ceramic({ color: '#6a6e73', grout: '#3f4246', tiles: 4, seed: 8 }) },
  'carpet-beige': { name: '米色地毯', swatch: '#c9bca6', meters: 1.2, rough: 1, gen: () => T.carpet({ base: '#c9bca6', seed: 9 }) },
  'carpet-grey': { name: '灰色地毯', swatch: '#9aa0a6', meters: 1.2, rough: 1, gen: () => T.carpet({ base: '#9aa0a6', seed: 10 }) },
  // —— 实景同款：大板岩板 / 浅橡木 ——
  'slab-sand': {
    name: '暖米大板',
    swatch: '#c7b094',
    meters: 2.4,
    rough: 0.16,
    gen: () =>
      T.marble({
        base: '#c7b094',
        cloud: ['rgba(255,248,234,A)', 'rgba(198,168,132,A)', 'rgba(148,118,90,A)'],
        vein: ['rgba(122,92,64,A)', 'rgba(255,250,240,A)'],
        tiles: 2,
        seed: 51,
      }),
  },
  'slab-grey': {
    name: '暖灰大板',
    swatch: '#cfcac0',
    meters: 2.4,
    rough: 0.2,
    gen: () =>
      T.marble({
        base: '#cfcac0',
        cloud: ['rgba(250,248,242,A)', 'rgba(178,174,164,A)', 'rgba(140,136,128,A)'],
        vein: ['rgba(118,114,106,A)', 'rgba(252,250,246,A)'],
        tiles: 2,
        seed: 61,
      }),
  },
  'oak-natural': { name: '浅橡木', swatch: '#cbb08a', meters: 2.4, rough: 0.52, gen: () => T.woodFloor({ hue: 34, sat: 24, light: 64, vary: 3, seed: 71 }) },
};

const floorCache = new Map();
/** 取地板材质（uv 以"米"为单位，贴图按 meters 重复） */
export function floorMaterial(id) {
  if (floorCache.has(id)) return floorCache.get(id);
  const def = FLOORS[id] || FLOORS.oak;
  const { map, bump } = def.gen();
  map.repeat.set(1 / def.meters, 1 / def.meters);
  bump.repeat.set(1 / def.meters, 1 / def.meters);
  const m = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.2, roughness: def.rough, metalness: 0 });
  floorCache.set(id, m);
  return m;
}

/** 墙漆色板（id → { name, color }） */
export const WALL_PAINTS = [
  { id: 'white', name: '象牙白', color: '#f4f1ea' },
  { id: 'cream', name: '奶油', color: '#efe3cc' },
  { id: 'greige', name: '灰褐', color: '#d8cfc2' },
  { id: 'sage', name: '鼠尾草绿', color: '#b9c7b2' },
  { id: 'mist', name: '雾蓝', color: '#b7c7d6' },
  { id: 'blush', name: '豆沙粉', color: '#e3c5bd' },
  { id: 'sand', name: '沙色', color: '#d9c2a0' },
  { id: 'slate', name: '石板灰', color: '#8b949c' },
  { id: 'navy', name: '藏青', color: '#3d4d63' },
  { id: 'charcoal', name: '炭灰', color: '#4a4d52' },
];
