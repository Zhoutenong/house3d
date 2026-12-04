// furniture_decor.js —— 【装饰 + 灯具】程序化模型库
// 约定（与 geo.js 一致）：
//   · 原点 = 占地矩形中心、地面 y=0；宽沿 X，进深沿 Z，正面朝 +Z，靠墙的背面在 -Z。
//   · 壁挂 / 吊装件从 mount 高度开始建（本地 y=0 即 mount 高度），顶面到 mount + h。
//   · 全部几何体由代码生成（无外部模型 / 贴图），每个物件 ≤ 8 种材质、≤ 8000 三角形。
//   · build() 是纯函数：只用 Builder + 共享材质，不碰 document / window，可反复调用。
import * as THREE from './lib/three.js';
import { Builder, rbox, box, cyl, sph, lathe, tube, torus, extrude, capsule, xf } from './lib/geo.js';
import { M } from './lib/materials.js';

const PI = Math.PI;
const TAU = PI * 2;
const D2R = PI / 180;

/* ───────────────────────── 局部小工具 ───────────────────────── */

const _c1 = new THREE.Color();
const _c2 = new THREE.Color();

/** 两个 CSS 颜色按 t 混合（0 = a，1 = b），返回 #rrggbb */
function mix(a, b, t) {
  _c1.set(a);
  _c2.set(b);
  _c1.lerp(_c2, t);
  return '#' + _c1.getHexString();
}
const lighten = (c, t) => mix(c, '#ffffff', t);
const darken = (c, t) => mix(c, '#2a2520', t);

/** 可复现的伪随机数（保证每次 build 出来一模一样） */
function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 把 uv 改成按米铺（u = x·k，v = z·k），让布料凹凸纹理在大平面上不被拉伸 */
function planarUV(g, k = 0.2) {
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * k, p.getZ(i) * k);
  return g;
}

/** 两点之间的细杆（截面 w×d），沿两点连线摆放 */
function bar(p0, p1, w, d) {
  const dx = p1[0] - p0[0];
  const dy = p1[1] - p0[1];
  const dz = p1[2] - p0[2];
  const len = Math.hypot(dx, dy, dz);
  const g = box(w, len, d);
  xf(g, 0, 0, 0, Math.acos(Math.max(-1, Math.min(1, dy / len))), 0, 0); // 先把 +Y 倒向连线
  xf(g, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2, 0, Math.atan2(dx, dz), 0);
  return g;
}

/**
 * 叶片：基部在原点、沿 +Z 伸出 len、宽 wid，叶面朝 +Y；带中脉折痕与下垂弧度。
 * 返回 [正面, 反面] 两个几何体（材质是单面的，正反都要建）。
 *   tip   —— 叶片最宽处的位置（越小越靠基部）
 *   belly —— 轮廓饱满程度（越大越圆）
 */
function leaf({ len = 0.3, wid = 0.16, droop = 0.2, fold = 0.15, nu = 6, nv = 2, tip = 0.75, belly = 0.7 } = {}) {
  const cols = nv + 1;
  const pos = new Float32Array(cols * (nu + 1) * 3);
  const uv = new Float32Array(cols * (nu + 1) * 2);
  for (let i = 0; i <= nu; i++) {
    const u = i / nu;
    const hw = wid * 0.5 * Math.pow(Math.max(0, Math.sin(PI * Math.pow(u, tip))), belly);
    for (let j = 0; j <= nv; j++) {
      const v = (j / nv) * 2 - 1;
      const k = i * cols + j;
      pos[k * 3] = v * hw;
      pos[k * 3 + 1] = -droop * len * u * u + fold * hw * Math.abs(v);
      pos[k * 3 + 2] = len * u;
      uv[k * 2] = j / nv;
      uv[k * 2 + 1] = u;
    }
  }
  const idx = [];
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const a = i * cols + j;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const front = new THREE.BufferGeometry();
  front.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  front.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  front.setIndex(idx);
  front.computeVertexNormals();
  const back = front.clone();
  const bi = back.index.array;
  for (let i = 0; i < bi.length; i += 3) {
    const t = bi[i + 1];
    bi[i + 1] = bi[i + 2];
    bi[i + 2] = t;
  }
  back.computeVertexNormals();
  return [front, back];
}

/** 摆放叶片：基点 (x,y,z)，方位角 yaw（绕 Y），仰角 elev（叶尖抬起），roll（绕叶长轴滚转） */
function placeLeaf(g, x, y, z, yaw, elev, roll = 0) {
  xf(g, 0, 0, 0, -elev, 0, roll);
  xf(g, 0, 0, 0, 0, yaw, 0);
  xf(g, x, y, z);
  return g;
}

/** 双面车削（灯罩这类内外都要看到的薄壳）：返回 [外表面, 内表面] */
function shell(points, seg = 24) {
  return [lathe(points, seg), lathe([...points].reverse(), seg)];
}

/** 把绕 Y 轴的旋转体转成轴朝 +Z（表盘、背板这类） */
const faceZ = (g) => xf(g, 0, 0, 0, PI / 2, 0, 0);

/** 半圆轮廓点（圆心 cx,cy，半径 r，从 a0 到 a1），给 extrude 用 */
function arcPts(cx, cy, r, a0, a1, n = 14) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

/** 把 Builder 里所有几何体整体上移 dy（壁挂件以 mount 高度为本地 y=0，占满 [0, h]） */
function raise(b, dy) {
  for (const e of b.map.values()) for (const g of e.geoms) g.translate(0, dy, 0);
  return b;
}

/* ───────────────────────── 物件清单 ───────────────────────── */

