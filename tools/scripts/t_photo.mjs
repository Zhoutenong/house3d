export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const app = 'window.House3D.app';
  await sleep(1600);
  await shot('out/p_before.png');
  await ev(`${app}.loadPhotoDemo()`);
  await sleep(1600);
  await shot('out/p_demo.png');
  await ev(`${app}.engine.setWallMode('cut'); ${app}.engine.rig.g.theta = 0.55; ${app}.engine.rig.g.phi = 1.05; ${app}.engine.rig.g.target.set(6.6, 0.8, 6.0); ${app}.engine.rig.g.dist = 10.2; ${app}.engine.rig.jump();`);
  await sleep(1600);
  await shot('out/p_living.png');
  await ev(`${app}.engine.setWallMode('none'); ${app}.engine.rig.g.theta = 1.5; ${app}.engine.rig.g.phi = 1.42; ${app}.engine.rig.g.target.set(4.7, 1.2, 7.6); ${app}.engine.rig.g.dist = 7.2; ${app}.engine.rig.jump();`);
  await sleep(1400);
  await shot('out/p_tvwall.png');
  await ev(`${app}.engine.rig.g.theta = -1.45; ${app}.engine.rig.g.phi = 1.34; ${app}.engine.rig.g.target.set(6.0, 1.05, 1.45); ${app}.engine.rig.g.dist = 3.3; ${app}.engine.rig.jump();`);
  await sleep(1300);
  await shot('out/p_bath.png');
  await ev(`${app}.engine.rig.g.theta = 0.9; ${app}.engine.rig.g.phi = 1.35; ${app}.engine.rig.g.target.set(10.8, 1.1, 4.3); ${app}.engine.rig.g.dist = 3.4; ${app}.engine.rig.jump();`);
  await sleep(1300);
  await shot('out/p_wardrobe.png');
  await ev(`${app}.engine.setWallMode('cut'); ${app}.engine.rig.g.theta = 0.5; ${app}.engine.rig.g.phi = 1.25; ${app}.engine.rig.g.target.set(6.8, 1.0, 6.2); ${app}.engine.rig.g.dist = 7.8; ${app}.engine.rig.jump(); ${app}.setView({ time: 'night' });`);
  await sleep(2000);
  await shot('out/p_night.png');
}