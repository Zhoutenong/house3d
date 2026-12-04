// build_web.mjs —— 把 web/ 打成可离线运行的静态包（web/dist）
// 产物带内容哈希（app.<hash>.js / style.<hash>.css），内容变 = URL 变，绕开一切缓存
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WEB = path.join(ROOT, 'web');
const DIST = path.join(WEB, 'dist');

// 版本号单一来源：package.json（大修改升 major，小修改升 minor，详见 AGENTS.md）
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'css'), { recursive: true });

const result = await esbuild.build({
  entryPoints: [path.join(WEB, 'js', 'main.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  target: ['es2018'],
  outfile: path.join(DIST, 'app.js'),
  legalComments: 'eof',
  logLevel: 'warning',
  metafile: true,
  define: { __APP_VERSION__: JSON.stringify(VERSION) },
});

const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
const jsHash = hash(path.join(DIST, 'app.js'));
const appJs = `app.${jsHash}.js`;
fs.renameSync(path.join(DIST, 'app.js'), path.join(DIST, appJs));

let css = fs.readFileSync(path.join(WEB, 'css', 'style.css'));
const cssHash = crypto.createHash('sha256').update(css).digest('hex').slice(0, 8);
const cssFile = `style.${cssHash}.css`;
fs.writeFileSync(path.join(DIST, 'css', cssFile), css);

let html = fs.readFileSync(path.join(WEB, 'index.html'), 'utf8');
const swap = (html, name, replacement) => {
  const re = new RegExp(`<!--DEV:${name}-->[\\s\\S]*?<!--/DEV:${name}-->`);
  if (!re.test(html)) throw new Error(`index.html 缺少 <!--DEV:${name}--> 标记`);
  return html.replace(re, replacement);
};
html = swap(html, 'CSS', `<link rel="stylesheet" href="css/${cssFile}" />`);
html = swap(html, 'JS', `<script src="${appJs}" defer></script>`);
fs.writeFileSync(path.join(DIST, 'index.html'), html);
// 防御：确保产物里不再引用任何未哈希的 css/js
if (/href="css\/style\.css"|src="js\/main\.js"|type="importmap"/.test(html)) {
  throw new Error('dist/index.html 仍引用未哈希的开发资源');
}

// 若有额外静态资源（图片 / 字体），一并拷贝
const assets = path.join(WEB, 'assets');
if (fs.existsSync(assets)) fs.cpSync(assets, path.join(DIST, 'assets'), { recursive: true });

const size = fs.statSync(path.join(DIST, appJs)).size;
const inputs = Object.keys(result.metafile.inputs).length;
console.log(`web/dist 就绪：${appJs} ${(size / 1024).toFixed(0)} KB + ${cssFile}（合并 ${inputs} 个模块）@ v${VERSION}`);

