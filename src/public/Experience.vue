<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { describeSpecimen } from "./specimen";
import { chooseNovelGenome, anatomyKey, measureGesture, type Trace } from "../engine/traces";
import * as THREE from "three";
import { createPublicSpecimen } from "./renderer";
import { renderOrganism } from "../engine/render";
import SensoryInstinct from "./SensoryInstinct.vue";
import { openMicrophone, microphoneMessage } from "./microphone";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { Genome } from "../engine/genome";
import { CreatureBehaviour } from "./behavior";

const trace = ref<Trace>({
  gesture: [0.55, 0.5, 0.48],
  resonance: [0.45, 0.5, 0.35],
  thought: "",
  instinct: [0.5, 0.4, 0.5, 0.5, 0],
});
const stage = ref(window.location.hash === "#choose" ? -2 : -1),
  dimension = ref<"2d" | "3d" | null>(null),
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
  canvas2d = ref<HTMLCanvasElement | null>(null),
  surface = ref<HTMLCanvasElement | null>(null),
  active = ref<Genome | null>(null),
  micOn = ref(false),
  error = ref(""),
  rendering = ref(false),
  about = ref(false),
  preservation = ref(false),
  aboutDialog = ref<HTMLDialogElement | null>(null);
const exportImage = ref<{ url: string; file: File; shareable: boolean } | null>(null),
  exportBusy = ref(false),
  exportStatus = ref(""),
  expandedViewer = ref(false),
  nativeFullscreen = ref(false);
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
  analyser: AnalyserNode | undefined,
  clock = new THREE.Clock(),
  genome: Genome | undefined,
  creatureBehaviour: CreatureBehaviour | undefined;
let micRequest = 0,
  generationRequest = 0;
let micSession: ReturnType<typeof openMicrophone> | undefined;
let gesturePointer: number | undefined,
  gestureFrame = 0,
  exportRequest = 0;