export const ITEMS = [
  /* ══════════ 装饰 decor ══════════ */

  /* 1 ── 长地毯（客厅那块） */
  {
    id: 'rug-rect',
    name: '长地毯',
    cat: 'decor',
    w: 2.0,
    d: 4.5,
    h: 0.015,
    colors: ['#b8b2a6', '#cbb89d', '#8fa0ad', '#a7b09e'],
    onTop: false,
    lamp: null,
    build({ color = '#b8b2a6' } = {}) {
      const b = new Builder();
      const W = 2.0;
      const D = 4.5;
      const T = 0.0125; // 毯面厚度，其余花纹都是叠在上面的薄层
      const UV = 0.2;
      const field = M.fabric(color);
      const bind = M.fabric(darken(color, 0.3));
      const line = M.fabric(darken(color, 0.5));
      const soft = M.fabric(lighten(color, 0.34));
      const layer = (w, d, x, z, top, yaw, mat) => b.add(planarUV(xf(box(w, top, d), x, top / 2, z, 0, yaw, 0), UV), mat);

      b.add(planarUV(xf(rbox(W, T, D, 0.004, 1), 0, T / 2, 0), UV), field);

      // 包边
      const eb = 0.07;
      layer(eb, D, -(W - eb) / 2, 0, 0.015, 0, bind);
      layer(eb, D, (W - eb) / 2, 0, 0.015, 0, bind);
      layer(W - 2 * eb, eb, 0, -(D - eb) / 2, 0.015, 0, bind);
      layer(W - 2 * eb, eb, 0, (D - eb) / 2, 0.015, 0, bind);

      // 内框线
      const X = W / 2 - 0.22;
      const Z = D / 2 - 0.22;
      const lw = 0.016;
      layer(lw, 2 * Z + lw, -X, 0, 0.0146, 0, line);
      layer(lw, 2 * Z + lw, X, 0, 0.0146, 0, line);
      layer(2 * X - lw, lw, 0, -Z, 0.0146, 0, line);
      layer(2 * X - lw, lw, 0, Z, 0.0146, 0, line);

      // 两端浅色条纹
      const X2 = X - 0.05;
      const Z2 = Z - 0.05;
      for (const s of [-1, 1]) {
        layer(2 * X2, 0.04, 0, s * (Z2 - 0.02), 0.014, 0, soft);
        layer(2 * X2, 0.014, 0, s * (Z2 - 0.085), 0.014, 0, soft);
        layer(2 * X2, 0.014, 0, s * (Z2 - 0.12), 0.014, 0, soft);
      }

      // 菱形格纹（两组 ±45° 细线，裁到内框里）
      const X3 = X2 - 0.01;
      const Z3 = Z2 - 0.17;
      const p = 0.4;
      const q = Math.SQRT2;
      for (let k = -6; k <= 5; k++) {
        const c = (k + 0.5) * p;
        const t0 = Math.max(-X3 * q - c, -Z3 * q + c);
        const t1 = Math.min(X3 * q - c, Z3 * q + c);
        if (t1 - t0 < 0.1) continue;
        const tm = (t0 + t1) / 2;
        const len = t1 - t0;
        layer(len, 0.016, (c + tm) / q, (tm - c) / q, 0.0138, -PI / 4, line);
        layer(len, 0.016, (c + tm) / q, (c - tm) / q, 0.0138, PI / 4, line);
      }
      return b.build('rug-rect');
    },
  },

  /* 2 ── 圆形地毯 */
  {
    id: 'rug-round',
    name: '圆形地毯',
    cat: 'decor',
    w: 1.8,
    d: 1.8,
    h: 0.015,
    colors: ['#c9bba3', '#93a3ae', '#b7c2ae', '#c98f6b'],
    onTop: false,
    lamp: null,
    build({ color = '#c9bba3' } = {}) {
      const b = new Builder();
      const UV = 0.2;
      const A = M.fabric(color);
      const B = M.fabric(lighten(color, 0.48));
      const C = M.fabric(darken(color, 0.3));
      const ACC = M.fabric('#c98f6b');
      const disc = (r, top, mat) => b.add(planarUV(xf(cyl(r, r, top, 48), 0, top / 2, 0), UV), mat);
      disc(0.888, 0.0125, A);
      disc(0.7, 0.0131, B);
      disc(0.52, 0.0137, A);
      disc(0.35, 0.0143, C);
      disc(0.2, 0.0149, B);
      disc(0.085, 0.0153, ACC);
      b.add(xf(torus(0.89, 0.009, 6, 48), 0, 0.009, 0), C); // 锁边绳
      return b.build('rug-round');
    },
  },

  /* 3 ── 卧室地毯（带流苏） */
  {
    id: 'rug-small',
    name: '卧室地毯',
    cat: 'decor',
    w: 1.6,
    d: 2.3,
    h: 0.015,
    colors: ['#d8cbb5', '#b9c6d0', '#c6cfbd', '#dcbca9'],
    onTop: false,
    lamp: null,
    build({ color = '#d8cbb5' } = {}) {
      const b = new Builder();
      const W = 1.6;
      const D = 2.16; // 毯面进深，两头各留 0.07 给流苏
      const T = 0.0125;
      const UV = 0.2;
      const A = M.fabric(color);
      const D1 = M.fabric(darken(color, 0.32));
      const L1 = M.fabric(lighten(color, 0.42));
      const ACC = M.fabric('#b9694a');
      const layer = (w, d, x, z, top, yaw, mat) => b.add(planarUV(xf(box(w, top, d), x, top / 2, z, 0, yaw, 0), UV), mat);

      b.add(planarUV(xf(rbox(W, T, D, 0.004, 1), 0, T / 2, 0), UV), A);

      // 包边
      const eb = 0.05;
      layer(eb, D, -(W - eb) / 2, 0, 0.015, 0, D1);
      layer(eb, D, (W - eb) / 2, 0, 0.015, 0, D1);
      layer(W - 2 * eb, eb, 0, -(D - eb) / 2, 0.015, 0, D1);
      layer(W - 2 * eb, eb, 0, (D - eb) / 2, 0.015, 0, D1);

      // 两端条纹
      for (const s of [-1, 1]) {
        layer(W - 0.3, 0.05, 0, s * 0.8, 0.0138, 0, D1);
        layer(W - 0.3, 0.018, 0, s * 0.865, 0.0138, 0, ACC);
        layer(W - 0.3, 0.018, 0, s * 0.905, 0.0138, 0, D1);
      }

      // 中央菱形
      layer(0.66, 0.66, 0, 0, 0.0138, PI / 4, D1);
      layer(0.46, 0.46, 0, 0, 0.0144, PI / 4, L1);
      layer(0.22, 0.22, 0, 0, 0.015, PI / 4, ACC);

      // 流苏
      const fringe = M.fabric(darken(color, 0.2));
      const n = 38;
      for (let i = 0; i < n; i++) {
        const x = -0.76 + (i / (n - 1)) * 1.52;
        const len = 0.058 + ((i * 7) % 5) * 0.003;
        for (const s of [-1, 1]) b.add(xf(box(0.018, 0.005, len), x, 0.0025, s * (D / 2 + len / 2)), fringe);
      }
      return b.build('rug-small');
    },
  },

  /* 4 ── 大型绿植（琴叶榕） */
  {
    id: 'plant-large',
    name: '大型绿植',
    cat: 'decor',
    w: 0.6,
    d: 0.6,
    h: 1.7,
    colors: ['#4c8f48', '#3f7a4a', '#6a9a4e'],
    onTop: false,
    lamp: null,
    build({ color = '#4c8f48' } = {}) {
      const b = new Builder();
      const R = prng(11);
      const oak = M.wood('#c19a6b');

      // 木质花架
      const legH = 0.14;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.add(xf(cyl(0.013, 0.01, legH, 8), sx * 0.118, legH / 2, sz * 0.118, -sz * 0.1, 0, sx * 0.1), oak);
        }
      }
      b.add(xf(box(0.25, 0.016, 0.02), 0, 0.112, 0), oak);
      b.add(xf(box(0.02, 0.016, 0.25), 0, 0.112, 0), oak);

      // 陶盆：下半截素烧、上半截亮釉，带盆沿
      b.add(
        lathe(
          [
            [0.0005, 0.12],
            [0.1, 0.12],
            [0.122, 0.132],
            [0.148, 0.2],
            [0.158, 0.26],
          ],
          28,
        ),
        M.matte('#c9a27e'),
      );
      b.add(
        lathe(
          [
            [0.158, 0.26],
            [0.164, 0.32],
            [0.16, 0.385],
            [0.155, 0.42],
            [0.164, 0.428],
            [0.164, 0.442],
            [0.151, 0.442],
            [0.147, 0.42],
          ],
          28,
        ),
        M.ceramic('#eee8de'),
      );
      b.add(xf(cyl(0.148, 0.148, 0.01, 24), 0, 0.418, 0), M.matte('#4b3c30')); // 土面

      // 主干
      const trunkPts = [
        [0, 0.41, 0],
        [0.012, 0.72, 0.006],
        [-0.012, 1.02, -0.008],
        [0.008, 1.3, 0.004],
        [0, 1.52, 0],
      ];
      b.add(tube(trunkPts, 0.017, 16, 7), M.wood('#8b6b4c'));
      const trunkAt = (y) => {
        for (let i = 0; i < trunkPts.length - 1; i++) {
          const a = trunkPts[i];
          const c = trunkPts[i + 1];
          if (y <= c[1] || i === trunkPts.length - 2) {
            const t = (y - a[1]) / (c[1] - a[1]);
            return [a[0] + (c[0] - a[0]) * t, y, a[2] + (c[2] - a[2]) * t];
          }
        }
        return [0, y, 0];
      };

      // 叶片：螺旋排布，下部大而平、上部小而立；深浅两种绿 + 顶部新叶
      const leafA = M.leaf(color);
      const leafB = M.leaf(darken(color, 0.32));
      const leafC = M.leaf(mix(color, '#a9d36b', 0.42));
      const N = 19;
      for (let i = 0; i < N; i++) {
        const f = i / (N - 1);
        const y = 0.885 + f * 0.6;
        const yaw = i * 2.39996 + R() * 0.35;
        const elev = (20 + f * 50 + (R() - 0.5) * 8) * D2R;
        let len = 0.31 - f * 0.08 + (R() - 0.5) * 0.04;
        const maxLen = 0.255 / Math.cos(elev); // 水平伸展不能超出占地
        if (len > maxLen) len = maxLen;
        const wid = len * (0.55 + R() * 0.08);
        const droop = 0.1 + (1 - f) * 0.25;
        const p = trunkAt(y);
        const mat = f > 0.82 ? leafC : i % 2 ? leafA : leafB;
        const roll = (R() - 0.5) * 0.35;
        for (const g of leaf({ len, wid, droop, fold: 0.18, nu: 6, nv: 2, tip: 0.72, belly: 0.7 })) {
          b.add(placeLeaf(g, p[0], p[1], p[2], yaw, elev, roll), mat);
        }
      }
      return b.build('plant-large');
    },
  },

  /* 5 ── 小盆栽（镜面草：圆叶） */
  {
    id: 'plant-small',
    name: '小盆栽',
    cat: 'decor',
    w: 0.3,
    d: 0.3,
    h: 0.45,
    colors: ['#5f9d57', '#4c8f48', '#7fae68'],
    onTop: true,
    lamp: null,
    build({ color = '#5f9d57' } = {}) {
      const b = new Builder();
      // 托盘 + 陶盆
      b.add(xf(cyl(0.076, 0.068, 0.012, 24), 0, 0.006, 0), M.ceramic('#d9cfc0'));
      b.add(
        lathe(
          [
            [0.0005, 0.008],
            [0.048, 0.008],
            [0.055, 0.014],
            [0.066, 0.06],
            [0.07, 0.112],
            [0.07, 0.128],
            [0.076, 0.132],
            [0.076, 0.142],
            [0.066, 0.142],
            [0.062, 0.126],
          ],
          24,
        ),
        M.ceramic('#f1ece2'),
      );
      b.add(xf(cyl(0.063, 0.063, 0.008, 20), 0, 0.126, 0), M.matte('#4b3c30'));

      const stemM = M.matte('#6f7f52');
      b.add(
        tube(
          [
            [0, 0.125, 0],
            [0.005, 0.2, 0.003],
            [-0.004, 0.3, -0.002],
          ],
          0.0045,
          6,
          5,
        ),
        stemM,
      );

      const leafA = M.leaf(color);
      const leafB = M.leaf(lighten(color, 0.26));
      const N = 14;
      for (let i = 0; i < N; i++) {
        const f = i / (N - 1);
        const yaw = i * 2.39996 + 0.5;
        const r = 0.068 + (1 - f) * 0.032; // 外圈远、内圈近
        const rr = 0.03 + (1 - f) * 0.012;
        const y = 0.225 + f * 0.215;
        const tilt = (18 + (1 - f) * 22) * D2R;
        const ex = Math.sin(yaw) * r;
        const ez = Math.cos(yaw) * r;
        const sy = 0.15 + f * 0.13;
        b.add(
          tube(
            [
              [0, sy, 0],
              [ex * 0.5, (sy + y) / 2 + 0.025, ez * 0.5],
              [ex, y, ez],
            ],
            0.0022,
            5,
            4,
          ),
          stemM,
        );
        const g = sph(1, 10, 4);
        xf(g, 0, 0, 0, 0, 0, 0, rr, 0.0035, rr);
        xf(g, 0, 0, 0, tilt, 0, 0);
        xf(g, 0, 0, 0, 0, yaw, 0);
        xf(g, ex, y, ez);
        b.add(g, i % 3 === 0 ? leafB : leafA);
      }
      return b.build('plant-small');
    },
  },

  /* 6 ── 花瓶（尤加利 + 兔尾草） */
  {
    id: 'vase',
    name: '花瓶',
    cat: 'decor',
    w: 0.22,
    d: 0.22,
    h: 0.5,
    colors: ['#e9e2d6', '#c98f6b', '#8fa3ad', '#9aa88f', '#3f4a4f'],
    onTop: true,
    lamp: null,
    build({ color = '#e9e2d6' } = {}) {
      const b = new Builder();
      const R = prng(23);
      const split = 0.085;
      // 瓶身：下半截素坯、上半截亮釉
      b.add(
        lathe(
          [
            [0.0005, 0],
            [0.04, 0],
            [0.05, 0.006],
            [0.066, 0.04],
            [0.074, split],
          ],
          24,
        ),
        M.matte(darken(color, 0.16)),
      );
      b.add(
        lathe(
          [
            [0.074, split],
            [0.076, 0.105],
            [0.07, 0.155],
            [0.05, 0.2],
            [0.036, 0.235],
            [0.033, 0.262],
            [0.039, 0.272],
            [0.041, 0.284],
            [0.034, 0.284],
            [0.03, 0.268],
          ],
          24,
        ),
        M.ceramic(color),
      );

      const stemM = M.matte('#7d8468');
      const leafA = M.leaf('#8fa893');
      const leafB = M.leaf('#6f8a78');
      const stems = 5;
      for (let i = 0; i < stems; i++) {
        const yaw = i * (TAU / stems) + 0.35 + R() * 0.3;
        const rTop = 0.03 + R() * 0.04;
        const hTop = 0.4 + R() * 0.075;
        const tip = [Math.sin(yaw) * rTop, hTop, Math.cos(yaw) * rTop];
        const mid = [Math.sin(yaw) * rTop * 0.3, 0.27 + (hTop - 0.27) * 0.5, Math.cos(yaw) * rTop * 0.3];
        b.add(
          tube(
            [
              [0, 0.255, 0],
              mid,
              tip,
            ],
            0.0026,
            6,
            4,
          ),
          stemM,
        );
        const pairs = 5;
        for (let k = 0; k < pairs; k++) {
          const t = k / (pairs - 1);
          const px = mid[0] + (tip[0] - mid[0]) * t;
          const py = mid[1] + (tip[1] - mid[1]) * t;
          const pz = mid[2] + (tip[2] - mid[2]) * t;
          const s = 1 - t * 0.35; // 越靠顶端越小
          for (const side of [-1, 1]) {
            const ly = yaw + side * (PI / 2) + k * 0.5;
            const mat = k % 2 ? leafA : leafB;
            for (const g of leaf({ len: 0.034 * s, wid: 0.026 * s, droop: 0.2, fold: 0.1, nu: 3, nv: 2, tip: 0.9, belly: 0.6 })) {
              b.add(placeLeaf(g, px, py, pz, ly, 0.5, 0), mat);
            }
          }
        }
      }

      // 兔尾草
      const wheat = M.matte('#e2d2b4');
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1 + 1.0;
        const r = 0.02 + i * 0.008;
        const h = 0.44 + i * 0.015;
        const tip = [Math.sin(a) * r, h, Math.cos(a) * r];
        b.add(
          tube(
            [
              [0, 0.255, 0],
              [tip[0] * 0.4, 0.33, tip[2] * 0.4],
              tip,
            ],
            0.002,
            5,
            4,
          ),
          stemM,
        );
        b.add(xf(sph(1, 8, 6), tip[0], h, tip[2], 0, 0, 0, 0.011, 0.03, 0.011), wheat);
      }
      return b.build('vase');
    },
  },

  /* 7 ── 书本 */
  {
    id: 'books',
    name: '书本',
    cat: 'decor',
    w: 0.3,
    d: 0.22,
    h: 0.25,
    colors: ['#3f5a4c', '#3d4d63', '#7b4a3a', '#c9a13b'],
    onTop: true,
    lamp: null,
    build({ color = '#3f5a4c' } = {}) {
      const b = new Builder();
      const pages = M.matte('#f2ede1');
      const ink = M.matte('#c9c0ae');
      const c = 0.004; // 封皮厚
      // 一本合着的书：上下封皮 + 书脊 + 内缩的纸页
      const stack = (w, t, d, y0, yaw, mat) => {
        const boards = [
          xf(rbox(w, c, d, 0.0015, 1), 0, y0 + c / 2, 0),
          xf(rbox(w, c, d, 0.0015, 1), 0, y0 + t - c / 2, 0),
          xf(rbox(c, t, d, 0.0015, 1), -w / 2 + c / 2, y0 + t / 2, 0),
        ];
        for (const g of boards) b.add(xf(g, 0, 0, 0, 0, yaw, 0), mat);
        b.add(xf(box(w - 0.012, t - 2 * c, d - 0.012), 0, 0, 0, 0, yaw, 0).translate(0, y0 + t / 2, 0), pages);
      };
      stack(0.26, 0.06, 0.19, 0, 0, M.matte(color));
      stack(0.24, 0.055, 0.175, 0.06, 0.11, M.matte('#b9694a'));
      stack(0.225, 0.05, 0.165, 0.115, -0.09, M.matte('#e6dcc8'));
      stack(0.205, 0.045, 0.15, 0.165, 0.07, M.matte('#c9a13b'));

      // 最上面摊开的一本
      const oy = 0.21;
      const oyaw = 0.1;
      const tilt = 7 * D2R;
      const put = (g, mat) => b.add(xf(g, 0, 0, 0, 0, oyaw, 0), mat);
      put(xf(rbox(0.27, 0.006, 0.18, 0.002, 1), 0, oy + 0.003, 0), M.matte(color));
      for (const s of [-1, 1]) {
        const g = rbox(0.128, 0.02, 0.17, 0.004, 1);
        xf(g, s * 0.064, 0.01, 0);
        xf(g, 0, 0, 0, 0, 0, s * tilt);
        xf(g, s * 0.004, oy + 0.006, 0);
        put(g, pages);
        for (let k = 0; k < 4; k++) {
          const ln = box(0.085, 0.0008, 0.007);
          xf(ln, s * 0.066, 0.0204, -0.055 + k * 0.03);
          xf(ln, 0, 0, 0, 0, 0, s * tilt);
          xf(ln, s * 0.004, oy + 0.006, 0);
          put(ln, ink);
        }
      }
      // 书签带
      put(xf(box(0.008, 0.0015, 0.03), 0.02, oy + 0.0075, 0.085), M.matte('#b9694a'));
      return b.build('books');
    },
  },

  /* 8 ── 装饰画（横） */
  {
    id: 'wall-art',
    name: '装饰画',
    cat: 'decor',
    w: 1.2,
    d: 0.04,
    h: 0.8,
    mount: 1.3,
    colors: ['#d9e2e3', '#e8dcc6', '#d7c7b5', '#c9d3c4'],
    onTop: false,
    lamp: null,
    build({ color = '#d9e2e3' } = {}) {
      const b = new Builder();
      const W = 1.2;
      const H = 0.8;
      const D = 0.04;
      const fw = 0.032;
      // 细木框
      b.all(
        [
          xf(rbox(W, fw, D, 0.006, 1), 0, H / 2 - fw / 2, 0),
          xf(rbox(W, fw, D, 0.006, 1), 0, -H / 2 + fw / 2, 0),
          xf(rbox(fw, H - 2 * fw, D, 0.006, 1), -W / 2 + fw / 2, 0, 0),
          xf(rbox(fw, H - 2 * fw, D, 0.006, 1), W / 2 - fw / 2, 0, 0),
        ],
        M.wood('#c19a6b'),
      );
      // 卡纸留白
      const mat = M.matte('#f4f0e8');
      b.add(xf(box(W - 2 * fw + 0.004, H - 2 * fw + 0.004, 0.004), 0, 0, -0.008), mat);
      // 画面：天空 → 太阳 → 远山 → 近丘 → 暗坡，逐层往前叠
      b.add(xf(box(0.92, 0.56, 0.003), 0, 0, -0.0055), M.matte(color));
      b.add(xf(cyl(0.085, 0.085, 0.002, 28), 0.25, 0.13, -0.003, PI / 2, 0, 0), M.matte('#d0876a'));
      b.add(
        xf(
          extrude(
            [
              [-0.46, -0.28],
              [-0.46, -0.04],
              [-0.33, 0.07],
              [-0.2, -0.03],
              [-0.02, 0.17],
              [0.14, 0.0],
              [0.28, 0.09],
              [0.46, -0.06],
              [0.46, -0.28],
            ],
            0.002,
          ),
          0,
          0,
          -0.002,
        ),
        M.matte('#93a4ad'),
      );
      b.add(
        xf(
          extrude(
            [
              [-0.46, -0.28],
              [-0.46, -0.13],
              [-0.3, -0.07],
              [-0.1, -0.15],
              [0.12, -0.09],
              [0.3, -0.17],
              [0.46, -0.11],
              [0.46, -0.28],
            ],
            0.002,
          ),
          0,
          0,
          0,
        ),
        M.matte('#7f9484'),
      );
      b.add(
        xf(
          extrude(
            [
              [-0.46, -0.28],
              [-0.46, -0.2],
              [-0.22, -0.22],
              [0.05, -0.18],
              [0.3, -0.23],
              [0.46, -0.19],
              [0.46, -0.28],
            ],
            0.002,
          ),
          0,
          0,
          0.002,
        ),
        M.matte('#3f4a4f'),
      );
      return raise(b, H / 2).build('wall-art');
    },
  },

  /* 9 ── 装饰画（竖） */
  {
    id: 'wall-art-2',
    name: '装饰画（竖）',
    cat: 'decor',
    w: 0.6,
    d: 0.04,
    h: 0.9,
    mount: 1.2,
    colors: ['#efe7d8', '#d9e2e3', '#e3d3c3', '#c9d3c4'],
    onTop: false,
    lamp: null,
    build({ color = '#efe7d8' } = {}) {
      const b = new Builder();
      const W = 0.6;
      const H = 0.9;
      const D = 0.04;
      const fw = 0.03;
      b.all(
        [
          xf(rbox(W, fw, D, 0.006, 1), 0, H / 2 - fw / 2, 0),
          xf(rbox(W, fw, D, 0.006, 1), 0, -H / 2 + fw / 2, 0),
          xf(rbox(fw, H - 2 * fw, D, 0.006, 1), -W / 2 + fw / 2, 0, 0),
          xf(rbox(fw, H - 2 * fw, D, 0.006, 1), W / 2 - fw / 2, 0, 0),
        ],
        M.wood('#8a6a4c'),
      );
      const mat = M.matte('#f4f0e8');
      b.add(xf(box(W - 2 * fw + 0.004, H - 2 * fw + 0.004, 0.004), 0, 0, -0.008), mat);
      // 画面：底色 → 芥末黄圆 → 陶土拱门 → 灰绿半圆 → 炭灰斜线 → 留白圆点
      b.add(xf(box(0.44, 0.74, 0.003), 0, 0, -0.0055), M.matte(color));
      b.add(xf(cyl(0.085, 0.085, 0.002, 28), 0.1, 0.26, -0.003, PI / 2, 0, 0), M.matte('#d8a23c'));
      b.add(
        xf(
          extrude([[-0.15, -0.37], [0.15, -0.37], ...arcPts(0, 0.05, 0.15, 0, PI, 16)], 0.002),
          0,
          0,
          -0.002,
        ),
        M.matte('#c9805f'),
      );
      b.add(xf(extrude(arcPts(-0.04, -0.37, 0.18, 0, PI, 16), 0.002), 0, 0, 0), M.matte('#8fa08a'));
      b.add(xf(box(0.36, 0.012, 0.0012), 0.02, -0.06, 0.003, 0, 0, -0.3), M.matte('#3f4a4f'));
      b.add(xf(cyl(0.032, 0.032, 0.001, 20), -0.05, 0.03, 0.0025, PI / 2, 0, 0), mat);
      return raise(b, H / 2).build('wall-art-2');
    },
  },

  /* 10 ── 挂钟 */
  {
    id: 'wall-clock',
    name: '挂钟',
    cat: 'decor',
    w: 0.4,
    d: 0.05,
    h: 0.4,
    mount: 1.6,
    colors: ['#ece6da', '#c9a45c', '#3f4a4f', '#b9694a'],
    onTop: false,
    lamp: null,
    build({ color = '#ece6da' } = {}) {
      const b = new Builder();
      // 表圈（闭合截面车削）
      b.add(
        faceZ(
          lathe(
            [
              [0.166, -0.02],
              [0.194, -0.02],
              [0.2, -0.012],
              [0.2, 0.012],
              [0.194, 0.02],
              [0.166, 0.02],
              [0.166, -0.02],
            ],
            40,
          ),
        ),
        M.metal(color, 0.32),
      );
      b.add(xf(cyl(0.168, 0.168, 0.006, 40), 0, 0, -0.006, PI / 2, 0, 0), M.matte('#f6f2ea'));
      // 刻度
      const dark = M.darkMetal();
      for (let i = 0; i < 12; i++) {
        const big = i % 3 === 0;
        const g = box(big ? 0.012 : 0.007, big ? 0.034 : 0.022, 0.003);
        xf(g, 0, 0.142, 0);
        xf(g, 0, 0, 0, 0, 0, (-i * TAU) / 12);
        b.add(xf(g, 0, 0, 0), dark);
      }
      // 指针（10:10）
      const hand = (w, len, tail, deg, z, mat) => {
        const g = box(w, len, 0.003);
        xf(g, 0, len / 2 - tail, 0);
        xf(g, 0, 0, 0, 0, 0, -deg * D2R);
        b.add(xf(g, 0, 0, z), mat);
      };
      hand(0.012, 0.09, 0.014, 305, 0.004, dark);
      hand(0.008, 0.128, 0.018, 60, 0.007, dark);
      hand(0.004, 0.15, 0.03, 210, 0.01, M.matte('#c9805f'));
      b.add(xf(cyl(0.011, 0.011, 0.008, 16), 0, 0, 0.013, PI / 2, 0, 0), M.brass());
      return raise(b, 0.2).build('wall-clock');
    },
  },

  /* 11 ── 落地镜 */
  {
    id: 'floor-mirror',
    name: '落地镜',
    cat: 'decor',
    w: 0.5,
    d: 0.35,
    h: 1.6,
    colors: ['#c19a6b', '#8a6a4c', '#ece6da', '#3f4a4f'],
    onTop: false,
    lamp: null,
    build({ color = '#c19a6b' } = {}) {
      const b = new Builder();
      const th = 9 * D2R; // 后仰角
      const t = 0.028; // 框厚
      const L = (1.6 - t * Math.sin(th)) / Math.cos(th); // 镜框长，保证顶点正好 1.6
      const yc = (L / 2) * Math.cos(th) + (t / 2) * Math.sin(th);
      const zc = 0.032;
      const lean = (g) => xf(g, 0, yc, zc, -th, 0, 0);
      const fw = 0.035;
      const wood = M.wood(color);
      b.all(
        [
          lean(xf(rbox(0.5, fw, t, 0.006, 1), 0, L / 2 - fw / 2, 0)),
          lean(xf(rbox(0.5, fw, t, 0.006, 1), 0, -L / 2 + fw / 2, 0)),
          lean(xf(rbox(fw, L - 2 * fw, t, 0.006, 1), -0.25 + fw / 2, 0, 0)),
          lean(xf(rbox(fw, L - 2 * fw, t, 0.006, 1), 0.25 - fw / 2, 0, 0)),
          lean(xf(box(0.44, L - 0.06, 0.004), 0, 0, -t / 2 + 0.004)), // 背板
        ],
        wood,
      );
      b.add(lean(xf(box(0.432, L - 2 * fw + 0.002, 0.004), 0, 0, t / 2 - 0.006)), M.mirror());
      // 背后的 U 形支架
      const ly = L * 0.28;
      const yT = yc + ly * Math.cos(th) - (t / 2) * Math.sin(th);
      const zT = zc - ly * Math.sin(th) - (t / 2) * Math.cos(th) + 0.004;
      const zB = -0.165;
      b.add(
        tube(
          [
            [-0.15, yT, zT],
            [-0.15, 0.06, zB],
            [-0.135, 0.014, zB],
            [0.135, 0.014, zB],
            [0.15, 0.06, zB],
            [0.15, yT, zT],
          ],
          0.008,
          20,
          6,
        ),
        M.darkMetal(),
      );
      return b.build('floor-mirror');
    },
  },

  /* 12 ── 收纳筐 */
  {
    id: 'storage-basket',
    name: '收纳筐',
    cat: 'decor',
    w: 0.45,
    d: 0.35,
    h: 0.35,
    colors: ['#c9b08a', '#b9a48c', '#a8b0a0'],
    onTop: true,
    lamp: null,
    build({ color = '#c9b08a' } = {}) {
      const b = new Builder();
      const sx = 1.2857; // 椭圆：X 向拉宽
      const sz = 0.96;
      const body = M.matte(darken(color, 0.42));
      b.add(xf(cyl(0.152, 0.14, 0.25, 28), 0, 0.125, 0, 0, 0, 0, sx, 1, sz), body);
      const ringA = M.fabric(color);
      const ringB = M.fabric(darken(color, 0.14));
      for (let i = 0; i < 7; i++) {
        const s = i < 2 ? 0.93 + i * 0.035 : 1;
        const g = torus(0.155, 0.02, 6, 28);
        xf(g, 0, 0.022 + i * 0.036, 0, 0, 0, 0, sx * s, 1, sz * s);
        b.add(g, i % 2 ? ringB : ringA);
      }
      // 毛毯卷（横放在筐口）
      const rollY = 0.258 + 0.042;
      const rz = 0.035;
      const cream = M.fabric('#e9dfd0');
      b.add(xf(cyl(0.046, 0.046, 0.4, 20), 0, rollY, rz, 0, 0, PI / 2), cream);
      b.add(xf(cyl(0.026, 0.026, 0.404, 14), 0, rollY, rz, 0, 0, PI / 2), body); // 卷芯
      const stripe = M.fabric('#c98f6b');
      for (const dx of [-0.12, 0.12]) b.add(xf(torus(0.046, 0.004, 5, 20), dx, rollY, rz, 0, 0, PI / 2), stripe);
      // 第二件：叠好的灰蓝盖毯
      b.add(xf(rbox(0.2, 0.04, 0.12, 0.014, 2), -0.06, 0.278, -0.094, 0, 0.12, 0), M.fabric('#8fa3ad'));
      b.add(xf(rbox(0.19, 0.036, 0.115, 0.014, 2), -0.055, 0.314, -0.092, 0, -0.08, 0), M.fabric('#a9b8c2'));
      // 皮标
      b.add(xf(box(0.05, 0.03, 0.004), 0, 0.2, 0.17), M.leather('#a8703f'));
      return b.build('storage-basket');
    },
  },

  /* ══════════ 灯具 light ══════════ */

  /* 13 ── 落地灯 */
  {
    id: 'floor-lamp',
    name: '落地灯',
    cat: 'light',
    w: 0.4,
    d: 0.4,
    h: 1.65,
    colors: ['#c9a45c', '#33363b', '#ece6da'],
    onTop: false,
    lamp: { color: '#ffd9a0', intensity: 1.0, distance: 5, height: 1.45 },
    build({ color = '#c9a45c' } = {}) {
      const b = new Builder();
      const metal = M.metal(color, 0.3);
      // 圆盘底座
      b.add(
        lathe(
          [
            [0.0005, 0],
            [0.148, 0],
            [0.155, 0.006],
            [0.152, 0.018],
            [0.05, 0.026],
            [0.022, 0.03],
            [0.0005, 0.03],
          ],
          32,
        ),
        metal,
      );
      // 细杆 + 灯座
      b.add(xf(cyl(0.011, 0.011, 1.3, 12), 0, 0.68, 0), metal);
      b.add(xf(cyl(0.022, 0.016, 0.03, 12), 0, 1.325, 0), metal);
      // 布艺灯罩（内外双面，夜晚发光）
      b.all(shell([[0.19, 1.33], [0.15, 1.62]], 32), M.emissive('#ffe2b0', 1.2));
      b.add(xf(torus(0.19, 0.005, 6, 32), 0, 1.33, 0), metal);
      b.add(xf(torus(0.15, 0.005, 6, 32), 0, 1.62, 0), metal);
      // 灯头、灯泡、撑杆、顶珠
      b.add(xf(cyl(0.017, 0.017, 0.06, 12), 0, 1.59, 0), M.darkMetal());
      b.add(xf(sph(0.042, 14, 10), 0, 1.5, 0), M.emissive('#fff3d6', 2.0));
      for (let i = 0; i < 3; i++) {
        const a = (i * TAU) / 3 + 0.4;
        b.add(bar([0, 1.6, 0], [Math.cos(a) * 0.15, 1.62, Math.sin(a) * 0.15], 0.006, 0.004), metal);
      }
      b.add(xf(sph(0.012, 10, 8), 0, 1.638, 0), metal);
      return b.build('floor-lamp');
    },
  },

  /* 14 ── 台灯 */
  {
    id: 'table-lamp',
    name: '台灯',
    cat: 'light',
    w: 0.28,
    d: 0.28,
    h: 0.5,
    colors: ['#e8e2d6', '#c98f6b', '#8fa3ad', '#9aa88f', '#3f4a4f'],
    onTop: true,
    lamp: { color: '#ffd9a0', intensity: 1.0, distance: 5, height: 0.35 },
    build({ color = '#e8e2d6' } = {}) {
      const b = new Builder();
      // 陶瓷底座
      b.add(
        lathe(
          [
            [0.0005, 0],
            [0.052, 0],
            [0.06, 0.006],
            [0.074, 0.04],
            [0.08, 0.085],
            [0.072, 0.13],
            [0.05, 0.175],
            [0.032, 0.205],
            [0.027, 0.235],
            [0.03, 0.245],
            [0.0005, 0.245],
          ],
          24,
        ),
        M.ceramic(color),
      );
      const brass = M.brass();
      b.add(xf(cyl(0.011, 0.011, 0.05, 10), 0, 0.265, 0), brass);
      b.add(xf(cyl(0.02, 0.014, 0.014, 12), 0, 0.29, 0), brass);
      // 灯罩
      b.all(shell([[0.135, 0.29], [0.105, 0.49]], 28), M.emissive('#ffe2b0', 1.2));
      b.add(xf(torus(0.135, 0.004, 6, 28), 0, 0.29, 0), brass);
      b.add(xf(torus(0.105, 0.004, 6, 28), 0, 0.49, 0), brass);
      // 灯头、灯泡、撑杆、顶珠
      b.add(xf(cyl(0.014, 0.014, 0.04, 10), 0, 0.31, 0), M.darkMetal());
      b.add(xf(sph(0.03, 12, 8), 0, 0.36, 0), M.emissive('#fff3d6', 2.0));
      for (let i = 0; i < 3; i++) {
        const a = (i * TAU) / 3 + 0.4;
        b.add(bar([0, 0.47, 0], [Math.cos(a) * 0.106, 0.486, Math.sin(a) * 0.106], 0.005, 0.003), brass);
      }
      b.add(xf(sph(0.009, 8, 6), 0, 0.491, 0), brass);
      return b.build('table-lamp');
    },
  },

  /* 15 ── 吊灯 */
  {
    id: 'pendant-lamp',
    name: '吊灯',
    cat: 'light',
    w: 0.5,
    d: 0.5,
    h: 0.9,
    mount: 1.9,
    colors: ['#e9dcc3', '#a9b8b4', '#b7c7d6', '#d9a878'],
    onTop: false,
    lamp: { color: '#ffd9a0', intensity: 1.0, distance: 5, height: 2.0 },
    build({ color = '#e9dcc3' } = {}) {
      const b = new Builder();
      const brass = M.brass();
      // 吸顶盘（顶到 2.8m 天花）
      b.add(
        lathe(
          [
            [0.0005, 0.866],
            [0.03, 0.866],
            [0.056, 0.876],
            [0.056, 0.894],
            [0.05, 0.9],
            [0.0005, 0.9],
          ],
          24,
        ),
        brass,
      );
      // 吊线
      b.add(xf(cyl(0.004, 0.004, 0.64, 6), 0, 0.546, 0), M.darkMetal());
      // 玻璃灯罩（内外双面，不投影）
      b.all(
        shell(
          [
            [0.243, 0.0],
            [0.24, 0.035],
            [0.226, 0.08],
            [0.198, 0.125],
            [0.156, 0.165],
            [0.1, 0.195],
            [0.045, 0.212],
            [0.0005, 0.218],
          ],
          32,
        ),
        M.glass(color, 0.34),
        true,
      );
      b.add(xf(torus(0.243, 0.006, 6, 32), 0, 0.006, 0), brass);
      // 灯头 + 灯泡
      b.add(
        lathe(
          [
            [0.0005, 0.2],
            [0.05, 0.2],
            [0.058, 0.21],
            [0.05, 0.235],
            [0.02, 0.25],
            [0.0005, 0.25],
          ],
          24,
        ),
        brass,
      );
      b.add(xf(cyl(0.02, 0.02, 0.05, 12), 0, 0.18, 0), brass);
      b.add(xf(sph(0.052, 16, 10), 0, 0.115, 0), M.emissive('#fff3d6', 2.2));
      return b.build('pendant-lamp');
    },
  },

  /* 16 ── 吸顶灯 */
  {
    id: 'ceiling-light',
    name: '吸顶灯',
    cat: 'light',
    w: 0.5,
    d: 0.5,
    h: 0.1,
    mount: 2.7,
    colors: ['#ece6da', '#c9a45c', '#33363b', '#8fa3ad'],
    onTop: false,
    lamp: { color: '#ffd9a0', intensity: 1.0, distance: 5, height: 2.6 },
    build({ color = '#ece6da' } = {}) {
      const b = new Builder();
      // 贴顶底盘
      b.add(xf(cyl(0.25, 0.25, 0.014, 40), 0, 0.093, 0), M.satin('#f1eee8'));
      // 金属圈
      b.add(
        lathe(
          [
            [0.205, 0.03],
            [0.243, 0.03],
            [0.25, 0.038],
            [0.25, 0.086],
            [0.205, 0.086],
            [0.205, 0.03],
          ],
          40,
        ),
        M.metal(color, 0.3),
      );
      // 微拱的发光面（朝下）
      b.add(
        lathe(
          [
            [0.0005, 0.004],
            [0.1, 0.01],
            [0.17, 0.022],
            [0.205, 0.036],
            [0.205, 0.04],
          ],
          40,
        ),
        M.emissive('#ffe2b0', 1.3),
      );
      return b.build('ceiling-light');
    },
  },

  /* 17 ── 壁灯 */
  {
    id: 'wall-lamp',
    name: '壁灯',
    cat: 'light',
    w: 0.2,
    d: 0.15,
    h: 0.3,
    mount: 1.7,
    colors: ['#c9a45c', '#33363b', '#ece6da'],
    onTop: false,
    lamp: { color: '#ffd9a0', intensity: 1.0, distance: 5, height: 1.9 },
    build({ color = '#c9a45c' } = {}) {
      const b = new Builder();
      const metal = M.metal(color, 0.3);
      // 背板
      b.add(xf(cyl(0.052, 0.052, 0.012, 28), 0, 0.055, -0.069, PI / 2, 0, 0), metal);
      // 支臂：从背板绕到灯球下方
      b.add(
        tube(
          [
            [0, 0.055, -0.066],
            [0, 0.055, -0.036],
            [0, 0.072, -0.012],
            [0, 0.108, 0],
            [0, 0.14, 0],
          ],
          0.006,
          12,
          6,
        ),
        metal,
      );
      b.add(xf(cyl(0.022, 0.03, 0.02, 16), 0, 0.135, 0), metal);
      // 灯球顶上的金属帽
      const cap = [];
      for (let i = 0; i <= 5; i++) {
        const a = (64 + i * 5.2) * D2R;
        cap.push([Math.max(0.0005, 0.0775 * Math.cos(a)), 0.205 + 0.0775 * Math.sin(a)]);
      }
      b.add(lathe(cap, 24), metal);
      b.add(xf(sph(0.007, 8, 6), 0, 0.285, 0), metal);
      // 乳白灯球
      b.add(xf(sph(0.075, 20, 14), 0, 0.205, 0), M.emissive('#ffe2b0', 1.3));
      return b.build('wall-lamp');
    },
  },

  /* 18 ── 灯带 */
  {
    id: 'led-strip',
    name: '灯带',
    cat: 'light',
    w: 1.8,
    d: 0.03,
    h: 0.03,
    mount: 2.4,
    colors: ['#ffd9a0', '#fff0d2', '#ffc98a'],
    onTop: false,
    lamp: { color: '#ffd9a0', intensity: 1.0, distance: 5, height: 2.4 },
    build({ color = '#ffd9a0' } = {}) {
      const b = new Builder();
      const alu = M.darkMetal();
      b.add(xf(box(1.776, 0.026, 0.02), 0, 0.015, -0.005), alu); // 铝槽
      b.add(xf(box(1.76, 0.018, 0.016), 0, 0.01, 0.006), M.emissive(color, 1.6)); // 发光面
      for (const s of [-1, 1]) b.add(xf(rbox(0.012, 0.03, 0.03, 0.003, 1), s * 0.894, 0.015, 0), alu); // 端头
      return b.build('led-strip');
    },
  },
];
