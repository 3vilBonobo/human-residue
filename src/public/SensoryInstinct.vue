<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import UncannyField from "./UncannyField.vue";
const props = defineProps<{ choice: number[] }>();
const emit = defineEmits<{ update: [value: number[]]; back: []; finish: [] }>();
const impressions = ["A disturbance", "A fracture", "An absence", "An echo"];
const formReplies = ["It lingers.", "Something shifts.", "The quiet deepens.", "An echo remains."];
const lights = ["Abyss", "Sporelight", "Ember", "Afterimage", "Pollen", "Bloom"];
const lightReplies = [
  "A cold light opens beneath you.",
  "Something luminous disperses in the dark.",
  "The ember brightens, then withdraws.",
  "A pale afterimage lingers.",
  "Small lights gather in suspension.",
  "Colour blooms at the edge of sight.",
];
const surfaceReplies = [
  "A trace remains.",
  "Something answers.",
  "The stillness breaks.",
  "It lingers.",
  "An echo remains.",
];
const motionPaused = ref(false);
const encounterHeading = ref<HTMLHeadingElement | null>(null);
function follow(event: PointerEvent) {
  const target = event.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  target.style.setProperty("--px", `${x * 100}%`);
  target.style.setProperty("--py", `${y * 100}%`);
  target.style.setProperty("--dx", `${(x - 0.5) * 20}px`);
  target.style.setProperty("--dy", `${(y - 0.5) * 20}px`);
}
function unfollow(event: PointerEvent) {
  const target = event.currentTarget as HTMLElement;
  for (const property of ["--px", "--py", "--dx", "--dy"]) target.style.removeProperty(property);
}
const encounter = ref(0),
  holding = ref(false),
  tension = ref(0.42),
  accepted = ref("");
watch(encounter, async () => {
  await nextTick();
  encounterHeading.value?.focus();
});
const selectedForm = computed(() => Math.min(3, Math.floor((props.choice[1] ?? 0) * 4)));
const selectedLight = computed(() => Math.min(5, Math.floor((props.choice[4] ?? 0) * 6)));
const selectedContact = computed(() => Math.min(4, Math.floor((props.choice[2] ?? 0) * 5)));
let frame = 0,
  start = 0;
let holdPointer: number | undefined;
const update = (index: number, value: number) => {
  const next = [...props.choice];
  next[index] = value;
  emit("update", next);
};
function select(index: number, value: number, label: string) {
  update(index, value);
  accepted.value = label;
}
function advance() {
  release();
  accepted.value = "";
  if (encounter.value < 3) encounter.value++;
  else emit("finish");
}
function back() {
  release();
  accepted.value = "";
  if (encounter.value > 0) encounter.value--;
  else emit("back");
}
function hold(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0 || holding.value) return;
  holdPointer = event.pointerId;
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  holding.value = true;
  start = performance.now();
  const tick = () => {
    const elapsed = performance.now() - start;
    tension.value = Math.min(1, 0.42 + elapsed / 3200);
    if (tension.value < 1) frame = requestAnimationFrame(tick);
  };
  tick();
}
function release(event?: PointerEvent) {
  if (event && event.pointerId !== holdPointer) return;
  if (!holding.value) return;
  holdPointer = undefined;
  holding.value = false;
  cancelAnimationFrame(frame);
  recordTension();
  accepted.value = "Something remains.";
}
function keyboardTension() {
  tension.value = Math.min(1, tension.value + 0.16);
  recordTension();
  accepted.value = "Something remains.";
}
function recordTension() {
  const next = [...props.choice];
  next[0] = Math.min(1, 0.24 + tension.value * 0.74);
  next[3] = Math.min(1, 0.18 + tension.value * 0.82);
  emit("update", next);
}
function visibilityChanged() {
  if (document.hidden) release();
}
onMounted(() => document.addEventListener("visibilitychange", visibilityChanged));
onUnmounted(() => {
  cancelAnimationFrame(frame);
  document.removeEventListener("visibilitychange", visibilityChanged);
});
</script>

