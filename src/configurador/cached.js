// Modo liviano: lo que no se mueve se dibuja una vez en una imagen (con su profundidad)
// y en cada cuadro solo se redibujan encima el agua, los chorros y el fuego (capa 1).
import * as THREE from 'three';

export const LIVE = 1; // capa de las piezas animadas

export class CachedRenderer {
  constructor(renderer) {
    this.r = renderer;
    this.size = new THREE.Vector2();
    this.targets = {};
    this.current = null;
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.material = new THREE.ShaderMaterial({
      uniforms: { tColor: { value: null }, tDepth: { value: null } },
      depthFunc: THREE.AlwaysDepth, depthWrite: true, depthTest: true,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tColor, tDepth; varying vec2 vUv;
void main(){
  gl_FragColor = texture2D(tColor, vUv);
  gl_FragDepth = texture2D(tDepth, vUv).x;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
    });
    this.scene = new THREE.Scene();
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    quad.frustumCulled = false;
    this.scene.add(quad);
  }
  target(name, scale) {
    this.r.getDrawingBufferSize(this.size);
    const w = Math.max(2, Math.round(this.size.x * scale)), h = Math.max(2, Math.round(this.size.y * scale));
    let t = this.targets[name];
    if (!t || t.width !== w || t.height !== h) {
      if (t) { t.depthTexture.dispose(); t.dispose(); }
      t = this.targets[name] = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(w, h) });
      t.isFresh = false;
    }
    return t;
  }
  // moving: la cámara se mueve (imagen de menor resolución); refresh: hay que volver a dibujar lo fijo
  render(scene, camera, moving, refresh) {
    const r = this.r, t = this.target(moving ? 'low' : 'high', moving ? 0.55 : 1.35);
    if (refresh || this.current !== t || !t.isFresh) {
      camera.layers.set(0);
      r.setRenderTarget(t); r.clear(); r.render(scene, camera); r.setRenderTarget(null);
      t.isFresh = true; this.current = t;
    }
    this.material.uniforms.tColor.value = t.texture;
    this.material.uniforms.tDepth.value = t.depthTexture;
    r.autoClear = false;
    r.clear();
    r.render(this.scene, this.camera);
    camera.layers.set(LIVE);
    r.render(scene, camera);
    r.autoClear = true;
    camera.layers.set(0); camera.layers.enable(LIVE);
  }
  dispose() {
    Object.values(this.targets).forEach((t) => { t.depthTexture.dispose(); t.dispose(); });
    this.targets = {}; this.current = null; this.material.dispose();
  }
}
