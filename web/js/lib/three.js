// three.js 的统一入口（方便 esbuild 做 tree-shaking，也方便全工程只从一个地方引入）
export * from 'three';
export { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
export { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
export { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
export { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
export { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