<template>
  <div class="sensory" :class="{ 'motion-paused': motionPaused }">
    <div class="sensory-top">
      <span class="sensory-index">ENCOUNTER 0{{ encounter + 1 }} / 04</span>
      <div class="sensory-progress" aria-hidden="true">
        <i v-for="i in 4" :key="i" :class="{ active: i - 1 <= encounter }" />
      </div>
      <button class="motion-toggle" :aria-pressed="motionPaused" @click="motionPaused = !motionPaused">
        {{ motionPaused ? "Resume motion" : "Pause motion" }}
      </button>
    </div>
    <section v-if="encounter === 0" class="encounter">
      <div class="sensory-copy">
        <h1 ref="encounterHeading" tabindex="-1">Where does your attention go?</h1>
        <p>Stay with the one that won't let you look away.</p>
      </div>
      <div class="attention-fields" role="group" aria-label="Follow an impression">
        <button
          v-for="i in 4"
          :key="i"
          class="attention-field"
          :class="['impression-' + i, { selected: selectedForm === i - 1 }]"
          :aria-label="impressions[i - 1]"
          :aria-pressed="selectedForm === i - 1"
          @pointermove="follow"
          @pointerdown="follow"
          @pointerleave="unfollow"
          @click="select(1, (i - 1) / 4, formReplies[i - 1]!)">
          <UncannyField kind="attention" :variant="i" :awakened="selectedForm === i - 1" />
        </button>
      </div>
    </section>
    <section v-else-if="encounter === 1" class="encounter">
      <div class="sensory-copy">
        <h1 ref="encounterHeading" tabindex="-1">What draws you into the unknown?</h1>
        <p>One of these feels closer. Stay with it.</p>
      </div>
      <div class="lights" role="group" aria-label="Choose an atmosphere">
        <button
          v-for="i in 6"
          :key="i"
          :class="['light-world', 'light-' + i, { selected: selectedLight === i - 1 }]"
          :aria-label="lights[i - 1]"
          :aria-pressed="selectedLight === i - 1"
          @pointermove="follow"
          @pointerdown="follow"
          @pointerleave="unfollow"
          @click="select(4, (i - 1) / 6, lightReplies[i - 1]!)">
          <UncannyField kind="light" :variant="i" :awakened="selectedLight === i - 1" />
        </button>
      </div>
    </section>
    <section v-else-if="encounter === 2" class="encounter tension-encounter">
      <div class="sensory-copy">
        <h1 ref="encounterHeading" tabindex="-1">Stay a little longer.</h1>
        <p>Hold. Let go when you need to.</p>
      </div>
      <button
        class="tension-field"
        :class="{ holding }"
        :style="{ '--tension': tension }"
        aria-label="Hold and release. Press Enter or Space repeatedly as a keyboard alternative."
        @pointerdown.prevent="hold"
        @pointermove="follow"
        @pointerup="release"
        @pointercancel="release"
        @lostpointercapture="release"
        @contextmenu.prevent
        @keydown.enter.prevent="keyboardTension"
        @keydown.space.prevent="keyboardTension">
        <span class="tension-core" aria-hidden="true"></span
        ><span v-for="i in 9" :key="i" class="tension-fold" :style="{ '--i': i }"></span>
      </button>
      <button
        class="reset-tension"
        @click="
          tension = 0.42;
          emit(
            'update',
            props.choice.map((value, index) => (index === 0 || index === 3 ? 0.5 : value)),
          );
          accepted = 'The quiet returns.';
        ">
        Begin again
      </button>
    </section>
    <section v-else class="encounter">
      <div class="sensory-copy">
        <h1 ref="encounterHeading" tabindex="-1">Some things resist contact.</h1>
        <p>Approach one. Notice what makes you hesitate.</p>
      </div>
      <div class="contacts" role="group" aria-label="Choose a responsive surface">
        <button
          v-for="i in 5"
          :key="i"
          :class="['contact', 'contact-' + i, { selected: selectedContact === i - 1 }]"
          :aria-label="`Surface ${i}`"
          :aria-pressed="selectedContact === i - 1"
          @pointermove="follow"
          @pointerdown="follow"
          @pointerleave="unfollow"
          @click="select(2, (i - 1) / 5, surfaceReplies[i - 1]!)">
          <UncannyField kind="contact" :variant="i" :awakened="selectedContact === i - 1" />
        </button>
      </div>
    </section>
    <p class="sensory-accepted" role="status">{{ accepted }}</p>
    <div class="sensory-actions">
      <button class="text-button" @click="back">← Back</button
      ><button class="primary" @click="advance">Continue <span aria-hidden="true">↗</span></button>
    </div>
  </div>
