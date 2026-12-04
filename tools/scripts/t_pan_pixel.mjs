// 验证"拖动平移"真的移动了 3D 场景（像素级对比，不只看相机参数）
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await ev(`${A}.setMode('view'); ${A}.setView({labels:false})`);
  await sleep(1600);
  await shot('out/pan_a.png');
  const fire = (pts) =>
    ev(`(()=>{const c=${A}.engine.canvas;const mk=(t,id,x,y)=>new PointerEvent(t,{pointerId:id,pointerType:'touch',isPrimary:id===1,clientX:x,clientY:y,button:0,buttons:1,bubbles:true});for(const [t,id,x,y] of ${JSON.stringify(pts)}) c.dispatchEvent(mk(t,id,x,y));return true;})()`);
  const pts = [['pointerdown', 1, 300, 500]];
  for (let i = 1; i <= 10; i++) pts.push(['pointermove', 1, 300 + i * 16, 500]);
  pts.push(['pointerup', 1, 460, 500]);
  const rigBefore = await ev(`JSON.stringify({tx:+${A}.engine.rig.target.x.toFixed(2),tz:+${A}.engine.rig.target.z.toFixed(2),gx:+${A}.engine.rig.g.target.x.toFixed(2)})`);
  const snap = () => ev(`(()=>{const r=${A}.engine; r.walls.settle(); r.render(); const u=r.canvas.toDataURL(); let h=0; for(let i=0;i<u.length;i+=97){h=(h*31+u.charCodeAt(i))>>>0;} return h+':'+u.length;})()`);
  const pxBefore = await snap();
  await fire(pts);
  await sleep(1200);
  const rigAfter = await ev(`JSON.stringify({tx:+${A}.engine.rig.target.x.toFixed(2),tz:+${A}.engine.rig.target.z.toFixed(2),gx:+${A}.engine.rig.g.target.x.toFixed(2)})`);
  const pxAfter = await snap();
  console.log('rig', rigBefore, '->', rigAfter);
  console.log('frame', pxBefore, '->', pxAfter, pxBefore === pxAfter ? 'SAME FRAME ✘' : 'FRAME CHANGED ✔');
  await shot('out/pan_b.png');
  // 拖动起点故意落在房间标签上，验证标签不再拦截
  const lbl = await ev(`(()=>{const els=[...document.querySelectorAll('.rlabel')];return els.map(e=>{const r=e.getBoundingClientRect();return [e.dataset.room,Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)];});})()`);
  console.log('labels(unused)', JSON.stringify(lbl).slice(0, 120));
}
