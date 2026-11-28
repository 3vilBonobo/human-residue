<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { chromaticHues, describeSpecimen } from "./specimen";
import * as THREE from "three";
import { createPublicSpecimen } from "./renderer";
import SensoryInstinct from "./SensoryInstinct.vue";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createGenome, families, materials, type Family, type Genome, type Material } from "../engine/genome";

type Trace = { gesture: number[]; resonance: number[]; thought: string; instinct: number[] };
const trace = ref<Trace>({
  gesture: [0.55, 0.5, 0.48],
  resonance: [0.45, 0.5, 0.35],
  thought: "",
  instinct: [0.5, 0.4, 0.5, 0.5, 0],
});
const stage = ref(-1),
  pointerDown = ref(false),
  gesturePoints = ref<{ x: number; y: number; t: number }[]>([]),
  thought = ref(""),
  choice = ref([0.5, 0.4, 0.5, 0.5, 0]),
  micState = ref("Microphone inactive · or choose an alternative."),
  audioLevel = ref(0),
  paused = ref(false),
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  micStatus = ref<"inactive" | "requesting" | "listening" | "captured" | "unavailable">("inactive"),
  soundSamples = ref(0),
  resonanceBins = ref<number[]>(Array(64).fill(0)),
  genesis = ref(false),
  genesisLine = ref("Traces collected."),
  stageReady = ref(false),
  textHash = ref(0);
const canvas = ref<HTMLCanvasElement | null>(null),
  surface = ref<HTMLCanvasElement | null>(null),
  active = ref<Genome | null>(null),
  micOn = ref(false),
  error = ref(""),
  rendering = ref(false),
  about = ref(false),
  preservation = ref(false),
  aboutDialog = ref<HTMLDialogElement | null>(null);
const steps = ["Gesture", "Resonance", "Thought", "Instinct"],
  currentName = computed(() => (active.value ? species(active.value).name : "")),
  currentDesc = computed(() => (active.value ? species(active.value).description : ""));
let renderer: THREE.WebGLRenderer | undefined,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  controls: OrbitControls,
  root: THREE.Group,
  raf = 0,
  resize: ResizeObserver | undefined,
  stream: MediaStream | undefined,
  audio: AudioContext | undefined,
  analyser: AnalyserNode | undefined,
  clock = new THREE.Clock(),
  genome: Genome | undefined;
let micRequest = 0,
  generationRequest = 0;
