// 近景自检：客厅 / 卧室 / 厨房 等细节
export async function run(page, { shot, sleep }) {
  const ev = (s) => page.evaluate(s);
  const A = 'window.House3D.app';
  const cam = async (x, z, theta, phi, dist, name, wait = 1800) => {
    await ev(`(()=>{const r=${A}.engine.rig; r.g.target.set(${x},0.8,${z}); r.g.theta=${theta}; r.g.phi=${phi}; r.g.dist=${dist};})()`);
    await sleep(wait);
    await shot(`out/c_${name}.png`);
  };
  await ev(`${A}.setView({labels:false})`);
  await sleep(600);
  await cam(7.6, 6.4, -0.5, 0.85, 13, 'living');
  await cam(2.0, 7.9, -0.2, 0.9, 9, 'bedB');
  await cam(8.0, 1.2, -0.3, 0.8, 8, 'kitchen');
  await cam(11.5, 7.6, 0.6, 0.9, 9, 'bedA');
  await cam(6.0, 4.6, -0.95, 1.02, 17, 'overview2');
}
