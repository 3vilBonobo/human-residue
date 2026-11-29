<script setup lang="ts">
import { computed, useId } from "vue";

const props = defineProps<{
  kind: "attention" | "light" | "contact";
  variant: number;
  awakened: boolean;
}>();
const uid = useId().replace(/:/g, "");
const palettes = [
  ["#71fff0", "#7758ff", "#ff98e1", "#edffc0"],
  ["#ffbd78", "#f043b5", "#5e55ee", "#fff1bb"],
  ["#c3ff83", "#1bacae", "#c45aff", "#fff3d1"],
  ["#b8b0ff", "#e865ae", "#3febdf", "#fff1d8"],
  ["#ffdd7c", "#39bcb1", "#fc6b83", "#fff7dc"],
  ["#ff91d9", "#7458e6", "#76ffe2", "#ffe5b7"],
];
const colours = computed(() => palettes[(props.variant - 1) % palettes.length]!);
const mode = computed(() => (props.variant - 1 + (props.kind === "contact" ? 2 : props.kind === "light" ? 1 : 0)) % 4);
const ribbons = computed(() =>
  Array.from({ length: 17 }, (_, n) => {
    const y = 56 + n * 6.5;
    return `M22 ${y} C${76 + n * 2} ${-38 + n * 9}, ${212 - n * 4} ${280 - n * 8}, 278 ${220 - y}`;
  }),
);
</script>

