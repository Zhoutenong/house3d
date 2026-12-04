// ui/ui.js —— 界面层：顶栏、工具栏、底部面板（目录/选项/选中属性）、菜单、提示、标签
import { CATEGORIES, itemsOfCat, itemById } from '../furniture.js';
import { FLOORS, WALL_PAINTS } from '../lib/materials.js';
import { DOOR_STYLES, WINDOW_STYLES } from '../editor/editor.js';
import { APP_VERSION } from '../lib/version.js';

const I = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const ICONS = {
  plumbob: `<svg viewBox="0 0 24 24"><path d="M12 1.8 19.4 9.6 12 22.2 4.6 9.6Z" fill="#35e0a1"/><path d="M12 1.8 12 22.2M4.6 9.6h14.8" stroke="#0b6b4b" stroke-width="0.9" fill="none"/><path d="M12 1.8 7.3 9.6 12 22.2Z" fill="#7ff5c8" opacity=".55"/></svg>`,
  undo: I('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  redo: I('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
  more: I('<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>'),
  select: I('<path d="M5 3l14 8-6.2 1.8L11 19z"/>'),
  wall: I('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 10h18M3 15h18M9 5v5M15 5v5M12 10v5M7 15v4M17 15v4"/>'),
  room: I('<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 12h8v8.5M11.5 3.5V8h9"/>'),
  door: I('<path d="M6 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17"/><path d="M3 21h18"/><circle cx="14" cy="12" r="1"/>'),
  window: I('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M12 4v16M4 12h16"/>'),
  floor: I('<path d="M2 12 12 7l10 5-10 5z"/><path d="M2 16l10 5 10-5"/>'),
  paint: I('<rect x="4" y="3" width="13" height="6" rx="1.5"/><path d="M17 6h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-7v3"/><rect x="10" y="15" width="4" height="6" rx="1"/>'),
  sofa: I('<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M2 12.5a2 2 0 0 1 2 2V16h16v-1.5a2 2 0 1 1 4 0V19H2z"/><path d="M6 19v2M18 19v2"/>'),
  bed: I('<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3H9v5"/><circle cx="6.5" cy="10.5" r="1.5"/>'),
  kitchen: I('<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18"/><path d="M17 3c-2 2-2 6 0 8v10"/>'),
  bath: I('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V5.5A2.5 2.5 0 0 1 11 5"/><path d="M7 19v2M17 19v2"/>'),
  plant: I('<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6Z"/><path d="M12 11c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5Z"/>'),
  lamp: I('<path d="M8 4h8l3 8H5z"/><path d="M12 12v8M8 20h8"/>'),
  rotl: I('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'),
  rotr: I('<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>'),
  trash: I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  copy: I('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  sunset: I('<path d="M17 17a5 5 0 0 0-10 0"/><path d="M2 17h20M6 21h12M12 4v4M4.9 9.9l1.4 1.4M19.1 9.9l-1.4 1.4"/>'),
  moon: I('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'),
  tag: I('<path d="M3 7v5l9 9 7-7-9-9H5a2 2 0 0 0-2 2Z"/><circle cx="7.5" cy="8.5" r="1.2"/>'),
  grid: I('<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>'),
  walls: I('<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'),
  camera: I('<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>'),
  download: I('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
  upload: I('<path d="M12 15V4M7 8l5-5 5 5M5 20h14"/>'),
  reset: I('<path d="M4 4v5h5"/><path d="M4.5 9A8 8 0 1 1 4 13"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  minus: I('<path d="M5 12h14"/>'),
  focus: I('<path d="M4 10V4h6M20 10V4h-6M4 14v6h6M20 14v6h-6"/><circle cx="12" cy="12" r="2"/>'),
  close: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  flip: I('<path d="M12 3v18M7 8l-4 4 4 4M17 8l4 4-4 4"/>'),
  sparkle: I('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
  info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
};

export const TOOLS = [
  { id: 'select', name: '选择', icon: 'select' },
  { id: 'wall', name: '墙体', icon: 'wall' },
  { id: 'room', name: '房间', icon: 'room' },
  { id: 'door', name: '门', icon: 'door' },
  { id: 'window', name: '窗', icon: 'window' },
  { id: 'floor', name: '地板', icon: 'floor' },
  { id: 'paint', name: '墙漆', icon: 'paint' },
  { id: 'catalog', name: '家具', icon: 'sofa' },
];
const HINTS = {
  select: '点选家具、门窗、墙或地板 · 空白处拖动平移',
  wall: '按住拖动画墙 · 拖端点可调整 · 点墙可选中',
  room: '按住拖出矩形，一键生成四面墙和地板',
  door: '选好样式，点在墙上放置',
  window: '选好样式，点在墙上放置',
  floor: '选好材质，点一个房间更换地板',
  paint: '选好颜色，点墙面刷漆',
  catalog: '选家具后点地面放置 · 也可把卡片拖进场景',
};
const HINT_VIEW = '单指拖动平移 · 双指缩放 · 双指扭转旋转 · 双击聚焦';
const WALL_MODES = [
  { id: 'cut', name: '剖切' },
  { id: 'full', name: '全高' },
  { id: 'half', name: '半高' },
  { id: 'none', name: '隐藏' },
];
const TIMES = [
  { id: 'day', name: '白天', icon: 'sun' },
  { id: 'dusk', name: '黄昏', icon: 'sunset' },
  { id: 'night', name: '夜晚', icon: 'moon' },
];
const OPENING_NAMES = { door: '单开门', double: '双开门', sliding: '推拉门', open: '门洞', window: '窗' };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const dims = (d) => `${+d.w.toFixed(2)}×${+d.d.toFixed(2)} m`;

export class UI {
  constructor(app) {
    this.app = app;
    this.root = document.getElementById('ui');
    this.labels = document.getElementById('labels');
    this.labelEls = new Map();
    this.collapsed = false;
    this._toastTimer = null;
    this._build();
    this._bind();
    this.refresh();
  }
  get state() {
    return this.app.state;
  }

  // ———————————————————————————— 构建 ————————————————————————————
  _build() {
    this.root.innerHTML = `
      <header class="topbar glass">
        <div class="brand">${ICONS.plumbob}<div class="brand-t"><b>筑家3D</b><i id="brandSub"></i></div></div>
        <div class="seg" id="seg">
          <button data-act="mode" data-v="view">观览</button>
          <button data-act="mode" data-v="build">建造</button>
        </div>
        <div class="spacer"></div>
        <button class="ibtn build-only" data-act="undo" id="bUndo" title="撤销">${ICONS.undo}</button>
        <button class="ibtn build-only" data-act="redo" id="bRedo" title="重做">${ICONS.redo}</button>
        <button class="ibtn" data-act="menu" title="菜单">${ICONS.more}</button>
      </header>

      <div class="viewbar glass" id="viewbar">
        <button class="vbtn wide" data-act="wallmode" id="bWall" title="墙体显示">${ICONS.walls}<span></span></button>
        <button class="vbtn" data-act="time" id="bTime" title="昼夜"></button>
        <button class="vbtn" data-act="labels" id="bLabels" title="房间标签">${ICONS.tag}</button>
        <button class="vbtn build-only" data-act="grid" id="bGrid" title="网格">${ICONS.grid}</button>
      </div>

      <div class="hint" id="hint"></div>
      <div class="toast" id="toast"></div>
      <div class="dim" id="dim"></div>

      <nav class="rail glass build-only" id="rail">
        ${TOOLS.map((t) => `<button class="tbtn" data-act="tool" data-v="${t.id}">${ICONS[t.icon]}<span>${t.name}</span></button>`).join('')}
      </nav>

      <div class="cambar glass" id="cambar">
        <button class="cbtn" data-act="cam" data-v="rl" title="左转">${ICONS.rotl}</button>
        <button class="cbtn" data-act="cam" data-v="rr" title="右转">${ICONS.rotr}</button>
        <button class="cbtn" data-act="cam" data-v="in" title="放大">${ICONS.plus}</button>
        <button class="cbtn" data-act="cam" data-v="out" title="缩小">${ICONS.minus}</button>
        <button class="cbtn" data-act="cam" data-v="fit" title="全景">${ICONS.focus}</button>
      </div>

      <section class="sheet glass build-only" id="sheet">
        <button class="handle" data-act="sheet-toggle" aria-label="展开或收起"><i></i></button>
        <div class="sheet-body" id="sheetBody"></div>
      </section>

      <div class="menu glass" id="menu" hidden></div>
      <div class="modal" id="modal" hidden><div class="modal-card glass" id="modalCard"></div></div>
      <input type="file" id="fileIn" accept=".json,application/json,text/plain" hidden>
    `;
    const $ = (id) => document.getElementById(id);
    this.el = {
      app: document.getElementById('app'),
      seg: $('seg'),
      brandSub: $('brandSub'),
      bUndo: $('bUndo'),
      bRedo: $('bRedo'),
      bWall: $('bWall'),
      bTime: $('bTime'),
      bLabels: $('bLabels'),
      bGrid: $('bGrid'),
      hint: $('hint'),
      toast: $('toast'),
      dim: $('dim'),
      rail: $('rail'),
      sheet: $('sheet'),
      sheetBody: $('sheetBody'),
      menu: $('menu'),
      modal: $('modal'),
      modalCard: $('modalCard'),
      fileIn: $('fileIn'),
    };
    this._renderCatalog();
    if (window.ResizeObserver) {
      new ResizeObserver(() => this._sheetHeight()).observe(this.el.sheet);
    }
  }

  _sheetHeight() {
    const h = this.state.mode === 'build' && !this.collapsed ? this.el.sheet.offsetHeight + 18 : 18;
    this.el.app.style.setProperty('--sheet-h', `${h}px`);
  }

  _renderCatalog() {
    const st = this.state;
    const items = itemsOfCat(st.cat);
    this.el.sheetBody.innerHTML = `
      <div class="tabs" id="catTabs">
        ${CATEGORIES.map((c) => `<button class="tab${c.id === st.cat ? ' on' : ''}" data-act="cat" data-v="${c.id}">${ICONS[c.icon]}<span>${c.name}</span></button>`).join('')}
      </div>
      <div class="cards" id="catCards">
        ${items
          .map(
            (d) => `<button class="card" data-item="${d.id}">
              <span class="thumb">${this.app.thumbs.get(d.id) ? `<img alt="" draggable="false" src="${this.app.thumbs.get(d.id)}">` : ''}</span>
              <b>${esc(d.name)}</b><i>${dims(d)}</i>
            </button>`
          )
          .join('')}
      </div>`;
  }

  // ———————————————————————————— 事件 ————————————————————————————
  _bind() {
    const root = this.root;
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-act]');
      if (!t || t.disabled) return;
      this._act(t.dataset.act, t.dataset, t, e);
    });
    root.addEventListener('input', (e) => {
      if (e.target.dataset.act === 'sel-rot') {
        const rot = +e.target.value;
        this.app.editor.previewRotation(rot);
        const out = this.el.sheetBody.querySelector('output');
        if (out) out.textContent = `${rot}°`;
      }
    });
    root.addEventListener('change', (e) => {
      if (e.target.dataset.act === 'sel-rot') this.app.editor.commitRotation();
      if (e.target.dataset.act === 'room-name') this.app.editor.renameRoom(this.state.selection.id, e.target.value);
    });
    // 目录卡片：点选 / 向上拖入场景
    let down = null;
    root.addEventListener('pointerdown', (e) => {
      const card = e.target.closest('.card[data-item]');
      if (!card) return;
      down = { id: card.dataset.item, x: e.clientX, y: e.clientY, pid: e.pointerId, started: false, moved: false };
    });
    window.addEventListener('pointermove', (e) => {
      if (!down || e.pointerId !== down.pid) return;
      const dx = e.clientX - down.x;
      const dy = e.clientY - down.y;
      if (!down.started && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.2) {
        down.started = true;
        this.app.editor.beginCardDrag(down.id, e);
      } else if (Math.hypot(dx, dy) > 8) down.moved = true;
    });
    window.addEventListener('pointerup', (e) => {
      if (!down || e.pointerId !== down.pid) return;
      const d = down;
      down = null;
      if (!d.started && !d.moved) this._act('item', { v: d.id }, null, e);
    });
    window.addEventListener('pointercancel', () => {
      down = null;
    });
    this.el.fileIn.addEventListener('change', () => {
      const f = this.el.fileIn.files && this.el.fileIn.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => this.app.importPlan(String(r.result));
      r.readAsText(f);
      this.el.fileIn.value = '';
    });
    this.el.modal.addEventListener('click', (e) => {
      if (e.target === this.el.modal) this.closeModal();
    });
    document.addEventListener('pointerdown', (e) => {
      if (!this.menuOpen) return;
      if (this.el.menu.contains(e.target) || (e.target.closest && e.target.closest('[data-act="menu"]'))) return;
      this._toggleMenu(false);
    });
    // 阻止界面层把触摸事件透给画布
    for (const ev of ['pointerdown', 'wheel', 'touchstart']) {
      root.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });
    }
  }

  _act(act, d, node, e) {
    const app = this.app;
    const st = this.state;
    const ed = app.editor;
    switch (act) {
      case 'mode':
        app.setMode(d.v);
        break;
      case 'tool':
        app.setTool(d.v);
        break;
      case 'undo':
        app.undo();
        break;
      case 'redo':
        app.redo();
        break;
      case 'menu':
        this._toggleMenu();
        break;
      case 'menu-close':
        this._toggleMenu(false);
        break;
      case 'wallmode': {
        const i = WALL_MODES.findIndex((m) => m.id === app.store.view.wallMode);
        app.setView({ wallMode: WALL_MODES[(i + 1) % WALL_MODES.length].id });
        break;
      }
      case 'time': {
        const i = TIMES.findIndex((m) => m.id === app.store.view.time);
        const nx = TIMES[(i + 1) % TIMES.length];
        app.setView({ time: nx.id });
        this.toast(nx.name);
        break;
      }
      case 'labels':
        app.setView({ labels: !app.store.view.labels });
        break;
      case 'grid':
        app.setView({ grid: !app.store.view.grid });
        break;
      case 'cam':
        app.cameraAction(d.v);
        break;
      case 'sheet-toggle':
        this.collapsed = !this.collapsed;
        this.el.sheet.classList.toggle('collapsed', this.collapsed);
        this._sheetHeight();
        break;
      case 'cat':
        st.cat = d.v;
        this._renderCatalog();
        this._syncCards();
        break;
      case 'item':
        st.itemId = d.v;
        if (st.tool !== 'catalog') app.setTool('catalog');
        ed._setGhost(st.itemId);
        this.refresh();
        app.haptic('select');
        break;
      case 'door-style':
        st.door = d.v;
        this.refresh();
        break;
      case 'window-style':
        st.window = d.v;
        this.refresh();
        break;
      case 'floor-pick':
        st.floor = d.v;
        this.refresh();
        break;
      case 'paint-pick':
        st.paint = d.v;
        this.refresh();
        break;
      case 'wall-t':
        st.wallT = +d.v;
        this.refresh();
        break;
      case 'paint-both':
        st.paintBoth = d.v === '1';
        this.refresh();
        break;
      case 'sel-rot-l':
        ed.rotateSelected(-90);
        break;
      case 'sel-rot-r':
        ed.rotateSelected(90);
        break;
      case 'sel-dup':
        ed.duplicateSelected();
        break;
      case 'sel-del':
        ed.deleteSelected();
        break;
      case 'sel-color':
        ed.setItemColor(d.v);
        break;
      case 'sel-wall-paint':
        ed.setWallPaint(d.side, d.v);
        break;
      case 'sel-flip-swing':
        ed.flipOpening('swing');
        break;
      case 'sel-flip-hinge':
        ed.flipOpening('hinge');
        break;
      case 'sel-room-floor':
        ed.setRoomFloor(st.selection.id, d.v);
        break;
      case 'quality':
        app.setView({ quality: d.v });
        this._renderMenu();
        break;
      case 'style-photo':
        this._toggleMenu(false);
        app.applyPhotoStyle();
        break;
      case 'demo-photo':
        this._toggleMenu(false);
        this.confirm('载入实景样板间？', '会用示例户型替换当前方案（可以撤销）。', '载入', () => app.loadPhotoDemo());
        break;
      case 'shot':
        this._toggleMenu(false);
        app.screenshot();
        break;
      case 'export':
        this._toggleMenu(false);
        app.exportPlan();
        break;
      case 'import':
        this._toggleMenu(false);
        app.importPlan();
        break;
      case 'exportlog':
        this._toggleMenu(false);
        app.exportLog();
        break;
      case 'reset':
        this._toggleMenu(false);
        this.confirm('恢复默认户型？', '你当前的改动会被替换（可以撤销）。', '恢复', () => app.resetPlan());
        break;
      case 'modal-ok':
        if (this._modalOk) this._modalOk();
        this.closeModal();
        break;
      case 'modal-cancel':
        this.closeModal();
        break;
      default:
        break;
    }
  }

  // ———————————————————————————— 刷新 ————————————————————————————
  refresh() {
    const app = this.app;
    const st = this.state;
    const view = app.store.view;
    const build = st.mode === 'build';
    this.el.app.classList.toggle('mode-build', build);
    this.el.app.classList.toggle('mode-view', !build);
    this.el.app.classList.toggle('night', view.time === 'night');
    this.el.app.classList.toggle('dusk', view.time === 'dusk');
    for (const b of this.el.seg.children) b.classList.toggle('on', b.dataset.v === st.mode);
    this.el.bUndo.disabled = !app.store.canUndo;
    this.el.bRedo.disabled = !app.store.canRedo;
    this.el.brandSub.textContent = `${app.store.plan.meta.name || '我的家'} · 套内约 ${Math.round(app.engine.rooms.totalArea())}㎡`;
    const wm = WALL_MODES.find((m) => m.id === view.wallMode) || WALL_MODES[0];
    this.el.bWall.querySelector('span').textContent = wm.name;
    const tm = TIMES.find((m) => m.id === view.time) || TIMES[0];
    this.el.bTime.innerHTML = ICONS[tm.icon];
    this.el.bTime.title = tm.name;
    this.el.bLabels.classList.toggle('on', view.labels);
    this.el.bGrid.classList.toggle('on', view.grid);
    for (const b of this.el.rail.children) b.classList.toggle('on', b.dataset.v === st.tool);
    this.el.hint.textContent = build ? HINTS[st.tool] || '' : HINT_VIEW;

    if (st.tool === 'catalog') {
      if (!this.el.sheetBody.querySelector('#catCards')) this._renderCatalog();
      this._syncCards();
    } else {
      const html = this._sheetHTML();
      if (html !== this._lastSheet) {
        this._lastSheet = html;
        this.el.sheetBody.innerHTML = html;
      }
    }
    this._sheetHeight();
  }

  _syncCards() {
    const st = this.state;
    for (const c of this.el.sheetBody.querySelectorAll('.card')) {
      const id = c.dataset.item;
      c.classList.toggle('on', id === st.itemId);
      const box = c.querySelector('.thumb');
      let img = box.querySelector('img');
      const src = this.app.thumbs.get(id);
      if (src) {
        if (!img) {
          img = document.createElement('img');
          img.alt = '';
          img.draggable = false;
          box.appendChild(img);
        }
        if (img.getAttribute('src') !== src) img.setAttribute('src', src);
      } else if (img) img.remove();
    }
    for (const t of this.el.sheetBody.querySelectorAll('.tab')) t.classList.toggle('on', t.dataset.v === st.cat);
  }
  /** 缩略图生成后回调 */
  thumbReady() {
    if (this.state.tool === 'catalog') this._syncCards();
  }

  _sheetHTML() {
    const st = this.state;
    const tool = st.tool;
    if (tool === 'select') return this._selHTML() || this._tipHTML('点选场景里的家具、门窗、墙体或地板');
    if (tool === 'wall') {
      return `<div class="row"><span class="row-t">墙厚</span>
        <div class="chips">
          <button class="chip${st.wallT === 0.12 ? ' on' : ''}" data-act="wall-t" data-v="0.12">120 mm</button>
          <button class="chip${st.wallT === 0.24 ? ' on' : ''}" data-act="wall-t" data-v="0.24">240 mm</button>
        </div></div>
        <div class="row"><span class="row-t">新墙颜色</span>${this._swatches(WALL_PAINTS, st.paint, 'paint-pick')}</div>`;
    }
    if (tool === 'room') {
      return `<div class="row"><span class="row-t">新房间地板</span>${this._swatches(Object.entries(FLOORS).map(([id, f]) => ({ id, name: f.name, color: f.swatch })), st.floor, 'floor-pick', true)}</div>`;
    }
    if (tool === 'door' || tool === 'window') {
      const list = tool === 'door' ? DOOR_STYLES : WINDOW_STYLES;
      const cur = tool === 'door' ? st.door : st.window;
      return `<div class="styles">
        ${list
          .map(
            (s) => `<button class="style${s.key === cur ? ' on' : ''}" data-act="${tool}-style" data-v="${s.key}">
              <span class="sicon">${ICONS[tool]}</span><b>${s.name}</b><i>${s.w} × ${s.h} m</i></button>`
          )
          .join('')}
      </div>`;
    }
    if (tool === 'floor') {
      return `<div class="row"><span class="row-t">地板材质</span>${this._swatches(Object.entries(FLOORS).map(([id, f]) => ({ id, name: f.name, color: f.swatch })), st.floor, 'floor-pick', true)}</div>`;
    }
    if (tool === 'paint') {
      return `<div class="row"><span class="row-t">墙漆颜色</span>${this._swatches(WALL_PAINTS, st.paint, 'paint-pick')}</div>
        <div class="row"><span class="row-t">刷法</span><div class="chips">
          <button class="chip${!st.paintBoth ? ' on' : ''}" data-act="paint-both" data-v="0">只刷点中的那一面</button>
          <button class="chip${st.paintBoth ? ' on' : ''}" data-act="paint-both" data-v="1">整面墙</button>
        </div></div>`;
    }
    return '';
  }

  _swatches(list, cur, act, square = false) {
    return `<div class="swatches${square ? ' sq' : ''}">${list
      .map((p) => `<button class="sw${p.id === cur ? ' on' : ''}" data-act="${act}" data-v="${p.id}" title="${esc(p.name)}" style="--c:${p.color}"><i></i></button>`)
      .join('')}</div>`;
  }
  _tipHTML(text) {
    return `<div class="tip"><span>${ICONS.info}</span>${esc(text)}</div>`;
  }

  _selHTML() {
    const st = this.state;
    const s = st.selection;
    const plan = this.app.store.plan;
    if (!s) return '';
    if (s.type === 'item') {
      const it = plan.items.find((i) => i.id === s.id);
      const def = it && itemById(it.type);
      if (!def) return '';
      const colors = def.colors && def.colors.length > 1 ? def.colors : null;
      const src = this.app.thumbs.get(def.id);
      return `
        <div class="sel-head">
          <span class="sel-thumb">${src ? `<img alt="" src="${src}">` : ''}</span>
          <div class="sel-title"><b>${esc(def.name)}</b><i>${dims(def)} · 高 ${+def.h.toFixed(2)} m</i></div>
          <button class="ibtn sm" data-act="sel-dup" title="复制">${ICONS.copy}</button>
          <button class="ibtn sm danger" data-act="sel-del" title="删除">${ICONS.trash}</button>
        </div>
        ${colors ? `<div class="row"><span class="row-t">颜色</span><div class="swatches">${colors.map((c) => `<button class="sw${c === (it.color || colors[0]) ? ' on' : ''}" data-act="sel-color" data-v="${c}" style="--c:${c}"><i></i></button>`).join('')}</div></div>` : ''}
        <div class="row">
          <span class="row-t">朝向</span>
          <button class="ibtn sm" data-act="sel-rot-l" title="左转 90°">${ICONS.rotl}</button>
          <input class="slider" type="range" min="-180" max="180" step="5" value="${Math.round(it.rot || 0)}" data-act="sel-rot">
          <output>${Math.round(it.rot || 0)}°</output>
          <button class="ibtn sm" data-act="sel-rot-r" title="右转 90°">${ICONS.rotr}</button>
        </div>`;
    }
    if (s.type === 'wall') {
      const w = plan.walls.find((i) => i.id === s.id);
      if (!w) return '';
      const len = Math.hypot(w.x2 - w.x1, w.z2 - w.z1);
      return `
        <div class="sel-head">
          <span class="sel-thumb ico">${ICONS.wall}</span>
          <div class="sel-title"><b>墙体</b><i>长 ${len.toFixed(2)} m · 厚 ${Math.round(w.t * 1000)} mm</i></div>
          <button class="ibtn sm danger" data-act="sel-del" title="删除">${ICONS.trash}</button>
        </div>
        <div class="row"><span class="row-t">A 面</span>${this._swatches(WALL_PAINTS, w.ca, 'sel-wall-paint', false).replace(/data-act="sel-wall-paint"/g, 'data-act="sel-wall-paint" data-side="a"')}</div>
        <div class="row"><span class="row-t">B 面</span>${this._swatches(WALL_PAINTS, w.cb, 'sel-wall-paint', false).replace(/data-act="sel-wall-paint"/g, 'data-act="sel-wall-paint" data-side="b"')}</div>`;
    }
    if (s.type === 'opening') {
      const o = plan.openings.find((i) => i.id === s.id);
      if (!o) return '';
      const isDoor = o.kind !== 'window';
      return `
        <div class="sel-head">
          <span class="sel-thumb ico">${ICONS[isDoor ? 'door' : 'window']}</span>
          <div class="sel-title"><b>${OPENING_NAMES[o.kind] || '洞口'}</b><i>宽 ${o.w} m · 高 ${o.h} m</i></div>
          <button class="ibtn sm danger" data-act="sel-del" title="删除">${ICONS.trash}</button>
        </div>
        ${
          isDoor && o.kind !== 'sliding'
            ? `<div class="row"><span class="row-t">开向</span><div class="chips">
                <button class="chip" data-act="sel-flip-swing">${ICONS.flip}内外翻转</button>
                ${o.kind === 'door' ? `<button class="chip" data-act="sel-flip-hinge">${ICONS.flip}左右换边</button>` : ''}
              </div></div>`
            : ''
        }
        <div class="tip"><span>${ICONS.info}</span>拖动它可以沿墙移动</div>`;
    }
    if (s.type === 'room') {
      const r = plan.rooms.find((i) => i.id === s.id);
      if (!r) return '';
      const area = this.app.engine.rooms.entries.get(r.id)?.area ?? 0;
      return `
        <div class="sel-head">
          <span class="sel-thumb ico">${ICONS.room}</span>
          <div class="sel-title"><input class="name" data-act="room-name" value="${esc(r.name)}" maxlength="12" aria-label="房间名"><i>约 ${area.toFixed(1)}㎡</i></div>
          <button class="ibtn sm danger" data-act="sel-del" title="删除地板">${ICONS.trash}</button>
        </div>
        <div class="row"><span class="row-t">地板</span>${this._swatches(Object.entries(FLOORS).map(([id, f]) => ({ id, name: f.name, color: f.swatch })), r.floor, 'sel-room-floor', true)}</div>`;
    }
    return '';
  }

  onSelect() {
    this.refresh();
  }

  // ———————————————————————————— 提示 ————————————————————————————
  toast(msg, kind = 'info') {
    const t = this.el.toast;
    t.textContent = msg;
    t.className = `toast show ${kind}`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
  }
  dim(text, x, y) {
    const d = this.el.dim;
    if (!text) {
      d.classList.remove('show');
      return;
    }
    d.textContent = text;
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    d.classList.add('show');
  }
  confirm(title, text, okLabel, onOk) {
    this._modalOk = onOk;
    this.el.modalCard.innerHTML = `<h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="modal-actions"><button class="btn" data-act="modal-cancel">取消</button><button class="btn primary" data-act="modal-ok">${esc(okLabel)}</button></div>`;
    this.el.modal.hidden = false;
  }
  closeModal() {
    this.el.modal.hidden = true;
    this._modalOk = null;
  }
  get modalOpen() {
    return !this.el.modal.hidden;
  }

  _toggleMenu(show) {
    const m = this.el.menu;
    const open = show === undefined ? m.hidden : show;
    if (open) {
      this._renderMenu();
      m.hidden = false;
    } else m.hidden = true;
  }
  get menuOpen() {
    return !this.el.menu.hidden;
  }
  _renderMenu() {
    const q = this.app.store.view.quality;
    const seg = (v, label) => `<button class="${q === v ? 'on' : ''}" data-act="quality" data-v="${v}">${label}</button>`;
    this.el.menu.innerHTML = `
      <div class="menu-head"><b>设置</b><button class="ibtn sm" data-act="menu-close">${ICONS.close}</button></div>
      <div class="menu-row"><span>画质</span><div class="seg sm">${seg('auto', '自动')}${seg('high', '高')}${seg('mid', '中')}${seg('low', '低')}</div></div>
      <button class="menu-item" data-act="style-photo">${ICONS.paint}<span>套用实景风格（暖调轻奢）</span></button>
      <button class="menu-item" data-act="demo-photo">${ICONS.walls}<span>载入实景样板间（示例）</span></button>
      <button class="menu-item" data-act="shot">${ICONS.camera}<span>截图保存</span></button>
      <button class="menu-item" data-act="export">${ICONS.download}<span>导出户型</span></button>
      <button class="menu-item" data-act="import">${ICONS.upload}<span>导入户型</span></button>
      <button class="menu-item" data-act="exportlog">${ICONS.info}<span>导出运行日志</span></button>
      <button class="menu-item danger" data-act="reset">${ICONS.reset}<span>恢复默认户型</span></button>
      <div class="menu-foot">筑家3D v${APP_VERSION} · three.js r180</div>`;
  }

  // ———————————————————————————— 房间标签 ————————————————————————————
  updateLabels() {
    const show = this.app.store.view.labels;
    const rooms = this.app.engine.rooms;
    const seen = new Set();
    if (show) {
      for (const [id, e] of rooms.entries) {
        seen.add(id);
        let el = this.labelEls.get(id);
        if (!el) {
          el = document.createElement('div');
          el.className = 'rlabel';
          el.dataset.room = id;
          el.innerHTML = '<b></b><span></span>';
          this.labels.appendChild(el);
          this.labelEls.set(id, el);
        }
        const txt = `${e.area.toFixed(1)}㎡`;
        if (el._name !== e.room.name) {
          el.firstChild.textContent = e.room.name;
          el._name = e.room.name;
        }
        if (el._area !== txt) {
          el.lastChild.textContent = txt;
          el._area = txt;
        }
        const p = this.app.engine.project(e.center[0], 0.05, e.center[1]);
        const vis = !p.behind && p.x > -60 && p.y > -30 && p.x < window.innerWidth + 60 && p.y < window.innerHeight + 30;
        el.style.display = vis ? '' : 'none';
        if (vis) el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) translate(-50%,-50%)`;
      }
    }
    for (const [id, el] of this.labelEls) {
      if (!seen.has(id)) {
        el.remove();
        this.labelEls.delete(id);
      }
    }
  }
}
