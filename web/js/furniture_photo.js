// furniture_photo.js —— 实景样板同款（现代轻奢 · 暖调）：岩板电视墙 / 木饰面墙板 /
// 通顶衣柜 / 智能镜柜 / 悬浮浴室柜 / 吊柜 / 筒灯。
// 约定与其它家具库一致：原点 = 占地中心、地面 y=0；宽沿 X、进深沿 Z、正面朝 +Z；单位米。
import { Builder, rbox, box, cyl, xf } from './lib/geo.js';
import { M } from './lib/materials.js';

const PI = Math.PI;

/** 细长立缝 / 拉手（黑钛） */
function groove(b, x, y, z, w, h, d = 0.006) {
  b.add(xf(box(w, h, d), x, y, z), M.matte('#1f2226'));
}

/** 木纹 UV：把贴图 U 轴转到竖直方向，并按实际尺寸缩放，避免大板木纹被拉成"砖块" */
function grainV(geom, w, h) {
  const uv = geom.attributes.uv;
  if (!uv) return geom;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    uv.setXY(i, v * (h / 0.55), u * (w / 0.55));
  }
  return geom;
}
/** 木纹 UV：横向（长边方向） */
function grainH(geom, w, h) {
  const uv = geom.attributes.uv;
  if (!uv) return geom;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / 0.7), uv.getY(i) * (h / 0.7));
  return geom;
}

