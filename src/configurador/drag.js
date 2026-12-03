// Arrastrar elementos dentro de la vista 3D. Si el puntero cae sobre uno, se mueve ese elemento;
// si no, la cámara gira como siempre.
import * as THREE from 'three';
import { LIVE } from './cached.js';

export class DragControl {
  constructor(view) {
    this.view = view;
    this.ray = new THREE.Raycaster();
    this.ptr = new THREE.Vector2();
    this.box = new THREE.Box3();
    this.active = null; this.hover = null;
    this.helper = new THREE.Box3Helper(new THREE.Box3(), new THREE.Color('#ffffff'));
    this.helper.material.depthTest = false; this.helper.material.transparent = true; this.helper.material.opacity = 0.85;
    this.helper.renderOrder = 20; this.helper.visible = false; this.helper.userData.noAO = true;
    view.scene.add(this.helper);
    const el = view.renderer.domElement;
    // en fase de captura: se decide antes de que la cámara empiece a girar
    this.onDown = (e) => this.down(e);
    this.onHover = (e) => this.moveOver(e);
    this.onMove = (e) => this.move(e);
    this.onUp = (e) => this.up(e);
    view.host.addEventListener('pointerdown', this.onDown, true);
    view.host.addEventListener('pointermove', this.onHover);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
    this.el = el;
  }
  aim(e) {
    const r = this.el.getBoundingClientRect();
    this.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ptr, this.view.camera);
  }
  // caja de agarre: solo las partes sólidas (el chorro de agua no cuenta, taparía lo de abajo)
  boxOf(item, pad) {
    this.box.makeEmpty();
    item.object.updateMatrixWorld(true);
    item.object.traverse((m) => { if (m.isMesh && !(item.water || []).includes(m)) this.box.expandByObject(m); });
    return this.box.expandByScalar(pad);
  }
  // elemento bajo el puntero (las piezas pequeñas tienen prioridad sobre la escalera y la playa)
  pick(e) {
    this.aim(e);
    const hit = new THREE.Vector3();
    let best = null;
    this.view.draggables().forEach((item) => {
      this.boxOf(item, 0.1);
      if (!this.ray.ray.intersectBox(this.box, hit)) return;
      const d = hit.distanceTo(this.ray.ray.origin);
      if (!best || item.rank < best.item.rank || (item.rank === best.item.rank && d < best.d)) best = { item, d };
    });
    return best && best.item;
  }
  point(y) {
    const p = new THREE.Vector3();
    return this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), p) ? p : null;
  }
  show(item) {
    if (!item) { if (this.helper.visible) { this.helper.visible = false; this.view.redraw(); } return; }
    // sin marco de líneas alrededor del objeto: el cursor cambia a «mano» y eso basta
    this.helper.box.copy(this.boxOf(item, 0.06));
    this.helper.visible = false;
    if (this.view.cached) this.helper.layers.set(LIVE); else this.helper.layers.set(0);
  }
  moveOver(e) {
    if (this.active || e.pointerType === 'touch' || e.buttons) return;
    const item = this.pick(e);
    this.hover = item ? item.id : null;
    this.el.style.cursor = item ? 'grab' : '';
    this.show(item);
  }
  down(e) {
    if (this.active) return;
    if (e.button !== undefined && e.button !== 0) return;
    const item = this.pick(e);
    if (this.view.select) this.view.select(item ? item.id : null);
    if (!item) return;
    const p = this.point(item.y);
    if (!p) return;
    const v = this.view;
    this.active = { id: item.id, pointer: e.pointerId, y: item.y, dx: item.anchor[0] - p.x, dz: item.anchor[1] - p.z, x0: e.clientX, y0: e.clientY, moved: false, value: null, auto: v.controls.autoRotate };
    v.controls.enabled = false; v.controls.autoRotate = false; v.userMoved = true; v.tween = null; v.dragging = true;
    this.el.style.cursor = 'grabbing';
    this.show(item);
    if (v.onInteract) v.onInteract();
    e.preventDefault();
  }
  move(e) {
    const a = this.active;
    if (!a || e.pointerId !== a.pointer) return;
    if (!a.moved && Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < 4) return;
    a.moved = true;
    this.aim(e);
    const p = this.point(a.y);
    if (!p) return;
    const value = this.view.dragTo(a.id, p.x + a.dx, p.z + a.dz);
    if (value) a.value = value;
    this.show(this.view.draggables().find((i) => i.id === a.id));
  }
  up(e) {
    const a = this.active;
    if (!a || e.pointerId !== a.pointer) return;
    this.active = null;
    const v = this.view;
    v.dragging = false;
    v.controls.enabled = true; v.controls.autoRotate = a.auto;
    this.el.style.cursor = '';
    this.show(null);
    if (a.moved && a.value && v.onMove) v.onMove(a.id, a.value);
  }
  dispose() {
    this.view.host.removeEventListener('pointerdown', this.onDown, true);
    this.view.host.removeEventListener('pointermove', this.onHover);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
    this.helper.geometry.dispose(); this.helper.material.dispose();
  }
}
