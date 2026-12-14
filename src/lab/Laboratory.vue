<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { createGenome, families2d, materials, type Family, type Genome } from "../engine/genome";
import { renderOrganism } from "../engine/render";
const family = ref<Family | "All">("All"),
  material = ref("All"),
  seed = ref(20261128),
  batch = ref(24),
  selected = ref(0),
  tick = ref(0);
const genomes = computed(() =>
  Array.from({ length: batch.value }, (_, i) =>
    createGenome(
      seed.value + i,
      family.value === "All" ? undefined : family.value,
      material.value === "All" ? undefined : (material.value as Genome["material"]),
      "2d",
    ),
  ),
);
let frame = 0;
function paint(canvas: HTMLCanvasElement, g: Genome, animate = false) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const draw = () => {
    if (!canvas.isConnected) return;
    renderOrganism(ctx, g, 1, animate ? tick.value : 0);
  };
  draw();
}
function drawAll() {
  document.querySelectorAll<HTMLCanvasElement>("[data-specimen]").forEach((el, i) => paint(el, genomes.value[i]!));
  const hero = document.querySelector<HTMLCanvasElement>("#hero");
  if (hero && genomes.value[selected.value]) paint(hero, genomes.value[selected.value]!, true);
}
onMounted(() => {
  drawAll();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const loop = () => {
    if (!reduced.matches) tick.value += 0.003;
    const c = document.querySelector<HTMLCanvasElement>("#hero");
    if (c && genomes.value[selected.value]) paint(c, genomes.value[selected.value]!, true);
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);
});
watch([genomes, selected], async () => {
  await nextTick();
  drawAll();
});
function choose(i: number) {
  selected.value = i;
  nextTick(drawAll);
}
function generate() {
  seed.value = (seed.value + 1) >>> 0;
  selected.value = 0;
}
function save() {
  const g = genomes.value[selected.value];
  if (!g) return;
  const c = document.createElement("canvas");
  c.width = c.height = 1200;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#080d0c";
  ctx.fillRect(0, 0, 1200, 1200);
  renderOrganism(ctx, g, 1, 0);
  const a = document.createElement("a");
  a.download = `human-residue-${g.family.toLowerCase()}-${g.seed}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}
onMounted(() => window.addEventListener("beforeunload", () => cancelAnimationFrame(frame)));
</script>
<template>
  <main class="lab">
    <header class="mast">
      <a class="brand" href="/">HUMAN <i>/</i> RESIDUE</a><span>PRIVATE DEVELOPMENT LABORATORY</span
      ><span>ENGINE STUDY 001 — NOV 2026</span>
    </header>
    <section class="intro">
      <p class="eyebrow">MORPHOLOGY ENGINE · SEED {{ seed }}</p>
      <h1>Forms of <em>elsewhere.</em></h1>
      <p class="deck">A study in imaginary life. {{ families2d.length }} families of procedural organisms.</p>
    </section>
    <section class="workbench">
      <div class="hero-wrap">
        <canvas id="hero" width="900" height="720" aria-label="Animated procedural organism"></canvas>
        <div class="hero-label">
          <span>SPECIMEN {{ String(selected + 1).padStart(3, "0") }}</span
          ><span>{{ genomes[selected]?.family }} · {{ genomes[selected]?.material }}</span>
        </div>
        <button class="save" @click="save">Export specimen ↗</button>
      </div>
      <aside class="inspector">
        <p class="eyebrow">SPECIMEN INSPECTOR</p>
        <h2>{{ genomes[selected]?.family }}</h2>
        <p class="latin">Forma incognita · {{ genomes[selected]?.seed }}</p>
        <p class="copy">
          A procedurally rendered organism. Its architecture emerges from a deterministic seed, bounded variation, and a
          family of anatomical rules.
        </p>
        <div class="stats">
          <div>
            <span>CHAMBERS</span><b>{{ genomes[selected]?.chambers }}</b>
          </div>
          <div>
            <span>APPENDAGES</span><b>{{ genomes[selected]?.appendages }}</b>
          </div>
          <div>
            <span>STRUCTURE</span><b>{{ (genomes[selected]?.complexity * 100).toFixed(0) }}<small>%</small></b>
          </div>
          <div>
            <span>MATERIAL</span><b class="material">{{ genomes[selected]?.material }}</b>
          </div>
        </div>
        <button class="regenerate" @click="generate">Generate new forms <span>↗</span></button>
      </aside>
    </section>
    <section class="collection">
      <div class="collection-head">
        <div>
          <p class="eyebrow">THE COLLECTION</p>
          <h2>Six kinds of <em>strange.</em></h2>
        </div>
        <div class="filters">
          <label
            >FAMILY
            <select v-model="family">
              <option>All</option>
              <option v-for="f in families2d" :key="f">{{ f }}</option>
            </select></label
          ><label
            >MATERIAL
            <select v-model="material">
              <option>All</option>
              <option v-for="m in materials" :key="m">{{ m }}</option>
            </select></label
          ><label
            >COUNT
            <select v-model.number="batch">
              <option :value="12">12</option>
              <option :value="24">24</option>
              <option :value="48">48</option>
              <option :value="100">100</option>
            </select></label
          >
        </div>
      </div>
      <div class="grid">
        <button
          v-for="(g, i) in genomes"
          :key="`${g.seed}-${family}-${material}`"
          class="tile"
          :class="{ active: selected === i }"
          @click="choose(i)"
          :aria-label="`Inspect ${g.family}, seed ${g.seed}`">
          <canvas data-specimen width="260" height="220"></canvas
          ><span class="tile-index">{{ String(i + 1).padStart(3, "0") }}</span
          ><span class="tile-name">{{ g.family }}</span>
        </button>
      </div>
    </section>
    <footer>HUMAN / RESIDUE <span>PROCEDURAL STUDY · ALL SPECIMENS FICTIONAL</span></footer>
  </main>
</template>