export const ITEMS = [
  /* 1 ── 岩板电视墙（木饰面 + 岩板 + 悬浮地台 + 电视） */
  {
    id: 'tv-wall',
    name: '岩板电视墙',
    cat: 'living',
    w: 3.4,
    d: 0.42,
    h: 2.78,
    mount: 0.012,
    colors: ['#e9e3d8', '#dcd5c7', '#c9c2b4'],
    onTop: false,
    lamp: null,
    build({ color = '#e9e3d8' } = {}) {
      const b = new Builder();
      const dark = M.matte('#26292d');
      const metal = M.darkMetal();
      const wood = M.wood('#b79b78');
      const stone = M.slab(color);
      const stoneTop = M.stone('#e7e0d2');
      const W = 3.4;
      const H = 2.78;
      const zB = -0.21; // 背板贴墙
      // 底板（与墙面之间的深色缝）
      b.add(xf(box(W, H, 0.02), 0, H / 2, zB), dark);
      // 左侧木饰面：4 条竖向饰面板，之间留 1cm 黑缝
      const woodW = 0.95;
      const n = 4;
      const sw = (woodW - (n - 1) * 0.01) / n;
      for (let i = 0; i < n; i++) {
        const x = -W / 2 + sw / 2 + i * (sw + 0.01);
        b.add(xf(grainV(box(sw, H - 0.18, 0.03), sw, H - 0.18), x, H / 2, zB + 0.025), wood);
      }
      // 右侧岩板（大板，中间一道对拼缝）
      const mx0 = -W / 2 + woodW + 0.02;
      const mw = W / 2 - mx0;
      b.add(xf(box(mw, H - 0.18, 0.03), mx0 + mw / 2, H / 2, zB + 0.025), stone);
      groove(b, mx0 + mw * 0.52, H / 2, zB + 0.042, 0.006, H - 0.18, 0.004);
      // 上下黑色收口
      b.add(xf(box(W, 0.03, 0.036), 0, H - 0.075, zB + 0.03), metal);
      b.add(xf(box(W, 0.05, 0.045), 0, 0.085, zB + 0.032), dark);
      // 木饰面与岩板之间的黑钛收边
      groove(b, mx0 - 0.01, H / 2, zB + 0.04, 0.012, H - 0.16, 0.01);
      // 悬浮地台（深胡桃木 + 岩板台面），离地 0.2m
      b.add(xf(grainH(rbox(2.7, 0.16, 0.38, 0.008, 1), 2.7, 0.38), 0, 0.28, 0.0), M.wood('#63462f'));
      b.add(xf(rbox(2.74, 0.03, 0.4, 0.006, 1), 0, 0.375, 0.0), stoneTop);
      b.add(xf(box(2.6, 0.012, 0.36), 0, 0.196, 0.0), M.matte('#141618'));
      // 电视（细黑边 + 屏幕）
      b.add(xf(box(1.56, 0.9, 0.026), 0.1, 1.52, zB + 0.055), M.matte('#0d0f11'));
      b.add(xf(box(1.5, 0.84, 0.004), 0.1, 1.52, zB + 0.069), M.gloss('#05070a'));
      b.add(xf(box(0.16, 0.9, 0.012), -0.72, 1.52, zB + 0.03), metal); // 侧挂槽
      return b.build('tv-wall');
    },
  },

  /* 2 ── 木饰面墙板（竖向分缝 + 黑钛压条） */
  {
    id: 'wall-panel',
    name: '木饰面墙板',
    cat: 'decor',
    w: 1.2,
    d: 0.06,
    h: 2.75,
    mount: 0.012,
    colors: ['#bfa586', '#a98a67', '#d4c1a5'],
    onTop: false,
    lamp: null,
    build({ color = '#bfa586' } = {}) {
      const b = new Builder();
      const wood = M.wood(color);
      const dark = M.matte('#1f2226');
      const metal = M.darkMetal();
      const W = 1.2;
      const H = 2.75;
      // 深色背板
      b.add(xf(box(W, H, 0.02), 0, H / 2, -0.02), dark);
      // 4 条竖向饰面板
      const n = 4;
      const sw = (W - (n - 1) * 0.008 - 0.02) / n;
      for (let i = 0; i < n; i++) {
        const x = -W / 2 + 0.01 + sw / 2 + i * (sw + 0.008);
        b.add(xf(grainV(box(sw, H - 0.1, 0.026), sw, H - 0.1), x, H / 2, 0.003), wood);
      }
      // 顶部留缝 + 底部黑钛踢脚
      b.add(xf(box(W, 0.025, 0.03), 0, H - 0.035, 0.004), dark);
      b.add(xf(box(W, 0.045, 0.032), 0, 0.0225, 0.004), metal);
      return b.build('wall-panel');
    },
  },

  /* 3 ── 通顶衣柜（4 门，长拉手暗槽，浅橡木） */
  {
    id: 'wardrobe-tall',
    name: '通顶衣柜',
    cat: 'bedroom',
    w: 1.8,
    d: 0.62,
    h: 2.76,
    colors: ['#c9a67a', '#b78e60', '#e2cfb1', '#8f7050'],
    onTop: false,
    lamp: null,
    build({ color = '#c9a67a' } = {}) {
      const b = new Builder();
      const wood = M.wood(color);
      const dark = M.matte('#1f2226');
      const W = 1.8;
      const H = 2.76;
      // 内缩踢脚（黑色）
      b.add(xf(rbox(W - 0.1, 0.06, 0.5, 0.004, 1), 0, 0.03, -0.05), dark);
      // 柜体
      b.add(xf(box(W - 0.02, H - 0.1, 0.58), 0, H / 2 + 0.02, -0.015), M.satin('#e8e2d6'));
      // 3 扇门
      const n = 3;
      const dw = (W - 0.02 - (n - 1) * 0.006) / n;
      for (let i = 0; i < n; i++) {
        const x = -W / 2 + 0.01 + dw / 2 + i * (dw + 0.006);
        b.add(xf(grainV(rbox(dw, H - 0.14, 0.024, 0.005, 1), dw, H - 0.14), x, H / 2 + 0.01, 0.268), wood);
      }
      // 门缝暗影 + 长拉手（每个门缝两侧各一根，竖向 0.6m）
      for (let i = 1; i < n; i++) {
        const x = -W / 2 + 0.01 + i * (dw + 0.006) - 0.003;
        groove(b, x, H / 2, 0.281, 0.004, H - 0.16, 0.003);
        for (const s of [-1, 1]) groove(b, x + s * 0.024, 1.42, 0.283, 0.012, 0.62, 0.005);
      }
      // 顶部封板（通顶收口）
      b.add(xf(box(W - 0.02, 0.04, 0.6), 0, H - 0.02, -0.01), M.satin('#e8e2d6'));
      return b.build('wardrobe-tall');
    },
  },

  /* 4 ── 智能镜柜（背光镜 + 侧发光条） */
  {
    id: 'mirror-cabinet',
    name: '智能镜柜',
    cat: 'bath',
    w: 1.0,
    d: 0.16,
    h: 0.78,
    mount: 1.12,
    colors: ['#b8a48a', '#e8e2d6', '#2f3237'],
    onTop: false,
    lamp: { color: '#ffd9a8', intensity: 0.55, distance: 3.2, height: 1.62 },
    build({ color = '#b8a48a' } = {}) {
      const b = new Builder();
      const wood = M.wood(color);
      const metal = M.darkMetal();
      const mirror = M.mirrorLit();
      const led = M.emissive('#ffe2b8', 1.5);
      const W = 1.0;
      const H = 0.78;
      // 柜体 + 背板
      b.add(xf(rbox(W, H, 0.12, 0.004, 1), 0, H / 2, -0.02), wood);
      b.add(xf(box(W - 0.02, H - 0.02, 0.02), 0, H / 2, 0.012), M.matte('#202327'));
      // 镜面
      b.add(xf(box(W - 0.11, H - 0.11, 0.006), 0, H / 2, 0.068), mirror);
      // 黑钛细框
      const fw = 0.008;
      b.all(
        [
          xf(box(W - 0.09, fw, 0.012), 0, H - 0.05, 0.07),
          xf(box(W - 0.09, fw, 0.012), 0, 0.05, 0.07),
          xf(box(fw, H - 0.09, 0.012), -W / 2 + 0.045, H / 2, 0.07),
          xf(box(fw, H - 0.09, 0.012), W / 2 - 0.045, H / 2, 0.07),
        ],
        metal,
      );
      // 左右 + 顶部的暖光灯条（镜后透光）
      b.all(
        [
          xf(box(0.012, H - 0.16, 0.01), -W / 2 + 0.075, H / 2, 0.058),
          xf(box(0.012, H - 0.16, 0.01), W / 2 - 0.075, H / 2, 0.058),
          xf(box(W - 0.18, 0.012, 0.01), 0, H - 0.075, 0.058),
        ],
        led,
        true,
      );
      // 层板缝（无把手按压开门）
      groove(b, 0, 0.34, 0.075, W - 0.2, 0.004, 0.004);
      return b.build('mirror-cabinet');
    },
  },

  /* 5 ── 悬浮浴室柜（岩板台面 + 陶瓷盆 + 黑色龙头） */
  {
    id: 'vanity-float',
    name: '悬浮浴室柜',
    cat: 'bath',
    w: 1.2,
    d: 0.56,
    h: 0.5,
    mount: 0.34,
    colors: ['#b79b7e', '#8d8578', '#d8d2c6'],
    onTop: false,
    lamp: null,
    build({ color = '#b79b7e' } = {}) {
      const b = new Builder();
      const wood = M.wood(color);
      const body = M.satin('#cdc7bc');
      const stone = M.stone('#ded7c9');
      const dark = M.matte('#1b1e22');
      const black = M.metal('#24272b', 0.26);
      const cer = M.ceramic('#f8f6f1');
      const W = 1.2;
      const D = 0.56;
      const HH = 0.42; // 台面底
      // 柜体（悬空：底部留 9cm 暗藏灯带）
      b.add(xf(rbox(W, 0.32, D - 0.03, 0.01, 1), 0, 0.26, -0.015), body);
      // 两层抽屉面（浅木纹）
      for (const y of [0.35, 0.215]) b.add(xf(grainH(rbox(W - 0.04, 0.125, 0.02, 0.006, 1), W - 0.04, 0.125), 0, y, D / 2 - 0.018), wood);
      // 抽屉暗槽
      b.add(xf(box(W - 0.08, 0.008, 0.008), 0, 0.283, D / 2 - 0.006), dark);
      // 柜底暖光灯带
      b.add(xf(box(W - 0.14, 0.01, 0.04), 0, 0.094, D / 2 - 0.07), M.emissive('#ffe2b8', 1.15), true);
      // 岩板台面（前缘略挑出）
      b.add(xf(rbox(W, 0.05, D, 0.01, 1), 0, HH + 0.025, 0.0), stone);
      b.add(xf(box(W + 0.015, 0.01, D + 0.015), 0, HH + 0.002, 0.0), dark); // 台面下阴影缝
      // 台下盆（椭圆陶瓷，盆沿与台面齐平）
      b.add(xf(cyl(0.195, 0.15, 0.13, 32), 0, HH - 0.005, 0.02, 0, 0, 0, 1, 1, 0.74), cer);
      b.add(xf(cyl(0.215, 0.215, 0.01, 32), 0, HH + 0.048, 0.02, 0, 0, 0, 1, 1, 0.74), cer);
      // 黑色龙头（高脚 + 出水嘴 + 侧手柄）
      const fz = -0.18;
      b.all(
        [
          xf(cyl(0.026, 0.028, 0.012, 16), 0, HH + 0.032, fz),
          xf(cyl(0.017, 0.019, 0.2, 14), 0, HH + 0.14, fz),
          xf(box(0.03, 0.026, 0.16), 0, HH + 0.235, fz + 0.07),
          xf(box(0.026, 0.05, 0.026), 0, HH + 0.215, fz + 0.14),
          xf(box(0.012, 0.06, 0.05), 0.038, HH + 0.11, fz),
        ],
        black,
      );
      return b.build('vanity-float');
    },
  },

  /* 6 ── 厨房吊柜（含柜底灯带） */
  {
    id: 'kitchen-upper',
    name: '吊柜',
    cat: 'kitchen',
    w: 1.2,
    d: 0.36,
    h: 0.72,
    mount: 1.52,
    colors: ['#8d8378', '#b7ada0', '#5f5a54', '#e8e2d6'],
    onTop: false,
    lamp: null,
    build({ color = '#8d8378' } = {}) {
      const b = new Builder();
      const door = M.satin(color);
      const shell = M.satin('#efece5');
      const dark = M.matte('#1e2125');
      const W = 1.2;
      const H = 0.72;
      const D = 0.36;
      // 柜体
      b.add(xf(rbox(W, H - 0.02, D, 0.006, 1), 0, H / 2, 0), shell);
      // 门板（深色背衬留缝）
      b.add(xf(box(W - 0.02, H - 0.05, 0.012), 0, H / 2, D / 2 - 0.004), M.matte('#191c1f'));
      for (const s of [-1, 1]) b.add(xf(rbox(W / 2 - 0.012, H - 0.06, 0.02, 0.006, 1), s * (W / 4 + 0.002), H / 2, D / 2 + 0.006), door);
      // 黑色下沿 + 底灯
      b.add(xf(box(W, 0.014, D - 0.01), 0, 0.007, 0), dark);
      b.add(xf(box(W - 0.1, 0.01, 0.04), 0, 0.016, D / 2 - 0.07), M.emissive('#ffe2b8', 1.25), true);
      // 黑色横拉手（门底内嵌）
      for (const s of [-1, 1]) b.add(xf(box(0.3, 0.014, 0.02), s * (W / 4 + 0.002), 0.075, D / 2 + 0.022), M.metal('#24272b', 0.25));
      return b.build('kitchen-upper');
    },
  },

  /* 7 ── 嵌入式筒灯（无主灯吊顶） */
  {
    id: 'downlight',
    name: '嵌入式筒灯',
    cat: 'light',
    w: 0.14,
    d: 0.14,
    h: 0.045,
    mount: 2.745,
    colors: ['#ece6da', '#33363b', '#c9a45c'],
    onTop: false,
    lamp: { color: '#ffe0b5', intensity: 0.5, distance: 3.6, height: 2.58 },
    build({ color = '#ece6da' } = {}) {
      const b = new Builder();
      const metal = M.satin(color);
      // 外圈
      b.add(xf(cyl(0.07, 0.07, 0.012, 28), 0, 0.038, 0), metal);
      b.add(xf(cyl(0.058, 0.062, 0.03, 28, true), 0, 0.02, 0), M.matte('#f2efe8'));
      // 发光面（朝下）
      b.add(xf(cyl(0.048, 0.048, 0.004, 28), 0, 0.004, 0), M.emissive('#fff0d6', 1.8));
      return b.build('downlight');
    },
  },
];
