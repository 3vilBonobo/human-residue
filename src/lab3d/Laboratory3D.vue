<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { createGenome, families3d, materials, type Family, type Material } from "../engine/genome";
import { SpecimenRenderer, type LightingMode, type SpecimenConfiguration } from "../public/renderer";
import { genomeFromTrace, type Trace } from "../engine/traces";
import type { Genome } from "../engine/genome";
import { familyAnatomyNames, anatomyVariant } from "../engine/morphology";
import WebGPUStudy from "./WebGPUStudy.vue";
import SpeciesStudy from "./SpeciesStudy.vue";

const canvas = ref<HTMLCanvasElement | null>(null);
const geometrySeed = ref(41023),
  materialSeed = ref(9017),
  materialProfile = ref(0),
  family = ref<Family>("Anomalia"),
  archetype = ref(0),
  material = ref<Material>("Mineralized"),
  hue = ref(188);
const lighting = ref<LightingMode>("studio"),
  exposure = ref(0.9),
  roughness = ref(0.4),
  metalness = ref(0.35),
  emission = ref(0.1),
  transmission = ref(0),
  iridescence = ref(0.2),
  phase = ref(0);
const animation = ref(true),
  spectral = ref(false),
  patterns = ref(false),
  displacement = ref(false),
  vascular = ref(false),
  configText = ref("");
let engine: SpecimenRenderer | undefined;
const tracePreview = ref(false),
  gestureShape = ref("straight"),
  gestureReach = ref(0.3),
  gestureSpeed = ref(0.3),
  voiceLevel = ref(0.3),
  voiceDetail = ref(0.3),
  inputThought = ref("A trace remains."),
  inputBreadth = ref(0.5),
  inputDensity = ref(0.5);
const importedGenome = ref<Genome | null>(null);
const paths: Record<string, [number, number][]> = {
  straight: [
    [0.5, 0.1],
    [0.5, 0.3],
    [0.5, 0.5],
    [0.5, 0.7],
    [0.5, 0.9],
  ],
  curve: [
    [0.1, 0.1],
    [0.25, 0.3],
    [0.8, 0.5],
    [0.75, 0.7],
    [0.2, 0.9],
  ],
  zigzag: [
    [0.1, 0.1],
    [0.9, 0.3],
    [0.1, 0.5],
    [0.9, 0.7],
    [0.1, 0.9],
  ],
};

