// geo.js —— 程序化建模小工具
// 约定：所有家具在本地坐标系里建模 —— 原点 = 占地矩形的中心、地面 y=0；
//       宽度沿 X，进深沿 Z，正面朝 +Z。所有尺寸单位 = 米。
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

/** 就地变换几何体（先缩放、再旋转、后平移），返回同一个几何体 */
export function xf(geom, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(sx, sy, sz);
  _m.compose(_p, _q, _s);
  geom.applyMatrix4(_m);
  return geom;
}

/** 圆角盒（中心在原点） */
export function rbox(w, h, d, r = 0.02, seg = 2) {
  const rr = Math.max(0.0005, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  return new RoundedBoxGeometry(w, h, d, seg, rr);
}
/** 直角盒（中心在原点） */
export function box(w, h, d) {
  return new THREE.BoxGeometry(w, h, d);
}
/** 圆柱 / 圆台（中心在原点，沿 Y 轴） */
export function cyl(rTop, rBot, h, seg = 24, open = false) {
  return new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, open);
}
/** 球 */
export function sph(r, ws = 20, hs = 14) {
  return new THREE.SphereGeometry(r, ws, hs);
}
/** 车削体：points = [[半径, 高度], ...] 自下而上 */
export function lathe(points, seg = 24) {
  return new THREE.LatheGeometry(points.map((p) => new THREE.Vector2(p[0], p[1])), seg);
}
/** 沿折线的圆管：pts = [[x,y,z], ...] */
export function tube(pts, radius = 0.01, seg = 24, radial = 8, closed = false) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), closed, 'catmullrom', 0.5);
  return new THREE.TubeGeometry(curve, seg, radius, radial, closed);
}
/** 圆环（默认躺在 XZ 平面） */
export function torus(R, r, radial = 10, tubular = 28, arc = Math.PI * 2) {
  const g = new THREE.TorusGeometry(R, r, radial, tubular, arc);
  g.rotateX(Math.PI / 2);
  return g;
}
/** 平面图形挤出：shapePts = [[x,y], ...]（XY 平面），沿 +Z 挤出 depth */
export function extrude(shapePts, depth, bevel = 0, holes = null) {
  const shape = new THREE.Shape(shapePts.map((p) => new THREE.Vector2(p[0], p[1])));
  if (holes) {
    for (const h of holes) shape.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p[0], p[1]))));
  }
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 12,
  });
}
/** 胶囊（沿 Y） */
export function capsule(r, len, seg = 8, rad = 16) {
  return new THREE.CapsuleGeometry(r, len, seg, rad);
}

/** 统一属性后合并（全部转成非索引，只保留 position/normal/uv） */
export function merge(geoms) {
  const list = [];
  for (const g0 of geoms) {
    if (!g0) continue;
    const g = g0.index ? g0.toNonIndexed() : g0;
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    for (const k of Object.keys(g.attributes)) {
      if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    }
    g.morphAttributes = {};
    g.clearGroups();
    list.push(g);
  }
  if (!list.length) return new THREE.BufferGeometry();
  if (list.length === 1) return list[0];
  return mergeGeometries(list, false);
}

/**
 * 家具构建器：按材质收集几何体，最后每种材质合并成一个 Mesh（减少 draw call）。
 *   const b = new Builder();
 *   b.add(rbox(1,0.4,0.8), M.fabric('#8a9aa8'));
 *   return b.build('sofa');
 */
export class Builder {
  constructor() {
    this.map = new Map(); // material -> { geoms:[], shadow:bool }
  }
  /** noShadow=true 的部件（如玻璃）不投射阴影 */
  add(geom, material, noShadow = false) {
    if (!material) throw new Error('Builder.add: 缺少材质');
    let e = this.map.get(material);
    if (!e) {
      e = { geoms: [], shadow: !noShadow };
      this.map.set(material, e);
    }
    e.geoms.push(geom);
    return this;
  }
  /** 同一材质的便捷写法：b.all([g1,g2,g3], mat) */
  all(geoms, material, noShadow = false) {
    for (const g of geoms) this.add(g, material, noShadow);
    return this;
  }
  /** 生成 Group；group.userData.materials = 用到的材质列表 */
  build(name = '') {
    const group = new THREE.Group();
    group.name = name;
    for (const [mat, e] of this.map) {
      const mesh = new THREE.Mesh(merge(e.geoms), mat);
      mesh.castShadow = e.shadow;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}
