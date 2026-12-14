<script setup lang="ts">
import { computed, useId } from "vue";

const props = defineProps<{
  kind: "attention" | "light" | "contact" | "tension";
  variant: number;
  awakened: boolean;
}>();

const ink = useId();
const attention = [
  { hue: "#90e5cb", edge: "#d0b570", paths: ["M33 87 C62 39 118 36 148 87 C118 136 62 136 33 87Z", "M61 88 C78 58 108 57 122 88 C105 119 78 117 61 88Z", "M42 43 Q70 16 104 31 M132 48 Q161 74 148 108 M131 130 Q100 155 66 138"] },
  { hue: "#8cd9e5", edge: "#a99beda", paths: ["M26 96 C29 31 107 20 141 49 C183 85 146 140 95 141 C52 141 44 108 51 84 C59 53 107 49 121 77 C134 104 103 123 82 112 C71 106 69 94 76 86"] },
  { hue: "#c5e1a3", edge: "#5ec3bd", paths: ["M88 149 Q75 104 31 49 M86 128 Q91 72 146 34 M85 120 Q63 78 86 22 M89 101 Q128 100 157 143 M71 97 Q43 111 26 142"] },
  { hue: "#efadb1", edge: "#d6bb84", paths: ["M27 86 C55 36 119 30 151 75 C177 112 131 149 92 116 C74 101 62 63 42 70 C6 83 21 128 55 124 C91 121 94 70 126 60 C147 52 161 66 157 88"] },
  { hue: "#c6b6ed", edge: "#79c4c6", paths: ["M25 92 C52 55 126 55 154 92 C124 130 54 130 25 92Z", "M49 66 C85 15 122 57 101 89 C80 115 56 129 54 152", "M134 113 C98 164 62 122 83 90 C103 65 127 48 129 27"] },
  { hue: "#a9e3dd", edge: "#dc9cb2", paths: ["M44 47 Q61 28 83 28 M102 29 Q132 31 144 54 M151 73 Q158 105 136 129 M118 140 Q88 156 59 139 M44 125 Q24 108 28 83", "M65 70 Q78 54 95 57 M108 64 Q127 77 120 98 M112 109 Q99 126 81 119 M68 110 Q53 95 60 81"] },
];
const light = [
  ["#20d5ee", "#123661", "#4ee0bc", "42% 38%", "-29deg", "49% 51% 58% 42%"],
  ["#76f4a5", "#a631b1", "#174c9a", "30% 54%", "16deg", "59% 41% 65% 35%"],
  ["#ffcd70", "#e44c3d", "#983dbb", "32% 38%", "-13deg", "46% 54% 36% 64%"],
  ["#d9b4ff", "#53e2ec", "#e8a8a8", "65% 37%", "28deg", "65% 35% 51% 49%"],
  ["#ffea9b", "#908a4f", "#5ab8da", "38% 64%", "-8deg", "41% 59% 41% 59%"],
  ["#ff4fa4", "#4de4bf", "#eeb850", "57% 62%", "39deg", "58% 42% 45% 55%"],
];
const surfaces = [
  "radial-gradient(ellipse at 29% 26%, #e8fff7, #83bcd4 22%, #20324e 69%, #75c9d0)",
  "repeating-radial-gradient(ellipse at 35% 43%, #b2b49b 0 7%, #263e35 8% 12%, #e2d4a3 14% 17%)",
  "repeating-conic-gradient(from 70deg at 54% 54%, #d9868e 0 16deg, #e7c0a8 17deg 31deg, #7c6b83 32deg 48deg)",
  "conic-gradient(from -25deg at 57% 62%, #4ccbd1, #b18cf7, #f3c1b4, #5d789d, #4ccbd1)",
  "radial-gradient(ellipse at 43% 40%, #f7ef9c, #ec5f9b 23%, #522886 54%, #112a4f)",
];
const figure = computed(() => attention[props.variant - 1]!);
const colours = computed(() => {
  const [a, b, c, origin, tilt, contour] = light[props.variant - 1]!;
  return { "--a": a, "--b": b, "--c": c, "--origin": origin, "--tilt": tilt, "--contour": contour };
});
</script>

<template>
  <span class="uncanny-art" :class="{ awakened, 'pressure-art': kind === 'tension' }"
    :style="{ '--variation': variant }" aria-hidden="true">
    <svg v-if="kind === 'attention'" viewBox="0 0 180 180" class="figure" focusable="false">
      <defs>
        <linearGradient :id="ink" x1="20%" y1="0%" x2="90%" y2="100%">
          <stop :stop-color="figure.hue" />
          <stop offset="1" :stop-color="figure.edge" />
        </linearGradient>
      </defs>
      <g :stroke="'url(#' + ink + ')'" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path v-for="(path, index) in figure.paths" :key="path" :d="path" :stroke-width="index ? 3.8 : 6" />
      </g>
    </svg>
    <span v-else-if="kind === 'light'" class="light" :style="colours">
      <i class="light-body"></i><i class="light-ring"></i>
    </span>
    <span v-else-if="kind === 'contact'" class="surface" :style="{ '--surface': surfaces[variant - 1] }">
      <i class="surface-body"></i><i class="surface-ring"></i>
    </span>
    <span v-else class="tension">
      <i v-for="n in 9" :key="n" class="tension-fold" :style="{ '--angle': (n * 40) + 'deg' }"></i>
      <i class="tension-core"></i>
    </span>
  </span>
</template>

