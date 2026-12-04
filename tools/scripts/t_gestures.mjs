// 手势自检：单指旋转 / 双指缩放+旋转+平移 / 双击聚焦 / 标签点击聚焦 / 建造模式单指平移
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  const rig = () => ev(`JSON.parse(JSON.stringify({t:+${A}.engine.rig.theta.toFixed(3), p:+${A}.engine.rig.phi.toFixed(3), d:+${A}.engine.rig.dist.toFixed(2), tx:+${A}.engine.rig.target.x.toFixed(2), tz:+${A}.engine.rig.target.z.toFixed(2), gt:+${A}.engine.rig.g.theta.toFixed(3), gp:+${A}.engine.rig.g.phi.toFixed(3), gd:+${A}.engine.rig.g.dist.toFixed(2)}))`);
  // 在页面里派发一串 PointerEvent：pts = [[type,id,x,y],...]
  const fire = (pts) =>
    ev(`(()=>{const c=${A}.engine.canvas;const mk=(t,id,x,y)=>new PointerEvent(t,{pointerId:id,pointerType:'touch',isPrimary:id===1,clientX:x,clientY:y,button:0,buttons:1,bubbles:true});for(const [t,id,x,y] of ${JSON.stringify(pts)}) c.dispatchEvent(mk(t,id,x,y));return true;})()`);

  await ev(`${A}.setMode('view')`);
  await sleep(1500);
  console.log('init', await rig());

  // —— 1. 单指拖动 = 平移（观览模式，按 2026-12 反馈改） ——
  const before = await rig();
  const pts1 = [['pointerdown', 1, 300, 400]];
  for (let i = 1; i <= 10; i++) pts1.push(['pointermove', 1, 300 + i * 15, 400 - i * 8]);
  pts1.push(['pointerup', 1, 450, 320]);
  await fire(pts1);
  await sleep(1200);
  const after1 = await rig();
  console.log('drag-pan', JSON.stringify(before), '->', JSON.stringify(after1));
  const orbitOk = Math.abs(after1.t - before.t) < 0.03 && Math.abs(after1.tx - before.tx) + Math.abs(after1.tz - before.tz) > 0.3;

  // —— 2a. 双指张开 = 缩放 ——
  const b2 = await rig();
  const pts2 = [['pointerdown', 1, 280, 400], ['pointerdown', 2, 420, 400]];
  for (let i = 1; i <= 10; i++) {
    const s = i / 10;
    pts2.push(['pointermove', 1, 280 - 60 * s, 400 - 40 * s]);
    pts2.push(['pointermove', 2, 420 + 60 * s, 400 + 40 * s]);
  }
  pts2.push(['pointerup', 1, 220, 360], ['pointerup', 2, 480, 440]);
  await fire(pts2);
  await sleep(1400);
  const a2 = await rig();
  console.log('pinch', b2, '->', a2);
  const pinchOk = a2.d < b2.d * 0.78; // 双指张开 = 拉近相机（dist 变小）
  const twistOk = Math.abs(a2.t - b2.t) > 0.05; // 顺带验证了双指旋转

  // —— 2b. 双指同向拖动 = 平移 ——
  const b3 = await rig();
  const pts3 = [['pointerdown', 1, 300, 400], ['pointerdown', 2, 400, 400]];
  for (let i = 1; i <= 10; i++) {
    pts3.push(['pointermove', 1, 300 + i * 9, 400]);
    pts3.push(['pointermove', 2, 400 + i * 9, 400]);
  }
  pts3.push(['pointerup', 1, 390, 400], ['pointerup', 2, 490, 400]);
  await fire(pts3);
  await sleep(1400);
  const a3 = await rig();
  console.log('pan2', b3, '->', a3);
  const panOk = Math.abs(a3.tx - b3.tx) + Math.abs(a3.tz - b3.tz) > 0.4;

  // —— 3. 双击聚焦 ——
  const b4 = await rig();
  const p4 = await ev(`(()=>{const p=${A}.engine.project(8.0,0.5,6.0);return [Math.round(p.x),Math.round(p.y)];})()`);
  await page.mouse.click(p4[0], p4[1]);
  await sleep(80);
  await page.mouse.click(p4[0], p4[1]);
  await sleep(1500);
  const a4 = await rig();
  console.log('dblclick', b4, '->', a4, 'at', p4);
  const dblOk = a4.d < b4.d * 0.75;

  // —— 4. 点击房间标签聚焦（观览模式） ——
  const b5 = await rig();
  await ev(`${A}.setView({labels:true})`);
  await sleep(800);
  const lbl = await ev(`(()=>{const els=[...document.querySelectorAll('.rlabel')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>4);const inside=els.filter(e=>{const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;return x>10&&x<window.innerWidth-10&&y>10&&y<window.innerHeight-10;});const pool=inside.length?inside:els;if(!pool.length)return null;pool.sort((a,b)=>{const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();const dx=ra.x+ra.width/2-window.innerWidth/2,dy=ra.y+ra.height/2-window.innerHeight/2,dx2=rb.x+rb.width/2-window.innerWidth/2,dy2=rb.y+rb.height/2-window.innerHeight/2;return dx*dx+dy*dy-(dx2*dx2+dy2*dy2);});const r=pool[0].getBoundingClientRect();return {id:pool[0].dataset.room,x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),name:pool[0].firstChild.textContent};})()`);
  console.log('label', lbl);
  let labelOk = false;
  if (lbl) {
    const gb = await ev(`JSON.stringify({gd:+${A}.engine.rig.g.dist.toFixed(2),tx:+${A}.engine.rig.g.target.x.toFixed(1)})`);
    await page.mouse.click(lbl.x, lbl.y);
    await sleep(1500);
    const ga = await ev(`JSON.parse(JSON.stringify({gd:+${A}.engine.rig.g.dist.toFixed(2),tx:+${A}.engine.rig.g.target.x.toFixed(1)}))`);
    console.log('label tap', gb, '->', JSON.stringify(ga));
    // 断言行为（目标值），不依赖无头浏览器的动画收敛速度
    labelOk = ga.gd < JSON.parse(gb).gd * 0.92 && Math.abs(ga.tx - JSON.parse(gb).tx) > 0.3;
  }

  // —— 5. 建造模式：选择工具单指拖动 = 平移（而非旋转） ——
  await ev(`${A}.setMode('build'); ${A}.setTool('select')`);
  await sleep(1400);
  const b6 = await rig();
  const pts6 = [['pointerdown', 1, 300, 500]];
  for (let i = 1; i <= 10; i++) pts6.push(['pointermove', 1, 300 + i * 12, 500]);
  pts6.push(['pointerup', 1, 420, 500]);
  await fire(pts6);
  await sleep(1400);
  const a6 = await rig();
  console.log('pan build', b6, '->', a6);
  const panBuildOk = Math.abs(a6.tx - b6.tx) + Math.abs(a6.tz - b6.tz) > 0.3;

  await shot('out/g_final.png');
  const logText = await ev('window.House3D.log.dump()');
  console.log('LOG bytes', logText.length, 'tail:', logText.slice(-260).replace(/\n/g, ' ⏎ '));
  console.log('RESULT', JSON.stringify({ dragPanOk: orbitOk, pinchOk, twistOk, panOk, dblOk, labelOk, panBuildOk }));
}
