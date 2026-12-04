// 建造模式交互自检：选中 / 拖动 / 旋转 / 撤销 / 画墙 / 放门 / 换地板 / 刷漆 / 放家具 / 删除
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  const P = async (x, y, z) => ev(`(()=>{const p=${A}.engine.project(${x},${y},${z});return [p.x,p.y]})()`);
  const click = async (x, y, z) => {
    const [sx, sy] = await P(x, y, z);
    await page.mouse.click(sx, sy);
    await sleep(160);
  };
  const drag = async (a, b, mid = null) => {
    const [x0, y0] = await P(...a);
    const [x1, y1] = await P(...b);
    await page.mouse.move(x0, y0);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) {
      await page.mouse.move(x0 + ((x1 - x0) * i) / 8, y0 + ((y1 - y0) * i) / 8);
      await sleep(40);
    }
    if (mid) await mid();
    await page.mouse.up();
    await sleep(300);
  };
  const st = async (label) => {
    const s = await ev(`(()=>{const a=${A},p=a.store.plan;return JSON.stringify({sel:a.state.selection,tool:a.state.tool,walls:p.walls.length,ops:p.openings.length,items:p.items.length,rooms:p.rooms.length,undo:a.store.undoStack.length,redo:a.store.redoStack.length})})()`);
    console.log(label.padEnd(18), s);
  };
  const item = (id) => ev(`JSON.stringify(${A}.store.plan.items.find(i=>i.id==='${id}'))`);

  await ev(`${A}.setMode('build')`);
  await sleep(1300);
  await st('build');

  // 1. 选中冰箱
  await click(9.248, 1.0, 0.596);
  await st('select fridge');
  await shot('out/e_1_select.png');
  // 2. 拖动冰箱
  await drag([9.248, 1.0, 0.596], [9.248, 0, 2.0]);
  await st('drag fridge');
  console.log('  fridge:', await item('i-fridge'));
  await shot('out/e_2_drag.png');
  // 3. 旋转
  await page.keyboard.press('r');
  await sleep(250);
  console.log('  fridge after R:', await item('i-fridge'));
  // 4. 撤销两次
  await page.keyboard.down('Control');
  await page.keyboard.press('z');
  await page.keyboard.press('z');
  await page.keyboard.up('Control');
  await sleep(300);
  await st('undo x2');
  console.log('  fridge restored:', await item('i-fridge'));

  // 5. 画墙（客厅里一道隔墙），中途截图
  await ev(`${A}.setTool('wall')`);
  await sleep(200);
  await drag([5.2, 0, 6.2], [7.6, 0, 6.2], () => shot('out/e_3_wall.png'));
  await st('draw wall');

  // 6. 放门
  await ev(`${A}.setTool('door')`);
  await sleep(200);
  await click(6.4, 1.0, 6.2);
  await st('place door');
  await shot('out/e_4_door.png');

  // 7. 换地板
  await ev(`${A}.setTool('floor'); ${A}.state.floor='walnut'`);
  await sleep(200);
  await click(5.5, 0, 8.2);
  await st('floor');
  console.log('  living floor:', await ev(`${A}.store.plan.rooms.find(r=>r.id==='living').floor`));

  // 8. 刷漆
  await ev(`${A}.setTool('paint'); ${A}.state.paint='navy'`);
  await sleep(200);
  await click(1.8, 1.4, 0.25);
  await st('paint');
  console.log('  top wall:', await ev(`JSON.stringify(${A}.store.plan.walls.find(w=>w.id==='top'))`));

  const pickCard = async (id) => {
    const card = await page.$(`.card[data-item="${id}"]`);
    if (!card) return false;
    await card.evaluate((el) => el.scrollIntoView({ inline: 'center', block: 'nearest' }));
    await sleep(150);
    const b = await card.boundingBox();
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await sleep(300);
    return true;
  };

  // 9. 目录放家具
  await ev(`${A}.setTool('catalog')`);
  await sleep(300);
  await page.click('.tab[data-v="decor"]');
  await sleep(300);
  if (await pickCard('plant-large')) await click(5.6, 0, 4.2);
  await st('place item');
  console.log('  last item:', await ev(`JSON.stringify(${A}.store.plan.items.slice(-1)[0])`));
  await shot('out/e_5_item.png');

  // 9b. 台灯放到边几上（自动抬到台面）
  await page.click('.tab[data-v="light"]');
  await sleep(250);
  if (await pickCard('table-lamp')) await click(7.08, 0.55, 4.55);
  console.log('  lamp on table:', await ev(`JSON.stringify(${A}.store.plan.items.slice(-1)[0])`));

  // 9c. 装饰画贴墙
  await page.click('.tab[data-v="decor"]');
  await sleep(250);
  const okArt = await pickCard('wall-art-2');
  console.log('  pick art:', okArt, await ev(`${A}.state.cat`), await ev(`${A}.state.itemId`));
  if (okArt) await click(6.5, 0, 2.6);
  console.log('  art on wall:', await ev(`JSON.stringify(${A}.store.plan.items.slice(-1)[0])`));

  // 9d. 房间工具
  await ev(`${A}.setTool('room')`);
  await sleep(200);
  await drag([5.0, 0, 4.0], [6.6, 0, 5.2]);
  await st('draw room');
  await shot('out/e_5b_room.png');

  // 10. 选中并删除刚放的家具
  const last = await ev(`(()=>{const p=${A}.store.plan.items;return p[p.length-1].id})()`);
  await ev(`${A}.setTool('select')`);
  await sleep(200);
  await ev(`${A}.editor.select({type:'item',id:'${last}'})`);
  await sleep(200);
  await page.keyboard.press('Delete');
  await sleep(250);
  await st('delete item');

  // 11. 全部撤销回到初始
  for (let i = 0; i < 12; i++) {
    await ev(`${A}.undo()`);
    await sleep(80);
  }
  await st('undo all');
  await ev(`${A}.setMode('view')`);
  await sleep(900);
  await shot('out/e_6_final.png');
}
