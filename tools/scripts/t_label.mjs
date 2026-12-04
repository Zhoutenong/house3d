// 标签点击聚焦专项调试
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await ev(`${A}.setMode('view'); ${A}.setView({labels:true})`);
  await sleep(2500);
  const info = await ev(`(()=>{const els=[...document.querySelectorAll('.rlabel')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>4);const e=els[0];if(!e)return {n:0};const r=e.getBoundingClientRect();return {n:els.length,id:e.dataset.room,name:e.firstChild.textContent,x:r.x+r.width/2,y:r.y+r.height/2,hit:(()=>{const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return h?(h.className||h.tagName):'null'})(),pe:getComputedStyle(e).pointerEvents};})()`);
  console.log('label info', JSON.stringify(info));
  const before = await ev(`JSON.stringify({d:+${A}.engine.rig.g.dist.toFixed(2)})`);
  // 1) 直接派发 click 到标签元素（验证处理器逻辑）
  await ev(`(()=>{const els=[...document.querySelectorAll('.rlabel')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>4);els[0].dispatchEvent(new MouseEvent('click',{bubbles:true}));})()`);
  await sleep(2200);
  const after1 = await ev(`JSON.stringify({d:+${A}.engine.rig.g.dist.toFixed(2), cur:+${A}.engine.rig.dist.toFixed(2)})`);
  console.log('handler click', before, '->', after1);
  // 2) 真实鼠标点击坐标（重新定位后再点，验证事件路径）
  const loc = await ev(`(()=>{const els=[...document.querySelectorAll('.rlabel')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>4);const e=els.find(q=>q.dataset.room==='bedC')||els[0];const r=e.getBoundingClientRect();return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),hit:(()=>{const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return h?(h.className||h.tagName):'null'})()};})()`);
  console.log('re-located', JSON.stringify(loc));
  const before2 = await ev(`JSON.stringify({d:+${A}.engine.rig.g.dist.toFixed(2)})`);
  await page.mouse.click(loc.x, loc.y);
  await sleep(2200);
  const after2 = await ev(`JSON.stringify({d:+${A}.engine.rig.g.dist.toFixed(2), cur:+${A}.engine.rig.dist.toFixed(2)})`);
  console.log('real click', before2, '->', after2);
}
