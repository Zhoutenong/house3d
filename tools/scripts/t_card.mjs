// 目录卡片点击调试
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await ev(`${A}.setMode('build'); ${A}.setTool('catalog')`);
  await sleep(1200);
  const info = async (label) =>
    console.log(
      label,
      await ev(`(()=>{const b=${A}.ui.el.sheetBody;const c=b.querySelector('.card[data-item="wall-art-2"]');const r=c&&c.getBoundingClientRect();const t=b.querySelector('.tab[data-v="decor"]');const tr=t&&t.getBoundingClientRect();const el=r?document.elementFromPoint(r.x+r.width/2,r.y+r.height/2):null;return JSON.stringify({cat:${A}.state.cat,itemId:${A}.state.itemId,card:r&&[Math.round(r.x),Math.round(r.y),Math.round(r.width)],tab:tr&&[Math.round(tr.x),Math.round(tr.y),Math.round(tr.width)],hit:el&&(el.className||el.tagName)})})()`)
    );
  await info('before');
  await page.click('.tab[data-v="decor"]');
  await sleep(400);
  await info('after tab');
  const card = await page.$('.card[data-item="wall-art-2"]');
  await card.evaluate((el) => el.scrollIntoView({ inline: 'center', block: 'nearest' }));
  await sleep(300);
  await info('after scroll');
  const b = await card.boundingBox();
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  await sleep(400);
  await info('after click');
  await shot('out/d_card.png');
}
