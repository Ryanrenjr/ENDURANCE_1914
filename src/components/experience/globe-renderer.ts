import * as THREE from 'three';
import { globePosition, unit } from '@/engines/experience';
/** Self-contained textured ellipsoid, not a terrain or scientific measurement engine. */
export function createGlobe(host: HTMLElement, onFailure: () => void, onReady: () => void) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .01, 100);
  const geometry = new THREE.SphereGeometry(1, 64, 48); geometry.scale(1, 1 - 1 / 298.257223563, 1);
  const material = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 6 });
  const earth = new THREE.Mesh(geometry, material); scene.add(earth);
  scene.add(new THREE.AmbientLight(0xdce8ee, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(-2, 3, 5); scene.add(sun);
  let dead = false, progress = 0, still = false, last = 0, rotation = 0, texture: THREE.Texture | undefined;
  const lost = (event: Event) => { event.preventDefault(); if (!dead) onFailure(); };
  renderer.domElement.addEventListener('webglcontextlost', lost);
  new THREE.TextureLoader().load('/images/earth/blue-marble-2048.webp', loaded => {
    if (dead) { loaded.dispose(); return; }
    texture = loaded; loaded.colorSpace = THREE.SRGBColorSpace; material.map = loaded; material.needsUpdate = true; onReady(); draw(0);
  }, undefined, () => { if (!dead) onFailure(); });
  function draw(time: number) {
    if (dead) return;
    const delta = Math.min(.05, Math.max(0, (time - last) / 1000)); last = time;
    if (!still && progress < .35) rotation += delta * .035 * (1 - progress / .35);
    const p = progress * progress * (3 - 2 * progress);
    const lon = -25 - p * 15 + rotation * 180 / Math.PI * (1 - p), lat = 14 - p * 88;
    const distance = 4.6 - p * 2.3;
    camera.position.set(...globePosition(lon, lat, distance));
    camera.lookAt(0, 0, 0); camera.up.set(0, 1, 0); renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); draw(0); }); resize.observe(host);
  const visibility = () => { renderer.setAnimationLoop(document.hidden || still || progress >= .35 ? null : draw); if (!document.hidden) draw(0); };
  document.addEventListener('visibilitychange', visibility); visibility();
  return {
    update(value: number, reduced: boolean) { progress = unit(value); still = reduced; visibility(); },
    dispose() { dead = true; renderer.setAnimationLoop(null); document.removeEventListener('visibilitychange', visibility); resize.disconnect(); renderer.domElement.removeEventListener('webglcontextlost', lost); texture?.dispose(); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); },
  };
}
