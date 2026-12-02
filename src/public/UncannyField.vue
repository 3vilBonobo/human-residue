<script setup lang="ts">
import { computed, useId } from "vue";

const props = defineProps<{
  kind: "attention" | "light" | "contact" | "tension";
  variant: number;
  awakened: boolean;
}>();
const id = useId();
const palettes = [
  ["#cdd9c7", "#6f9289", "#253d38"], ["#e1c6a9", "#a46e61", "#392927"],
  ["#d0d5be", "#8c9674", "#302e23"], ["#e1d7d0", "#a28c9a", "#382f3c"],
  ["#e0cba3", "#a48455", "#342c24"], ["#c1d5cd", "#698f92", "#283a3c"],
];
const colours = computed(() => palettes[(props.variant - 1) % palettes.length]!);
const shapes = computed(() => {
  const offset = props.kind === "contact" ? 2 : props.kind === "light" ? 4 : props.kind === "tension" ? 5 : 0;
  const mode = (props.variant - 1 + offset) % 6;
  return Array.from({ length: 28 }, (_, layer) => {
    const t = layer / 27;
    const points = Array.from({ length: 81 }, (_, i) => {
      const u = i / 80;
      const a = u * Math.PI * 2;
      const radius = 0.41 + 0.59 * t;
      const fold = Math.sin(a * (mode % 3 + 2) + t * (2.1 + mode * 0.34)) * (0.13 + mode * 0.022);
      const envelope = radius * (1 + fold + 0.16 * Math.cos(a * 2 - t));
      const split = mode === 3 || mode === 5 ? Math.sin(a * 2 + t * 1.7) * (15 + t * 9) : 0;
      const x = 150 + Math.cos(a) * envelope * (89 + mode * 4) + split + (t - 0.5) * 28;
      const y = 93 + Math.sin(a) * envelope * (41 + (mode % 3) * 9)
        + Math.sin(a * 2 + 0.41 + t * 1.3) * (12 + mode * 2.8) - (t - 0.5) * 12;
      return x.toFixed(2) + "," + y.toFixed(2);
    });
    return "M" + points.join("L") + "Z";
  });
});
</script>

<template>
  <svg class="uncanny-art" :class="{ awakened }" viewBox="0 0 300 186" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient :id="id + '-ink'" x1="13%" y1="90%" x2="90%" y2="10%">
        <stop :stop-color="colours[2]" />
        <stop offset=".44" :stop-color="colours[1]" />
        <stop offset=".76" :stop-color="colours[0]" />
        <stop offset="1" :stop-color="colours[1]" />
      </linearGradient>
      <radialGradient :id="id + '-wash'" cx="53%" cy="47%" r="56%">
        <stop :stop-color="colours[1]" stop-opacity=".36" />
        <stop offset="1" :stop-color="colours[2]" stop-opacity=".09" />
      </radialGradient>
    </defs>
    <g class="imprint">
      <path v-for="i in [27, 21, 12, 5]" :key="'wash-' + i" :d="shapes[i]"
        :fill="'url(#' + id + '-wash)'" />
      <path v-for="(path, i) in shapes" :key="i" :d="path" fill="none"
        :stroke="'url(#' + id + '-ink)'" :stroke-width="i % 7 === 0 ? 1.14 : .55"
        :opacity="i % 7 === 0 ? .83 : .32 + i * .013" />
    </g>
  </svg>
</template>

<style scoped>
.uncanny-art {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  opacity: .73;
  transition: opacity 850ms var(--trace-ease);
}
.imprint {
  transform-origin: center;
  transform: scale(calc(.97 + var(--pressure, .42) * .08));
  animation: suspended-ink 17s ease-in-out infinite alternate;
  transition: transform 650ms var(--trace-ease);
}
.awakened, :global(button:focus-visible) .uncanny-art { opacity: 1; }
@media (hover: hover) {
  :global(button:hover) .uncanny-art { opacity: 1; }
}
@keyframes suspended-ink {
  to { scale: 1.025 .98; }
}
@media (prefers-reduced-motion: reduce) {
  .imprint { animation: none; transition: none; }
}
</style>
