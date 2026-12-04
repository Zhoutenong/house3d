// 缩略图生成调试
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  console.log('catalog', await ev(`JSON.stringify({n: ${A}.thumbs.constructor.name, cat: (()=>{try{return window.House3D.app.engine.items.entries.size}catch(e){return String(e)}})()})`));
  await ev(`(()=>{const t=${A}.thumbs; const orig=t._render.bind(t); t._render=(d)=>{ const u=orig(d); console.log('rendered', d && d.id, u && u.length); return u; }; const os=t.onThumb; t.onThumb=(id,u)=>{ console.log('onThumb', id); try{ os(id,u); }catch(e){ console.log('onThumb ERR', e.stack); } }; t.start(); })()`);
  for (let i = 0; i < 4; i++) {
    await sleep(2000);
    console.log('thumbs', await ev(`(()=>{const t=${A}.thumbs;return JSON.stringify({cache:t.cache.size,queue:t.queue.length,keys:[...t.cache.keys()].slice(0,6)})})()`));
  }
}
