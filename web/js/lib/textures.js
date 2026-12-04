// textures.js —— 全部贴图运行时用 Canvas 程序化生成（不依赖任何图片资源）
import * as THREE from 'three';

/** 可复现的伪随机数 */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mkCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/** Canvas → 可平铺贴图。repeat = 一个贴图周期覆盖多少米（uv 以"米"为单位时用 1/米） */
function toTex(c, { srgb = true, meters = 0, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (meters > 0) t.repeat.set(1 / meters, 1 / meters);
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

/** 在 3x3 环绕偏移下重复绘制，保证四方连续 */
function wrapDraw(size, fn) {
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) fn(ox * size, oy * size);
  }
}

function speckle(g, size, R, count, colors, minR, maxR, alpha) {
  for (let i = 0; i < count; i++) {
    const x = R() * size;
    const y = R() * size;
    const r = minR + R() * (maxR - minR);
    g.fillStyle = colors[Math.floor(R() * colors.length)].replace('A', (alpha * (0.5 + R() * 0.5)).toFixed(3));
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
}

/**
 * 木地板：横向（沿 U/X）铺设的长条木板
 * @returns {{map:THREE.Texture, bump:THREE.Texture}}
 */
export function woodFloor({ size = 1024, plankW = 64, plankL = 512, hue = 30, sat = 42, light = 56, vary = 3.5, seed = 7 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  const b = mkCanvas(size, size);
  const gb = b.getContext('2d');
  gb.fillStyle = '#8a8a8a';
  gb.fillRect(0, 0, size, size);
  const rows = Math.round(size / plankW);
  const perRow = Math.round(size / plankL);
  for (let r = 0; r < rows; r++) {
    const y = r * plankW;
    const off = Math.floor(R() * plankL);
    const planks = [];
    for (let k = 0; k < perRow; k++) {
      planks.push({
        hue: hue + (R() - 0.5) * 5,
        sat: sat + (R() - 0.5) * 6,
        light: light + (R() - 0.5) * 2 * vary,
        grains: Array.from({ length: 9 + Math.floor(R() * 7) }, () => ({
          yy: R() * plankW,
          a: 0.03 + R() * 0.08,
          w: 0.6 + R() * 1.4,
          wob: Array.from({ length: plankL / 32 + 1 }, () => (R() - 0.5) * 2.4),
        })),
      });
    }
    for (let k = -1; k <= perRow; k++) {
      const p = planks[((k % perRow) + perRow) % perRow];
      const x = off + k * plankL;
      g.fillStyle = `hsl(${p.hue.toFixed(1)},${p.sat.toFixed(1)}%,${p.light.toFixed(1)}%)`;
      g.fillRect(x, y, plankL + 1, plankW + 1);
      for (const gr of p.grains) {
        g.strokeStyle = `rgba(74,42,16,${gr.a.toFixed(3)})`;
        g.lineWidth = gr.w;
        g.beginPath();
        g.moveTo(x, y + gr.yy);
        for (let i = 1; i < gr.wob.length; i++) g.lineTo(x + i * 32, y + gr.yy + gr.wob[i]);
        g.stroke();
      }
      // 端头接缝
      g.fillStyle = 'rgba(46,26,10,0.5)';
      g.fillRect(x, y, 1.6, plankW);
      gb.fillStyle = '#2a2a2a';
      gb.fillRect(x, y, 2, plankW);
    }
    // 长边接缝
    g.fillStyle = 'rgba(46,26,10,0.45)';
    g.fillRect(0, y, size, 1.6);
    gb.fillStyle = '#2a2a2a';
    gb.fillRect(0, y, size, 2);
  }
  return { map: toTex(c), bump: toTex(b, { srgb: false }) };
}

/** 大理石 / 仿石砖：底色 + 云状色斑 + 斜向纹理 + 砖缝 */
export function marble({ size = 1024, base = '#e6d8bc', cloud = ['rgba(255,250,236,A)', 'rgba(190,160,112,A)', 'rgba(140,112,80,A)'], vein = ['rgba(140,106,68,A)', 'rgba(255,252,244,A)'], tiles = 3, seed = 3 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  const b = mkCanvas(size, size);
  const gb = b.getContext('2d');
  gb.fillStyle = '#909090';
  gb.fillRect(0, 0, size, size);
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  // 云状色斑
  for (let i = 0; i < 46; i++) {
    const x = R() * size;
    const y = R() * size;
    const r = 70 + R() * 220;
    const col = cloud[Math.floor(R() * cloud.length)].replace('A', (0.07 + R() * 0.12).toFixed(3));
    wrapDraw(size, (ox, oy) => {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      gr.addColorStop(0, col);
      gr.addColorStop(1, col.replace(/[\d.]+\)$/, '0)'));
      g.fillStyle = gr;
      g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    });
  }
  // 纹理（斜向随机游走）
  for (let v = 0; v < 13; v++) {
    let x = R() * size;
    let y = R() * size;
    let ang = -0.62 + (R() - 0.5) * 0.9;
    const pts = [[x, y]];
    const n = 30 + Math.floor(R() * 40);
    for (let i = 0; i < n; i++) {
      ang += (R() - 0.5) * 0.5;
      x += Math.cos(ang) * 16;
      y += Math.sin(ang) * 16;
      pts.push([x, y]);
    }
    const col = vein[v % vein.length].replace('A', (0.1 + R() * 0.26).toFixed(3));
    const lw = 0.7 + R() * 2.2;
    wrapDraw(size, (ox, oy) => {
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.lineJoin = 'round';
      g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(p[0] + ox, p[1] + oy) : g.moveTo(p[0] + ox, p[1] + oy)));
      g.stroke();
    });
  }
  // 砖缝
  if (tiles > 0) {
    const step = size / tiles;
    for (let i = 0; i < tiles; i++) {
      const p = Math.round(i * step);
      g.fillStyle = 'rgba(120,100,72,0.42)';
      g.fillRect(p, 0, 2, size);
      g.fillRect(0, p, size, 2);
      gb.fillStyle = '#303030';
      gb.fillRect(p, 0, 2.5, size);
      gb.fillRect(0, p, size, 2.5);
    }
  }
  return { map: toTex(c), bump: toTex(b, { srgb: false }) };
}

