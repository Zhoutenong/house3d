// shot.mjs —— 无头浏览器截图 / 交互测试工具（开发自检用，不进入 APK）
// 用法示例：
//   node tools/shot.mjs --path /web/index.html --out out/home.png --w 412 --h 915 --dpr 2 --mobile
//   node tools/shot.mjs --path /web/index.html --out out/edit.png --script tools/scripts/t_edit.mjs
//   node tools/shot.mjs --path /web/index.html --out out/a.png --eval "House3D.setMode('build')" --wait 800
import puppeteer from 'puppeteer-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EDGE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const k = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) o[k] = true;
    else {
      o[k] = next;
      i++;
    }
  }
  return o;
}
const args = parseArgs(process.argv.slice(2));
const W = +(args.w || 412);
const H = +(args.h || 915);
const DPR = +(args.dpr || 2);
const MOBILE = !!args.mobile;
const OUT = path.resolve(ROOT, args.out || 'out/shot.png');
const URL_PATH = args.path || '/web/index.html';
const WAIT_READY = +(args.ready || 60000);
const WAIT = +(args.wait || 300);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
};

const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(ROOT, u.replace(/^\/+/, ''));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const url = args.url || `http://127.0.0.1:${port}${URL_PATH}`;

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--enable-webgl',
    '--hide-scrollbars',
    '--mute-audio',
    `--window-size=${W},${H}`,
  ],
});
let failed = false;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: DPR, isMobile: MOBILE, hasTouch: MOBILE });
  page.on('console', (m) => {
    const t = m.type();
    if (t === 'error' || t === 'warn' || args.verbose) console.log(`[page ${t}]`, m.text());
  });
  page.on('pageerror', (e) => {
    failed = true;
    console.log('[pageerror]', e.message, e.stack || '');
  });
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  try {
    await page.waitForFunction('window.__READY === true', { timeout: WAIT_READY });
  } catch (e) {
    console.log('[shot] 等待 __READY 超时，继续截图');
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const shot = async (file) => {
    const p = path.resolve(ROOT, file);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    await page.screenshot({ path: p });
    console.log('[shot] saved', p);
  };
  if (args.eval) {
    const r = await page.evaluate(`(async()=>{ ${args.eval} })()`);
    if (r !== undefined) console.log('[eval]', typeof r === 'string' ? r : JSON.stringify(r));
  }
  if (args.script) {
    const mod = await import(pathToFileURL(path.resolve(ROOT, args.script)).href);
    await mod.run(page, { shot, sleep, args });
  } else {
    await sleep(WAIT);
    await shot(OUT);
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 2 : 0);
