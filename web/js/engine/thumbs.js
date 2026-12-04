// engine/thumbs.js —— 用主渲染器为家具目录生成缩略图（保证与场景中外观一致）
import * as THREE from '../lib/three.js';
import { buildItem, CATALOG } from '../furniture.js';

const SIZE = 192;

function bgTexture() {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, '#f4f7fa');
  gr.addColorStop(0.62, '#e9eef3');
  gr.addColorStop(1, '#d5dde5');
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Thumbs {
  constructor(engine) {
    this.engine = engine;
    this.cache = new Map();
    this.onThumb = null;
    this.queue = [];
    this.scene = null;
  }

  _ensure() {
    if (this.scene) return;
    const s = new THREE.Scene();
    s.background = bgTexture();
    s.environment = this.engine.scene.environment;
    s.environmentIntensity = 0.55;
    s.add(new THREE.HemisphereLight('#eef3ff', '#c9bca6', 1.15));
    const sun = new THREE.DirectionalLight('#fff2dc', 2.5);
    sun.position.set(-3, 6, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(512, 512);
    sun.shadow.camera.left = -3;
    sun.shadow.camera.right = 3;
    sun.shadow.camera.top = 3;
    sun.shadow.camera.bottom = -3;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 20;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    sun.shadow.radius = 4;
    s.add(sun);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.2 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    s.add(ground);
    this.scene = s;
    this.cam = new THREE.PerspectiveCamera(26, 1, 0.05, 100);
  }

  _render(def) {
    this._ensure();
    const model = buildItem(def.id, {});
    this.scene.add(model);
    const box = new THREE.Box3().setFromObject(model);
    const c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const radius = Math.max(0.05, size.length() / 2);
    const az = (32 * Math.PI) / 180;
    const el = (27 * Math.PI) / 180;
    const dist = (radius / Math.sin((this.cam.fov * Math.PI) / 360)) * 1.04;
    this.cam.position.set(c.x + Math.sin(az) * Math.cos(el) * dist, c.y + Math.sin(el) * dist, c.z + Math.cos(az) * Math.cos(el) * dist);
    this.cam.lookAt(c);
    this.cam.updateMatrixWorld();
    const r = this.engine.renderer;
    r.render(this.scene, this.cam);
    const out = document.createElement('canvas');
    out.width = out.height = SIZE;
    out.getContext('2d').drawImage(r.domElement, 0, 0, SIZE, SIZE);
    this.scene.remove(model);
    model.traverse((o) => o.geometry && o.geometry.dispose());
    let url;
    try {
      url = out.toDataURL('image/webp', 0.92);
    } catch (e) {
      url = out.toDataURL('image/png');
    }
    return url;
  }

  /** 分批生成，避免卡住界面 */
  start(ids = null) {
    this.queue = (ids || CATALOG.map((d) => d.id)).filter((id) => !this.cache.has(id));
    const pump = () => {
      if (!this.queue.length) {
        this.engine.resize();
        return;
      }
      const r = this.engine.renderer;
      r.setPixelRatio(1);
      r.setSize(SIZE, SIZE, false);
      const n = Math.min(5, this.queue.length);
      for (let i = 0; i < n; i++) {
        const id = this.queue.shift();
        const def = CATALOG.find((d) => d.id === id);
        if (!def) continue;
        try {
          const url = this._render(def);
          this.cache.set(def.id, url);
          if (this.onThumb) this.onThumb(def.id, url);
        } catch (e) {
          console.warn('缩略图失败', def.id, e);
        }
      }
      this.engine.resize();
      requestAnimationFrame(pump);
    };
    requestAnimationFrame(pump);
  }
  get(id) {
    return this.cache.get(id) || null;
  }
}