const studyTrace = computed<Trace>(() => ({
  gesture: [
    gestureReach.value,
    gestureShape.value === "straight" ? 0.1 : gestureShape.value === "curve" ? 0.5 : 0.9,
    gestureSpeed.value,
    phase.value,
  ],
  path: paths[gestureShape.value],
  resonance: [voiceLevel.value, voiceDetail.value, voiceDetail.value],
  thought: inputThought.value,
  instinct: [
    inputBreadth.value,
    families3d.findIndex(entry => entry === family.value) / families3d.length,
    materials.indexOf(material.value) / 5,
    inputDensity.value,
    0,
  ],
}));
const genome = computed(() => {
  if (importedGenome.value) return importedGenome.value;
  const g = tracePreview.value
    ? genomeFromTrace(studyTrace.value, geometrySeed.value, "3d")
    : createGenome(geometrySeed.value, family.value, material.value);
  g.family = family.value;
  g.hue = hue.value;
  g.phase = phase.value;
  return g;
});
const anatomy = computed(
  () =>
    familyAnatomyNames(genome.value.family)[anatomyVariant(genome.value, tracePreview.value ? undefined : archetype.value)],
);
const configuration = computed<SpecimenConfiguration>(() => ({
  geometrySeed: geometrySeed.value,
  materialSeed: materialSeed.value,
  genome: genome.value,
  options: {
    archetype: tracePreview.value ? undefined : archetype.value,
    materialKey: materialProfile.value,
    roughness: roughness.value,
    metalness: metalness.value,
    emission: emission.value,
    transmission: transmission.value,
    iridescence: iridescence.value,
    phase: phase.value,
    effects: {
      spectral: spectral.value,
      patterns: patterns.value,
      displacement: displacement.value,
      emission: vascular.value,
    },
  },
  lighting: lighting.value,
  exposure: exposure.value,
  animation: animation.value,
}));
function render() {
  engine?.set(configuration.value);
}
function randomGeometry() {
  geometrySeed.value = crypto.getRandomValues(new Uint32Array(1))[0]!;
}
function randomMaterial() {
  materialSeed.value = crypto.getRandomValues(new Uint32Array(1))[0]!;
  materialProfile.value = materialSeed.value % 11;
}
function randomEverything() {
  randomGeometry();
  randomMaterial();
  hue.value = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0]! % 360);
}
function disableShaders() {
  spectral.value = false;
  patterns.value = false;
  displacement.value = false;
  vascular.value = false;
}
function download(name: string, data: string) {
  const a = document.createElement("a");
  a.href = data;
  a.download = name;
  a.click();
}
function capture() {
  if (engine) download("human-residue-art-director.png", engine.capture());
}
function exportJson() {
  configText.value = JSON.stringify(configuration.value, null, 2);
  download(
    "human-residue-specimen.json",
    URL.createObjectURL(new Blob([configText.value], { type: "application/json" })),
  );
}
function importJson() {
  try {
    const c = JSON.parse(configText.value) as SpecimenConfiguration;
    geometrySeed.value = c.geometrySeed;
    materialSeed.value = c.materialSeed;
    materialProfile.value = c.options.materialKey ?? c.materialSeed % 11;
    family.value = c.genome.family;
    material.value = c.genome.material;
    hue.value = c.genome.hue;
    lighting.value = c.lighting;
    exposure.value = c.exposure;
    archetype.value = c.options.archetype ?? 0;
    phase.value = c.options.phase ?? 0;
    roughness.value = c.options.roughness ?? 0.4;
    metalness.value = c.options.metalness ?? 0.35;
    emission.value = c.options.emission ?? 0.1;
    transmission.value = c.options.transmission ?? 0;
    iridescence.value = c.options.iridescence ?? 0.2;
    spectral.value = !!c.options.effects?.spectral;
    patterns.value = !!c.options.effects?.patterns;
    displacement.value = !!c.options.effects?.displacement;
    vascular.value = !!c.options.effects?.emission;
    animation.value = c.animation;
    tracePreview.value = c.options.archetype === undefined;
    importedGenome.value = c.genome;
  } catch {
    configText.value = "Invalid configuration JSON";
  }
}
onMounted(() => {
  if (canvas.value) {
    engine = new SpecimenRenderer(canvas.value);
    render();
  }
});
watch(configuration, render, { deep: true });
onUnmounted(() => engine?.dispose());
</script>

