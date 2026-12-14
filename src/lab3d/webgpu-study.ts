import * as THREE from "three";
import { MeshPhysicalNodeMaterial, WebGPURenderer } from "three/webgpu";
import { color, positionLocal, sin, uniform, vec3 } from "three/tsl";

type Reporter = (backend: string, interaction: string) => void;
type Reaction = "withdraw" | "contract" | "strike";

type LivingMaterial = THREE.Material & { positionNode?: unknown; colorNode?: unknown; emissiveNode?: unknown };

const background = new THREE.Color("#070c0b");

function addLight(scene: THREE.Scene) {
  scene.add(new THREE.HemisphereLight(0xb7d7c5, 0x07100d, 1.9));
  const key = new THREE.PointLight(0x9dcbb2, 45, 18, 2);
  key.position.set(3, 4, 5);
  scene.add(key);
  const edge = new THREE.PointLight(0xd1b48d, 32, 13, 2);
  edge.position.set(-4, -1, 3);
  scene.add(edge);
}

function makeBody(materials: { membrane: THREE.Material; core: THREE.Material; filament: THREE.Material }) {
  const group = new THREE.Group();
  const membrane = new THREE.Mesh(new THREE.SphereGeometry(1.23, 80, 56), materials.membrane);
  membrane.scale.set(1, 0.76, 0.82);
  membrane.name = "membrane";
  group.add(membrane);

  const core = new THREE.Group();
  for (let index = 0; index < 9; index++) {
    const angle = index * 2.399;
    const radius = 0.16 + (index % 3) * 0.11;
    const chamber = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22 - (index % 2) * 0.035, 3), materials.core);
    chamber.position.set(Math.cos(angle) * radius, (index - 4) * 0.105, Math.sin(angle) * radius * 0.72);
    chamber.scale.y = 1.2 + (index % 3) * 0.16;
    core.add(chamber);
  }
  group.add(core);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.018, 8, 80), materials.filament);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.12;
  group.add(ring);

  for (let index = 0; index < 18; index++) {
    const angle = (index / 18) * Math.PI * 2;
    const root = new THREE.Vector3(Math.cos(angle) * 0.62, -0.43, Math.sin(angle) * 0.48);
    const tip = new THREE.Vector3(Math.cos(angle) * (0.86 + (index % 4) * 0.075), -1.2 - (index % 5) * 0.12, Math.sin(angle) * 0.62);
    const mid = root.clone().lerp(tip, 0.54).add(new THREE.Vector3(Math.sin(angle * 3) * 0.14, 0.06, Math.cos(angle * 2) * 0.12));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([root, mid, tip]), 24, 0.019, 7, false), materials.filament);
    tube.name = "filament";
    group.add(tube);
  }
  group.rotation.x = -0.16;
  return group;
}

function cameraFor(canvas: HTMLCanvasElement) {
  const camera = new THREE.PerspectiveCamera(34, Math.max(1, canvas.clientWidth) / Math.max(1, canvas.clientHeight), 0.1, 100);
  camera.position.set(0, 0.15, 5.2);
  return camera;
}

export class TouchResponsiveStudy {
  private readonly legacyScene = new THREE.Scene();
  private readonly nodeScene = new THREE.Scene();
  private readonly legacyRenderer: THREE.WebGLRenderer;
  private readonly nodeRenderer: WebGPURenderer;
  private readonly legacyCamera: THREE.PerspectiveCamera;
  private readonly nodeCamera: THREE.PerspectiveCamera;
  private readonly pointer = new THREE.Vector3();
  private readonly response = uniform(0);
  private readonly strike = uniform(0);
  private readonly time = uniform(0);
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  // This is a non-rendering raycast proxy; it must never obscure the translucent node-material membrane.
  private readonly membrane = new THREE.Mesh(
    new THREE.SphereGeometry(1),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
  );
  private readonly resizeObserver: ResizeObserver;
  private frame = 0;
  private startedAt = performance.now();
  private reaction: Reaction = "withdraw";
  private reactionStartedAt = -Infinity;
  private contactCount = 0;
  private readonly recoilDirection = new THREE.Vector3();
  private readonly responsePosition = new THREE.Vector3();
  private nodeBody: THREE.Group | undefined;
  private disposed = false;

