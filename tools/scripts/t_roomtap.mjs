// 观览模式"点房间聚焦"专项调试
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await ev(`${A}.setMode('view'); ${A}.setView({labels:true})`);
  await sleep(2000);
  const loc = await ev(`(()=>{const els=[...document.querySelectorAll('.rlabel')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>4);const inside=els.filter(e=>{const r=e.getBoundingClientRect();return r.x+r.width/2>10&&r.x+r.width/2<window.innerWidth-10&&r.y+r.height/2>10&&r.y+r.height/2<window.innerHeight-10;});const e=inside[0];if(!e)return null;const r=e.getBoundingClientRect();return {room:e.dataset.room,x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),hit:(()=>{const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return h?(h.className||h.tagName):'null'})()};})()`);
  console.log('loc', JSON.stringify(loc));
  if (!loc) return;
  const pick = await ev(`(()=>{const h=${A}.engine.pick(${loc.x},${loc.y},['room']);return h?{type:h.type,id:h.id}:{none:true}})()`);
  console.log('pick', JSON.stringify(pick));
  const before = await ev(`JSON.stringify({gd:+${A}.engine.rig.g.dist.toFixed(2),tx:+${A}.engine.rig.g.target.x.toFixed(1),tz:+${A}.engine.rig.g.target.z.toFixed(1)})`);
  await page.mouse.click(loc.x, loc.y);
  await sleep(2200);
  const after = await ev(`JSON.stringify({gd:+${A}.engine.rig.g.dist.toFixed(2),tx:+${A}.engine.rig.g.target.x.toFixed(1),tz:+${A}.engine.rig.g.target.z.toFixed(1)})`);
  console.log('click', before, '->', after, before !== after ? 'FOCUSED ✔' : 'NO FOCUS ✘');
}
