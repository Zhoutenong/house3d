// 多视角自检：观览 / 建造 / 目录 / 夜晚 / 黄昏
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const app = 'window.House3D.app';
  await sleep(1500);
  await shot('out/v_view.png');
  await ev(`${app}.setMode('build')`);
  await sleep(1300);
  await shot('out/v_build.png');
  await ev(`${app}.setTool('catalog')`);
  await sleep(500);
  await shot('out/v_catalog.png');
  await ev(`${app}.setTool('floor')`);
  await sleep(400);
  await shot('out/v_floor.png');
  await ev(`${app}.setMode('view'); ${app}.setView({time:'night'})`);
  await sleep(1500);
  await shot('out/v_night.png');
  await ev(`${app}.setView({time:'dusk'})`);
  await sleep(1500);
  await shot('out/v_dusk.png');
  await ev(`${app}.setView({time:'day', wallMode:'full'}); ${app}.engine.rig.g.theta=0.5; ${app}.engine.rig.g.phi=1.05; ${app}.engine.rig.g.dist*=0.62;`);
  await sleep(1800);
  await shot('out/v_low.png');
}
