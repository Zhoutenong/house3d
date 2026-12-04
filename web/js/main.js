// main.js —— 应用入口：装配引擎 / 编辑器 / 界面，处理模式与全局动作
import { Store } from './store.js';
import { Engine } from './engine/engine.js';
import { Thumbs } from './engine/thumbs.js';
import { Editor } from './editor/editor.js';
import { UI } from './ui/ui.js';
import * as Log from './lib/logger.js';
import { APP_VERSION } from './lib/version.js';
import { applyPhotoStyle } from './style.js';
import { photoDemoPlan } from './demo.js';

function download(url, name) {
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

class App {
  constructor() {
    Log.install();
    this.store = new Store();
    this.state = {
      mode: 'view',
      tool: 'select',
      selection: null,
      cat: 'living',
      itemId: null,
      door: 'door',
      window: 'std',
      floor: 'oak',
      paint: 'white',
      wallT: 0.12,
      paintBoth: false,
    };
    this.engine = new Engine(document.getElementById('stage'));
    this.thumbs = new Thumbs(this.engine);
    this.editor = new Editor(this);
    this.ui = new UI(this);
    this.thumbs.onThumb = () => this.ui.thumbReady();

    this.store.on((type, p) => {
      if (type === 'plan') {
        if (!p.quiet) this.engine.setPlan(this.store.plan);
        this.editor.validateSelection();
        this.editor._updateSel();
        this.ui.refresh();
      } else if (type === 'view') {
        this.applyView();
        this.ui.refresh();
      }
    });
    this.engine.onQualityDrop = (q) => {
      this.ui.toast(`已自动切换到${q === 'mid' ? '中' : '低'}画质以保证流畅`);
      Log.event('quality.drop', q);
    };

    this.engine.setPlan(this.store.plan);
    this.applyView();
    this._fit(false);
    this.engine.rig.jump();
    this.engine.walls.setCamera(this.engine.camera.position);
    this.engine.walls.settle();
    this.ui.refresh();
    this.engine.onFrame(() => this.ui.updateLabels());
    window.addEventListener('resize', () => this._fit(true));
    this.engine.start();
    this.thumbs.start();

    // 调试参数：?quality=high&time=night&walls=full&mode=build&tool=catalog&theta=..&phi=..&dist=..
    const qs = new URLSearchParams(location.search);
    if (qs.get('quality')) {
      this.forceQuality = qs.get('quality');
      this.applyView();
    }
    if (qs.get('time')) this.engine.setTime(qs.get('time'), true);
    if (qs.get('walls')) this.engine.setWallMode(qs.get('walls'));
    if (qs.get('mode') === 'build') this.setMode('build');
    if (qs.get('tool')) this.setTool(qs.get('tool'));
    if (qs.get('item')) {
      this.state.itemId = qs.get('item');
      this.setTool('catalog');
    }
    for (const k of ['theta', 'phi', 'dist']) if (qs.get(k)) this.engine.rig.g[k] = +qs.get(k);
    if (qs.get('theta') || qs.get('phi') || qs.get('dist')) this.engine.rig.jump();

    // 安卓外壳回调
    window.House3D = {
      app: this,
      log: { dump: () => Log.dumpText(), clear: Log.clear, event: Log.event },
      onImportJson: (text) => this.importPlan(text),
      onBackPressed: () => {
        if (this.ui.modalOpen) {
          this.ui.closeModal();
          return true;
        }
        if (this.ui.menuOpen) {
          this.ui._toggleMenu(false);
          return true;
        }
        if (this.state.selection) {
          this.editor.select(null);
          return true;
        }
        if (this.state.mode === 'build') {
          this.setMode('view');
          return true;
        }
        return false;
      },
    };
    Log.event('boot', {
      v: APP_VERSION,
      ua: navigator.userAgent.slice(0, 120),
      dpr: window.devicePixelRatio,
      screen: `${window.screen.width}x${window.screen.height}`,
      cores: navigator.hardwareConcurrency,
      webgl2: this.engine.renderer.capabilities.isWebGL2,
    });
    Log.event('boot.css', [...document.styleSheets].map((s) => s.href || 'inline').join(','));
  }

  // ———————————————————— 视图 ————————————————————
  applyView() {
    const v = this.store.view;
    this.engine.setWallMode(v.wallMode);
    this.engine.setTime(v.time, true);
    this.engine.setGrid(v.grid && this.state.mode === 'build');
    const q = this.forceQuality || v.quality;
    this.engine.autoQuality = q === 'auto';
    if (q === 'auto') {
      const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
      const cores = navigator.hardwareConcurrency || 4;
      this.engine.setQuality(mobile ? (cores >= 8 ? 'high' : 'mid') : 'high');
    } else this.engine.setQuality(q);
  }
  setView(patch) {
    this.store.setView(patch);
  }
  /** 界面占用的边距（像素），让户型落在没被遮挡的区域里 */
  _insets() {
    const W = this.engine.width;
    const H = this.engine.height;
    const land = W > H;
    if (this.state.mode !== 'build') return land ? { l: 14, r: 70, t: 66, b: 46 } : { l: 14, r: 14, t: 76, b: 58 };
    const r = this.ui.el.sheet.getBoundingClientRect();
    if (land) return { l: 122, r: r.width + 22, t: 66, b: 14 };
    return { l: 72, r: 56, t: 76, b: H - r.top + 10 };
  }
  _fit(keepAngles = true) {
    this.engine.fitView(keepAngles, this._insets());
  }

  setMode(mode) {
    if (this.state.mode === mode) return;
    this.state.mode = mode;
    this.state.selection = null;
    this.editor.reset();
    this.engine.setGrid(this.store.view.grid && mode === 'build');
    this.ui.refresh();
    this._fit(true);
    this.haptic('select');
    Log.event('mode', mode);
  }
  setTool(tool) {
    if (this.state.tool === tool) return;
    this.state.tool = tool;
    this.state.selection = null;
    this.editor.reset();
    if (tool === 'catalog' && this.state.itemId) this.editor._setGhost(this.state.itemId);
    this.ui.refresh();
    this.haptic('tap');
    Log.event('tool', tool);
  }
  undo() {
    if (this.store.undo()) {
      this.ui.toast('已撤销');
      this.haptic('tap');
      Log.event('undo', `depth=${this.store.undoStack.length}`);
    }
  }
  redo() {
    if (this.store.redo()) {
      this.ui.toast('已重做');
      this.haptic('tap');
      Log.event('redo', `depth=${this.store.redoStack.length}`);
    }
  }
  /** 点房间标签：观览模式聚焦过去，建造模式选中该房间 */
  onRoomTap(id) {
    const e = this.engine.rooms.entries.get(id);
    if (!e) return;
    if (this.state.mode === 'build') this.editor.select({ type: 'room', id });
    else this.engine.rig.focus(e.center[0], e.center[1], Math.max(9, this.engine.rig.g.dist * 0.5));
    this.haptic('select');
  }
  cameraAction(v) {
    const rig = this.engine.rig;
    switch (v) {
      case 'rl':
        rig.orbit(-Math.PI / 4, 0);
        break;
      case 'rr':
        rig.orbit(Math.PI / 4, 0);
        break;
      case 'in':
        rig.zoomBy(0.78);
        break;
      case 'out':
        rig.zoomBy(1.28);
        break;
      case 'fit':
        this._fit(true);
        break;
      default:
        break;
    }
    this.haptic('tap');
  }
  haptic(kind) {
    try {
      if (window.AndroidHost && window.AndroidHost.haptic) window.AndroidHost.haptic(kind);
    } catch (e) {
      /* ignore */
    }
  }

  // ———————————————————— 文件 ————————————————————
  screenshot() {
    try {
      const url = this.engine.screenshot();
      const name = `house3d-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.png`;
      if (window.AndroidHost && window.AndroidHost.saveImage) {
        const ok = window.AndroidHost.saveImage(url, name);
        this.ui.toast(ok ? '已保存到相册' : '保存失败', ok ? 'ok' : 'warn');
        Log.event('shot', ok ? 'saved:' + name : 'save FAILED');
      } else {
        download(url, name);
        this.ui.toast('截图已保存', 'ok');
        Log.event('shot', 'downloaded');
      }
    } catch (e) {
      Log.line('E', 'shot', String(e && e.stack ? e.stack : e));
      this.ui.toast('截图失败', 'warn');
    }
  }
  exportPlan() {
    const json = this.store.exportJSON();
    const name = `house3d-plan-${new Date().toISOString().slice(0, 10)}.json`;
    if (window.AndroidHost && window.AndroidHost.exportJson) {
      const ok = window.AndroidHost.exportJson(json, name);
      this.ui.toast(ok ? '已导出到 Download/House3D' : '导出失败', ok ? 'ok' : 'warn');
      Log.event('export', ok ? name : 'FAILED');
    } else {
      download(URL.createObjectURL(new Blob([json], { type: 'application/json' })), name);
      this.ui.toast('户型文件已导出', 'ok');
      Log.event('export', 'downloaded');
    }
  }
  exportLog() {
    Log.flush(true);
    const text = Log.dumpText();
    const name = `house3d-log-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.json`;
    if (window.AndroidHost && window.AndroidHost.exportJson) {
      const ok = window.AndroidHost.exportJson(text, name);
      this.ui.toast(ok ? '日志已导出到 Download/House3D' : '导出失败', ok ? 'ok' : 'warn');
      Log.event('exportlog', ok ? name : 'FAILED');
    } else {
      download(URL.createObjectURL(new Blob([text], { type: 'text/plain' })), name.replace('.json', '.txt'));
      this.ui.toast('日志已导出', 'ok');
    }
  }
  importPlan(text) {
    if (text === undefined) {
      if (window.AndroidHost && window.AndroidHost.importJson) {
        const ok = window.AndroidHost.importJson();
        Log.event('import', ok ? 'picker opened' : 'open FAILED');
        return;
      }
      this.ui.el.fileIn.click();
      return;
    }
    const ok = this.store.importJSON(text);
    this.ui.toast(ok ? '户型已导入' : '文件格式不对', ok ? 'ok' : 'warn');
    Log.event('import', ok ? 'applied' : 'BAD FILE');
    if (ok) this._fit(true);
  }
  resetPlan() {
    this.store.reset();
    this.state.selection = null;
    this.editor.reset();
    this._fit(false);
    this.ui.toast('已恢复默认户型', 'ok');
  }
  /** 参照实景照片：一键把地板 / 墙漆换成暖调轻奢样板间配色（可撤销） */
  applyPhotoStyle() {
    const ok = this.store.commit((p) => applyPhotoStyle(p), 'style');
    if (!ok) return;
    this.state.selection = null;
    this.editor.reset();
    this.ui.toast('已套用实景风格', 'ok');
    this.haptic('tap');
    Log.event('style', 'photo-warm');
  }
  /** 载入实景样板间（替换当前户型，可撤销） */
  loadPhotoDemo() {
    if (!this.store.replace(photoDemoPlan(), 'demo')) return;
    this.state.selection = null;
    this.editor.reset();
    this.engine.setWallMode('cut');
    this._fit(false);
    this.ui.toast('已载入实景样板间', 'ok');
    this.haptic('tap');
    Log.event('demo', 'photo-warm');
  }
}

function boot() {
  const bootEl = document.getElementById('boot');
  try {
    const app = new App();
    requestAnimationFrame(() => {
      bootEl.classList.add('hide');
      setTimeout(() => bootEl.remove(), 700);
      window.__READY = true;
    });
  } catch (e) {
    Log.line('E', 'boot', String(e && e.stack ? e.stack : e));
    Log.flush(true);
    console.error('[boot]', e && e.stack ? e.stack : String(e));
    bootEl.classList.add('error');
    bootEl.querySelector('.boot-msg').textContent = '启动失败：' + (e && e.message ? e.message : e);
  }
}
boot();
