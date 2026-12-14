import * as THREE from "three/webgpu";
import { color, mix } from "three/tsl";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { Trace } from "../../engine/traces";
import type { StudyGrowth } from "./growth";
import { currentPosition, suspendedMatter } from "../../engine/suspended-matter";

export type StudyTarget = {
  canvas: HTMLCanvasElement;
  report: (status: string) => void;
  controls?: ParentNode;
  params?: URLSearchParams;
  growth?: StudyGrowth;
  appearance?: StudyGrowth;
  trace?: Trace;
};

export type StudyView = {
  dispose: () => void;
  resetView: () => void;
  setAnimation: (enabled: boolean) => void;
  rotate: (angle: number) => void;
  promptReaction?: () => void;
  capture: () => HTMLCanvasElement;
  captureFrames: (receive: (canvas: HTMLCanvasElement, time: number) => void) => () => void;
  setSilhouette?: (enabled: boolean) => void;
};

export function reactionCue(count: number, react: (index: number) => void) {
  let next = 0;
  let idleFor = 0;
  function prompt() {
    if (!count) return;
    idleFor = 0;
    react(next++ % count);
  }
  return {
    prompt,
    update(dt: number, idle: boolean) {
      if (!idle) return;
      idleFor += dt;
      if (idleFor >= 0.85) prompt();
    },
  };
}

export function studyResources(scene: THREE.Scene, renderer: THREE.WebGPURenderer, resetView: () => void,
  camera: THREE.PerspectiveCamera, orbit: OrbitControls, canvas: HTMLCanvasElement, appearance?: StudyGrowth) {
  const abort = new AbortController();
  let resize: ResizeObserver | undefined;
  let ready = false;
  let animation = true;
  let silhouette = false;
  let flat: THREE.MeshBasicMaterial | undefined;
  const backdrop = appearance ? createBackdrop(appearance.atmosphere) : undefined;
  if (appearance) {
    applyTraceAppearance(scene, appearance);
    if (appearance.profile) {
      const { x, y } = appearance.profile;
      const spread = x - y;
      for (const body of scene.children) {
        if (body instanceof THREE.Group) {
          body.scale.multiply(new THREE.Vector3(1 + .34 * spread, 1 - .34 * spread, 1 + .14 * appearance.reach));
        }
      }
    }
  }
  if (backdrop) scene.background = backdrop;
  const matter = appearance ? createMatter(scene, appearance.seed) : undefined;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let receiveFrame: ((canvas: HTMLCanvasElement, time: number) => void) | undefined;
  let waterTime = 0;
  let previous: number | undefined;
  return {
    signal: abort.signal,
    get animation() { return animation && !silhouette; },
    get idleMotion() { return !silhouette && (receiveFrame !== undefined || (animation && !reduced.matches)); },
    get interactive() { return animation && !silhouette; },
    get silhouette() { return silhouette; },
    render(now: number) {
      if (matter && !silhouette && (receiveFrame || (animation && !reduced.matches)) && previous !== undefined) {
        waterTime += Math.max(0, Math.min(.05, (now - previous) / 1000));
        matter.place(waterTime);
      }
      previous = now;
      renderer.render(scene, camera);
      receiveFrame?.(canvas, now);
    },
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
      captureFrames(receive) {
        receiveFrame = receive;
        return () => { if (receiveFrame === receive) receiveFrame = undefined; };
      },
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
        if (matter) matter.mesh.visible = !enabled;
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
        receiveFrame = undefined;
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
        backdrop?.dispose();
      },
    }),
  };
}

