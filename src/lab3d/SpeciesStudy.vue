<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from "vue";
import type { Trace } from "../engine/traces";
import { growthFromTrace } from "./species/growth";
import type { StudyView } from "./species/study";
import { alienRoster, anatomyReadout, earlierSpecies, publicSpeciesCatalog, spatialRoster, type PublicStudyKind } from "./species/catalog";

const props = defineProps<{ trace: Trace; seed: number; animation: boolean }>();
const kind = ref<PublicStudyKind>("inverted-ribs");
const speciesLabel = computed(() => publicSpeciesCatalog[kind.value].label);
const canvas = ref<HTMLCanvasElement>();
const revision = ref(0);
const backend = ref("Preparing specimen…");
const anatomy = ref("");
const silhouette = ref(false);
const growth = computed(() => growthFromTrace(props.trace, props.seed));
let view: StudyView | undefined;

watch([kind, growth], ([next, plan], prior, onCleanup) => {
  let stale = false;
  const timer = window.setTimeout(async () => {
    backend.value = "Growing specimen…";
    view?.dispose();
    view = undefined;
    revision.value++;
    try {
      const mount = await publicSpeciesCatalog[next].load();
      await nextTick();
      if (stale || !canvas.value) return;
      const target = canvas.value;
      view = mount({ canvas: target, growth: plan, trace: props.trace,
        report: message => { if (!stale) backend.value = message; } });
      view.setAnimation(props.animation);
      view.setSilhouette?.(silhouette.value);
      anatomy.value = anatomyReadout(next, target);
    } catch (error) {
      if (stale) return;
      backend.value = "The specimen could not start.";
      console.error(error);
    }
  }, prior?.[0] === next ? 180 : 0);
  onCleanup(() => {
    stale = true;
    window.clearTimeout(timer);
  });
}, { immediate: true, flush: "post" });
watch(() => props.animation, value => view?.setAnimation(value));
watch(silhouette, value => view?.setSilhouette?.(value));
onUnmounted(() => view?.dispose());
</script>

<template>
  <section id="species-lab" class="node-study species-lab" aria-labelledby="species-title">
    <div class="node-study__heading">
      <div>
        <h2 id="species-title">Species growth</h2>
        <p id="species-instructions">Change a participant trace above to grow a different anatomy. Touch a moving part or use the arrow keys to see a local response. Drag the surrounding water to turn the specimen.</p>
      </div>
      <div class="node-study__readout" role="status">
        <strong>{{ backend }}</strong>
        <span>{{ anatomy }}</span>
      </div>
    </div>
    <div class="controls species-lab__controls">
      <label>Species
        <select v-model="kind">
          <optgroup label="Alien and extinct studies">
            <option v-for="(entry, key) in alienRoster" :key="key" :value="key">{{ entry.label }}</option>
          </optgroup>
          <optgroup label="New procedural families">
            <option v-for="(entry, key) in spatialRoster" :key="key" :value="key">{{ entry.label }}</option>
          </optgroup>
          <optgroup label="Earlier studies">
            <option v-for="(entry, key) in earlierSpecies" :key="key" :value="key">{{ entry.label }}</option>
          </optgroup>
        </select>
      </label>
      <button type="button" @click="view?.resetView()">Reset species view</button>
      <label><input v-model="silhouette" type="checkbox" /> Silhouette</label>
    </div>
    <canvas :key="revision" ref="canvas" :data-species="kind" tabindex="0"
      :aria-label="`${speciesLabel} specimen`" aria-describedby="species-instructions"></canvas>
  </section>
</template>