</template>

<style scoped>
.sensory {
  min-height: 640px;
  display: flex;
  flex-direction: column;
  --px: 50%;
  --py: 50%;
  --dx: 0px;
  --dy: 0px;
}
.sensory-top {
  display: flex;
  gap: 18px;
  align-items: center;
  color: #a9b8b3;
  font-size: 10px;
  letter-spacing: 0.18em;
}
.sensory-progress {
  display: flex;
  gap: 8px;
  margin-left: auto;
}
.sensory-progress i {
  width: 24px;
  height: 2px;
  background: #42544f;
}
.sensory-progress i.active {
  background: #b8d8c9;
}
.motion-toggle {
  color: #a9b8b3;
  font-size: 11px;
  letter-spacing: 0.02em;
  text-decoration: underline;
  text-underline-offset: 4px;
  padding: 0 2px;
}
.encounter {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 22px 0 30px;
}
.sensory-copy {
  max-width: 700px;
  margin-bottom: 26px;
}
.sensory-copy h1 {
  font-size: clamp(2.1rem, 5.5vw, 4.8rem);
  font-weight: 400;
  letter-spacing: -0.045em;
  line-height: 1.05;
  margin: 0 0 18px;
}
.sensory-copy p {
  color: #aebbb5;
  font-size: 1rem;
  line-height: 1.5;
  margin: 0;
}
.attention-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 28px;
}
.attention-field,
.light-world,
.contact {
  position: relative;
  isolation: isolate;
  min-width: 0;
  padding: 4px;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    border-color 0.6s,
    background 0.8s;
}
.attention-field {
  height: 240px;
  border-radius: 18% 31% 22% 33%;
}
.attention-field:nth-child(even) {
  transform: translateY(8px);
}
.attention-field.selected,
.light-world.selected,
.contact.selected {
  border-color: #c8c9a77a;
  background: radial-gradient(ellipse, #53616714, transparent 72%);
}
.attention-field.selected::after,
.light-world.selected::after,
.contact.selected::after {
  content: "";
  position: absolute;
  right: 13%;
  bottom: 12%;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #eee3be;
  box-shadow: 0 0 9px #eed5aeaa;
}
.lights {
  --field-light: #17435340;
  position: relative;
  isolation: isolate;
  min-height: 390px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-template-rows: 195px 195px;
  gap: 6px;
  background: radial-gradient(ellipse at 45% 48%, var(--field-light), transparent 70%);
}
.lights:has(.light-1.selected) {
  --field-light: #255c7b40;
}
.lights:has(.light-2.selected) {
  --field-light: #8e3a8340;
}
.lights:has(.light-3.selected) {
  --field-light: #769d4840;
}
.lights:has(.light-4.selected) {
  --field-light: #7c65ac40;
}
.lights:has(.light-5.selected) {
  --field-light: #a27c3240;
}
.lights:has(.light-6.selected) {
  --field-light: #8e428340;
}
.light-world {
  grid-column: span 2;
  border-radius: 45%;
}
.light-world:nth-child(1) {
  transform: translateY(20px);
}
.light-world:nth-child(2) {
  transform: translateY(-8px);
}
.light-world:nth-child(3) {
  transform: translateY(28px);
}
.light-world:nth-child(4) {
  transform: translateX(10%);
}
.light-world:nth-child(5) {
  transform: translateY(12px);
}
.light-world:nth-child(6) {
  transform: translateX(-10%);
}
.tension-encounter {
  align-items: center;
}
.tension-encounter .sensory-copy {
  text-align: center;
}
.tension-field {
  width: min(410px, 75vw);
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  background: radial-gradient(ellipse, #7355b522, #284d5a12 48%, transparent 72%);
  position: relative;
  cursor: pointer;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
.tension-core {
  position: absolute;
  inset: calc(30% - var(--tension) * 10%);
  border: 1px solid #e3cfefb0;
  border-radius: 43% 57% 62% 38% / 59% 33% 67% 41%;
  background: radial-gradient(ellipse at var(--px) var(--py), #f5e4bd, #77e7c7b0 17%, #8451b970 48%, #37194f40 72%);
  box-shadow:
    inset 0 0 35px #c495e54a,
    0 0 40px #b05be33a;
  transform: rotate(calc(var(--tension) * 40deg));
  transition:
    inset 0.9s ease-out,
    transform 1.8s ease-out;
  animation: membrane-breathe 7s ease-in-out infinite alternate;
}
.tension-fold {
  position: absolute;
  width: calc(18% + var(--tension) * 40%);
  height: calc(30% + var(--tension) * 25%);
  left: 50%;
  top: 50%;
  border: 1px solid hsl(calc(155 + var(--i) * 25) 80% 76% / 0.65);
  background: linear-gradient(calc(var(--i) * 40deg), #e989c715, transparent 50%, #65e2dc15);
  border-radius: 39% 61% 71% 29% / 42% 56% 44% 58%;
  transform: translate(-50%, -50%) rotate(calc(var(--i) * 40deg + var(--tension) * 90deg))
    translateY(calc(5px + var(--tension) * 35px));
  box-shadow: inset 0 0 16px #9b65b924;
  mix-blend-mode: screen;
  transition:
    transform 1.7s cubic-bezier(0.2, 0.6, 0.2, 1),
    width 1.5s,
    height 1.5s;
}
.holding .tension-fold,
.holding .tension-core {
  transition-duration: 0.15s;
}
.tension-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4%;
  font-size: 10px;
  letter-spacing: 0.24em;
  color: #bccac0;
}
.reset-tension {
  color: #b1c3bb;
  font-size: 12px;
  text-decoration: underline;
  padding: 14px;
}
.contacts {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px 20px;
}
.contact {
  grid-column: span 2;
  height: 210px;
  border-radius: 40% 26% 44% 31%;
}
.contact:nth-child(n + 4) {
  grid-column: span 3;
  height: 230px;
}
/* Keep announcements available without adding explanatory captions to the artwork. */
.sensory-accepted {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.sensory-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding-top: 18px;
  border-top: 1px solid #34423d;
}
.motion-paused *,
.motion-paused *::before {
  animation-play-state: paused !important;
}
@keyframes membrane-breathe {
  to {
    border-radius: 57% 43% 49% 51% / 38% 61% 39% 62%;
  }
}
@media (max-width: 700px) {
  .sensory {
    min-height: 660px;
  }
  .sensory-top {
    flex-wrap: wrap;
    gap: 6px 10px;
  }
  .sensory-index {
    font-size: 9px;
  }
  .sensory-progress {
    gap: 5px;
  }
  .sensory-progress i {
    width: 15px;
  }
  .motion-toggle {
    font-size: 10px;
  }
  .attention-fields {
    gap: 8px;
  }
  .attention-field {
    height: 190px;
  }
  .lights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(3, 175px);
    min-height: 525px;
  }
  .light-world {
    grid-column: span 1;
  }
  .light-world:nth-child(n) {
    transform: none;
  }
  .contacts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .contact:nth-child(n) {
    height: 185px;
    grid-column: span 1;
  }
  .contact:last-child {
    grid-column: 1 / -1;
    width: 70%;
    justify-self: center;
  }
  .sensory-copy {
    margin-bottom: 20px;
  }
  .sensory-actions .primary {
    margin-left: auto;
    max-width: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before {
    animation: none !important;
    transition: none !important;
  }
}
</style>
