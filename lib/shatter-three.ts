/**
 * Hanya bagian three.js yang dipakai ShatterPhoto.
 * File ini dimuat dinamis (import()), jadi three.js tidak ikut di JS awal
 * dan bundler bisa membuang bagian three.js yang tidak dipakai.
 */
export {
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Float32BufferAttribute,
  LinearFilter,
  Mesh,
  NoColorSpace,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
