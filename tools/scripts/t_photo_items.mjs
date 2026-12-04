// 新增家具的单件渲染检查（用引擎缩略图管线，4×2 网格）
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await sleep(1200);
  await ev(`(() => {
    const app = ${A};
    const ids = ['tv-wall', 'wall-panel', 'wardrobe-tall', 'mirror-cabinet', 'vanity-float', 'kitchen-upper', 'downlight'];
    const grid = document.createElement('div');
    grid.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#eef1f4;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px;overflow:auto';
    for (const id of ids) {
      const url = app.thumbs._render({ id });
      const f = document.createElement('figure');
      f.style.cssText = 'margin:0;background:#fff;border-radius:10px;padding:6px;text-align:center;font:600 13px/1.4 sans-serif;color:#333';
      f.innerHTML = '<img style="width:100%;display:block" src="' + url + '"><figcaption>' + id + '</figcaption>';
      grid.appendChild(f);
    }
    document.body.appendChild(grid);
  })()`);
  await sleep(600);
  await shot('out/p_items.png');
}
