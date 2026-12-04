// 壁挂装饰画放置调试
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await ev(`${A}.setMode('build'); ${A}.setTool('catalog')`);
  await sleep(1200);
  await ev(`${A}.state.itemId = 'wall-art-2'; ${A}.ui.refresh()`);
  await sleep(300);
  const p = await ev(`(()=>{const p=${A}.engine.project(6.5,0,2.6);return [p.x,p.y]})()`);
  console.log('screen', p, 'hit', await ev(`(()=>{const el=document.elementFromPoint(${p[0]},${p[1]});return el&&(el.className||el.tagName)})()`));
  await page.mouse.click(p[0], p[1]);
  await sleep(500);
  console.log('after click', await ev(`JSON.stringify({n:${A}.store.plan.items.length, toast:${A}.ui.el.toast.textContent, sel:${A}.state.selection, last:${A}.store.plan.items.slice(-1)[0].type})`));
  const direct = await ev(`(()=>{try{const e=${A}.editor; const def=${A}.state.itemId; const pt=e._pointFor(${p[0]},${p[1]}, window.House3D.app.editor.ghost ? window.House3D.app.editor.ghost.def : null, null); return JSON.stringify({pt, pose: e.ghost && e.ghost.pose});}catch(err){return 'ERR '+err.stack}})()`);
  console.log('direct', direct);
  await shot('out/d_art.png');
}
