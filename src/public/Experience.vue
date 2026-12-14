<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { describeSpecimen } from "./specimen";
import { anatomyKey, chooseNovelGenome, genomeFromTrace, measureGesture, type Trace } from "../engine/traces";
import { illustrationContact, renderOrganism } from "../engine/render";
import { contactEnvelope } from "../engine/anatomy-response";
import { suspendedMatter } from "../engine/suspended-matter";
import SensoryInstinct from "./SensoryInstinct.vue";
import { openMicrophone, microphoneMessage, watchMicrophone } from "./microphone";
import type { Genome } from "../engine/genome";
import { cellLineage } from "../engine/lineages";
import { anatomyReadout, publicSpeciesCatalog } from "../lab3d/species/catalog";
import type { StudyView } from "../lab3d/species/study";
import type { StudyKind } from "../lab3d/species/growth";
import { chooseManifestation, choosePublicManifestation, illustrationPlan, readManifestationHistory, rememberManifestation } from "./manifestation";
import { describeManifestation } from "./field-guide";
import { recordSpecimen, videoExportAvailable } from "./animated-export";
import { collectResonance, soundFloor } from "./resonance-profile";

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
  micStatus = ref<"inactive" | "requesting" | "starting" | "listening" | "captured" | "interrupted" | "unavailable">("inactive"),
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
  canvasRevision = ref(0),
  revealedSpecimen = ref<ReturnType<typeof describeManifestation>>(),
  about = ref(false),
  preservation = ref(false),
  aboutDialog = ref<HTMLDialogElement | null>(null);
const exportMedia = ref<{ url: string; file: File; shareable: boolean; format: string } | null>(null),
  exportBusy = ref(false),
  exportStatus = ref(""),
  recordingClip = ref(false),
  expandedViewer = ref(false),
  nativeFullscreen = ref(false);
const steps = ["Gesture", "Resonance", "Thought", "Instinct"];
const currentSpecimen = computed(() => {
  if (revealedSpecimen.value) return revealedSpecimen.value;
  const g = active.value;
  return g ? { ...describeSpecimen(g, paused.value || reduced), classification: g.family + " · " + g.material } : undefined;
});
const illustrationMatter = computed(() => active.value ? suspendedMatter(active.value.seed, 19) : []);
let view: StudyView | undefined;
let settleViewer: ((ready: boolean) => void) | undefined;
let raf = 0;
let frameTime = 0;
let analyser: AnalyserNode | undefined;
let resonanceProfile = collectResonance();
let hasCapturedSound = false;
let micRequest = 0,
  generationRequest = 0;
let micSession: ReturnType<typeof openMicrophone> | undefined;
let disconnectMicEvents: (() => void) | undefined;
const micPending = computed(() => micStatus.value === "requesting" || micStatus.value === "starting");
let gesturePointer: number | undefined,
  gestureFrame = 0,
  exportRequest = 0;
