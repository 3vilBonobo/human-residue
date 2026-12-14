import * as THREE from "three/webgpu";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { observeCanvas, rendererLabel, reactionCue, rhythmStep, studyResources, type StudyTarget, type StudyView } from "./study";

type Contact = { part: number; point: THREE.Vector3; strength: number; age: number };
type Frame = { time: number; contact?: Contact; silhouette: boolean };
export type Specimen = {
  body: THREE.Group;
  parts: THREE.Mesh[];
  anatomy: string;
  readout: string;
  animate: (frame: Frame) => void;
};

export function mountSpecimen({ canvas, report, appearance, params }: StudyTarget, specimen: Specimen): StudyView {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04090e);
  scene.add(specimen.body, new THREE.HemisphereLight(0xcbe0df, 0x563444, 0.53));
  for (const [tint, intensity, x, y, z] of [[0xffdec5, 3.2, -3, 5, 4], [0x90c5ff, 3.8, 3, 2, -4], [0xc584a5, 0.9, 3, -3, 2]]) {
    const light = new THREE.DirectionalLight(tint, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }
  canvas.dataset.anatomy = specimen.anatomy;
  canvas.dataset.readout = specimen.readout;
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: true, forceWebGL: params?.has("fallback") });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 90);
  const orbit = new OrbitControls(camera, canvas);
  orbit.enablePan = false;
  orbit.enableDamping = true;
  function resetView() {
    const bounds = new THREE.Box3().setFromObject(specimen.body);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const distance = Math.max(4.5, (0.62 * Math.max(size.y, size.x / camera.aspect) + size.z * 0.25) / Math.tan(35 * Math.PI / 360));
    orbit.target.copy(center);
    camera.position.copy(center).add(new THREE.Vector3(0, 0.12, distance));
    orbit.minDistance = distance * 0.52;
    orbit.maxDistance = distance * 1.9;
    orbit.update();
  }
  const runtime = studyResources(scene, renderer, resetView, camera, orbit, canvas, appearance);
  const { signal } = runtime;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let touch: { part: number; point: THREE.Vector3; start: number } | undefined;
  function trigger(part: number, point: THREE.Vector3) {
    touch = { part, point, start: performance.now() };
    canvas.dataset.reacting = String(part + 1);
  }
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || !runtime.interactive) return;
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(specimen.parts, false)[0];
    if (!hit) return;
    trigger(specimen.parts.findIndex(mesh => mesh === hit.object), hit.point);
    event.stopImmediatePropagation();
  }, { signal, capture: true });
  canvas.addEventListener("keydown", event => {
    if (!runtime.interactive || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    const index = Math.floor(specimen.parts.length * (event.key === "ArrowLeft" ? 0.22 : 0.72));
    trigger(index, specimen.parts[index]!.getWorldPosition(new THREE.Vector3()));
  }, { signal });
  const cue = reactionCue(specimen.parts.length, index => trigger(index, specimen.parts[index]!.getWorldPosition(new THREE.Vector3())));
  async function start() {
    if (!await runtime.start(() => observeCanvas(canvas, renderer, camera, resetView))) return;
    let time = 0;
    let previous = performance.now();
    await renderer.setAnimationLoop(now => {
      orbit.update();
      const dt = Math.max(0, Math.min(0.05, (now - previous) / 1000));
      if (runtime.idleMotion) time += rhythmStep(dt, time, appearance);
      cue.update(dt, runtime.idleMotion && !touch);
      previous = now;
      const age = touch ? Math.max(0, (now - touch.start) / 1000) : 0;
      if (touch && age > (reduced.matches ? 0.76 : 1.45)) {
        touch = undefined;
        delete canvas.dataset.reacting;
      }
      const contact = touch && (runtime.interactive || runtime.idleMotion)
        ? { ...touch, age, strength: reduced.matches ? 0.73 : 9.1 * age * Math.exp(-4.3 * age) }
        : undefined;
      specimen.animate({ time: runtime.silhouette ? 0 : time, contact, silhouette: runtime.silhouette });
      runtime.render(now);
    });
    if (!signal.aborted) report(rendererLabel(renderer));
  }
  void start().catch(error => {
    if (signal.aborted) return;
    report("The renderer could not start.");
    console.error(error);
  });
  const view = runtime.view(() => orbit.dispose());
  return {
    ...view,
    promptReaction() {
      if (runtime.interactive && !reduced.matches) cue.prompt();
    },
    setSilhouette(enabled) {
      view.setSilhouette?.(enabled);
      if (enabled) {
        touch = undefined;
        delete canvas.dataset.reacting;
      }
    },
  };
}
