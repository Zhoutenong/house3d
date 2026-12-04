// logger.js —— 运行日志：环形缓冲 + 关键事件埋点 + 错误捕获 + 落盘（AndroidHost.appendLog）
const MAX = 800;
const buf = [];
let dirty = false;
let seq = 0;
let lastFlush = 0;

const ts = () => {
  const d = new Date();
  const p = (n, w = 2) => String(n).padStart(w, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
};

function push(level, tag, msg) {
  if (buf.length >= MAX) buf.shift();
  buf.push(`#${++seq} ${ts()} [${level}] ${tag}${msg ? ' | ' + msg : ''}`);
  dirty = true;
}

/** 一行文本 */
export function line(level, tag, msg) {
  try {
    push(level, tag, typeof msg === 'string' ? msg : safeJson(msg));
  } catch (e) {
    /* 日志永不抛错 */
  }
}
const safeJson = (o) => {
  try {
    return JSON.stringify(o);
  } catch (e) {
    return String(o);
  }
};

/** 关键事件埋点（info 级） */
export const event = (tag, data) => line('I', tag, data);

/** 格式化全部缓冲 */
export function dumpText() {
  return buf.join('\n') + '\n';
}
export function clear() {
  buf.length = 0;
  dirty = true;
}
export function size() {
  return buf.length;
}

/** 落盘 / 兜底输出。AndroidHost.appendLog 存在则批量写入 */
export function flush(force = false) {
  try {
    if (!dirty && !force) return;
    if (!buf.length) return;
    const host = typeof window !== 'undefined' && window.AndroidHost;
    if (host && typeof host.appendLog === 'function') {
      host.appendLog(dumpText());
      clear();
    } else {
      // 无外壳（桌面浏览器）：保留在内存，控制台可见
      dirty = false;
    }
    lastFlush = Date.now();
  } catch (e) {
    /* ignore */
  }
}

/** 安装全局钩子（页面加载后调用一次） */
export function install() {
  try {
    window.addEventListener('error', (e) => {
      line('E', 'window.error', `${e.message} @ ${e.filename}:${e.lineno}${e.error && e.error.stack ? ' :: ' + String(e.error.stack).slice(0, 500) : ''}`);
      flush();
    });
    window.addEventListener('unhandledrejection', (e) => {
      const r = e.reason;
      line('E', 'unhandled.rejection', r && r.stack ? String(r.stack).slice(0, 500) : safeJson(r));
      flush();
    });
    for (const level of ['error', 'warn']) {
      const orig = console[level].bind(console);
      console[level] = (...args) => {
        line(level === 'error' ? 'E' : 'W', 'console', args.map((a) => (typeof a === 'string' ? a : safeJson(a))).join(' '));
        if (buf.length >= MAX - 4) flush();
        orig(...args);
      };
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) flush(true);
    });
    setInterval(() => flush(), 5000);
    line('I', 'logger', `installed, AndroidHost=${!!(typeof window !== 'undefined' && window.AndroidHost)}`);
  } catch (e) {
    /* ignore */
  }
}