const rand = (seed: number) => {
  let x = seed >>> 0;
  return () => {
    x = (x + 0x6d2b79f5) >>> 0;
    let t = x;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const hashText = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
};
const species = (g: Genome) => describeSpecimen(g, paused.value || reduced);
const formNames = [
  "Radial lattice",
  "Joined chambers",
  "Bell and filaments",
  "Branching network",
  "Cellular colony",
  "Interlaced loops",
];
const materialNames = ["Glassy", "Luminous", "Mineral", "Rough", "Membrane"];
async function showPreservation() {
  preservation.value = true;
  await nextTick();
  const heading = document.getElementById("preservation");
  heading?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  heading?.focus();
}
function openAbout() {
  about.value = true;
  nextTick(() => aboutDialog.value?.showModal());
}
function closeAbout() {
  aboutDialog.value?.close();
  about.value = false;
}
function setFeature(which: number, v: number) {
  choice.value[which] = v;
  trace.value.instinct = [...choice.value];
}
function setChoices(value: number[]) {
  choice.value = value;
  trace.value.instinct = [...value];
}
function drawGesture() {
  const c = surface.value;
  if (!c) return;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(devicePixelRatio || 1, 2),
    r = c.getBoundingClientRect();
  if (c.width !== Math.round(r.width * dpr) || c.height !== Math.round(r.height * dpr)) {
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, r.width, r.height);
  ctx.fillStyle = "#0b100f";
  ctx.fillRect(0, 0, r.width, r.height);
  ctx.strokeStyle = "rgba(187,205,185,.14)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(r.width / 2, r.height / 2, 60 + i * 32, 30 + i * 18, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 1; i < gesturePoints.value.length; i++) {
    const p = gesturePoints.value[i]!,
      q = gesturePoints.value[i - 1]!,
      speed = Math.hypot(p.x - q.x, p.y - q.y);
    ctx.beginPath();
    ctx.moveTo(q.x * r.width, q.y * r.height);
    ctx.lineTo(p.x * r.width, p.y * r.height);
    ctx.strokeStyle = `hsla(${155 + (i / gesturePoints.value.length) * 90},62%,${58 + (i % 15)}%,${0.38 + (i / gesturePoints.value.length) * 0.6})`;
    ctx.lineWidth = 2 + Math.min(18, speed * 120);
    ctx.lineCap = "round";
    ctx.shadowBlur = 14;
    ctx.shadowColor = "#58d8c4";
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  gesturePoints.value.forEach((p, i) => {
    if (i % 5) return;
    ctx.fillStyle = `rgba(208,178,116,${0.2 + (i / gesturePoints.value.length) * 0.65})`;
    ctx.beginPath();
    ctx.arc(p.x * r.width, p.y * r.height, 1.5 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  });
}
function point(e: PointerEvent) {
  if (!pointerDown.value || !surface.value) return;
  const r = surface.value.getBoundingClientRect();
  gesturePoints.value.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, t: e.timeStamp });
  drawGesture();
}
function finishGesture() {
  pointerDown.value = false;
  const p = gesturePoints.value;
  if (p.length > 1) {
    let distance = 0,
      turn = 0;
    for (let i = 1; i < p.length; i++) {
      const a = p[i]!,
        b = p[i - 1]!;
      distance += Math.hypot(a.x - b.x, a.y - b.y);
      if (i > 1) {
        const z = p[i - 2]!;
        turn += Math.abs(
          Math.atan2(
            (a.y - b.y) * (b.x - z.x) - (a.x - b.x) * (b.y - z.y),
            (a.x - b.x) * (b.x - z.x) + (a.y - b.y) * (b.y - z.y),
          ),
        );
      }
    }
    trace.value.gesture = [
      Math.min(1, distance * 1.8),
      Math.min(1, turn / Math.PI / 3),
      Math.min(1, p.length / 300 + (distance / Math.max(0.1, (p[p.length - 1]!.t - p[0]!.t) / 1000)) * 0.1),
      Math.atan2(p[p.length - 1]!.y - p[0]!.y, p[p.length - 1]!.x - p[0]!.x),
    ];
  } else trace.value.gesture = [0.4, 0.6, 0.2];
  stage.value = 1;
}
async function startMic() {
  if (micStatus.value === "requesting") return;
  stopMic();
  const request = ++micRequest;
  soundSamples.value = 0;
  micStatus.value = "requesting";
  micState.value = "Requesting microphone permission…";
  try {
    const input = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (request !== micRequest || stage.value !== 1) {
      input.getTracks().forEach((t) => t.stop());
      return;
    }
    stream = input;
    const context = new AudioContext();
    audio = context;
    await context.resume();
    if (request !== micRequest || stage.value !== 1) return;
    analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(input).connect(analyser);
    micOn.value = true;
    micStatus.value = "listening";
    micState.value = "Listening · make a sound to shape the specimen.";
  } catch {
    if (request !== micRequest) return;
    stopMic();
    micStatus.value = "unavailable";
    micState.value = "Microphone unavailable or denied. Choose a resonance below or continue.";
  }
}
function stopMic() {
  micRequest++;
  stream?.getTracks().forEach((t) => t.stop());
  stream = undefined;
  if (audio && audio.state !== "closed") void audio.close().catch(() => {});
  audio = undefined;
  analyser = undefined;
  micOn.value = false;
  audioLevel.value = 0;
  resonanceBins.value = Array(64).fill(0);
  if (micStatus.value !== "unavailable") {
    micStatus.value = soundSamples.value > 12 ? "captured" : "inactive";
    micState.value =
      soundSamples.value > 12
        ? "Sound captured · microphone stopped."
        : "Microphone inactive · choose an alternative or continue.";
  }
}
function resonance(v: number[]) {
  trace.value.resonance = v;
  stage.value = 2;
  stopMic();
}
function skipGesture() {
  gesturePoints.value = [];
  trace.value.gesture = [0.35, 0.4, 0.25];
  stage.value = 1;
}
function skipResonance() {
  trace.value.resonance = [0.42, 0.5, 0.3];
  stage.value = 2;
  stopMic();
}
function submitThought() {
  trace.value.thought = thought.value;
  textHash.value = hashText(thought.value);
  stage.value = 3;
}
async function makeGenome() {
  if (genesis.value) return;
  const request = ++generationRequest;
  error.value = "";
  preservation.value = false;
  const t = trace.value,
    seed =
      (hashText(t.thought) +
        Math.round(t.gesture[0]! * 10007) +
        Math.round(t.gesture[1]! * 1009) +
        Math.round(t.resonance[0]! * 811) +
        t.instinct.reduce((a, b) => a + Math.round(b * 101), 0) +
        crypto.getRandomValues(new Uint32Array(1))[0]!) >>>
      0;
  const attraction = Math.min(5, Math.floor(t.instinct[1]! * 6)),
    traceFamily = Math.min(
      5,
      Math.floor((t.gesture[1]! * 0.5 + t.resonance[1]! * 0.3 + ((t.thought.length % 17) / 17) * 0.2) * 6),
    );
  const family: Family = families[seed % 10 < 9 ? attraction : traceFamily]!;
  const material: Material = materials[Math.min(materials.length - 1, Math.floor(t.instinct[2]! * materials.length))]!;
  const g = createGenome(seed, family, material);
  const palettes = [
      [188, 202, 215],
      [142, 166, 292],
      [22, 350, 42],
      [275, 195, 32],
      [42, 28, 186],
      [322, 176, 65],
    ],
    palette = palettes[Math.min(5, Math.floor(t.instinct[4]! * 6))]!;
  g.hue = palette[0]!;
  g.phase = t.gesture[3] ?? g.phase;
  g.elongation = THREE.MathUtils.clamp(0.72 + t.gesture[0]! * 1.1, 0.72, 1.82);
  g.asymmetry = THREE.MathUtils.clamp(0.12 + t.gesture[1]! * 0.78, 0.12, 0.9);
  g.complexity = THREE.MathUtils.clamp(0.2 + t.resonance[1]! * 0.65 + t.thought.length / 500, 0.2, 1);
  g.chambers = 5 + Math.floor((t.thought.length % 20) + t.instinct[0]! * 5);
  g.appendages = 3 + Math.floor(t.gesture[2]! * 12 + t.resonance[2]! * 8);
  g.density = 0.28 + t.instinct[3]! * 0.65;
  g.width = 0.5 + t.instinct[0]! * 0.8;
  active.value = g;
  genesis.value = true;
  stage.value = 5;
  stageReady.value = false;
  genesisLine.value = "A trace begins to take form.";
  await nextTick();
  if (request !== generationRequest) return;
  if (!renderer) {
    genesis.value = false;
    error.value = error.value || "The specimen viewer could not start. Try generating again.";
    return;
  }
  build();
  if (!rendering.value) {
    genesis.value = false;
    return;
  }
  renderer.render(scene, camera);
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  if (request !== generationRequest) return;
  const lines = ["The trace gathers into light.", "A membrane learns its edge.", "An unfamiliar presence holds."];
  if (!reduced)
    for (let i = 0; i < lines.length; i++) {
      await new Promise((r) => setTimeout(r, 520));
      if (request !== generationRequest) return;
      genesisLine.value = lines[i];
    }
  genesis.value = false;
  stageReady.value = true;
  stage.value = 4;
}
let paletteMats: THREE.Material[] = [];
let surfacePattern: THREE.CanvasTexture | undefined;
function makeSurfacePattern(seed: number) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!,
    r = rand(seed);
  x.fillStyle = "#777";
  x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 850; i++) {
    const px = r() * 128,
      py = r() * 128,
      v = Math.floor(70 + r() * 145);
    x.fillStyle = `rgba(${v},${v},${v},${0.08 + r() * 0.26})`;
    x.beginPath();
    x.arc(px, py, 0.4 + r() * 2.5, 0, Math.PI * 2);
    x.fill();
  }
  for (let i = 0; i < 22; i++) {
    x.strokeStyle = `rgba(220,230,225,${0.08 + r() * 0.17})`;
    x.lineWidth = 0.4 + r() * 0.6;
    x.beginPath();
    const y = r() * 128;
    x.moveTo(0, y);
    x.bezierCurveTo(36, y + (r() - 0.5) * 28, 86, y + (r() - 0.5) * 28, 128, y + (r() - 0.5) * 36);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}