const supportsVideo = videoExportAvailable();
let clipAbort: AbortController | undefined;
let illustrationFrameReceiver: ((canvas: HTMLCanvasElement, time: number) => void) | undefined;
const hashText = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
};
const recentSpecies = readManifestationHistory();
const resonancePresets = {
  Soft: [0.25, 0.2, 0.15, 0.1],
  Pulsing: [0.55, 0.55, 0.35, 0.73],
  Dense: [0.85, 0.8, 0.7, 0.28],
};
const resonanceChoice = ref<keyof typeof resonancePresets | "silence">();
watch(paused, value => view?.setAnimation(!value));
function releaseViewer() {
  settleViewer?.(false);
  view?.dispose();
  view = undefined;
}
watch(canvas, element => { if (!element) releaseViewer(); }, { flush: "post" });
const recentIllustrations: StudyKind[] = [];
const recentCellAnatomies: string[] = [];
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
  if (micPending.value) return;
  stopMic();
  const request = ++micRequest;
  soundSamples.value = 0;
  micStatus.value = "requesting";
  micState.value = "Waiting for permission. Choose Allow in your browser’s prompt.";
  try {
    const session = openMicrophone(() => {
      if (request !== micRequest) return;
      micStatus.value = "starting";
      micState.value = "Permission granted. Starting the microphone…";
    });
    micSession = session;
    const input = await session.ready;
    if (request !== micRequest || stage.value !== 1) return;
    analyser = input.analyser;
    resonanceProfile = collectResonance();
    const monitor = watchMicrophone(input.context, input.stream, state => {
      if (request !== micRequest) return;
      if (state === "ended") {
        stopMic();
        micStatus.value = "unavailable";
        micState.value = "The microphone disconnected. Try again or continue with your current trace.";
      } else if (state === "interrupted") {
        micStatus.value = "interrupted";
        audioLevel.value = 0;
        resonanceBins.value = Array(64).fill(0);
        micState.value = "The microphone is temporarily muted. Resume it in your browser or tap Retry microphone.";
      } else {
        micStatus.value = soundSamples.value > 12 ? "captured" : "listening";
        micState.value = soundSamples.value > 12 ? "Sound captured · listening continues." : "Listening · speak, hum, or make a sound.";
      }
    });
    disconnectMicEvents = monitor.disconnect;
    micOn.value = true;
    monitor.sync();
  } catch (cause) {
    if (request !== micRequest) return;
    stopMic();
    micStatus.value = "unavailable";
    micState.value = microphoneMessage(cause);
  }
}
function stopMic() {
  micRequest++;
  disconnectMicEvents?.();
  disconnectMicEvents = undefined;
  micSession?.dispose();
  micSession = undefined;
  analyser = undefined;
  micOn.value = false;
  audioLevel.value = 0;
  resonanceBins.value = Array(64).fill(0);
  if (micStatus.value !== "unavailable") {
    micStatus.value = hasCapturedSound ? "captured" : "inactive";
    micState.value =
      hasCapturedSound
        ? "Sound captured · microphone stopped."
        : "Microphone inactive · choose an alternative or continue.";
  }
}
function adjustMicrophone() {
  if (micPending.value || (micOn.value && micStatus.value !== "interrupted")) stopMic();
  else void startMic();
}
function selectResonance(choice: keyof typeof resonancePresets | "silence") {
  hasCapturedSound = false;
  stopMic();
  soundSamples.value = 0;
  micStatus.value = "inactive";
  resonanceChoice.value = choice;
  trace.value.resonance = choice === "silence" ? [0.42, 0.5, 0.3] : [...resonancePresets[choice]];
  micState.value = choice === "silence" ? "No sound selected." : `${choice} selected.`;
}
function continueResonance() {
  stopMic();
  stage.value = 2;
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
  const entropy = crypto.getRandomValues(new Uint32Array(1))[0]!;
  const selection = dimension.value === "3d" ? choosePublicManifestation(trace.value, entropy, recentSpecies) : undefined;
  const illustration = selection ? undefined : chooseManifestation(trace.value, entropy, recentIllustrations);
  const g = selection ? genomeFromTrace(trace.value, entropy) : chooseNovelGenome(trace.value, entropy, recentCellAnatomies, "2d");
  if (illustration) {
    if (!cellLineage(g.family)) g.family = illustrationPlan(illustration.kind);
    g.width *= .79 + illustration.growth.width * .42;
    g.morphology = illustration.growth.axis === "straight" ? 0 : illustration.growth.axis === "curved" ? 1 : 2;
  }
  revealedSpecimen.value = undefined;
  active.value = g;
  genesis.value = true;
  stage.value = 5;
  stageReady.value = false;
  genesisLine.value = "A trace begins to take form.";
  await nextTick();
  if (request !== generationRequest) return;
  try {
    if (selection) {
      const mount = await publicSpeciesCatalog[selection.kind].load();
      if (request !== generationRequest) return;
      const forced = new URLSearchParams(location.search).has("fallback");
      const start = (forceWebGL: boolean) => new Promise<boolean>(resolve => {
        const element = canvas.value;
        if (!element || request !== generationRequest) return resolve(false);
        const timer = window.setTimeout(() => settle(false), 15000);
        const settle = (ready: boolean) => {
          window.clearTimeout(timer);
          settleViewer = undefined;
          resolve(ready);
        };
        settleViewer = settle;
        try {
          view = mount({ canvas: element, growth: selection.growth, appearance: selection.growth, trace: trace.value,
            params: new URLSearchParams(forceWebGL ? "fallback" : ""),
            report: result => { if (settleViewer === settle) settle(result === "WEBGPU" || result === "WEBGL 2"); } });
        } catch (error) {
          console.error(error);
          settle(false);
        }
      });
      let ready = await start(forced);
      if (request !== generationRequest) return;
      if (!ready && !forced) {
        releaseViewer();
        canvasRevision.value++;
        await nextTick();
        ready = await start(true);
      }
      if (request !== generationRequest) return;
      if (!ready) throw new Error("The 3D viewer could not start.");
      view?.setAnimation(!paused.value);
      revealedSpecimen.value = describeManifestation(
        selection.kind, selection.growth, anatomyReadout(selection.kind, canvas.value!),
      );

    } else {
      lifeTime = 0;
      illustrationTouch = undefined;
      if (!canvas2d.value?.getContext("2d")) throw new Error("The 2D viewer could not start.");
      draw2d();
    }
  } catch (cause) {
    if (request !== generationRequest) return;
    releaseViewer();
    genesis.value = false;
    error.value = "The specimen viewer could not start. Return to the encounters to try again.";
    console.error(cause);
    return;
  }
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  if (request !== generationRequest) return;
  const lines = ["The quiet is changing.", "Something gathers in the dark.", "An unfamiliar presence holds."];
  if (!reduced && !paused.value)
    for (let i = 0; i < lines.length; i++) {
      await new Promise((r) => setTimeout(r, 520));
      if (request !== generationRequest) return;
      genesisLine.value = lines[i];
    }
  genesis.value = false;
  stageReady.value = true;
  stage.value = 4;
  if (selection) rememberManifestation(recentSpecies, selection.kind);
  else if (illustration) {
    recentCellAnatomies.push(anatomyKey(g));
    if (recentCellAnatomies.length > 4) recentCellAnatomies.shift();
    if (!cellLineage(g.family)) {
      recentIllustrations.push(illustration.kind);
      if (recentIllustrations.length > 4) recentIllustrations.shift();
    }
  }
}
let lifeTime = 0;
let illustrationTouch: { x: number; y: number; at: number } | undefined;
function touchIllustration(event: PointerEvent | KeyboardEvent) {
  const element = canvas2d.value;
  const g = active.value;
  if (!element || !g || !stageReady.value || paused.value) return;
  if (event instanceof KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    illustrationTouch = { x: event.key === "ArrowLeft" ? -.38 : .38, y: 0, at: performance.now() };
  } else {
    if (!event.isPrimary || event.button !== 0) return;
    const rect = element.getBoundingClientRect();
    const point = illustrationContact(g, rect.width, rect.height, event.clientX - rect.left, event.clientY - rect.top);
    if (Math.hypot(point.x, point.y) > 1.18) return;
    illustrationTouch = { ...point, at: performance.now() };
  }
}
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
  if (!context) return;
  const age = illustrationTouch ? (performance.now() - illustrationTouch.at) / 1000 : 0;
  if (age >= 1.65 || paused.value) illustrationTouch = undefined;
  const contact = illustrationTouch ? {
    ...illustrationTouch, strength: reduced ? .55 : contactEnvelope(age),
  } : undefined;
  renderOrganism(context, g, 1, lifeTime * .12 * (g.motionRate ?? 1), undefined,
    { contact, motes: illustrationMatter.value, seconds: lifeTime });
  illustrationFrameReceiver?.(element, performance.now());
}
function animate(now = performance.now()) {
  raf = requestAnimationFrame(animate);
  const dt = Math.min(Math.max(0, now - frameTime) / 1000, 0.05);
  frameTime = now;
  if (document.hidden) return;
  if (dimension.value === "2d" && active.value && canvas2d.value) {
    if (illustrationFrameReceiver || (!paused.value && !reduced)) {
      const rhythm = trace.value.resonance[3] ?? 0;
      lifeTime += dt * (1 - rhythm * (.42 + .42 * Math.cos(lifeTime * 3.4)));
    }
    draw2d();
  }
  if (analyser && micStatus.value !== "interrupted") {
    const data = new Uint8Array(analyser.frequencyBinCount),
      wave = new Uint8Array(analyser.fftSize);
    analyser.getByteFrequencyData(data);
    analyser.getByteTimeDomainData(wave);
    const rms = Math.sqrt(wave.reduce((sum, v) => sum + (v - 128) ** 2, 0) / wave.length) / 128;
    audioLevel.value = rms;
    resonanceBins.value = Array.from(data.slice(0, 64), (v) => v / 255);
    const profile = resonanceProfile(rms, data, dt);
    if (profile && soundSamples.value > 12) {
      trace.value.resonance = profile;
      hasCapturedSound = true;
      resonanceChoice.value = undefined;
    }
    if (rms > soundFloor) {
      soundSamples.value++;
      micStatus.value = soundSamples.value > 12 ? "captured" : "listening";
      micState.value =
        soundSamples.value > 12
          ? "Sound captured · your sound is shaping the specimen."
          : "Sound detected · gathering its resonance…";
    } else {
      micStatus.value = soundSamples.value > 12 ? "captured" : "listening";
      micState.value =
        soundSamples.value > 12 ? "Sound captured · listening continues." : "Listening · waiting for sound.";
    }
  }
}
function start() {
  stage.value = -2;
}
function continueDimension() {
  if (dimension.value) stage.value = 0;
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
  hasCapturedSound = false;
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
  releaseViewer();
  revealedSpecimen.value = undefined;
  active.value = null;
  dimension.value = null;
  stage.value = -1;
  trace.value = {
    gesture: [0.55, 0.5, 0.48],
    resonance: [0.45, 0.5, 0.35],
    thought: "",
    instinct: [0.5, 0.4, 0.5, 0.5, 0],
  };
  thought.value = "";
  resonanceChoice.value = undefined;
  choice.value = [0.5, 0.4, 0.5, 0.5, 0];
}
function clearExport() {
  exportRequest++;
  clipAbort?.abort();
  clipAbort = undefined;
  illustrationFrameReceiver = undefined;
  if (exportMedia.value) URL.revokeObjectURL(exportMedia.value.url);
  exportMedia.value = null;
  recordingClip.value = false;
  exportBusy.value = false;
  exportStatus.value = "";
}
function presentExport(file: File, format: string) {
  let shareable = false;
  try {
    shareable = !!navigator.canShare?.({ files: [file] });
  } catch {
    /* A direct download is still available. */
  }
  exportMedia.value = { file, format, url: URL.createObjectURL(file), shareable };
  return shareable;
}
async function shareExport() {
  const media = exportMedia.value;
  if (!media?.shareable) return;
  const request = exportRequest;
  try {
    // The file is prepared already, so this call runs directly from the tap.
    await navigator.share({ files: [media.file], title: "Human Residue" });
    if (request === exportRequest) exportStatus.value = `Share sheet closed. You can also use Download ${media.format} below.`;
  } catch (cause) {
    if (request !== exportRequest) return;
    exportStatus.value =
      cause instanceof Error && cause.name === "AbortError"
        ? "Sharing cancelled. Your file is still ready to save."
        : `Sharing is unavailable. Use Download ${media.format} to save the file.`;
  }
}
function cancelClip() {
  clipAbort?.abort();
}
async function exportClip() {
  const isIllustration = dimension.value === "2d";
  const source = isIllustration ? canvas2d.value : canvas.value;
  const specimen = active.value;
  if (!supportsVideo || !source || !specimen || !stageReady.value || exportBusy.value || (!isIllustration && !view)) return;
  clearExport();
  const request = exportRequest;
  const controller = new AbortController();
  clipAbort = controller;
  exportBusy.value = true;
  recordingClip.value = true;
  exportStatus.value = "Recording six seconds of specimen motion…";
  let detach: (() => void) | undefined;
  try {
    const recorder = recordSpecimen(source, controller.signal);
    if (isIllustration) {
      illustrationFrameReceiver = recorder.frame;
      detach = () => { if (illustrationFrameReceiver === recorder.frame) illustrationFrameReceiver = undefined; };
    } else {
      detach = view!.captureFrames(recorder.frame);
    }
    const { blob, extension } = await recorder.file;
    if (request !== exportRequest) return;
    presentExport(new File([blob], `human-residue-${specimen.seed}.${extension}`, { type: blob.type }), extension.toUpperCase());
    exportStatus.value = "Your clip is ready to preview and download.";
    await nextTick();
    if (request === exportRequest) document.querySelector<HTMLElement>(".export-preview")?.focus();
  } catch {
    if (request === exportRequest) {
      exportStatus.value = controller.signal.aborted
        ? "Recording stopped. You can start another clip."
        : "The browser could not encode this clip. Try again or save a PNG.";
    }
  } finally {
    detach?.();
    if (request === exportRequest) {
      clipAbort = undefined;
      exportBusy.value = false;
      recordingClip.value = false;
    }
  }
}
async function exportPng(plate = false) {
  if ((!view && dimension.value !== "2d") || !active.value || !stageReady.value || exportBusy.value) return;
  clearExport();
  const request = exportRequest;
  const filename = `human-residue-${active.value.seed}${plate ? "-archival-plate" : ""}.png`;
  exportBusy.value = true;
  exportStatus.value = "Preparing your image…";
  try {
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = plate ? 1800 : 1200;
    const x = c.getContext("2d")!;
    x.fillStyle = "#0b100f";
    x.fillRect(0, 0, c.width, c.height);
    const box = plate ? { x: 90, y: 100, w: 1020, h: 900 } : { x: 40, y: 40, w: 1120, h: 1120 };
    const image = dimension.value === "2d" ? document.createElement("canvas") : view!.capture();
    if (dimension.value === "2d") {
      image.width = box.w;
      image.height = box.h;
      renderOrganism(image.getContext("2d")!, active.value, 1, lifeTime * .12 * (active.value.motionRate ?? 1), undefined,
        { motes: illustrationMatter.value, seconds: lifeTime });
    }
    const scale = Math.min(box.w / image.width, box.h / image.height),
      w = image.width * scale,
      h = image.height * scale;
    x.drawImage(image, box.x + (box.w - w) / 2, box.y + (box.h - h) / 2, w, h);
    if (plate) {
      const g = active.value,
        sp = revealedSpecimen.value ?? { ...describeSpecimen(g, true), classification: currentSpecimen.value!.classification };
      x.fillStyle = "#e5e2d8";
      x.font = "18px Arial";
      x.fillText("HUMAN RESIDUE / ARCHIVAL PLATE", 76, 1060);
      x.font = "italic 200 56px Raleway, Arial, sans-serif";
      x.fillText(sp.name, 76, 1140);
      x.font = "20px Arial";
      x.fillText(sp.classification + " · HR-" + g.seed.toString(16).toUpperCase(), 76, 1190);
      x.font = "25px Arial, Helvetica, sans-serif";
      let y = 1260,
        line = "";
      const description = revealedSpecimen.value ? `${sp.note}. ${sp.description}` : sp.description;
      for (const word of description.split(" ")) {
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
    const shareable = presentExport(file, "PNG");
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
  cancelClip();
  endGesture();
  if (micSession && !micPending.value) {
    stopMic();
    micState.value = "Microphone stopped while away. Tap Enable microphone to reconnect, or choose a resonance below.";
  }
}
function redrawGesture() {
  if (stage.value === 0) drawGesture();
  if (dimension.value === "2d") draw2d();
}
onMounted(() => {
  animate();
  document.addEventListener("visibilitychange", onVisibilityChange);
  document.addEventListener("fullscreenchange", fullscreenChanged);
  window.addEventListener("keydown", onKeydown);
  window.addEventListener("resize", redrawGesture);
  window.addEventListener("pagehide", stopMic);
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
  window.removeEventListener("pagehide", stopMic);
  stopMic();
  releaseViewer();
});
</script>
<template>
  <main class="shell" :class="{ 'motion-paused': paused }">
    <div class="depth-light" :data-stage="stage" aria-hidden="true"></div>
    <header class="top">
      <a class="brand" href="#" @click.prevent="restart">HUMAN RESIDUE</a
      ><span class="edition">A BIOLOGY OF THE INTANGIBLE</span
      ><button class="motion-control" :aria-pressed="paused" @click="paused = !paused">
        {{ paused ? "Resume motion" : "Pause motion" }}
      </button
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
        <button class="primary forward" @click="start">Leave a trace <span aria-hidden="true">↗</span></button>
        <p class="privacy">Inputs are processed on this device, without recording or transmission.</p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="halo"></div>
        <div class="hero-orb"><span></span><i></i><b></b></div>
        <small>FIG. 00 · ANATOMY BEFORE APPEARANCE</small>
      </div>
    </section>
    <section v-else-if="stage === -2" class="path-choice">
      <p class="eyebrow">01 — THRESHOLD</p>
      <h1 tabindex="-1">Choose a dimension.</h1>
      <p class="path-intro">Two ways to explore speculative life.</p>
      <div class="path-options">
        <button class="path-option" :aria-pressed="dimension === '2d'" @click="dimension = '2d'">
          <span class="eyebrow">TWO DIMENSIONS</span>
          <strong>2D experience</strong>
          <span>Encounter your specimen as a living illustration.</span>
          <span class="path-arrow" aria-hidden="true">↗</span>
        </button>
        <button class="path-option" :aria-pressed="dimension === '3d'" @click="dimension = '3d'">
          <span class="eyebrow">THREE DIMENSIONS</span>
          <strong>3D experience</strong>
          <span>Encounter a form you can turn and touch.</span>
          <span class="path-arrow" aria-hidden="true">↗</span>
        </button>
      </div>
      <div class="actions">
        <button class="text-button" @click="stage = -1">← Back to introduction</button>
        <button class="primary forward" :disabled="!dimension" @click="continueDimension">Continue <span aria-hidden="true">↗</span></button>
      </div>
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
          aria-label="Drawing field: use mouse or touch, or continue without drawing"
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
          <button class="primary forward" @click="finishGesture">Continue <span aria-hidden="true">↗</span></button>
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
          <button class="microphone-button" @click="adjustMicrophone">
            {{
              micPending ? "Cancel microphone request" : micStatus === "interrupted" || micStatus === "unavailable"
                ? "Retry microphone" : micOn ? "Stop microphone" : "Enable microphone"
            }}
          </button>
          <button v-if="micStatus === 'interrupted'" class="text-button" @click="stopMic">Stop microphone</button>
          <button class="primary forward" @click="continueResonance">Continue <span aria-hidden="true">↗</span></button>
        </div>
        <fieldset class="sound-alternatives">
          <legend>Or choose a resonance without a microphone</legend>
          <div class="choice-row">
            <button v-for="(_, label) in resonancePresets" :key="label" type="button"
              :aria-pressed="resonanceChoice === label" @click="selectResonance(label)">{{ label }}</button>
            <button type="button" :aria-pressed="resonanceChoice === 'silence'" @click="selectResonance('silence')">No sound</button>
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
          <button class="primary forward" @click="submitThought">Continue <span aria-hidden="true">↗</span></button>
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
          <h1 tabindex="-1">{{ stage === 5 ? "Becoming." : revealedSpecimen ? "First sighting." : "An alternative embodiment." }}</h1>
          <p class="classify">
            {{ stage === 5 ? "The familiar dissolves. Another form emerges." : "A specimen of speculative life." }}
          </p>
        </div>
        <button v-if="!genesis" class="quiet-button" @click="restart">Start again ↗</button>
      </div>
      <div class="specimen-grid">
        <div class="viewer" :class="{ 'viewer-expanded': expandedViewer }">
          <div class="viewer-stage">
            <canvas v-if="dimension === '2d'" ref="canvas2d" tabindex="0"
              aria-label="Two dimensional specimen. Touch the form or use the arrow keys to disturb it."
              @pointerdown="touchIllustration" @keydown="touchIllustration"></canvas>
            <canvas
              v-else
              class="interactive-canvas"
              :key="canvasRevision"
              ref="canvas"
              tabindex="0"
              aria-label="Three dimensional specimen; drag to rotate or use the view buttons"></canvas
            ><span class="view-note">{{
              stageReady
                ? dimension === "2d"
                  ? "TOUCH THE SPECIMEN · OR USE THE ARROW KEYS"
                  : "TOUCH THE SPECIMEN · DRAG TO ROTATE · PINCH OR SCROLL TO ZOOM"
                : "RESOLVING ANATOMY"
            }}</span>
            <div v-if="!stageReady" class="genesis" role="status">
              <div class="genesis-prism" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
              <p>{{ error ? "Generation interrupted." : genesisLine }}</p>
            </div>
          </div>
          <div v-if="stageReady" class="view-tools" role="group" aria-label="Specimen controls">
            <button @click="paused = !paused">{{ paused ? "Resume" : "Pause" }}</button
            ><button v-if="dimension === '3d'" @click="view?.rotate(0.3)">Rotate left</button
            ><button v-if="dimension === '3d'" @click="view?.rotate(-0.3)">Rotate right</button
            ><button v-if="dimension === '3d'" @click="view?.resetView()">Reset view</button
            ><button v-if="dimension === '3d'" :disabled="paused || reduced" @click="view?.promptReaction?.()">Prompt reaction</button
            ><button :aria-pressed="expandedViewer || nativeFullscreen" @click="toggleFullscreen()">
              {{ expandedViewer || nativeFullscreen ? "Exit fullscreen" : "Fullscreen" }}
            </button>
          </div>
        </div>
        <aside v-if="stageReady" class="specimen-copy">
          <p class="eyebrow">SPECIMEN HR—{{ active?.seed.toString(16).toUpperCase() }}</p>
          <h2 class="species-name">{{ currentSpecimen?.name }}</h2>
          <p class="classify">{{ currentSpecimen?.classification }}</p>
          <h3 class="eyebrow">FIELD OBSERVATION</h3>
          <p class="field-prose">{{ currentSpecimen?.description }}</p>
          <blockquote>{{ currentSpecimen?.note }}</blockquote>
          <div v-if="!revealedSpecimen" class="influence">
            <h3 class="eyebrow">EVIDENCE OF THE ENCOUNTER</h3>
            <p>Gesture → resonance → thought → instinct</p>
            <p>A movement. A resonance. A thought. An instinct. Something of the encounter remains.</p>
            <p>Morphological lineage · {{ active?.family }}</p>
            <p>Specimen notes · a procedural interpretation of human traces.</p>
          </div>
          <button class="primary forward" :aria-expanded="preservation" @click="showPreservation">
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
          <button v-if="supportsVideo" :disabled="exportBusy" @click="exportClip">Export animated specimen <span>6 SEC</span></button>
        </div>
        <p v-if="exportStatus" class="export-status" role="status">{{ exportStatus }}</p>
        <button v-if="recordingClip" class="text-button" @click="cancelClip">Cancel recording</button>
        <div v-if="exportMedia" class="export-preview" tabindex="-1" aria-label="Prepared artwork and save options">
          <video v-if="exportMedia.format !== 'PNG'" :src="exportMedia.url" controls loop playsinline preload="metadata"
            aria-label="Preview your animated specimen"></video>
          <img v-else :src="exportMedia.url" alt="Your prepared Human Residue PNG. Touch and hold to save the image." />
          <div class="actions">
            <a class="export-download primary" :href="exportMedia.url" :download="exportMedia.file.name"
              >Download {{ exportMedia.format }}</a
            >
            <button v-if="exportMedia.shareable" class="primary" @click="shareExport">Save or share</button>
            <button class="text-button" @click="clearExport">Close preview</button>
          </div>
        </div>
        <p v-if="!supportsVideo" class="privacy">This browser does not support video export.</p>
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