function createMatter(scene: THREE.Scene, seed: number) {
  const box = new THREE.Box3();
  for (const body of scene.children) if (body instanceof THREE.Group) box.expandByObject(body);
  const origin = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const span = Math.max(3, size.x, size.y, size.z);
  const motes = suspendedMatter(seed, 26);
  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshBasicMaterial({ color: 0xb9e2d9, transparent: true, opacity: .31, depthWrite: false });
  const mesh = new THREE.InstancedMesh(geometry, material, motes.length);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const pose = new THREE.Object3D();
  const place = (seconds: number) => {
    for (const [index, mote] of motes.entries()) {
      const { x, y } = currentPosition(mote, seconds);
      pose.position.set(origin.x + (x - .5) * span * 2.25, origin.y + (.5 - y) * span * 1.7,
        origin.z + (mote.depth - .5) * span * 1.2);
      const radius = span * (.0011 + .0018 * mote.size);
      pose.scale.set(radius, radius * (mote.strand ? 3.6 : 1), radius);
      pose.rotation.set(0, 0, mote.phase);
      pose.updateMatrix();
      mesh.setMatrixAt(index, pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  place(0);
  return { mesh, place };
}

export function rhythmStep(elapsed: number, animationTime: number, growth?: StudyGrowth) {
  const rhythm = growth?.rhythm ?? 0;
  return elapsed * (1 - rhythm * (.42 + .42 * Math.cos(animationTime * (2.4 + (growth?.cadence ?? 1)))));
}

const atmosphereTints = [0x789b9f, 0x9cad85, 0xd8956e, 0xb6a4c4, 0xd3be80, 0xba869b];

// A broad haze for clear tissue, and a grazing wash with a darker side.
const backdropPalettes = [
  { side: false, light: "#456771", mid: "#1d3841", shade: "#0b151d" },
  { side: false, light: "#46645a", mid: "#203932", shade: "#101918" },
  { side: true, light: "#715650", mid: "#3d2c31", shade: "#180f17" },
  { side: false, light: "#555972", mid: "#2b3249", shade: "#121520" },
  { side: true, light: "#6d624a", mid: "#363629", shade: "#151711" },
  { side: true, light: "#6b4e60", mid: "#392a3f", shade: "#180f1c" },
];

function createBackdrop(atmosphere: number) {
  const { side, light, mid, shade } = backdropPalettes[atmosphere]!;
  const image = document.createElement("canvas");
  image.width = image.height = 512;
  const x = image.getContext("2d");
  if (!x) return;
  x.scale(512, 512);
  x.fillStyle = shade;
  x.fillRect(0, 0, 1, 1);
  x.save();
  x.translate(side ? .23 : .45, side ? .36 : .48);
  x.rotate(side ? -.42 : .12);
  x.scale(side ? 1.16 : 1.35, side ? .81 : .91);
  const wash = x.createRadialGradient(0, 0, .04, 0, 0, side ? .62 : .56);
  wash.addColorStop(0, light);
  wash.addColorStop(.52, mid);
  wash.addColorStop(1, shade);
  x.fillStyle = wash;
  x.fillRect(-2, -2, 4, 4);
  x.restore();
  const texture = new THREE.CanvasTexture(image);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function applyTraceAppearance(scene: THREE.Scene, appearance: StudyGrowth) {
  const tint = new THREE.Color(atmosphereTints[appearance.atmosphere]!);
  const roughness = .29 + appearance.surface * .53;
  const finishes = new Set<THREE.Material>();
  const styleMaterial = (material: THREE.Material) => {
    if (!(material instanceof THREE.MeshStandardMaterial || material instanceof THREE.MeshStandardNodeMaterial) ||
      finishes.has(material)) return;
    finishes.add(material);
    material.color.lerp(tint, .22);
    material.roughness = THREE.MathUtils.lerp(material.roughness, roughness, .42);
    if (material instanceof THREE.MeshStandardNodeMaterial) {
      if (material.colorNode) material.colorNode = mix(material.colorNode as THREE.Node<"vec3">, color(tint), .16);
      if (material.roughnessNode) material.roughnessNode = mix(material.roughnessNode as THREE.Node<"float">, roughness, .42);
    }
  };
  scene.traverse(object => {
    if (object instanceof THREE.DirectionalLight) object.color.lerp(tint, .23);
    if (object instanceof THREE.HemisphereLight) {
      object.color.lerp(tint, .18);
      object.intensity += .07;
    }
    if (object instanceof THREE.Mesh) [object.material].flat().forEach(styleMaterial);
  });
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
