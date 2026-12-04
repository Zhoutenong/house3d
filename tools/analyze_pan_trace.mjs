// analyze_pan_trace.mjs —— 分析 out/pan_trace.json：单指平移抖动定量检测
// 判据：
//  1) 指针单调移动时 g.target 是否出现方向反转（zig-zag = 抖动）
//  2) 每帧重绘次数、墙体动画帧占比
//  3) canvas rect / visualViewport.scale / scroll 是否在拖动中变化
// 用法：node tools/analyze_pan_trace.mjs out/pan_trace.json
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'out/pan_trace.json';
const raw = readFileSync(file, 'utf8').trim();
const data = JSON.parse(raw);
const { frames, ptr } = data;

console.log(`frames=${frames.length} ptrEvents=${ptr.length} renders=${data.renders}`);
if (!frames.length) process.exit(0);

// 帧字段: 0 t,1 g.tx,2 g.tz,3 a.tx,4 a.tz,5 theta,6 phi,7 dist,8 renders,9 wallFrames,
//         10 rect.left,11 rect.top,12 rect.w,13 rect.h,14 vv.scale,15 scrollX,16 scrollY
const t0 = frames[0][0];
// 指针事件按手势分段
const gestures = [];
let cur = null;
for (const p of ptr) {
  const [t, type, x, y, id] = p;
  if (type === 'down') { cur = { t0: t, moves: [], id }; gestures.push(cur); }
  else if (cur && type === 'move') cur.moves.push([t, x, y]);
  else if (cur && type === 'up' || type === 'cancel') cur = null;
}
console.log(`gestures=${gestures.length}`);

let report = [];
for (const g of gestures) {
  const gf = frames.filter((f) => f[0] >= g.t0 - 5 && (g.moves.length ? f[0] <= g.moves[g.moves.length - 1][0] + 120 : true));
  if (gf.length < 3 || g.moves.length < 3) continue;
  // 指针位移符号一致性
  let px = 0, py = 0, sx = 0, sxFlips = 0, sy = 0, syFlips = 0;
  for (let i = 1; i < g.moves.length; i++) {
    const dx = g.moves[i][1] - g.moves[i - 1][1];
    const dy = g.moves[i][2] - g.moves[i - 1][2];
    if (Math.abs(dx) > 0.5) { const s = Math.sign(dx); if (px && s !== px) sxFlips++; px = s; sx += dx; }
    if (Math.abs(dy) > 0.5) { const s = Math.sign(dy); if (py && s !== py) syFlips++; py = s; sy += dy; }
  }
  // target 位移符号一致性（帧间）
  let tx = 0, tz = 0, txFlips = 0, tzFlips = 0;
  const tMoves = [];
  for (let i = 1; i < gf.length; i++) {
    const dx = gf[i][1] - gf[i - 1][1];
    const dz = gf[i][2] - gf[i - 1][2];
    tMoves.push([gf[i][0], +dx.toFixed(3), +dz.toFixed(3)]);
    if (Math.abs(dx) > 1e-3) { const s = Math.sign(dx); if (tx && s !== tx) txFlips++; tx = s; }
    if (Math.abs(dz) > 1e-3) { const s = Math.sign(dz); if (tz && s !== tz) tzFlips++; tz = s; }
  }
  // rect / vv / scroll 变化
  const rectChanges = [];
  for (let i = 1; i < gf.length; i++) {
    const a = gf[i - 1], b = gf[i];
    if (a[10] !== b[10] || a[11] !== b[11] || a[12] !== b[12] || a[13] !== b[13]) rectChanges.push([b[0], 'rect', `${a[10]},${a[11]},${a[12]},${a[13]} -> ${b[10]},${b[11]},${b[12]},${b[13]}`]);
    if (a[14] !== b[14]) rectChanges.push([b[0], 'vv.scale', `${a[14]} -> ${b[14]}`]);
    if (a[15] !== b[15] || a[16] !== b[16]) rectChanges.push([b[0], 'scroll', `${a[15]},${a[16]} -> ${b[15]},${b[16]}`]);
  }
  // 每帧 renders（应为 1）；g 与 actual 差
  const noRender = gf.filter((f, i) => i > 0 && f[8] === gf[i - 1][8]).length;
  const gGap = gf.map((f) => Math.hypot(f[1] - f[3], f[2] - f[4]));
  const maxGap = Math.max(...gGap);
  const wallF = gf.filter((f) => f[9] > 0 && (gf[gf.indexOf(f) - 1] ? gf[gf.indexOf(f) - 1][9] !== f[9] : true)).length;
  const dur = ((gf[gf.length - 1][0] - gf[0][0]) / 1000).toFixed(2);
  report.push({
    start: ((g.t0 - t0) / 1000).toFixed(1) + 's',
    dur,
    moves: g.moves.length, frames: gf.length,
    ptrX: +sx.toFixed(1), ptrY: +sy.toFixed(1), ptrFlips: `${sxFlips}x/${syFlips}y`,
    tgtFlips: `${txFlips}x/${tzFlips}y`,
    noRenderFrames: noRender, maxGActualGap: +maxGap.toFixed(4),
    wallAnimFrames: wallF,
    rectChanges: rectChanges.length,
  });
}
console.log(JSON.stringify(report, null, 1));

// 抖动样本：若 target 有反转，打印反转附近的帧序列
const worst = report.findIndex((r) => parseInt(r.tgtFlips) > 0 || parseInt(r.tgtFlips.split('/')[1]) > 0);
if (worst >= 0) {
  const g = gestures[worst];
  const gf = frames.filter((f) => f[0] >= g.t0 - 5);
  console.log('--- target 反转样本（前 40 帧） ---');
  for (let i = 1; i < Math.min(gf.length, 40); i++) {
    const dx = +(gf[i][1] - gf[i - 1][1]).toFixed(3);
    const dz = +(gf[i][2] - gf[i - 1][2]).toFixed(3);
    const pr = g.moves.filter((m) => m[0] >= gf[i - 1][0] && m[0] < gf[i][0]);
    console.log(`t+${((gf[i][0] - gf[0][0]) / 1000).toFixed(3)}s dTarget=(${dx},${dz}) ptrMoves=${pr.length} renders=${gf[i][8] - gf[i - 1][8]} wall=${gf[i][9]}`);
  }
}
// 帧间隔统计
const dts = [];
for (let i = 1; i < frames.length; i++) dts.push(frames[i][0] - frames[i - 1][0]);
dts.sort((a, b) => a - b);
if (dts.length) console.log(`frame dt ms: p50=${dts[Math.floor(dts.length / 2)]} p95=${dts[Math.floor(dts.length * 0.95)]} max=${dts[dts.length - 1]}`);
