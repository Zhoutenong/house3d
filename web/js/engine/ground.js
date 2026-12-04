// engine/ground.js —— 地块：草地、地块边界、建造网格
import * as THREE from '../lib/three.js';
import { grass } from '../lib/textures.js';

function gridTexture() {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  g.clearRect(0, 0, s, s);
  // 次线（0.5m）
  g.fillStyle = 'rgba(255,255,255,0.26)';
  g.fillRect(s / 2 - 1.25, 0, 2.5, s);
  g.fillRect(0, s / 2 - 1.25, s, 2.5);
  // 主线（1m，跨边界各画一半保证连续）
  g.fillStyle = 'rgba(255,255,255,0.6)';
  g.fillRect(0, 0, 2.5, s);
  g.fillRect(s - 2.5, 0, 2.5, s);
  g.fillRect(0, 0, s, 2.5);
  g.fillRect(0, s - 2.5, s, 2.5);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** 让草地不受室内点光源（台灯/落地灯）影响，避免剖切墙体时灯光"漏"到草坪上 */
function noPointLights(mat) {
  const chunk = THREE.ShaderChunk.lights_fragment_begin;
  const a = chunk.indexOf('#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )');
  const b = chunk.indexOf('#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )');
  if (a < 0 || b <= a) return mat;
  const patched = chunk.slice(0, a) + chunk.slice(b);
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_begin>', patched);
  };
  mat.customProgramCacheKey = () => 'ground-no-point-lights';
  return mat;
}

export class Ground {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'ground';

    const ot = grass({ size: 512, seed: 11 }).map;
    ot.repeat.set(60, 60);
    this.outer = new THREE.Mesh(
      new THREE.PlaneGeometry(400, 400),
      noPointLights(new THREE.MeshStandardMaterial({ map: ot, roughness: 1, color: '#a3b394' }))
    );
    this.outer.rotation.x = -Math.PI / 2;
    this.outer.position.y = -0.06;
    this.outer.receiveShadow = true;
    this.group.add(this.outer);

    const lt = grass({ size: 512, seed: 23 }).map;
    this.lotTex = lt;
    this.lot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), noPointLights(new THREE.MeshStandardMaterial({ map: lt, roughness: 1 })));
    this.lot.rotation.x = -Math.PI / 2;
    this.lot.position.y = -0.02;
    this.lot.receiveShadow = true;
    this.group.add(this.lot);

    this.gridTex = gridTexture();
    this.grid = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: this.gridTex, transparent: true, depthWrite: false, opacity: 0.85 })
    );
    this.grid.rotation.x = -Math.PI / 2;
    this.grid.position.y = -0.012;
    this.grid.renderOrder = 1;
    this.group.add(this.grid);

    // 地块白边
    this.border = new THREE.Group();
    const bm = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.75, depthWrite: false });
    this.borderMat = bm;
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bm);
      m.rotation.x = -Math.PI / 2;
      m.position.y = -0.01;
      m.renderOrder = 2;
      this.border.add(m);
    }
    this.group.add(this.border);
    this.lotRect = { x0: -5, z0: -5, x1: 15, z1: 15 };
  }

  /** 根据户型包围盒设置地块范围 */
  setLot(b, pad = 3.6) {
    // 对齐到 0.5m 网格
    const x0 = Math.floor((b.x0 - pad) * 2) / 2;
    const z0 = Math.floor((b.z0 - pad) * 2) / 2;
    const x1 = Math.ceil((b.x1 + pad) * 2) / 2;
    const z1 = Math.ceil((b.z1 + pad) * 2) / 2;
    const w = x1 - x0;
    const d = z1 - z0;
    this.lotRect = { x0, z0, x1, z1 };
    this.lot.scale.set(w, d, 1);
    this.lot.position.set((x0 + x1) / 2, -0.02, (z0 + z1) / 2);
    this.lotTex.repeat.set(w / 5, d / 5);
    this.grid.scale.set(w, d, 1);
    this.grid.position.set((x0 + x1) / 2, -0.012, (z0 + z1) / 2);
    this.gridTex.repeat.set(w, d);
    const t = 0.07;
    const [m0, m1, m2, m3] = this.border.children;
    m0.scale.set(w + t, t, 1);
    m0.position.set((x0 + x1) / 2, -0.01, z0);
    m1.scale.set(w + t, t, 1);
    m1.position.set((x0 + x1) / 2, -0.01, z1);
    m2.scale.set(t, d + t, 1);
    m2.position.set(x0, -0.01, (z0 + z1) / 2);
    m3.scale.set(t, d + t, 1);
    m3.position.set(x1, -0.01, (z0 + z1) / 2);
  }
  setGridVisible(v) {
    this.grid.visible = v;
  }
}