<template>
  <main class="lab3d">
    <header class="head">
      <b>HUMAN RESIDUE</b><span>ART DIRECTOR · SHARED PUBLIC RENDERER</span><span>PRIVATE DEVELOPMENT TOOL</span>
    </header>
    <section class="intro">
      <div class="eyebrow">DETERMINISTIC SPECIMEN CONTROL</div>
      <h1>Growth and <em>anatomy.</em></h1>
      <p>
        Compare anatomy across seeds, or hold the seed fixed and change one human input. This canvas uses the public
        organism factory.
      </p>
      <a class="species-jump" href="#species-lab">Explore WebGPU species</a>
    </section>
    <section class="stage">
      <canvas ref="canvas" aria-label="Art Director specimen viewer"></canvas>
      <div class="plate">{{ family.toUpperCase() }} · {{ anatomy }} · G{{ geometrySeed }} · M{{ materialSeed }}</div>
    </section>
    <section class="controls" @input="importedGenome = null" @change="importedGenome = null">
      <label
        >FAMILY<select v-model="family">
          <option v-for="f in families3d" :key="f">{{ f }}</option>
        </select></label
      >
      <label
        >ARCHETYPE<select v-model.number="archetype" :disabled="tracePreview">
          <option v-for="(name, i) in familyAnatomyNames(family)" :key="name" :value="i">{{ name }}</option>
        </select></label
      >
      <label
        >GENOME MATERIAL<select v-model="material">
          <option v-for="m in materials" :key="m">{{ m }}</option>
        </select></label
      >
      <label
        >MATERIAL PROFILE<select v-model.number="materialProfile">
          <option :value="0">Polished titanium</option>
          <option :value="1">Oxidized copper</option>
          <option :value="2">Volcanic obsidian</option>
          <option :value="3">Warm copper</option>
          <option :value="4">Dichroic glass</option>
          <option :value="5">Nacre</option>
          <option :value="6">Crystalline matter</option>
          <option :value="7">Ferrofluid</option>
          <option :value="8">Mineral porcelain</option>
          <option :value="9">Living bioluminescence</option>
          <option :value="10">Spectral membrane</option>
        </select></label
      >
      <label>GEOMETRY SEED<input v-model.number="geometrySeed" type="number" /></label>
      <label>MATERIAL SEED<input v-model.number="materialSeed" type="number" /></label>
      <label>COLOUR<input v-model.number="hue" min="0" max="359" type="range" /></label>
      <label
        >LIGHTING<select v-model="lighting">
          <option>studio</option>
          <option>neutral</option>
          <option>dramatic</option>
        </select></label
      >
      <label>EXPOSURE<input v-model.number="exposure" min=".2" max="1.5" step=".05" type="range" /></label>
      <label>ROUGHNESS<input v-model.number="roughness" min="0" max="1" step=".05" type="range" /></label>
      <label>METALNESS<input v-model.number="metalness" min="0" max="1" step=".05" type="range" /></label>
      <label>EMISSION<input v-model.number="emission" min="0" max="1" step=".05" type="range" /></label>
      <label>TRANSMISSION<input v-model.number="transmission" min="0" max="1" step=".05" type="range" /></label>
      <label>IRIDESCENCE<input v-model.number="iridescence" min="0" max="1" step=".05" type="range" /></label>
      <label>ANIMATION PHASE<input v-model.number="phase" min="0" max="6.28" step=".1" type="range" /></label>
      <label><input v-model="spectral" type="checkbox" /> SPECTRAL MEMBRANE</label
      ><label><input v-model="patterns" type="checkbox" /> SURFACE PATTERN</label
      ><label><input v-model="displacement" type="checkbox" /> DISPLACEMENT</label
      ><label><input v-model="vascular" type="checkbox" /> VASCULAR EMISSION</label
      ><label><input v-model="animation" type="checkbox" /> ANIMATE</label>
      <button @click="randomGeometry">RANDOMIZE GEOMETRY</button
      ><button @click="randomMaterial">RANDOMIZE MATERIAL</button
      ><button @click="randomEverything">RANDOMIZE ALL</button><button @click="disableShaders">DISABLE SHADERS</button
      ><button @click="engine?.resetCamera()">RESET CAMERA</button><button @click="capture">CAPTURE PNG</button
      ><button @click="exportJson">EXPORT JSON</button>
    </section>
    <section
      class="controls input-study"
      aria-label="Human input comparison"
      @input="importedGenome = null"
      @change="importedGenome = null">
      <label><input v-model="tracePreview" type="checkbox" /> HUMAN INPUT STUDY</label>
      <label
        >GESTURE PATH<select v-model="gestureShape">
          <option>straight</option>
          <option>curve</option>
          <option>zigzag</option>
        </select></label
      >
      <label>GESTURE REACH<input v-model.number="gestureReach" type="range" min="0" max="1" step=".05" /></label>
      <label>GESTURE SPEED<input v-model.number="gestureSpeed" type="range" min="0" max="1" step=".05" /></label>
      <label>VOICE LEVEL<input v-model.number="voiceLevel" type="range" min="0" max="1" step=".05" /></label>
      <label>VOICE DETAIL<input v-model.number="voiceDetail" type="range" min="0" max="1" step=".05" /></label>
      <label>BREADTH<input v-model.number="inputBreadth" type="range" min="0" max="1" step=".05" /></label>
      <label>DENSITY<input v-model.number="inputDensity" type="range" min="0" max="1" step=".05" /></label>
      <label>THOUGHT<input v-model="inputThought" type="text" /></label>
      <p v-if="tracePreview">
        {{ genome.chambers }} chambers · {{ genome.appendages }} appendages ·
        {{ genome.motionRate?.toFixed(2) }} rhythm rate. Pause animation for a still comparison.
      </p>
    </section>
    <SpeciesStudy :trace="studyTrace" :seed="geometrySeed" :animation="animation" />
    <section class="config">
      <textarea
        v-model="configText"
        aria-label="Configuration JSON"
        placeholder="Exported configuration JSON appears here"></textarea
      ><button @click="importJson">IMPORT JSON</button>
    </section>
    <WebGPUStudy />
    <footer class="notes">
      <span>ONE SHARED ENGINE · {{ animation ? "ANIMATION ACTIVE" : "ANIMATION FROZEN" }}</span
      ><strong>WEBGL SPECIMEN READY</strong>
    </footer>
  </main>
</template>
