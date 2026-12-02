import * as THREE from "three/webgpu";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { Trace } from "../../engine/traces";
import type { StudyGrowth } from "./growth";

export type StudyTarget = {
  canvas: HTMLCanvasElement;
  report: (status: string) => void;
  controls?: ParentNode;
  params?: URLSearchParams;
  growth?: StudyGrowth;
  trace?: Trace;
};

export type StudyView = {
  dispose: () => void;
  resetView: () => void;
  setAnimation: (enabled: boolean) => void;
  rotate: (angle: number) => void;
  capture: () => HTMLCanvasElement;
  setSilhouette?: (enabled: boolean) => void;
};

export function studyResources(scene: THREE.Scene, renderer: THREE.WebGPURenderer, resetView: () => void,
  camera: THREE.PerspectiveCamera, orbit: OrbitControls, canvas: HTMLCanvasElement) {
  const abort = new AbortController();
  let resize: ResizeObserver | undefined;
  let ready = false;
  let animation = true;
  let silhouette = false;
  let flat: THREE.MeshBasicMaterial | undefined;
  return {
    signal: abort.signal,
    get animation() { return animation && !silhouette; },
    get interactive() { return animation && !silhouette; },
    get silhouette() { return silhouette; },
    async start(observe: () => ResizeObserver) {
      await renderer.init();
      if (abort.signal.aborted) {
        renderer.dispose();
        return false;
      }
      ready = true;
      resize = observe();
      renderer.render(scene, camera);
      return true;
    },
    view: (disposeControls: () => void, spareMaterials: THREE.Material[] = []): StudyView => ({
      resetView,
      rotate: angle => orbit.rotateLeft(angle),
      capture() {
        renderer.render(scene, camera);
        const image = document.createElement("canvas");
        image.width = canvas.width;
        image.height = canvas.height;
        image.getContext("2d")!.drawImage(canvas, 0, 0);
        return image;
      },
      setAnimation: enabled => { animation = enabled; },
      setSilhouette(enabled) {
        if (silhouette === enabled) return;
        silhouette = enabled;
        if (enabled) {
          flat ??= new THREE.MeshBasicMaterial({ color: 0xd4e1dc, side: THREE.DoubleSide });
          scene.overrideMaterial = flat;
          resetView();
        } else {
          scene.overrideMaterial = null;
        }
      },
      dispose() {
        if (abort.signal.aborted) return;
        abort.abort();
        resize?.disconnect();
        disposeControls();
        if (ready) {
          void renderer.setAnimationLoop(null);
          renderer.dispose();
        }
        const geometries = new Set<THREE.BufferGeometry>();
        const materials = new Set(spareMaterials);
        scene.traverse(object => {
          if (object instanceof THREE.Mesh) {
            geometries.add(object.geometry);
            for (const material of [object.material].flat()) materials.add(material);
            if (object instanceof THREE.InstancedMesh) object.dispose();
          }
        });
        for (const geometry of geometries) geometry.dispose();
        for (const material of materials) material.dispose();
        flat?.dispose();
      },
    }),
  };
}

export const rendererLabel = (renderer: THREE.WebGPURenderer) =>
  (renderer.backend as { isWebGPUBackend?: boolean }).isWebGPUBackend ? "WEBGPU" : "WEBGL 2";

export function observeCanvas(canvas: HTMLCanvasElement, renderer: THREE.WebGPURenderer,
  camera: THREE.PerspectiveCamera, resetView: () => void) {
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (width <= 0 || height <= 0) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    resetView();
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  return observer;
}