  constructor(
    private readonly legacyCanvas: HTMLCanvasElement,
    private readonly nodeCanvas: HTMLCanvasElement,
    private readonly report: Reporter,
  ) {
    this.legacyRenderer = new THREE.WebGLRenderer({ canvas: legacyCanvas, antialias: true, alpha: false });
    this.nodeRenderer = new WebGPURenderer({ canvas: nodeCanvas, antialias: true });
    this.legacyCamera = cameraFor(legacyCanvas);
    this.nodeCamera = cameraFor(nodeCanvas);
    this.legacyScene.background = background;
    this.nodeScene.background = background;
    addLight(this.legacyScene);
    addLight(this.nodeScene);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(legacyCanvas);
    this.resizeObserver.observe(nodeCanvas);
  }

  async start() {
    const legacyMembrane = new THREE.MeshPhysicalMaterial({ color: 0x5f9784, roughness: 0.31, metalness: 0.08, transmission: 0.16, opacity: 0.72, transparent: true, side: THREE.DoubleSide });
    const legacyCore = new THREE.MeshStandardMaterial({ color: 0xb4df9b, emissive: 0x385e3d, emissiveIntensity: 0.8, roughness: 0.5 });
    const legacyFilament = new THREE.MeshStandardMaterial({ color: 0xd7bb8a, emissive: 0x44301d, emissiveIntensity: 0.35, roughness: 0.38 });
    this.legacyScene.add(makeBody({ membrane: legacyMembrane, core: legacyCore, filament: legacyFilament }));

    const pulse = positionLocal.y.mul(4.3).add(this.time.mul(2.0)).sin().mul(0.045).add(1);
    const membrane = new MeshPhysicalNodeMaterial({ color: 0x7ec59d, roughness: 0.24, metalness: 0.05, transmission: 0.46, thickness: 0.35, iridescence: 0.75, iridescenceIOR: 1.22, opacity: 0.74, transparent: true, side: THREE.DoubleSide });
    membrane.positionNode = positionLocal.mul(pulse);
    membrane.colorNode = color(0x5eaf8a);

    const core = new MeshPhysicalNodeMaterial({ color: 0xb5ec9f, roughness: 0.38, emissive: 0x426f46, emissiveIntensity: 1.35, clearcoat: 0.4 });
    core.emissiveNode = color(0x5fae61).mul(sin(this.time.mul(2.4).add(positionLocal.y.mul(5))).mul(0.24).add(0.76));
    const filament = new MeshPhysicalNodeMaterial({ color: 0xdac38f, roughness: 0.27, metalness: 0.18, emissive: 0x3e2b16, emissiveIntensity: 0.45 });
    const strikeExtension = positionLocal.normalize().mul(this.response.mul(this.strike).mul(0.24));
    filament.positionNode = positionLocal.add(vec3(strikeExtension.x, strikeExtension.y.mul(0.36), strikeExtension.z));
    this.nodeBody = makeBody({ membrane, core, filament });
    this.nodeScene.add(this.nodeBody);
    this.membrane.scale.set(1.23, 0.76, 0.82);
    this.membrane.rotation.x = -0.16;
    this.nodeScene.add(this.membrane);

    this.nodeCanvas.addEventListener("pointerdown", this.onPointer);
    this.nodeCanvas.addEventListener("pointermove", this.onPointer);
    this.nodeCanvas.addEventListener("pointerleave", this.release);
    this.nodeCanvas.addEventListener("pointerup", this.release);
    this.nodeCanvas.addEventListener("pointercancel", this.release);
    this.resize();
    try {
      await this.nodeRenderer.init();
      this.report(this.backendLabel(), "AWAITING CONTACT");
    } catch {
      this.report("NODE RENDERER UNAVAILABLE", "THE BASELINE REMAINS AVAILABLE");
    }
    this.animate();
  }

