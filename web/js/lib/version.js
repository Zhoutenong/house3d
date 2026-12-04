// lib/version.js —— 应用版本号唯一出口
// 打包时由 tools/build_web.mjs 通过 esbuild define 注入 __APP_VERSION__（取自 package.json）；
// 源码直跑（node tools/serve.mjs）无注入，回退为 dev。
export const APP_VERSION = typeof __APP_VERSION__ === 'undefined' ? 'dev' : __APP_VERSION__;
