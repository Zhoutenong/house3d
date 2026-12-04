// test_pan_jitter.mjs —— 自检：观览模式单指拖动（pan）时相机目标是否隔帧振荡（抖动）
// 用法：node tools/shot.mjs --path /web/index.html --w 360 --h 748 --dpr 3 --mobile --script tools/scripts/test_pan_jitter.mjs --out out/pan_jitter.png
//
// 判定依据：
//  - 手指单调移动（每帧一格），rig.g.target 的帧间位移若正负交替（zig-zag）即为抖动；
//  - 修复前：锚点滞后一步 → Δn = −δn − Δn−1，隔帧反转 ~50% 帧；
//  - 修复后：锚点移动后重取，位移单调，几乎无反转。
export async function run(page, { shot, sleep, args }) {
  await page.evaluate(() => {
    const eng = window.House3D.app.engine;
    window.__JT = { frames: [] };
    const loop = () => {
      requestAnimationFrame(loop);
      const r = eng.rig;
      window.__JT.frames.push(performance.now(), r.g.target.x, r.g.target.z);
    };
    requestAnimationFrame(loop);
  });

  const W = args.w ? +args.w : 360;
  const H = args.h ? +args.h : 748;
  const cx = W / 2;
  const cy = H / 2;
  const steps = 14;
  const waitFrame = () => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

  await sleep(600);
  await waitFrame();
  const idx0 = await page.evaluate(() => window.__JT.frames.length / 3);

  await page.touchscreen.touchStart(cx, cy);
  await waitFrame();
  for (let i = 1; i <= steps; i++) {
    await page.touchscreen.touchMove(cx - i * 3, cy);
    await waitFrame();
  }
  await page.touchscreen.touchEnd();
  await sleep(200);
  await waitFrame();

  const r = await page.evaluate((idx0) => {
    const f = window.__JT.frames;
    const from = Math.floor(idx0) * 3;
    const ds = [];
    for (let i = from + 3; i < f.length; i += 3) {
      const dx = f[i + 1] - f[i - 2];
      const dz = f[i + 2] - f[i - 1];
      if (Math.abs(dx) > 1e-4) ds.push(['x', Math.sign(dx), +dx.toFixed(4)]);
      if (Math.abs(dz) > 1e-4) ds.push(['z', Math.sign(dz), +dz.toFixed(4)]);
    }
    // 每轴独立跟踪上次符号（ds 中 x/z 条目交错，不能按相邻比较）
    const last = { x: 0, z: 0 };
    let xFlips = 0, zFlips = 0;
    for (const d of ds) {
      if (last[d[0]] && d[1] !== last[d[0]]) (d[0] === 'x' ? xFlips++ : zFlips++);
      last[d[0]] = d[1];
    }
    const xs = ds.filter((d) => d[0] === 'x');
    const total = xs.length;
    return {
      samples: xs.length,
      xFlips,
      zFlips,
      netX: +(f[f.length - 1] !== undefined ? (function () { const xsAll = []; for (let i = from + 3; i < f.length; i += 3) xsAll.push(f[i + 1]); return xsAll[xsAll.length - 1] - xsAll[0]; })().toFixed(3) : 0),
      first12: xs.slice(0, 12).map((d) => d[2]),
    };
  }, idx0);

  r.verdict =
    r.xFlips > 4
      ? `BUG：拖动中 target 反向 ${r.xFlips}/${r.samples} 次（隔帧振荡）`
      : r.xFlips <= 2
        ? `OK：target 位移单调，反向 ${r.xFlips}/${r.samples} 次`
        : `SUSPECT：反向 ${r.xFlips}/${r.samples} 次`;
  console.log('[pan-jitter]', JSON.stringify(r, null, 1));
  await shot(args.out || 'out/pan_jitter.png');
}