<template>
  <svg
    class="uncanny-art"
    :class="[`art-${kind}`, `mode-${mode}`, { awakened }]"
    :style="{
      '--a': colours[0],
      '--b': colours[1],
      '--c': colours[2],
      '--ivory': colours[3],
      '--phase': `${variant * -2.3}s`,
    }"
    viewBox="0 0 300 220"
    aria-hidden="true">
    <defs>
      <linearGradient :id="`${uid}-spectrum`" x1="0" y1="0" x2="1" y2="1">
        <stop :stop-color="colours[0]" />
        <stop offset=".35" :stop-color="colours[1]" />
        <stop offset=".72" :stop-color="colours[2]" />
        <stop offset="1" :stop-color="colours[3]" />
      </linearGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop :stop-color="colours[2]" stop-opacity=".36" />
        <stop offset=".5" :stop-color="colours[1]" stop-opacity=".15" />
        <stop offset="1" :stop-color="colours[0]" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-pearl`" cx=".35" cy=".25" r=".8">
        <stop :stop-color="colours[3]" />
        <stop offset=".17" :stop-color="colours[0]" />
        <stop offset=".48" :stop-color="colours[1]" />
        <stop offset=".76" :stop-color="colours[2]" />
        <stop offset="1" stop-color="#0b1225" />
      </radialGradient>
      <filter :id="`${uid}-bloom`" x="-.5" y="-.5" width="2" height="2">
        <feGaussianBlur stdDeviation="2.8" />
      </filter>
    </defs>
    <ellipse class="aura" cx="150" cy="110" rx="146" ry="105" :fill="`url(#${uid}-halo)`" />
    <g class="parallax">
      <!-- Interference sheets, a folded aperture, a crown, and a liquid prism.
           These remain ambiguous optical events rather than anatomy previews. -->
      <g v-if="kind === 'light'" class="spectral-light">
        <g v-if="variant === 1" class="spectral-wave">
          <ellipse cx="150" cy="110" rx="85" ry="62" :fill="`url(#${uid}-halo)`" />
          <ellipse cx="150" cy="110" rx="60" ry="47" fill="#080d1a" :stroke="colours[0]" stroke-width="1.5" />
          <path
            v-for="n in 12"
            :key="n"
            :d="`M${51 + n * 3} 110 Q150 ${-14 + n * 8} ${249 - n * 3} 110 Q150 ${234 - n * 8} ${51 + n * 3} 110`"
            :stroke="`url(#${uid}-spectrum)`"
            fill="none"
            stroke-width=".8" />
        </g>
        <g v-else-if="variant === 2" class="aurora" :stroke="`url(#${uid}-spectrum)`" fill="none">
          <path
            v-for="n in 23"
            :key="n"
            :d="`M${37 + n * 8} 168 Q${96 + n * 6} ${87 - n * 2} ${60 + n * 8} ${47 + Math.sin(n * 0.4) * 22} Q${67 + n * 7} 136 ${59 + n * 7} 179`"
            :stroke-width="n % 4 ? 1 : 2.5"
            :opacity="0.45 + (n % 4) * 0.15" />
        </g>
        <g v-else-if="variant === 3" class="spectral-wave">
          <circle cx="150" cy="110" r="46" :fill="`url(#${uid}-pearl)`" />
          <g :stroke="`url(#${uid}-spectrum)`" fill="none">
            <ellipse
              v-for="n in 9"
              :key="n"
              cx="150"
              cy="110"
              :rx="56 + n * 5"
              :ry="19 + n * 3"
              :transform="`rotate(${-22 + n * 2} 150 110)`"
              stroke-width=".8" />
          </g>
        </g>
        <g v-else-if="variant === 4" class="aurora" :stroke="`url(#${uid}-spectrum)`" fill="none">
          <path
            v-for="n in 19"
            :key="n"
            :d="`M${118 + n * 3} 19 Q${42 + n * 7} 110 ${107 + n * 4} 200 Q${233 - n * 4} 110 ${118 + n * 3} 19Z`"
            :stroke-width="n % 5 ? 0.8 : 2" />
          <ellipse cx="150" cy="110" rx="8" ry="52" :fill="`url(#${uid}-pearl)`" stroke="none" />
        </g>
        <g v-else-if="variant === 5" class="spectral-wave">
          <ellipse cx="150" cy="110" rx="100" ry="78" :fill="`url(#${uid}-halo)`" />
          <circle
            v-for="n in 41"
            :key="n"
            :cx="150 + Math.cos(n * 2.4) * Math.sqrt(n) * 13"
            :cy="110 + Math.sin(n * 2.4) * Math.sqrt(n) * 10"
            :r="n % 5 === 0 ? 3 : 1"
            :fill="n % 3 ? colours[0] : colours[2]"
            :opacity="0.35 + (n % 4) * 0.2" />
          <ellipse cx="150" cy="110" rx="51" ry="27" :fill="`url(#${uid}-halo)`" />
        </g>
        <g v-else class="aurora" :stroke="`url(#${uid}-spectrum)`" fill="none">
          <path
            v-for="n in 20"
            :key="n"
            :d="`M36 ${47 + n * 6} Q100 ${188 - n * 6} 150 110 Q202 ${29 + n * 6} 264 ${173 - n * 6}`"
            :stroke-width="n % 4 ? 0.8 : 2.2" />
          <ellipse cx="150" cy="110" rx="22" ry="37" :fill="`url(#${uid}-pearl)`" stroke="none" opacity=".8" />
        </g>
      </g>
      <g v-else-if="kind === 'contact'" class="optical-contact" :stroke="`url(#${uid}-spectrum)`" fill="none">
        <g v-if="variant === 1" class="prism-folds">
          <rect
            v-for="n in 15"
            :key="n"
            :x="70 + n * 2.6"
            :y="29 + n * 2"
            :width="160 - n * 5.2"
            :height="162 - n * 4"
            :rx="n * 1.8"
            :transform="`rotate(${n * 4 - 30} 150 110)`"
            :stroke-width="n % 4 ? 0.7 : 1.7" />
          <path d="M105 38 L194 151 L129 183Z" :fill="`url(#${uid}-pearl)`" opacity=".35" />
        </g>
        <g v-else-if="variant === 2" class="spectral-wave">
          <ellipse
            v-for="n in 19"
            :key="n"
            :cx="150 + Math.sin(n * 0.45) * 14"
            cy="110"
            :rx="n * 4.6"
            :ry="n * 4"
            :stroke-width="n % 4 ? 0.7 : 1.8" />
          <ellipse cx="150" cy="110" rx="18" ry="22" :fill="`url(#${uid}-pearl)`" opacity=".8" />
        </g>
        <g v-else-if="variant === 3" class="prism-folds">
          <path
            v-for="n in 14"
            :key="n"
            :d="`M${91 + n * 3} ${29 + n * 4} L${222 - n * 5} ${81 + n * 2} L${184 - n * 2} ${196 - n * 4} L${60 + n * 5} ${139 - n}Z`"
            :stroke-width="n % 3 ? 0.7 : 2"
            :fill="n % 4 === 0 ? `url(#${uid}-halo)` : 'none'" />
        </g>
        <g v-else-if="variant === 4" class="aurora">
          <path
            v-for="n in 25"
            :key="n"
            :d="`M${57 + n * 7} 171 Q${15 + n * 12} ${87 - n * 2} ${150 + Math.sin(n) * 53} ${29 + (n % 4) * 8} Q${218 - n * 5} 130 ${57 + n * 7} 171`"
            :stroke-width="n % 5 ? 0.65 : 1.8" />
        </g>
        <g v-else class="spectral-wave">
          <path
            v-for="n in 22"
            :key="n"
            :d="`M150 ${19 + n * 3} Q${274 - n * 5} ${85 + n * 2} 150 ${201 - n * 3} Q${26 + n * 5} ${135 - n * 2} 150 ${19 + n * 3}Z`"
            :stroke-width="n % 4 ? 0.65 : 1.6" />
          <ellipse cx="150" cy="110" rx="12" ry="32" :fill="`url(#${uid}-pearl)`" opacity=".8" />
        </g>
      </g>
      <g v-else-if="mode === 0" class="interference" :stroke="`url(#${uid}-spectrum)`" fill="none">
        <g class="veil veil-front">
          <path
            v-for="(d, n) in ribbons"
            :key="n"
            :d="d"
            :stroke-width="n % 4 === 0 ? 1.6 : 0.7"
            :opacity="0.45 + n / 40" />
        </g>
        <g class="veil veil-back" opacity=".6">
          <path v-for="(d, n) in ribbons" :key="n" :d="d" stroke-width=".7" />
        </g>
        <ellipse cx="150" cy="110" rx="42" ry="63" :fill="`url(#${uid}-halo)`" stroke-width=".5" />
      </g>
      <g v-else-if="mode === 1" class="aperture">
        <g class="aperture-halo" :stroke="`url(#${uid}-spectrum)`" fill="none">
          <ellipse
            v-for="n in 16"
            :key="n"
            cx="150"
            cy="110"
            :rx="35 + n * 4"
            :ry="17 + n * 3.7"
            :transform="`rotate(${n * 8} 150 110)`"
            :stroke-width="n % 4 === 0 ? 1.8 : 0.65" />
        </g>
        <ellipse class="dark-centre" cx="150" cy="110" rx="31" ry="37" fill="#080c18" />
        <path d="M126 106 Q151 74 175 106 Q153 139 126 106Z" :fill="`url(#${uid}-pearl)`" opacity=".85" />
        <ellipse
          cx="150"
          cy="110"
          rx="116"
          ry="70"
          :stroke="colours[0]"
          stroke-width=".5"
          fill="none"
          stroke-dasharray="1 10" />
      </g>
      <g v-else-if="mode === 2" class="crown">
        <g class="crown-rays" :stroke="`url(#${uid}-spectrum)`" fill="none">
          <path
            v-for="n in 28"
            :key="n"
            d="M150 81 Q119 48 150 17 Q169 62 150 81Z"
            :transform="`rotate(${n * 12.857} 150 110)`"
            :stroke-width="n % 3 === 0 ? 1.2 : 0.6" />
        </g>
        <circle cx="150" cy="110" r="32" :fill="`url(#${uid}-pearl)`" />
        <circle cx="150" cy="110" r="40" :stroke="colours[3]" stroke-opacity=".6" stroke-width=".6" fill="none" />
        <g class="orbit" :fill="colours[3]">
          <circle cx="150" cy="23" r="2.5" />
          <circle cx="233" cy="122" r="1.7" />
          <circle cx="107" cy="179" r="2" />
        </g>
      </g>
      <g v-else class="prism">
        <path
          class="prism-bloom"
          d="M151 23 Q240 71 220 145 Q167 213 79 158 Q45 81 151 23Z"
          :fill="`url(#${uid}-pearl)`"
          :filter="`url(#${uid}-bloom)`"
          opacity=".5" />
        <g class="prism-folds" :stroke="`url(#${uid}-spectrum)`" fill="none">
          <path
            v-for="n in 18"
            :key="n"
            :d="`M${150 - n * 2} ${20 + n * 3} Q${252 - n * 4} ${54 + n * 5} ${227 - n * 3} ${145 - n} Q${164 + n * 2} ${220 - n * 3} ${70 + n * 3} ${163 - n * 2} Q${40 + n * 5} ${78 + n * 2} ${150 - n * 2} ${20 + n * 3}Z`"
            :stroke-width="n % 5 === 0 ? 1.6 : 0.6" />
        </g>
        <path d="M146 48 Q200 79 180 126 Q147 167 108 140 Q84 97 146 48Z" :fill="`url(#${uid}-pearl)`" opacity=".72" />
      </g>
      <g class="dust" :fill="colours[3]">
        <circle
          v-for="n in 11"
          :key="n"
          :cx="28 + ((n * 67) % 247)"
          :cy="21 + ((n * 43) % 174)"
          :r="n % 3 === 0 ? 1.2 : 0.6"
          :opacity="0.2 + (n % 4) * 0.13" />
      </g>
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
  filter: saturate(1.12);
  transition: filter 1.2s;
}
.parallax {
  transform: translate(calc(var(--dx, 0px) * 0.8), calc(var(--dy, 0px) * 0.8));
  transition: transform 1s ease-out;
}
.aura {
  opacity: 0.85;
  transition: opacity 1s;
}
.veil,
.aperture-halo,
.crown-rays,
.orbit,
.prism-folds,
.spectral-wave,
.aurora {
  transform-box: view-box;
  transform-origin: 150px 110px;
  animation-delay: var(--phase);
}
.veil-front {
  animation: veil-open 12s ease-in-out infinite alternate;
}
.veil-back {
  animation: veil-open 15s ease-in-out infinite alternate-reverse;
}
.aperture-halo {
  animation: impossible-turn 45s linear infinite;
}
.crown-rays {
  animation: impossible-turn 65s linear infinite reverse;
}
.orbit {
  animation: impossible-turn 27s linear infinite;
}
.prism-folds {
  animation: prism-turn 14s ease-in-out infinite alternate;
}
.prism-bloom {
  animation: bloom-breathe 8s ease-in-out infinite alternate;
}
.spectral-wave {
  animation: spectral-tilt 11s ease-in-out infinite alternate;
}
.aurora {
  animation: aurora-fold 13s ease-in-out infinite alternate;
}
.art-contact .parallax {
  scale: 0.95 1.15;
  transform-origin: center;
}
.art-contact.mode-0 .veil-back {
  rotate: 50deg;
}
.art-contact.mode-2 .crown-rays {
  scale: 0.8 1.15;
}
.art-light .parallax {
  scale: 1;
  transform-origin: center;
}
.art-light .aura {
  opacity: 1;
}
.awakened {
  filter: saturate(1.45) drop-shadow(0 0 5px color-mix(in srgb, var(--a) 30%, transparent));
}
:global(button:hover) .uncanny-art,
:global(button:focus-visible) .uncanny-art {
  filter: saturate(1.5) drop-shadow(0 0 7px color-mix(in srgb, var(--c) 35%, transparent));
}
:global(button:hover) .veil-front,
:global(button:focus-visible) .veil-front {
  scale: 1.07 0.86;
}
:global(button:hover) .aura,
:global(button:focus-visible) .aura {
  opacity: 1;
}
:global(.motion-paused) *,
:global(.motion-paused) *::before {
  animation-play-state: paused !important;
}
@keyframes veil-open {
  from {
    transform: rotate(-9deg) scale(1, 0.82);
  }
  to {
    transform: rotate(12deg) scale(0.91, 1.16);
  }
}
@keyframes impossible-turn {
  to {
    transform: rotate(360deg);
  }
}
@keyframes prism-turn {
  from {
    transform: rotate(-12deg) skewY(-7deg);
  }
  to {
    transform: rotate(16deg) skewY(9deg);
  }
}
@keyframes bloom-breathe {
  to {
    opacity: 0.85;
  }
}
@keyframes spectral-tilt {
  from {
    transform: rotate(-8deg) skewY(-5deg);
  }
  to {
    transform: rotate(10deg) skewY(7deg);
  }
}
@keyframes aurora-fold {
  from {
    transform: scale(0.94, 1.03) skewX(-8deg);
  }
  to {
    transform: scale(1.06, 0.88) skewX(9deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
  .parallax {
    transform: none;
  }
}
</style>