function mixWithGrey(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const k = pct / 100;
  const m = (v) => Math.round(v * k + 128 * (1 - k));
  return `rgb(${m((n >> 16) & 255)},${m((n >> 8) & 255)},${m(n & 255)})`;
}

/** 釉面瓷砖：规则方格 + 砖缝 + 细微色差 */
export function ceramic({ size = 512, tiles = 2, color = '#dcdad4', grout = '#b4b1a9', vary = 5, seed = 5 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  const b = mkCanvas(size, size);
  const gb = b.getContext('2d');
  gb.fillStyle = '#909090';
  gb.fillRect(0, 0, size, size);
  g.fillStyle = grout;
  g.fillRect(0, 0, size, size);
  const step = size / tiles;
  const gap = 3;
  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const l = 100 - vary + (R() - 0.5) * vary;
      g.fillStyle = mixWithGrey(color, l);
      g.fillRect(tx * step + gap / 2, ty * step + gap / 2, step - gap, step - gap);
      gb.fillStyle = '#a8a8a8';
      gb.fillRect(tx * step + gap / 2, ty * step + gap / 2, step - gap, step - gap);
    }
  }
  speckle(g, size, R, 500, ['rgba(255,255,255,A)', 'rgba(120,118,110,A)'], 0.4, 1.4, 0.05);
  return { map: toTex(c), bump: toTex(b, { srgb: false }) };
}

/** 满铺地毯：细密绒感 */
export function carpet({ size = 512, base = '#b9ad9c', seed = 9 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  const b = mkCanvas(size, size);
  const gb = b.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  const img = g.getImageData(0, 0, size, size);
  const d = img.data;
  const bi = gb.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const n = (R() - 0.5) * 26;
    d[i * 4] = Math.max(0, Math.min(255, d[i * 4] + n));
    d[i * 4 + 1] = Math.max(0, Math.min(255, d[i * 4 + 1] + n));
    d[i * 4 + 2] = Math.max(0, Math.min(255, d[i * 4 + 2] + n));
    const v = 128 + n * 2.2;
    bi.data[i * 4] = bi.data[i * 4 + 1] = bi.data[i * 4 + 2] = v;
    bi.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  gb.putImageData(bi, 0, 0);
  return { map: toTex(c), bump: toTex(b, { srgb: false }) };
}

/** 草地（地块）：柔和的绿色 + 大尺度明暗 + 细碎颗粒 */
export function grass({ size = 512, seed = 11 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#5d9a47';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 40; i++) {
    const x = R() * size;
    const y = R() * size;
    const r = 60 + R() * 150;
    const col = R() < 0.5 ? 'rgba(142,196,96,A)' : 'rgba(52,112,58,A)';
    const a = (0.05 + R() * 0.07).toFixed(3);
    wrapDraw(size, (ox, oy) => {
      const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      gr.addColorStop(0, col.replace('A', a));
      gr.addColorStop(1, col.replace('A', '0'));
      g.fillStyle = gr;
      g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    });
  }
  const img = g.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < size * size; i++) {
    const n = (R() - 0.5) * 16;
    d[i * 4] += n;
    d[i * 4 + 1] += n * 1.2;
    d[i * 4 + 2] += n * 0.6;
  }
  g.putImageData(img, 0, 0);
  return { map: toTex(c) };
}

/** 布艺凹凸：细密经纬纹 */
export function fabricBump({ size = 256, seed = 13 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 4) {
    for (let x = 0; x < size; x += 4) {
      const v = 118 + Math.floor(R() * 40) + (((x + y) / 4) % 2 ? 10 : -10);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, y, 3, 3);
    }
  }
  return toTex(c, { srgb: false });
}

/** 木纹（家具用）：沿 U 方向的柔和纹理，颜色由材质 color 着色，所以贴图本身是灰度 */
export function woodGrain({ size = 256, seed = 17 } = {}) {
  const R = rng(seed);
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#e6e6e6';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 90; i++) {
    const y = R() * size;
    g.strokeStyle = `rgba(60,40,20,${(0.03 + R() * 0.09).toFixed(3)})`;
    g.lineWidth = 0.6 + R() * 2;
    g.beginPath();
    let yy = y;
    g.moveTo(0, yy);
    for (let x = 0; x <= size; x += 16) {
      yy += (R() - 0.5) * 1.8;
      g.lineTo(x, yy);
    }
    g.stroke();
  }
  return toTex(c);
}

/** 通用柔和渐变（圆形），用于光晕 / 接触阴影 */
export function radialGradient({ size = 128, inner = 'rgba(0,0,0,0.5)', outer = 'rgba(0,0,0,0)' } = {}) {
  const c = mkCanvas(size, size);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
