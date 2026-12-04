// engine/engine.js —— 渲染引擎：渲染器、天空、昼夜光照、后处理、拾取、截图
import * as THREE from '../lib/three.js';
import { RoomEnvironment, EffectComposer, RenderPass, GTAOPass, OutputPass } from '../lib/three.js';
import { WallSystem } from './walls.js';
import { RoomSystem } from './rooms.js';
import { ItemSystem } from './items.js';
import { Ground } from './ground.js';
import { CameraRig } from './camera.js';
import { planBounds } from '../plan.js';

const C = (hex) => new THREE.Color(hex);
const V = (x, y, z) => new THREE.Vector3(x, y, z).normalize();

/** 昼夜预设 */
const TIME = {
  day: {
    skyTop: C('#4f8fdc'),
    skyMid: C('#b6d6f4'),
    skyBot: C('#e8f1f5'),
    sunColor: C('#fff0d8'),
    sunI: 2.7,
    sunDir: V(0.5, 0.8, 0.42),
    hemiSky: C('#cfe0ff'),
    hemiGround: C('#b7a78d'),
    hemiI: 0.62,
    env: 0.34,
    lamp: 0,
    glow: 0.3,
    exposure: 1.0,
    stars: 0,
  },
  dusk: {
    skyTop: C('#35478a'),
    skyMid: C('#f2a274'),
    skyBot: C('#f8d9b2'),
    sunColor: C('#ffa765'),
    sunI: 2.2,
    sunDir: V(-0.88, 0.26, 0.34),
    hemiSky: C('#8a9ad2'),
    hemiGround: C('#6d5a48'),
    hemiI: 0.5,
    env: 0.26,
    lamp: 0.8,
    glow: 1.1,
    exposure: 1.0,
    stars: 0.3,
  },
  night: {
    skyTop: C('#070c20'),
    skyMid: C('#18264a'),
    skyBot: C('#24335a'),
    sunColor: C('#9db9ff'),
    sunI: 0.5,
    sunDir: V(0.38, 0.82, 0.42),
    hemiSky: C('#3a4d7c'),
    hemiGround: C('#17181f'),
    hemiI: 0.45,
    env: 0.12,
    lamp: 1,
    glow: 1.45,
    exposure: 1.0,
    stars: 1,
  },
};

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p;
}`;
const SKY_FRAG = /* glsl */ `
uniform vec3 top; uniform vec3 mid; uniform vec3 bottom;
uniform vec3 sunDir; uniform vec3 sunColor; uniform float stars;
varying vec3 vDir;
float hash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 c = mix(mid, top, smoothstep(0.0, 0.7, h));
  c = mix(c, bottom, smoothstep(0.02, -0.3, h));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  c += sunColor * (pow(s, 220.0) * 1.4 + pow(s, 10.0) * 0.16);
  if (stars > 0.01) {
    vec3 g = floor(d * 140.0);
    float r = hash(g);
    float st = step(0.9972, r) * smoothstep(0.02, 0.35, h);
    c += vec3(0.85, 0.9, 1.0) * st * stars * (0.5 + 0.5 * hash(g + 3.1));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const QUALITY = {
  high: { dpr: 2, shadow: 4096, post: true },
  mid: { dpr: 1.5, shadow: 2048, post: false },
  low: { dpr: 1, shadow: 1024, post: false },
};

export class Engine {
  constructor(container) {
    this.container = container;
    const canvas = document.createElement('canvas');
    canvas.className = 'scene';
    container.appendChild(canvas);
    this.canvas = canvas;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.localClippingEnabled = true;
    this.renderer = renderer;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.5, 700);
    this.rig = new CameraRig(this.camera);

    // 天空
    this.skyUniforms = {
      top: { value: C('#4f8fdc') },
      mid: { value: C('#b6d6f4') },
      bottom: { value: C('#e8f1f5') },
      sunDir: { value: V(0.5, 0.8, 0.42) },
      sunColor: { value: C('#fff0d8') },
      stars: { value: 0 },
    };
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(400, 32, 16),
      new THREE.ShaderMaterial({ uniforms: this.skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false })
    );
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);

    // 环境反射
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    this.scene.environmentIntensity = 0.5;

    // 灯光
    this.hemi = new THREE.HemisphereLight('#e3edff', '#b9a98e', 0.95);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff0d8', 3);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.035;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    this.lampGroup = new THREE.Group();
    this.scene.add(this.lampGroup);

    // 子系统
    this.ground = new Ground();
    this.rooms = new RoomSystem();
    this.walls = new WallSystem();
    this.items = new ItemSystem();
    this.overlay = new THREE.Group();
    this.overlay.name = 'overlay';
    this.scene.add(this.ground.group, this.rooms.group, this.walls.group, this.items.group, this.overlay);

    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this._ndc = new THREE.Vector2();
    this._v = new THREE.Vector3();

    this.time = this._cloneTime(TIME.day);
    this.timeGoal = 'day';
    this.timeFrom = null;
    this.timeK = 1;
    this.quality = 'mid';
    this.composer = null;
    this.dirty = 6;
    this._camKey = '';
    this.frameCbs = new Set();
    this.bounds = { x0: 0, z0: 0, x1: 10, z1: 10, w: 10, d: 10, cx: 5, cz: 5 };
    this._slow = 0;
    this._fast = 0;
    this.autoQuality = true;
    this.stats = { fps: 60, ms: 16 };

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    this.setQuality('mid');
  }

  _cloneTime(t) {
    return {
      skyTop: t.skyTop.clone(),
      skyMid: t.skyMid.clone(),
      skyBot: t.skyBot.clone(),
      sunColor: t.sunColor.clone(),
      sunI: t.sunI,
      sunDir: t.sunDir.clone(),
      hemiSky: t.hemiSky.clone(),
      hemiGround: t.hemiGround.clone(),
      hemiI: t.hemiI,
      env: t.env,
      lamp: t.lamp,
      glow: t.glow,
      exposure: t.exposure,
      stars: t.stars,
    };
  }

  // ———————————————————— 数据 ————————————————————
  setPlan(plan) {
    this.plan = plan;
    this.bounds = planBounds(plan);
    this.rooms.setPlan(plan);
    this.walls.setPlan(plan);
    this.items.setPlan(plan);
    this.ground.setLot(this.bounds);
    this._fitSun();
    this._rebuildLamps();
    this.invalidate();
  }
  _fitSun() {
    const b = this.bounds;
    const R = Math.hypot(b.w, b.d) / 2 + 4;
    const cam = this.sun.shadow.camera;
    cam.left = -R;
    cam.right = R;
    cam.top = R;
    cam.bottom = -R;
    cam.near = 1;
    cam.far = 160;
    cam.updateProjectionMatrix();
    this.sun.target.position.set(b.cx, 0, b.cz);
    this._applyTime();
  }
  _rebuildLamps() {
    for (const l of this.lampGroup.children) l.dispose && l.dispose();
    this.lampGroup.clear();
    this.glowMats = new Set();
    this.items.group.traverse((o) => {
      if (o.isMesh) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) if (m.userData && m.userData.glow) this.glowMats.add(m);
      }
    });
    let n = 0;
    for (const e of this.items.entries.values()) {
      const def = e.def;
      if (!def || !def.lamp || n >= 8) continue;
      const L = new THREE.PointLight(def.lamp.color || '#ffd9a0', 0, (def.lamp.distance || 5) * 0.9, 1.9);
      L.position.set(e.data.x, (e.data.y || 0) + (def.lamp.height || 1.2), e.data.z);
      L.userData.base = def.lamp.intensity || 1;
      this.lampGroup.add(L);
      n++;
    }
    this._applyLamps();
  }
  _applyLamps() {
    const t = this.time;
    for (const L of this.lampGroup.children) L.intensity = L.userData.base * 21 * t.lamp;
    if (this.glowMats) for (const m of this.glowMats) m.emissiveIntensity = (m.userData.base || 1) * t.glow;
  }
  /** 家具移动后同步灯位 */
  syncLamp() {
    this._rebuildLamps();
  }

  // ———————————————————— 视图 ————————————————————
  setWallMode(mode) {
    this.walls.setMode(mode);
    this.invalidate();
  }
  setTime(name, instant = false) {
    if (!TIME[name]) return;
    this.timeGoal = name;
    this.timeFrom = this._cloneTime(this.time);
    this.timeK = instant ? 1 : 0;
    if (instant) {
      this.time = this._cloneTime(TIME[name]);
      this._applyTime();
    }
    this.invalidate();
  }
  _updateTime(dt) {
    if (this.timeK >= 1) return false;
    this.timeK = Math.min(1, this.timeK + dt * 1.6);
    const k = 1 - Math.pow(1 - this.timeK, 3);
    const a = this.timeFrom;
    const b = TIME[this.timeGoal];
    const t = this.time;
    for (const key of ['skyTop', 'skyMid', 'skyBot', 'sunColor', 'hemiSky', 'hemiGround']) t[key].copy(a[key]).lerp(b[key], k);
    t.sunDir.copy(a.sunDir).lerp(b.sunDir, k).normalize();
    for (const key of ['sunI', 'hemiI', 'env', 'lamp', 'glow', 'exposure', 'stars']) t[key] = a[key] + (b[key] - a[key]) * k;
    this._applyTime();
    return true;
  }
  _applyTime() {
    const t = this.time;
    const u = this.skyUniforms;
    u.top.value.copy(t.skyTop);
    u.mid.value.copy(t.skyMid);
    u.bottom.value.copy(t.skyBot);
    u.sunDir.value.copy(t.sunDir);
    u.sunColor.value.copy(t.sunColor);
    u.stars.value = t.stars;
    this.hemi.color.copy(t.hemiSky);
    this.hemi.groundColor.copy(t.hemiGround);
    this.hemi.intensity = t.hemiI;
    this.sun.color.copy(t.sunColor);
    this.sun.intensity = t.sunI;
    const b = this.bounds;
    this.sun.position.set(b.cx + t.sunDir.x * 80, t.sunDir.y * 80, b.cz + t.sunDir.z * 80);
    this.sun.target.updateMatrixWorld();
    this.scene.environmentIntensity = t.env;
    this.renderer.toneMappingExposure = t.exposure;
    this._applyLamps();
  }

  setQuality(level) {
    const q = QUALITY[level] || QUALITY.mid;
    this.quality = level;
    const dpr = Math.min(window.devicePixelRatio || 1, q.dpr);
    this.renderer.setPixelRatio(dpr);
    if (this.sun.shadow.mapSize.x !== q.shadow) {
      this.sun.shadow.mapSize.set(q.shadow, q.shadow);
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        this.sun.shadow.map = null;
      }
    }
    if (q.post && !this.composer) this._buildComposer();
    this.usePost = q.post;
    this.resize();
  }
  _buildComposer() {
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { samples: 4, type: THREE.HalfFloatType });
    const composer = new EffectComposer(this.renderer, rt);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const gtao = new GTAOPass(this.scene, this.camera, size.x, size.y);
    gtao.updateGtaoMaterial({ radius: 0.32, distanceExponent: 1.5, thickness: 1, scale: 1.1, samples: 12, distanceFallOff: 1, screenSpaceRadius: false });
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 12 });
    gtao.blendIntensity = 0.85;
    // 叠加层（选中框、预览、网格）不参与 AO 的法线/深度通道
    const ov = gtao._overrideVisibility.bind(gtao);
    const rs = gtao._restoreVisibility.bind(gtao);
    gtao._overrideVisibility = () => {
      ov();
      this.overlay.visible = false;
      this.ground.grid.visible = false;
    };
    gtao._restoreVisibility = () => {
      rs();
      this.overlay.visible = true;
      this.ground.grid.visible = this.gridOn;
    };
    composer.addPass(gtao);
    composer.addPass(new OutputPass());
    this.composer = composer;
    this.gtao = gtao;
  }
  setGrid(on) {
    this.gridOn = on;
    this.ground.setGridVisible(on);
    this.invalidate();
  }

  resize() {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.width = w;
    this.height = h;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    // 竖屏用更大的视场角，保持立体感
    this.rig.setFov(aspect < 1 ? 40 : 30);
    this.camera.updateProjectionMatrix();
    if (this.composer) {
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(w, h);
      if (this.gtao) {
        const pr = this.renderer.getPixelRatio();
        this.gtao.setSize(Math.max(2, Math.round(w * pr * 0.6)), Math.max(2, Math.round(h * pr * 0.6)));
      }
    }
    this.invalidate();
  }

  /** 让户型包围盒完整入镜（inset = 四周被界面占用的像素） */
  fitView(keepAngles = true, inset) {
    this.rig.fit(this.bounds, { w: this.width, h: this.height }, inset, keepAngles);
  }

  // ———————————————————— 循环 ————————————————————
  invalidate(n = 4) {
    this.dirty = Math.max(this.dirty, n);
  }
  /** 相机实际状态是否与上一帧不同（含 jump()/fit() 等同步赋值路径） */
  _camChanged() {
    const r = this.rig;
    const key = `${r.target.x},${r.target.y},${r.target.z},${r.theta},${r.phi},${r.dist}`;
    const changed = key !== this._camKey;
    this._camKey = key;
    return changed;
  }
  onFrame(cb) {
    this.frameCbs.add(cb);
    return () => this.frameCbs.delete(cb);
  }
  start() {
    let last = performance.now();
    let acc = 0;
    let frames = 0;
    const loop = (now) => {
      requestAnimationFrame(loop);
      const raw = now - last;
      last = now;
      const dt = Math.min(0.05, raw / 1000);
      acc += raw;
      frames++;
      if (acc >= 1000) {
        this.stats.ms = acc / frames;
        this.stats.fps = (frames * 1000) / acc;
        this._watchdog();
        acc = 0;
        frames = 0;
      }
      this.frame(dt);
    };
    requestAnimationFrame(loop);
  }
  /** 画质为"自动"时：帧率长期过低就降一档 */
  _watchdog() {
    if (!this.autoQuality || document.hidden) return;
    if (this.stats.ms > 42) this._slow++;
    else this._slow = Math.max(0, this._slow - 1);
    if (this._slow >= 3) {
      this._slow = 0;
      const next = this.quality === 'high' ? 'mid' : this.quality === 'mid' ? 'low' : null;
      if (next) {
        this.setQuality(next);
        if (this.onQualityDrop) this.onQualityDrop(next);
      }
    }
  }
  frame(dt) {
    this.rig.update(dt);
    // 重绘门控不能只看 rig.update() 的阻尼收敛标记：jump()（单指/双指平移、fit 等）
    // 是同步拷贝，下一帧 update() 必然"已收敛"，整段拖动会一次都不重绘，
    // 画布冻结而 DOM 标签照常每帧更新——看起来就像"只拖动了标签"。
    if (this._camChanged()) {
      this.walls.setCamera(this.camera.position);
      this.dirty = Math.max(this.dirty, 2);
    }
    if (this.walls.update(dt)) this.dirty = Math.max(this.dirty, 2);
    if (this._updateTime(dt)) this.dirty = Math.max(this.dirty, 2);
    if (this.dirty > 0) {
      this.dirty--;
      this.render();
    }
    for (const cb of this.frameCbs) cb(dt);
  }
  render() {
    this.sky.position.copy(this.camera.position);
    if (this.usePost && this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }

  // ———————————————————— 拾取 / 投影 ————————————————————
  _setRay(cx, cy) {
    const r = this.canvas.getBoundingClientRect();
    this._ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    this.raycaster.setFromCamera(this._ndc, this.camera);
  }
  /** 屏幕坐标 → 地面(y=0)交点 */
  groundPoint(cx, cy) {
    this._setRay(cx, cy);
    const p = this.raycaster.ray.intersectPlane(this.groundPlane, this._v);
    return p ? { x: p.x, z: p.z } : null;
  }
  /**
   * 拾取。types: ['item','opening','wall','room'] 的子集
   * @returns {{type:string,id:string,point:THREE.Vector3,normal:THREE.Vector3,distance:number,object:THREE.Object3D}|null}
   */
  pick(cx, cy, types = ['item', 'opening', 'wall', 'room']) {
    this._setRay(cx, cy);
    const list = [];
    if (types.includes('item')) list.push(...this.items.pickables());
    if (types.includes('opening') || types.includes('wall')) list.push(...this.walls.pickables());
    if (types.includes('room')) list.push(...this.rooms.pickables());
    const hits = this.raycaster.intersectObjects(list, true);
    for (const h of hits) {
      let o = h.object;
      let type = null;
      let id = null;
      while (o) {
        if (o.userData && o.userData.type) {
          type = o.userData.type;
          id = o.userData.id;
          break;
        }
        o = o.parent;
      }
      if (!type || !types.includes(type)) continue;
      if (type === 'wall' && !h.object.visible) continue;
      const normal = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
      return { type, id, point: h.point.clone(), normal, distance: h.distance, object: h.object };
    }
    return null;
  }
  /** 世界坐标 → 屏幕像素 */
  project(x, y, z) {
    this._v.set(x, y, z).project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return { x: r.left + ((this._v.x + 1) / 2) * r.width, y: r.top + ((1 - this._v.y) / 2) * r.height, behind: this._v.z > 1 };
  }

  /** 渲染一帧并导出 PNG（不含界面） */
  screenshot() {
    this.walls.settle();
    this.render();
    const src = this.canvas;
    const c = document.createElement('canvas');
    c.width = src.width;
    c.height = src.height;
    const g = c.getContext('2d');
    g.drawImage(src, 0, 0);
    return c.toDataURL('image/png');
  }
}
