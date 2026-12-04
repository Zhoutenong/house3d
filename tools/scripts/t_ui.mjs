// 界面状态自检：选中面板 / 墙体模式 / 菜单 / 目录缩略图
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  await sleep(6000); // 等缩略图生成
  await ev(`${A}.setMode('build')`);
  await sleep(1300);
  await ev(`${A}.setTool('catalog')`);
  await sleep(500);
  await shot('out/u_catalog.png');
  await ev(`${A}.setTool('select'); ${A}.editor.select({type:'item', id:'i-sofa'})`);
  await sleep(500);
  await shot('out/u_sel_item.png');
  await ev(`${A}.editor.select({type:'wall', id:'v4'})`);
  await sleep(500);
  await shot('out/u_sel_wall.png');
  await ev(`${A}.editor.select({type:'room', id:'living'})`);
  await sleep(500);
  await shot('out/u_sel_room.png');
  await ev(`${A}.editor.select({type:'opening', id:'door-bedC'})`);
  await sleep(500);
  await shot('out/u_sel_door.png');
  await ev(`${A}.editor.select(null); ${A}.setMode('view'); ${A}.setView({wallMode:'half'})`);
  await sleep(1600);
  await shot('out/u_half.png');
  await ev(`${A}.setView({wallMode:'none'})`);
  await sleep(1600);
  await shot('out/u_none.png');
  await ev(`${A}.setView({wallMode:'cut'}); ${A}.ui._toggleMenu(true)`);
  await sleep(800);
  await shot('out/u_menu.png');
}
