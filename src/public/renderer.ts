import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { RenderOptions } from "./implicit";
import { createLivingOrganism } from "./living";
import type { Genome } from "../engine/genome";
import type { StudyView } from "../lab3d/species/study";
import { CreatureBehaviour } from "./behavior";

export type LightingMode = "studio" | "neutral" | "dramatic";
export type SpecimenConfiguration = {
  geometrySeed: number;
  materialSeed: number;
  genome: Genome;
  options: RenderOptions;
  lighting: LightingMode;
  exposure: number;
  animation: boolean;
};
const dispose = (root: THREE.Object3D) =>
  root.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      const m = o.material;
      Array.isArray(m) ? m.forEach((x) => x.dispose()) : m.dispose();
    }
  });
const materialProfile: Record<Genome["material"], number> = {
  Vitreous: 4,
  Mineralized: 8,
  Bioluminescent: 9,
  Membranous: 10,
  Engraved: 1,
};
export function createPublicSpecimen(g: Genome, options: RenderOptions = {}) {
  return createLivingOrganism(g, { ...options, materialKey: options.materialKey ?? materialProfile[g.material] });
}
export class SpecimenRenderer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  readonly renderer: THREE.WebGLRenderer;
  readonly controls: OrbitControls;
  private root?: THREE.Group;
  private resize?: ResizeObserver;
  private raf = 0;
  private clock = new THREE.Clock();
  private config?: SpecimenConfiguration;
  private lifeTime = 0;
  private behaviour?: CreatureBehaviour;
  private receiveFrame?: (canvas: HTMLCanvasElement, time: number) => void;
  private hemi = new THREE.HemisphereLight(0xd8e1d8, 0x17201c, 1.15);
  private key = new THREE.DirectionalLight(0xf5e5c9, 2.1);
  private rim = new THREE.DirectionalLight(0x8aa9a3, 1.15);
  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: "low-power",
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.scene.background = new THREE.Color("#0b100f");
    this.key.position.set(-3, 4, 5);
    this.rim.position.set(3, -1, -4);
    this.scene.add(this.hemi, this.key, this.rim);
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.22;
    this.resize = new ResizeObserver((es) => {
      const b = es[0]?.contentRect;
      if (!b) return;
      this.renderer.setSize(b.width, b.height, false);
      this.camera.aspect = b.width / b.height;
      this.camera.updateProjectionMatrix();
    });
    this.resize.observe(canvas);
    this.loop();
  }
  private lighting(mode: LightingMode) {
    const set = mode === "neutral" ? [1.15, 2.1, 1.15] : mode === "dramatic" ? [0.45, 3.8, 2.6] : [1.1, 2.4, 1.5];
    this.hemi.intensity = set[0]!;
    this.key.intensity = set[1]!;
    this.rim.intensity = set[2]!;
    this.renderer.toneMappingExposure = this.config?.exposure ?? 0.9;
  }
  set(configuration: SpecimenConfiguration) {
    const previous = this.config;
    this.config = configuration;
    if (
      previous &&
      JSON.stringify({ ...previous, animation: configuration.animation }) === JSON.stringify(configuration)
    )
      return;
    if (this.root) {
      this.scene.remove(this.root);
      dispose(this.root);
    }
    this.lifeTime = configuration.options.phase ?? 0;
    const root = new THREE.Group(),
      g = { ...configuration.genome, seed: configuration.geometrySeed >>> 0 };
    const organism = createPublicSpecimen(g, { ...configuration.options, materialSeed: configuration.materialSeed });
    root.add(organism);
    this.behaviour = new CreatureBehaviour(organism, g);
    this.root = root;
    this.scene.add(root);
    root.updateMatrixWorld(true);
    const sphere = new THREE.Box3().setFromObject(root).getBoundingSphere(new THREE.Sphere());
    this.camera.position.set(
      sphere.center.x,
      sphere.center.y + 0.16,
      sphere.center.z + Math.max(2.8, sphere.radius * 3.2),
    );
    this.camera.lookAt(sphere.center);
    this.controls.target.copy(sphere.center);
    this.controls.update();
    this.controls.saveState();
    this.lighting(configuration.lighting);
  }
  resetCamera() {
    this.controls.reset();
  }
  capture() {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL("image/png");
  }
  captureFrames(receive: (canvas: HTMLCanvasElement, time: number) => void) {
    this.receiveFrame = receive;
    return () => { if (this.receiveFrame === receive) this.receiveFrame = undefined; };
  }
  promptReaction(point = new THREE.Vector2()) {
    if (this.config?.animation && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.behaviour?.disturb(point);
    }
  }
  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.root) return;
    const moving = !!this.receiveFrame || (!!this.config?.animation && !matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (moving) {
      this.lifeTime += dt;
      this.behaviour?.update(dt, true);
      this.root.traverse((o) => {
        if (o.userData.surfaceUniforms) o.userData.surfaceUniforms.value = this.lifeTime;
      });
    }
    this.controls.autoRotate = moving && !this.behaviour?.reacting;
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.receiveFrame?.(this.renderer.domElement, performance.now());
  };
  dispose() {
    cancelAnimationFrame(this.raf);
    this.resize?.disconnect();
    this.controls.dispose();
    if (this.root) dispose(this.root);
    this.renderer.dispose();
  }
}

export function mountFamilySpecimen(canvas: HTMLCanvasElement, genome: Genome): StudyView {
  const engine = new SpecimenRenderer(canvas);
  const configuration: SpecimenConfiguration = {
    genome, geometrySeed: genome.seed, materialSeed: genome.materialSeed ?? genome.seed,
    options: {}, lighting: "studio", exposure: 0.9, animation: true,
  };
  try {
    engine.set(configuration);
  } catch (error) {
    engine.dispose();
    throw error;
  }
  const events = new AbortController();
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    engine.promptReaction(new THREE.Vector2(
      2 * (event.clientX - rect.left) / rect.width - 1,
      1 - 2 * (event.clientY - rect.top) / rect.height,
    ));
  }, { signal: events.signal });
  return {
    dispose() { events.abort(); engine.dispose(); },
    resetView: () => engine.resetCamera(),
    setAnimation: animation => engine.set({ ...configuration, animation }),
    rotate: angle => engine.controls.rotateLeft(angle),
    capture() {
      engine.renderer.render(engine.scene, engine.camera);
      return canvas;
    },
    captureFrames: receive => engine.captureFrames(receive),
    promptReaction: () => engine.promptReaction(),
  };
}
