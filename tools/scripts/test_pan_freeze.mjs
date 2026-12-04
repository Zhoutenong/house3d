// test_pan_freeze.mjs —— 自检：观览模式单指拖动（pan）时画布是否重绘
// 用法：node tools/shot.mjs --path /web/index.html --w 360 --h 748 --dpr 3 --mobile --script tools/scripts/test_pan_freeze.mjs --out out/pan_freeze.png
//
// 判定依据：
//  - 拖动期间统计 engine.render() 实际执行次数（dirty 门控）；
//  - rig.target 是否移动（pan 逻辑是否生效）；
//  - .rlabel DOM 位置是否变化（标签每帧无条件更新）。
// BUG 形态：renderCount≈0 而 label 位移很大 → “拖动的是标签，不是场景”。
export async function run(page, { shot, sleep, args }) {
  await page.evaluate(() => {
    const eng = window.House3D.app.engine;
    window.__PAN = { samples: [], renders: 0 };
    const orig = eng.render.bind(eng);
    eng.render = () => {
      window.__PAN.renders++;
      return orig();
    };
  });

  const W = args.w ? +args.w : 360;
  const H = args.h ? +args.h : 748;
  const cx = W / 2;
  const cy = H / 2;

  const sample = (tag) =>
    page.evaluate((tag) => {
      const eng = window.House3D.app.engine;
      const el = document.querySelector('.rlabel');
      const r = el ? el.getBoundingClientRect() : { x: NaN, y: NaN };
      window.__PAN.samples.push({
        tag,
        renders: window.__PAN.renders,
        tx: +eng.rig.target.x.toFixed(2),
        tz: +eng.rig.target.z.toFixed(2),
        lx: +r.x.toFixed(1),
        ly: +r.y.toFixed(1),
        dirty: eng.dirty,
      });
    }, tag);

  await sleep(600);
  await sample('idle-1');
  await sleep(300);
  await sample('idle-2');
  await shot(args.out ? args.out.replace(/\.png$/, '_before.png') : 'out/pan_before.png');

  // 单指拖动：向上滑 160px（贴近真机 dy=-180 的复现轨迹）
  await page.touchscreen.touchStart(cx, cy);
  const steps = 12;
  for (let i = 1; i <= steps; i++) {
    await page.touchscreen.touchMove(cx - i * 4, cy - i * 13);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  }
  await sample('drag-end');
  await page.touchscreen.touchEnd();
  await sleep(250);
  await sample('after-up');
  await shot(args.out ? args.out.replace(/\.png$/, '_after.png') : 'out/pan_after.png');

  const r = await page.evaluate(() => {
    const s = window.__PAN.samples;
    const drag = s.find((x) => x.tag === 'drag-end');
    const id2 = s.find((x) => x.tag === 'idle-2');
    const after = s.find((x) => x.tag === 'after-up');
    const dragRenders = drag.renders - id2.renders;
    return {
      samples: s,
      dragRenders,
      targetMoved: Math.hypot(drag.tx - id2.tx, drag.tz - id2.tz),
      labelMoved: Math.hypot(drag.lx - id2.lx, drag.ly - id2.ly),
      labelMovedAfterUp: Math.hypot(after.lx - drag.lx, after.ly - drag.ly),
      verdict:
        dragRenders === 0 && Math.hypot(drag.lx - id2.lx, drag.ly - id2.ly) > 30
          ? 'BUG：拖动期间画布 0 次重绘，标签位移 ' + Math.hypot(drag.lx - id2.lx, drag.ly - id2.ly).toFixed(0) + 'px'
          : dragRenders > 3
            ? 'OK：拖动期间画布重绘 ' + dragRenders + ' 次'
            : 'SUSPECT：重绘 ' + dragRenders + ' 次，标签位移 ' + Math.hypot(drag.lx - id2.lx, drag.ly - id2.ly).toFixed(0) + 'px',
    };
  });
  console.log('[pan-freeze]', JSON.stringify(r, null, 1));
}