const mat = (color: number | THREE.Color, roughness = 0.38, metalness = 0.1, opacity = 1, emissive = 0) => {
  const material = active.value?.material;
  const translucent = material === "Vitreous" || material === "Membranous";
  const surface = new THREE.MeshPhysicalMaterial({
    color,
    roughness: material === "Mineralized" ? 0.88 : material === "Engraved" ? 0.72 : roughness,
    metalness: material === "Mineralized" ? 0.02 : metalness,
    opacity: translucent ? (material === "Membranous" ? 0.64 : opacity) : 1,
    transparent: translucent,
    transmission: translucent ? 0.22 : 0,
    thickness: 0.7,
    clearcoat: translucent ? 0.42 : 0,
    emissive: material === "Bioluminescent" ? color : emissive,
    emissiveIntensity: material === "Bioluminescent" ? 0.5 : 0,
    side: THREE.DoubleSide,
  });
  surface.bumpMap = surfacePattern ?? null;
  surface.bumpScale = material === "Mineralized" ? 0.016 : 0.035;
  surface.iridescence = material === "Vitreous" || material === "Membranous" ? 0.48 : 0;
  surface.iridescenceIOR = 1.28;
  return surface;
};
function tube(a: THREE.Vector3, b: THREE.Vector3, r: number, r2 = 0.003, colorMat?: THREE.Material) {
  const d = b.clone().sub(a),
    geo = new THREE.CylinderGeometry(r2, r * (0.6 + (active.value?.density ?? 0.5)), d.length(), 12, 3);
  geo.translate(0, d.length() / 2, 0);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, colorMat ?? ivory);
  m.position.copy(a);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  root.add(m);
  m.userData.pulse = true;
  m.userData.phase = a.x * 3 + a.y * 4;
}
let ivory: THREE.Material;
function build() {
  if (!scene || !active.value) return;
  rendering.value = false;
  error.value = "";
  try {
    genome = active.value;
    if (root) {
      scene.remove(root);
      root.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const m = o.material;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m.dispose();
        }
      });
    }
    surfacePattern?.dispose();
    surfacePattern = makeSurfacePattern(active.value.seed);
    root = new THREE.Group();
    scene.add(root);
    const g = genome,
      r = rand(g.seed),
      palette = chromaticHues(g.hue);
    paletteMats = [
      mat(new THREE.Color().setHSL(palette[0]! / 360, 0.9, 0.43), 0.25, 0.14, 0.72, 0x063c58),
      mat(new THREE.Color().setHSL(palette[1]! / 360, 0.92, 0.48), 0.28, 0.12, 0.92, 0x4b155d),
      mat(new THREE.Color().setHSL(palette[2]! / 360, 0.9, 0.5), 0.23, 0.08, 1, 0x152b13),
      mat(new THREE.Color().setHSL(palette[3]! / 360, 0.86, 0.52), 0.32, 0.18, 0.78, 0x332006),
    ];
    ivory = mat(0xd8d8cb, 0.48, 0.18);
    const tissue = paletteMats[0]!,
      gold = paletteMats[3]!,
      blob = (x: number, y: number, z: number, s: number, m: THREE.Material) => {
        const geo = new THREE.SphereGeometry(s, 40, 28);
        const pos = geo.attributes.position;
        for (let j = 0; j < pos.count; j++) {
          const vx = pos.getX(j),
            vy = pos.getY(j),
            vz = pos.getZ(j),
            w = 1 + (0.015 + g.complexity * 0.04) * Math.sin(vx * 17 + g.seed * 0.001) * Math.sin(vy * 13 + g.phase);
          pos.setXYZ(j, vx * w + g.asymmetry * 0.04 * Math.sin(vy * 13 + g.phase), vy * w, vz * w);
        }
        geo.computeVertexNormals();
        const o = new THREE.Mesh(geo, m);
        o.position.set(x, y, z);
        root.add(o);
        o.userData.baseScale = o.scale.clone();
        o.userData.pulse = true;
        o.userData.phase = r() * 6;
        return o;
      };
    root.add(createPublicSpecimen(g, { materialSeed: g.materialSeed ?? g.seed ^ 0x8da6b343 }));
    root.traverse((o) => {
      if (o.userData.pulse) o.userData.baseScale = o.scale.clone();
    });
    root.userData.baseScale = new THREE.Vector3(1, 1, 1);
    root.scale.copy(root.userData.baseScale);
    const sphere = new THREE.Box3().setFromObject(root).getBoundingSphere(new THREE.Sphere());
    if (!Number.isFinite(sphere.radius) || sphere.radius <= 0)
      throw new Error("The generated specimen has no visible geometry.");
    camera.position.set(
      sphere.center.x,
      sphere.center.y + 0.2,
      sphere.center.z +
        Math.max(2.8, sphere.radius * (g.family === "Tentacularia" ? 3.15 : g.family === "Mycelia" ? 3.25 : 2.95)),
    );
    camera.lookAt(sphere.center);
    controls.target.copy(sphere.center);
    controls.update();
    controls.saveState();
    root.userData.specimen = active.value.seed;
    rendering.value = true;
  } catch (e) {
    error.value = `Specimen generation failed: ${e instanceof Error ? e.message : String(e)}`;
    console.error(error.value, e);
  }
}
function animate() {
  raf = requestAnimationFrame(animate);
  if (document.hidden) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  if (analyser) {
    const data = new Uint8Array(analyser.frequencyBinCount),
      wave = new Uint8Array(analyser.fftSize);
    analyser.getByteFrequencyData(data);
    analyser.getByteTimeDomainData(wave);
    const rms = Math.sqrt(wave.reduce((sum, v) => sum + (v - 128) ** 2, 0) / wave.length) / 128;
    audioLevel.value = rms;
    resonanceBins.value = Array.from(data.slice(0, 64), (v) => v / 255);
    if (rms > 0.018) {
      soundSamples.value++;
      micStatus.value = soundSamples.value > 12 ? "captured" : "listening";
      micState.value =
        soundSamples.value > 12
          ? "Sound captured · your sound is shaping the specimen."
          : "Sound detected · gathering its resonance…";
      trace.value.resonance = [rms, data[5]! / 255, data[32]! / 255];
    } else {
      micStatus.value = soundSamples.value > 12 ? "captured" : "listening";
      micState.value =
        soundSamples.value > 12 ? "Sound captured · listening continues." : "Listening · waiting for sound.";
    }
  }
  if (!renderer) return;
  if (root && !paused.value && !reduced) {
    root.rotation.y += dt * 0.12;
    root.scale
      .copy(root.userData.baseScale ?? new THREE.Vector3(1, 1, 1))
      .multiplyScalar(1 + 0.009 * Math.sin(clock.elapsedTime));
    root.traverse((o) => {
      if (o.userData.surfaceUniforms) o.userData.surfaceUniforms.value = clock.elapsedTime;
      if (o.userData.pulse) {
        if (!o.userData.baseScale) o.userData.baseScale = o.scale.clone();
        o.scale
          .copy(o.userData.baseScale)
          .multiplyScalar(1 + 0.035 * Math.sin(clock.elapsedTime * 1.2 + o.userData.phase));
      }
    });
  }
  if (controls) controls.autoRotate = !paused.value && !reduced;
  controls?.update();
  renderer.render(scene, camera);
}
async function start() {
  stage.value = 0;
  gesturePoints.value = [];
  await nextTick();
  drawGesture();
}
function back() {
  if (stage.value === 1) stage.value = 0;
  else if (stage.value > 1 && stage.value < 4) stage.value--;
  else if (stage.value === 4) stage.value = 3;
  stopMic();
}
function restart() {
  generationRequest++;
  soundSamples.value = 0;
  micStatus.value = "inactive";
  stopMic();
  gesturePoints.value = [];
  pointerDown.value = false;
  preservation.value = false;
  genesis.value = false;
  stageReady.value = false;
  soundSamples.value = 0;
  error.value = "";
  if (root) {
    root.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        const m = o.material;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else m.dispose();
      }
    });
    root.clear();
  }
  active.value = null;
  stage.value = -1;
  trace.value = {
    gesture: [0.55, 0.5, 0.48],
    resonance: [0.45, 0.5, 0.35],
    thought: "",
    instinct: [0.5, 0.4, 0.5, 0.5, 0],
  };
  thought.value = "";
  choice.value = [0.5, 0.4, 0.5, 0.5, 0];
}
function exportPng(plate = false) {
  if (!renderer || !active.value || !stageReady.value) return;
  try {
    renderer.render(scene, camera);
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = plate ? 1800 : 1200;
    const x = c.getContext("2d")!;
    x.fillStyle = "#0b100f";
    x.fillRect(0, 0, c.width, c.height);
    const image = renderer.domElement,
      box = plate ? { x: 90, y: 100, w: 1020, h: 900 } : { x: 40, y: 40, w: 1120, h: 1120 };
    const scale = Math.min(box.w / image.width, box.h / image.height),
      w = image.width * scale,
      h = image.height * scale;
    x.drawImage(image, box.x + (box.w - w) / 2, box.y + (box.h - h) / 2, w, h);
    if (plate) {
      const g = active.value,
        sp = describeSpecimen(g, true);
      x.fillStyle = "#e5e2d8";
      x.font = "18px Arial";
      x.fillText("HUMAN RESIDUE / ARCHIVAL PLATE", 76, 1060);
      x.font = "italic 56px Georgia";
      x.fillText(sp.name, 76, 1140);
      x.font = "20px Arial";
      x.fillText(`${g.family} · ${g.material} · HR-${g.seed.toString(16).toUpperCase()}`, 76, 1190);
      x.font = "25px Georgia";
      let y = 1260,
        line = "";
      for (const word of sp.description.split(" ")) {
        const next = line ? line + " " + word : word;
        if (x.measureText(next).width > 1048) {
          x.fillText(line, 76, y);
          y += 38;
          line = word;
        } else line = next;
      }
      x.fillText(line, 76, y);
      x.font = "19px Arial";
      x.fillText("ORIGIN SEQUENCE  /  GESTURE → RESONANCE → THOUGHT → INSTINCT", 76, 1610);
      x.fillText("A biology of the intangible. / A specimen of speculative life.", 76, 1680);
    }
    const a = document.createElement("a");
    a.download = `human-residue-${active.value.seed}${plate ? "-archival-plate" : ""}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
  } catch {
    error.value = "The image could not be saved. Please try again.";
  }
}
function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void canvas.value?.requestFullscreen();
}
function initializeViewer(element: HTMLCanvasElement) {
  if (renderer) return;
  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color("#0b100f");
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    renderer = new THREE.WebGLRenderer({
      canvas: element,
      preserveDrawingBuffer: true,
      antialias: true,
      alpha: false,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    scene.add(new THREE.HemisphereLight(0xd8e1d8, 0x17201c, 1.15));
    const key = new THREE.DirectionalLight(0xf5e5c9, 2.1);
    key.position.set(-3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x8aa9a3, 1.15);
    rim.position.set(3, -1, -4);
    scene.add(rim);
    controls = new OrbitControls(camera, element);
    controls.enableDamping = true;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 0.22;
    root = new THREE.Group();
    scene.add(root);
    resize = new ResizeObserver((es) => {
      const b = es[0]?.contentRect;
      if (!b || !renderer) return;
      renderer.setSize(b.width, b.height, false);
      camera.aspect = b.width / b.height;
      camera.updateProjectionMatrix();
    });
    resize.observe(element);
    if (active.value) build();
  } catch (e) {
    error.value = `WebGL could not start: ${e instanceof Error ? e.message : String(e)}`;
    console.error(error.value, e);
  }
}
watch(
  canvas,
  (element) => {
    if (element) initializeViewer(element);
    else {
      resize?.disconnect();
      controls?.dispose();
      renderer?.dispose();
      renderer = undefined;
    }
  },
  { flush: "post" },
);
onMounted(animate);
watch(thought, (value) => {
  textHash.value = hashText(value);
});
watch(stage, async (value) => {
  await nextTick();
  if (value === 0) drawGesture();
  document.querySelector<HTMLElement>(".arrival h1,.prompt h1,.specimen-head h1")?.focus();
});
onUnmounted(() => {
  generationRequest++;
  cancelAnimationFrame(raf);
  resize?.disconnect();
  stopMic();
  controls?.dispose();
  renderer?.dispose();
});
</script>
<template>
  <main class="shell">
    <header class="top">
      <a class="brand" href="#" @click.prevent="restart">HUMAN RESIDUE</a
      ><span class="edition">A BIOLOGY OF THE INTANGIBLE</span
      ><button class="about-link" @click="openAbout">About</button>
    </header>
    <section v-if="stage === -1" class="arrival">
      <div class="arrival-copy">
        <p class="eyebrow">00 — PROLOGUE</p>
        <h1 tabindex="-1">HUMAN<br />RESIDUE</h1>
        <p class="identity-subtitle">A biology of the intangible.</p>
        <h2>Existence leaves evidence.</h2>
        <p class="introduction">
          Through gesture, resonance, language and instinct, fragments of human presence are translated into an
          unfamiliar form of life.
        </p>
        <p class="quiet">An experiment in alternative embodiment.</p>
        <button class="primary" @click="start">Leave a trace <span aria-hidden="true">↗</span></button>
        <p class="privacy">Inputs are processed on this device, without recording or transmission.</p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="halo"></div>
        <div class="hero-orb"><span></span><i></i><b></b></div>
        <small>FIG. 00 · ANATOMY BEFORE APPEARANCE</small>
      </div>
    </section>
    <section v-else-if="stage < 4" class="journey">
      <div class="journey-head">
        <span class="eyebrow">0{{ stage + 1 }} — {{ steps[stage] }}</span>
        <div class="progress" :aria-label="`Chapter ${stage + 1} of 4 human traces`" role="img">
          <i v-for="(_, i) in steps" :key="i" :class="{ on: i <= stage }"></i>
        </div>
        <button class="quiet-button" @click="stage === 0 ? restart() : back()">← Back</button>
      </div>
      <template v-if="stage === 0">
        <div class="prompt">
          <h1 tabindex="-1">The anatomy of movement.</h1>
          <p class="concept">Every movement inscribes a trace.</p>
          <p class="instruction" id="gesture-instruction">
            Draw freely within the field. The rhythm, direction and curvature of your movements will influence the
            anatomy of the resulting specimen.
          </p>
        </div>
        <canvas
          ref="surface"
          class="gesture"
          @pointerdown="
            pointerDown = true;
            ($event.currentTarget as HTMLCanvasElement).setPointerCapture($event.pointerId);
            point($event);
          "
          @pointermove="point"
          @pointerup="pointerDown = false"
          @pointercancel="pointerDown = false"
          aria-label="Drawing field: use mouse or touch; skip gesture to continue without drawing"
          aria-describedby="gesture-instruction"></canvas>
        <p class="capture" role="status">
          {{ gesturePoints.length ? "Movement captured · " + gesturePoints.length + " points" : "Drawing field ready" }}
        </p>
        <div class="actions">
          <button
            class="text-button"
            @click="
              gesturePoints = [];
              drawGesture();
            ">
            Clear traces
          </button>
          <div class="action-group">
            <button class="text-button" @click="skipGesture">Skip gesture</button
            ><button class="primary" @click="finishGesture">Continue <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </template>
      <template v-else-if="stage === 1">
        <div class="prompt">
          <h1 tabindex="-1">The invisible frequency.</h1>
          <p class="concept">Presence extends beyond the visible.</p>
          <p class="instruction">Speak, hum, whisper or let the sounds around you become part of the work.</p>
        </div>
        <div class="resonance" :data-capture-state="micStatus">
          <div class="wave" aria-hidden="true">
            <i v-for="i in 42" :key="i" :style="{ height: `${micOn ? 4 + (resonanceBins[i] || 0) * 88 : 4}%` }" />
          </div>
          <p role="status">{{ micState }}</p>
          <div class="level">
            <label for="audio-level">Live input</label
            ><meter id="audio-level" min="0" max="1" :value="Math.min(1, audioLevel)" /><span>{{
              micOn ? Math.round(audioLevel * 100) + "%" : "—"
            }}</span>
          </div>
        </div>
        <div class="actions">
          <button class="text-button" :disabled="micStatus === 'requesting'" @click="micOn ? stopMic() : startMic()">
            {{
              micOn ? "Stop microphone" : micStatus === "requesting" ? "Requesting permission…" : "Enable microphone"
            }}
          </button>
          <div class="action-group">
            <button class="text-button" @click="skipResonance">Skip sound</button
            ><button
              class="primary"
              @click="
                stage = 2;
                stopMic();
              ">
              Continue <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <fieldset class="sound-alternatives">
          <legend>Or choose a resonance without a microphone</legend>
          <div class="choice-row">
            <button @click="resonance([0.25, 0.2, 0.15])">Soft</button
            ><button @click="resonance([0.55, 0.55, 0.35])">Pulsing</button
            ><button @click="resonance([0.85, 0.8, 0.7])">Dense</button>
          </div>
        </fieldset>
        <p class="privacy">
          Microphone optional. Live signals are analysed locally; no audio is recorded or transmitted.
        </p>
      </template>
      <template v-else-if="stage === 2">
        <div class="prompt">
          <h1 tabindex="-1">The architecture of language.</h1>
          <p class="concept">Give form to something immaterial.</p>
          <p class="instruction">
            Leave a word, a thought or a fragment of memory. Its structural patterns will become part of the specimen.
          </p>
        </div>
        <div class="thought-frame">
          <textarea
            v-model="thought"
            maxlength="500"
            placeholder="A word, a thought, a fragment…"
            aria-label="Optional word, thought or memory"
            aria-describedby="thought-privacy"></textarea
          ><span>{{ thought.length }} / 500</span>
          <div
            aria-hidden="true"
            class="thought-orbit"
            :style="{
              transform: `rotate(${textHash % 360}deg) scale(${1 + Math.min(thought.length, 100) / 400})`,
              borderRadius: `${25 + (textHash % 35)}% ${65 - (textHash % 35)}% 50% 50%`,
            }"></div>
        </div>
        <div class="actions">
          <button
            class="text-button"
            @click="
              thought = '';
              submitThought();
            ">
            Skip thought</button
          ><button class="primary" @click="submitThought">Continue <span aria-hidden="true">→</span></button>
        </div>
        <p class="privacy" id="thought-privacy">
          Text structure informs the anatomy. Your words are not included in the exported artwork.
        </p>
      </template>
      <template v-else-if="stage === 3">
        <SensoryInstinct :choice="choice" @update="setChoices" @back="back" @finish="makeGenome" />
      </template>
    </section>
    <section v-else class="specimen" :aria-busy="genesis">
      <div class="specimen-head">
        <div>
          <p class="eyebrow">{{ stage === 5 ? "05 — MORPHOGENESIS" : "06 — MANIFESTATION" }}</p>
          <h1 tabindex="-1">{{ stage === 5 ? "Becoming." : "An alternative embodiment." }}</h1>
          <p class="classify">
            {{ stage === 5 ? "The familiar dissolves. Another form emerges." : "A specimen of speculative life." }}
          </p>
        </div>
        <button v-if="!genesis" class="quiet-button" @click="restart">Start again ↗</button>
      </div>
      <div class="specimen-grid">
        <div class="viewer">
          <canvas ref="canvas" aria-label="Three dimensional specimen; drag to rotate or use the view buttons"></canvas
          ><span class="view-note">{{ stageReady ? "DRAG TO ROTATE · SCROLL TO ZOOM" : "RESOLVING ANATOMY" }}</span>
          <div v-if="!stageReady" class="genesis" role="status">
            <div class="genesis-prism" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
            <p>{{ error ? "Generation interrupted." : genesisLine }}</p>
          </div>
          <div v-if="stageReady" class="view-tools">
            <button @click="paused = !paused">{{ paused ? "Resume" : "Pause" }}</button
            ><button @click="root.rotation.y += 0.3">Rotate left</button
            ><button @click="root.rotation.y -= 0.3">Rotate right</button
            ><button @click="controls.reset()">Reset view</button
            ><button @click="toggleFullscreen()">Fullscreen</button>
          </div>
        </div>
        <aside v-if="stageReady" class="specimen-copy">
          <p class="eyebrow">SPECIMEN HR—{{ active?.seed.toString(16).toUpperCase() }}</p>
          <h2 class="species-name">{{ currentName }}</h2>
          <p class="classify">{{ active?.family }} · {{ active?.material }}</p>
          <h3 class="eyebrow">ANATOMICAL CHARACTERISTICS</h3>
          <p>{{ currentDesc }}</p>
          <blockquote>{{ active ? species(active).note : "" }}</blockquote>
          <div class="influence">
            <h3 class="eyebrow">ORIGIN SEQUENCE</h3>
            <p>Gesture → resonance → thought → instinct</p>
            <p>
              Gesture informs body proportions and filament count. Sound levels and frequency bands contribute to the
              synthetic genome. Text length informs chamber count. Attraction guides the lineage and light. Held tension
              changes proportions and density. Contact influences the surface.
            </p>
            <p>Morphological lineage · {{ active?.family }}</p>
            <p>Specimen notes · a procedural interpretation of human traces.</p>
          </div>
          <button class="primary" :aria-expanded="preservation" @click="showPreservation">
            Preserve this specimen <span aria-hidden="true">↓</span>
          </button>
        </aside>
      </div>
      <div v-if="error" class="error" role="alert">
        <p>{{ error }}</p>
        <button v-if="!stageReady && !genesis" class="text-button" @click="stage = 3">Return to the encounters</button>
      </div>
      <section v-if="preservation && stageReady" id="preservation" tabindex="-1" class="preservation">
        <p class="eyebrow">07 — PRESERVATION</p>
        <h2>Evidence of existence.</h2>
        <p class="concept">Preserve a fragment of the transformation.</p>
        <div class="exports">
          <button @click="exportPng()">Download creature artwork <span>PNG</span></button
          ><button @click="exportPng(true)">Download archival plate <span>PNG</span></button>
        </div>
        <p class="privacy">Animated export is not available in this edition.</p>
      </section>
    </section>
    <dialog
      v-if="about"
      ref="aboutDialog"
      class="modal"
      aria-labelledby="about-title"
      @cancel.prevent="closeAbout"
      @click="$event.target === aboutDialog && closeAbout()">
      <article>
        <button class="close" aria-label="Close About" @click="closeAbout">×</button>
        <p class="eyebrow">CURATORIAL STATEMENT</p>
        <h2 id="about-title">A biology of the intangible.</h2>
        <div class="curatorial">
          <p>
            Human presence extends beyond the boundaries of the physical body. It manifests in movement, vibration,
            language and the instinctive decisions that precede conscious thought.
          </p>
          <p>
            Human Residue is a participatory computational artwork that explores the possibility of giving these
            intangible traces a biological form.
          </p>
          <p>
            Through four acts of interaction, fragments of human expression are translated into a synthetic genome.
            Procedural systems interpret this genome as anatomy, generating unfamiliar organisms that inhabit the
            ambiguous territory between the organic and the artificial.
          </p>
          <p>
            Each specimen is neither a portrait nor a reconstruction of its participant. It is an alternative embodiment
            — an imagined form of life derived from the act of being.
          </p>
          <p>
            The work asks whether identity can be abstracted from appearance, whether presence can exist independently
            of its original vessel, and what new forms might emerge when human expression becomes the material of an
            artificial biology.
          </p>
        </div>
        <p class="curatorial-closing">
          Nothing is photographed.<br />Nothing is recorded.<br />Everything is transformed.
        </p>
        <div class="privacy-note">
          <h3>Privacy / local processing</h3>
          <p>
            Microphone access is optional. Live audio signals, movement, text and visual selections are processed
            locally in your browser without recording or transmission. Inputs remain in page memory until you start
            again or close the page. Only an artwork or archival plate you choose to download is saved to your device.
            The work does not access a camera.
          </p>
        </div>
        <button class="text-button" @click="closeAbout">Close About</button>
      </article>
    </dialog>
    <footer class="footer"><span>HUMAN RESIDUE</span><span>PARTICIPATORY COMPUTATIONAL ARTWORK</span></footer>
  </main>
</template>