  private onPointer = (event: PointerEvent) => {
    const rect = this.nodeCanvas.getBoundingClientRect();
    this.pointerNdc.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointerNdc, this.nodeCamera);
    const hit = this.raycaster.intersectObject(this.membrane)[0];
    if (!hit) return;
    this.pointer.copy(this.membrane.worldToLocal(hit.point.clone()));
    if (event.type === "pointerdown") this.beginReaction();
    this.nodeCanvas.setPointerCapture?.(event.pointerId);
  };

  private release = () => {
    if (performance.now() - this.reactionStartedAt > 220) this.report(this.backendLabel(), "RESPONSE IN PROGRESS · CREATURE RECOVERING");
  };

  private beginReaction() {
    const reactions: Reaction[] = ["withdraw", "contract", "strike"];
    this.reaction = reactions[this.contactCount++ % reactions.length]!;
    this.reactionStartedAt = performance.now();
    this.recoilDirection.copy(this.pointer).setZ(0);
    if (this.recoilDirection.lengthSq() < 0.01) this.recoilDirection.set(1, 0, 0);
    this.recoilDirection.normalize();
    this.strike.value = this.reaction === "strike" ? 1 : 0;
    const copy = this.reaction === "withdraw" ? "DEFENSIVE WITHDRAWAL · BODY MOVING AWAY" : this.reaction === "contract" ? "DEFENSIVE CONTRACTION · TISSUE SEALING" : "DEFENSIVE STRIKE · FILAMENTS EXTENDING";
    this.report(this.backendLabel(), copy);
  }

  private backendLabel() {
    const backend = this.nodeRenderer.backend as unknown as { isWebGPUBackend?: boolean } | undefined;
    return backend?.isWebGPUBackend ? "WEBGPU · NODE MATERIAL ACTIVE" : "WEBGL FALLBACK · NODE MATERIAL ACTIVE";
  }

  private resize() {
    for (const [canvas, renderer, camera] of [[this.legacyCanvas, this.legacyRenderer, this.legacyCamera], [this.nodeCanvas, this.nodeRenderer, this.nodeCamera]] as const) {
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
  }

  private animate = () => {
    if (this.disposed) return;
    const seconds = (performance.now() - this.startedAt) / 1000;
    const responseAge = Math.max(0, (performance.now() - this.reactionStartedAt) / 1300);
    const responseStrength = responseAge < 1 ? Math.sin(responseAge * Math.PI) : 0;
    this.time.value = seconds;
    this.response.value = responseStrength;
    if (this.nodeBody) {
      this.responsePosition.set(0, 0, 0);
      this.nodeBody.scale.setScalar(1);
      this.nodeBody.rotation.set(-0.16, 0, 0);
      if (this.reaction === "withdraw") {
        this.responsePosition.copy(this.recoilDirection).multiplyScalar(-0.42 * responseStrength);
        this.nodeBody.rotation.z = this.recoilDirection.x * 0.25 * responseStrength;
      } else if (this.reaction === "contract") {
        this.nodeBody.scale.set(1 - responseStrength * 0.19, 1 - responseStrength * 0.26, 1 - responseStrength * 0.19);
      } else if (this.reaction === "strike") {
        this.responsePosition.copy(this.recoilDirection).multiplyScalar(0.13 * responseStrength);
        this.nodeBody.rotation.z = -this.recoilDirection.x * 0.16 * responseStrength;
      }
      this.nodeBody.position.copy(this.responsePosition);
    }
    const baseline = this.legacyScene.children.find((child) => child instanceof THREE.Group);
    if (baseline) baseline.scale.setScalar(1 + Math.sin(seconds * 2) * 0.018);
    this.legacyRenderer.render(this.legacyScene, this.legacyCamera);
    this.nodeRenderer.render(this.nodeScene, this.nodeCamera);
    this.frame = requestAnimationFrame(this.animate);
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.resizeObserver.disconnect();
    this.nodeCanvas.removeEventListener("pointerdown", this.onPointer);
    this.nodeCanvas.removeEventListener("pointermove", this.onPointer);
    this.nodeCanvas.removeEventListener("pointerleave", this.release);
    this.nodeCanvas.removeEventListener("pointerup", this.release);
    this.nodeCanvas.removeEventListener("pointercancel", this.release);
    this.legacyScene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        const material = object.material as LivingMaterial | LivingMaterial[];
        (Array.isArray(material) ? material : [material]).forEach((item) => item.dispose());
      }
    });
    this.nodeScene.traverse((object) => {
      if (object instanceof THREE.Mesh && object !== this.membrane) object.geometry.dispose();
    });
    this.legacyRenderer.dispose();
    this.nodeRenderer.dispose();
  }
}