<style scoped>
.uncanny-art {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  display: grid;
  place-items: center;
  pointer-events: none;
  opacity: .8;
  transition: opacity 850ms var(--trace-ease);
}
.uncanny-art:not(.pressure-art)::after {
  content: "";
  position: absolute;
  inset: 5%;
  border-radius: inherit;
  background: linear-gradient(119deg, transparent 30%, #e1efc935 48%, #b4d7cf27 53%, transparent 69%);
  mix-blend-mode: screen;
  opacity: 0;
  transform: translateX(-36%);
  transition: opacity 780ms var(--trace-ease), transform 1.65s var(--trace-ease);
}
.awakened, :global(button:focus-visible .uncanny-art) { opacity: 1; }
:global(button:focus-visible .uncanny-art:not(.pressure-art)::after) {
  opacity: 1;
  transform: translateX(24%);
}
@media (hover: hover) {
  :global(button:hover .uncanny-art) { opacity: 1; }
  :global(button:hover .uncanny-art:not(.pressure-art)::after) {
    opacity: 1;
    transform: translateX(24%);
  }
}
.figure {
  height: 74%;
  max-width: 76%;
  filter: drop-shadow(0 0 13px #86dac467);
}
.light, .surface, .tension {
  position: absolute;
  inset: 0;
  border-radius: inherit;
}
.light-body, .surface-body {
  position: absolute;
  inset: 9%;
  border-radius: inherit;
}
.light-body {
  background: radial-gradient(ellipse at var(--origin), var(--a), transparent 59%),
    conic-gradient(from var(--tilt), var(--b), var(--c), var(--a), var(--b));
  filter: blur(8px);
}
.light-ring {
  position: absolute;
  inset: 23% 22%;
  border: 1px solid #fff9;
  border-radius: var(--contour);
  transform: rotate(var(--tilt));
  box-shadow: inset 0 0 24px var(--b), 0 0 18px var(--a);
}
.surface-body {
  background: var(--surface);
  filter: blur(3px);
}
.surface-ring {
  position: absolute;
  inset: 22% 25%;
  border: 1px solid #fff8;
  border-radius: 50%;
  box-shadow: inset 0 0 19px #fff3;
}
.figure, .light-body, .surface-body {
  animation: hold-light calc(13s + var(--variation, 1) * 1.2s) ease-in-out infinite alternate;
  animation-delay: calc(var(--variation, 1) * -2.7s);
}
@keyframes hold-light {
  from { opacity: .78; scale: .96; translate: -2px 3px; }
  to { opacity: 1; scale: 1.035; translate: calc((var(--variation, 1) - 3) * 2px) -3px; }
}
.light-ring, .surface-ring, .figure {
  transition: filter 1000ms var(--trace-ease), transform 1.2s var(--trace-ease);
}
.light-ring, .surface-ring {
  animation: inner-current 21s ease-in-out infinite alternate;
  animation-delay: calc(var(--variation, 1) * -2.4s);
}
@keyframes inner-current {
  from { translate: 1px -1px; }
  to { translate: -4px 3px; }
}
@media (hover: hover) {
  :global(button:hover .uncanny-art .light-ring),
  :global(button:hover .uncanny-art .surface-ring),
  :global(button:hover .uncanny-art .figure) { filter: drop-shadow(0 0 9px #dcf4d0a6) brightness(1.2); }
}
:global(button:focus-visible .uncanny-art .light-ring),
:global(button:focus-visible .uncanny-art .surface-ring),
:global(button:focus-visible .uncanny-art .figure) { filter: drop-shadow(0 0 9px #dcf4d0a6) brightness(1.2); }
:global(button:focus-visible .uncanny-art .figure),
:global(button:focus-visible .uncanny-art .surface-ring) { transform: translate(3px, -2px) scale(1.065); }
:global(button:focus-visible .uncanny-art .light-ring) { transform: rotate(calc(var(--tilt) + 6deg)) scale(1.07); }
@media (hover: hover) {
  :global(button:hover .uncanny-art .figure),
  :global(button:hover .uncanny-art .surface-ring) { transform: translate(3px, -2px) scale(1.065); }
  :global(button:hover .uncanny-art .light-ring) { transform: rotate(calc(var(--tilt) + 6deg)) scale(1.07); }
}
.tension-core {
  position: absolute;
  inset: 31%;
  border-radius: 48% 52% 58% 42%;
  background: radial-gradient(ellipse at 31% 25%, #d7f8ce, #6fd0b0 22%, #396895 54%, #161c31 86%);
  box-shadow: 0 0 38px #60d8bd74;
  transform: scale(calc(.20 + (var(--pressure) - .42) * 1.45));
  animation: living-core 10s ease-in-out infinite alternate;
  transition: transform 650ms var(--trace-ease);
}
@keyframes living-core {
  from { scale: .92; translate: -2px 1px; }
  to { scale: 1.08; translate: 2px -1px; }
}
.tension-fold {
  position: absolute;
  inset: 43% 26%;
  border: 1px solid #caf2d784;
  border-radius: 50%;
  box-shadow: 0 0 12px #65dabe4a;
  transform: rotate(var(--angle)) translateY(calc(24px + var(--pressure) * 55px)) scale(calc(.65 + var(--pressure) * .6));
  transition: transform 650ms var(--trace-ease);
}
@media (prefers-reduced-motion: reduce) {
  .uncanny-art, .tension-core, .tension-fold { transition: none; }
  .figure, .light-body, .surface-body, .light-ring, .surface-ring, .tension-core { animation: none; }
  .uncanny-art:not(.pressure-art)::after { display: none; }
}
</style>