const hashText = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
};
const species = (g: Genome) => describeSpecimen(g, paused.value || reduced);
const recentAnatomies: string[] = [];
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
function beginGesture(e: PointerEvent) {
  if (!e.isPrimary || e.button !== 0 || gesturePointer !== undefined) return;
  gesturePointer = e.pointerId;
  pointerDown.value = true;
  (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
  point(e);
}
function endGesture(e?: PointerEvent) {
  if (e && e.pointerId !== gesturePointer) return;
  gesturePointer = undefined;
  pointerDown.value = false;
}
function point(e: PointerEvent) {
  if (!pointerDown.value || e.pointerId !== gesturePointer || !surface.value) return;
  const r = surface.value.getBoundingClientRect();
  if (!r.width || !r.height) return;
  // Bound redraw cost on phones while retaining the complete drawing's extent.
  if (gesturePoints.value.length >= 2048)
    gesturePoints.value = gesturePoints.value.filter((_, i) => i % 2 === 0 || i === 2047);
  gesturePoints.value.push({
    x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
    y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)),
    t: e.timeStamp,
  });
  if (!gestureFrame)
    gestureFrame = requestAnimationFrame(() => {
      gestureFrame = 0;
      drawGesture();
    });
}
function finishGesture() {
  endGesture();
  Object.assign(trace.value, measureGesture(gesturePoints.value));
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
    const session = openMicrophone();
    micSession = session;
    const input = await session.ready;
    if (request !== micRequest || stage.value !== 1) return;
    analyser = input.analyser;
    const interrupted = () => {
      if (request !== micRequest) return;
      stopMic();
      micStatus.value = "unavailable";
      micState.value = "Microphone interrupted. Tap Enable microphone to reconnect, or choose a resonance below.";
    };
    input.context.onstatechange = () => {
      if (input.context.state !== "running") interrupted();
    };
    input.stream.getAudioTracks().forEach((track) => {
      track.onended = interrupted;
      track.onmute = interrupted;
    });
    micOn.value = true;
    micStatus.value = "listening";
    micState.value = "Listening · make a sound to shape the specimen.";
  } catch (cause) {
    if (request !== micRequest) return;
    stopMic();
    micStatus.value = "unavailable";
    micState.value = microphoneMessage(cause);
  }
}
function stopMic() {
  micRequest++;
  if (micSession) micSession.context.onstatechange = null;
  micSession?.dispose();
  micSession = undefined;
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
  trace.value.path = undefined;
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
  const g = chooseNovelGenome(trace.value, crypto.getRandomValues(new Uint32Array(1))[0]!, recentAnatomies, dimension.value ?? undefined);
  active.value = g;
  genesis.value = true;
  stage.value = 5;
  stageReady.value = false;
  genesisLine.value = "A trace begins to take form.";
  await nextTick();
  if (request !== generationRequest) return;
  if (dimension.value === "2d") {
    lifeTime = 0;
    rendering.value = !!canvas2d.value?.getContext("2d");
    if (!rendering.value) error.value = "The 2D specimen viewer could not start. Try generating again.";
    draw2d();
  } else {
    if (!renderer) {
      genesis.value = false;
      error.value = error.value || "The specimen viewer could not start. Try generating again.";
      return;
    }
    build();
  }
  if (!rendering.value) {
    genesis.value = false;
    return;
  }
  if (dimension.value === "3d") renderer!.render(scene, camera);
  recentAnatomies.push(anatomyKey(g));
  if (recentAnatomies.length > 4) recentAnatomies.shift();
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  if (request !== generationRequest) return;
  const lines = ["The quiet is changing.", "Something gathers in the dark.", "An unfamiliar presence holds."];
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
let lifeTime = 0;
function draw2d() {
  const element = canvas2d.value;
  const g = active.value;
  if (!element || !g) return;
  const bounds = element.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const width = Math.round(bounds.width * dpr);
  const height = Math.round(bounds.height * dpr);
  if (element.width !== width || element.height !== height) {
    element.width = width;
    element.height = height;
  }
  const context = element.getContext("2d");
  if (context) renderOrganism(context, g, 1, lifeTime * 0.12);
}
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
    root = new THREE.Group();
    scene.add(root);
    lifeTime = 0;
    const g = genome;
    const organism = createPublicSpecimen(g, { materialSeed: g.materialSeed ?? g.seed ^ 0x8da6b343 });
    root.add(organism);
    creatureBehaviour = new CreatureBehaviour(organism, g);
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
  if (dimension.value === "2d" && active.value && canvas2d.value) {
    if (!paused.value && !reduced) lifeTime += dt;
    draw2d();
  }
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
      trace.value.resonance = [rms / (rms + 0.08), data[5]! / 255, data[32]! / 255];
    } else {
      micStatus.value = soundSamples.value > 12 ? "captured" : "listening";
      micState.value =
        soundSamples.value > 12 ? "Sound captured · listening continues." : "Listening · waiting for sound.";
    }
  }
  if (!renderer) return;
  if (root && !paused.value && !reduced) {
    lifeTime += dt;
    root.traverse((o) => {
      if (o.userData.surfaceUniforms) o.userData.surfaceUniforms.value = lifeTime;
      if (o.userData.pulse) {
        if (!o.userData.baseScale) o.userData.baseScale = o.scale.clone();
        o.scale
          .copy(o.userData.baseScale)
          .multiplyScalar(1 + 0.035 * Math.sin(lifeTime * 1.2 + o.userData.phase));
      }
    });
    creatureBehaviour?.update(dt, stageReady.value);
  }
  if (controls) controls.autoRotate = !paused.value && !reduced && !creatureBehaviour?.reacting;
  controls?.update();
  renderer.render(scene, camera);
}
function start() {
  stage.value = -2;
}
function chooseDimension(value: "2d" | "3d") {
  dimension.value = value;
  stage.value = 0;
}
function back() {
  if (stage.value === 1) stage.value = 0;
  else if (stage.value > 1 && stage.value < 4) stage.value--;
  else if (stage.value === 4) stage.value = 3;
  stopMic();
}
function restart() {
  generationRequest++;
  clearExport();
  expandedViewer.value = false;
  endGesture();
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
  creatureBehaviour = undefined;
  dimension.value = null;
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
function clearExport() {
  exportRequest++;
  if (exportImage.value) URL.revokeObjectURL(exportImage.value.url);
  exportImage.value = null;
  exportBusy.value = false;
  exportStatus.value = "";
}
async function sharePng() {
  const image = exportImage.value;
  if (!image?.shareable) return;
  try {
    // The file is prepared already, so this call runs directly from the tap.
    await navigator.share({ files: [image.file], title: "Human Residue" });
    exportStatus.value = "Share sheet closed. You can also use Download PNG below.";
  } catch (cause) {
    exportStatus.value =
      cause instanceof Error && cause.name === "AbortError"
        ? "Sharing cancelled. Your image is still ready to save."
        : "Sharing is unavailable. Use Download PNG or touch and hold the preview to save it.";
  }
}
async function exportPng(plate = false) {
  if ((!renderer && dimension.value !== "2d") || !active.value || !stageReady.value || exportBusy.value) return;
  clearExport();
  const request = exportRequest;
  const filename = `human-residue-${active.value.seed}${plate ? "-archival-plate" : ""}.png`;
  exportBusy.value = true;
  exportStatus.value = "Preparing your image…";
  try {
    if (dimension.value === "3d") renderer!.render(scene, camera);
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = plate ? 1800 : 1200;
    const x = c.getContext("2d")!;
    x.fillStyle = "#0b100f";
    x.fillRect(0, 0, c.width, c.height);
    const box = plate ? { x: 90, y: 100, w: 1020, h: 900 } : { x: 40, y: 40, w: 1120, h: 1120 };
    const image = dimension.value === "2d" ? document.createElement("canvas") : renderer!.domElement;
    if (dimension.value === "2d") {
      image.width = box.w;
      image.height = box.h;
      renderOrganism(image.getContext("2d")!, active.value, 1, lifeTime * 0.12);
    }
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
      x.font = "italic 200 56px Raleway, Arial, sans-serif";
      x.fillText(sp.name, 76, 1140);
      x.font = "20px Arial";
      x.fillText(`${g.family} · ${g.material} · HR-${g.seed.toString(16).toUpperCase()}`, 76, 1190);
      x.font = "25px Arial, Helvetica, sans-serif";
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
      x.fillText("EVIDENCE OF THE ENCOUNTER  /  GESTURE → RESONANCE → THOUGHT → INSTINCT", 76, 1610);
      x.fillText("A biology of the intangible. / A specimen of speculative life.", 76, 1680);
    }
    const blob = await new Promise<Blob>((resolve, reject) =>
      c.toBlob((value) => (value ? resolve(value) : reject(new Error("PNG creation failed"))), "image/png"),
    );
    if (request !== exportRequest) return;
    const file = new File([blob], filename, { type: "image/png" });
    let shareable = false;
    try {
      shareable = !!navigator.canShare?.({ files: [file] });
    } catch {
      /* Download and preview remain available. */
    }
    exportImage.value = { file, url: URL.createObjectURL(blob), shareable };
    exportStatus.value =
      "Your image is ready. Use Download PNG, or touch and hold the preview to save it." +
      (shareable ? " Save or share opens your device's available save options." : "");
    await nextTick();
    if (request !== exportRequest) return;
    const link = document.querySelector<HTMLAnchorElement>(".export-download");
    link?.click();
    document.querySelector<HTMLElement>(".export-preview")?.focus();
  } catch {
    if (request === exportRequest) exportStatus.value = "The image could not be prepared. Please try again.";
  } finally {
    if (request === exportRequest) exportBusy.value = false;
  }
}
async function toggleFullscreen() {
  if (document.fullscreenElement) {
    try {
      await document.exitFullscreen();
    } catch {
      error.value = "Fullscreen could not close. Use your browser's exit control.";
    }
    return;
  }
  if (expandedViewer.value) {
    expandedViewer.value = false;
    return;
  }
  const viewer = (dimension.value === "2d" ? canvas2d.value : canvas.value)?.closest<HTMLElement>(".viewer");
  if (!viewer) return;
  if (document.fullscreenEnabled && viewer.requestFullscreen) {
    try {
      await viewer.requestFullscreen();
      return;
    } catch {
      /* Use the expanded in-page view instead. */
    }
  }
  expandedViewer.value = true;
}
function fullscreenChanged() {
  nativeFullscreen.value = !!document.fullscreenElement;
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") expandedViewer.value = false;
}
function onVisibilityChange() {
  if (!document.hidden) return;
  endGesture();
  if (micSession) {
    stopMic();
    micState.value = "Microphone stopped while away. Tap Enable microphone to reconnect, or choose a resonance below.";
  }
}
function beginSpecimenInteraction(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || !canvas.value) return;
  const bounds = canvas.value.getBoundingClientRect();
  promptSpecimen(
    (event.clientX - bounds.left) / bounds.width * 2 - 1,
    1 - (event.clientY - bounds.top) / bounds.height * 2,
  );
}
function promptSpecimen(x = 0, y = 0) {
  if (stageReady.value && !paused.value && !reduced) {
    creatureBehaviour?.disturb(new THREE.Vector2(x, y));
  }
}
function redrawGesture() {
  if (stage.value === 0) drawGesture();
  if (dimension.value === "2d") draw2d();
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
onMounted(() => {
  animate();
  document.addEventListener("visibilitychange", onVisibilityChange);
  document.addEventListener("fullscreenchange", fullscreenChanged);
  window.addEventListener("keydown", onKeydown);
  window.addEventListener("resize", redrawGesture);
});
watch(thought, (value) => {
  textHash.value = hashText(value);
});
watch(stage, async (value) => {
  if (value !== 1) stopMic();
  endGesture();
  await nextTick();
  if (value === 0) drawGesture();
  document.querySelector<HTMLElement>(".arrival h1,.path-choice h1,.prompt h1,.specimen-head h1")?.focus();
});
onUnmounted(() => {
  generationRequest++;
  cancelAnimationFrame(raf);
  cancelAnimationFrame(gestureFrame);
  clearExport();
  document.removeEventListener("visibilitychange", onVisibilityChange);
  document.removeEventListener("fullscreenchange", fullscreenChanged);
  window.removeEventListener("keydown", onKeydown);
  window.removeEventListener("resize", redrawGesture);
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
    <section v-else-if="stage === -2" class="path-choice">
      <p class="eyebrow">01 — CHOOSE YOUR LAB</p>
      <h1 tabindex="-1">Choose a dimension.</h1>
      <p class="path-intro">Two ways to explore speculative life. Select a lab to begin your path.</p>
      <div class="path-options">
        <button class="path-option" @click="chooseDimension('2d')">
          <span class="eyebrow">TWO DIMENSIONS</span>
          <strong>2D experience</strong>
          <span>Leave a gesture, resonance, thought and instinct to reveal your two-dimensional specimen.</span>
          <span class="path-arrow" aria-hidden="true">↗</span>
        </button>
        <button class="path-option" @click="chooseDimension('3d')">
          <span class="eyebrow">THREE DIMENSIONS</span>
          <strong>3D experience</strong>
          <span>Leave a gesture, resonance, thought and instinct to reveal your three-dimensional specimen.</span>
          <span class="path-arrow" aria-hidden="true">↗</span>
        </button>
      </div>
      <button class="text-button" @click="stage = -1">← Back to introduction</button>
    </section>
    <section v-else-if="stage < 4" class="journey">
      <div class="journey-head">
        <span class="eyebrow">0{{ stage + 1 }} — {{ steps[stage] }}</span>
        <div class="progress" :aria-label="`Chapter ${stage + 1} of 4 human traces`" role="img">
          <i v-for="(_, i) in steps" :key="i" :class="{ on: i <= stage }"></i>
        </div>
        <button class="quiet-button" @click="stage === 0 ? (stage = -2) : back()">← Back</button>
      </div>
      <template v-if="stage === 0">
        <div class="prompt">
          <h1 tabindex="-1">The anatomy of movement.</h1>
          <p class="concept">Every movement inscribes a trace.</p>
          <p class="instruction" id="gesture-instruction">
            Move through the dark. Leave a trace, then leave it behind.
          </p>
        </div>
        <canvas
          ref="surface"
          class="gesture"
          @pointerdown.prevent="beginGesture"
          @pointermove="point"
          @pointerup="endGesture"
          @pointercancel="endGesture"
          @lostpointercapture="endGesture"
          @contextmenu.prevent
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
          <p class="instruction">Leave a word, a thought or a fragment of memory. It doesn't need an ending.</p>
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
          Leave something unfinished. Your words stay on this device and are not included in the artwork.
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
        <div class="viewer" :class="{ 'viewer-expanded': expandedViewer }">
          <div class="viewer-stage">
            <canvas v-if="dimension === '2d'" ref="canvas2d" aria-label="Two dimensional procedural specimen"></canvas>
            <canvas
              v-else
              ref="canvas"
              class="interactive-canvas"
              @pointerdown="beginSpecimenInteraction"
              aria-label="Three dimensional specimen; drag to rotate or use the view buttons"></canvas>
            <span class="view-note">{{
              stageReady
                ? dimension === "2d"
                  ? "TWO-DIMENSIONAL SPECIMEN"
                  : "TOUCH THE SPECIMEN · DRAG TO ROTATE · PINCH OR SCROLL TO ZOOM"
                : "RESOLVING ANATOMY"
            }}</span>
            <div v-if="!stageReady" class="genesis" role="status">
              <div class="genesis-prism" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
              <p>{{ error ? "Generation interrupted." : genesisLine }}</p>
            </div>
          </div>
          <div v-if="stageReady" class="view-tools" role="group" aria-label="Specimen controls">
            <button :disabled="reduced" @click="paused = !paused">{{ paused ? "Resume" : "Pause" }}</button
            ><button v-if="dimension === '3d'" @click="root.rotation.y += 0.3">Rotate left</button
            ><button v-if="dimension === '3d'" @click="root.rotation.y -= 0.3">Rotate right</button
            ><button v-if="dimension === '3d'" @click="controls.reset()">Reset view</button
            ><button v-if="dimension === '3d'" :disabled="paused || reduced" @click="promptSpecimen()">Prompt reaction</button
            ><button :aria-pressed="expandedViewer || nativeFullscreen" @click="toggleFullscreen()">
              {{ expandedViewer || nativeFullscreen ? "Exit fullscreen" : "Fullscreen" }}
            </button>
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
            <h3 class="eyebrow">EVIDENCE OF THE ENCOUNTER</h3>
            <p>Gesture → resonance → thought → instinct</p>
            <p>A movement. A resonance. A thought. An instinct. Something of the encounter remains.</p>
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
          <button :disabled="exportBusy" @click="exportPng()">Download creature artwork <span>PNG</span></button
          ><button :disabled="exportBusy" @click="exportPng(true)">Download archival plate <span>PNG</span></button>
        </div>
        <p v-if="exportStatus" class="export-status" role="status">{{ exportStatus }}</p>
        <div v-if="exportImage" class="export-preview" tabindex="-1" aria-label="Prepared artwork and save options">
          <img :src="exportImage.url" alt="Your prepared Human Residue PNG. Touch and hold to save the image." />
          <div class="actions">
            <a class="export-download primary" :href="exportImage.url" :download="exportImage.file.name"
              >Download PNG</a
            >
            <button v-if="exportImage.shareable" class="primary" @click="sharePng">Save or share</button>
            <button class="text-button" @click="clearExport">Close preview</button>
          </div>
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
            Procedural systems interpret this genome as either a 2D illustration or a 3D organism, inhabiting the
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
            In both paths, microphone access is optional; live audio, movement, text and visual selections are processed
            locally without recording or transmission. Inputs remain in page memory until you start again or close the
            page. Only artwork you choose to download is saved to your device. Neither path accesses a camera.
          </p>
        </div>
        <button class="text-button" @click="closeAbout">Close About</button>
      </article>
    </dialog>
    <footer class="footer"><span>HUMAN RESIDUE</span><span>PARTICIPATORY COMPUTATIONAL ARTWORK</span></footer>
  </main>
</template>
