<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
const props = defineProps<{ choice: number[] }>();
const emit = defineEmits<{ update: [value: number[]]; back: []; finish: [] }>();
const encounter = ref(0),
  holding = ref(false),
  tension = ref(0.42),
  accepted = ref("");
const selectedForm = computed(() => Math.min(5, Math.floor((props.choice[1] ?? 0) * 6)));
const selectedLight = computed(() => Math.min(5, Math.floor((props.choice[4] ?? 0) * 6)));
const selectedContact = computed(() => Math.min(4, Math.floor((props.choice[2] ?? 0) * 5)));
let frame = 0,
  start = 0;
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
  accepted.value = "";
  if (encounter.value < 3) encounter.value++;
  else emit("finish");
}
function back() {
  accepted.value = "";
  if (encounter.value > 0) encounter.value--;
  else emit("back");
}
function hold() {
  if (holding.value) return;
  holding.value = true;
  start = performance.now();
  const tick = () => {
    const elapsed = performance.now() - start;
    tension.value = Math.min(1, 0.42 + elapsed / 3200);
    frame = requestAnimationFrame(tick);
  };
  tick();
}
function release() {
  if (!holding.value) return;
  holding.value = false;
  cancelAnimationFrame(frame);
  update(0, Math.min(1, 0.24 + tension.value * 0.74));
  update(3, Math.min(1, 0.18 + tension.value * 0.82));
  accepted.value = "The form remembers your contact.";
}
function keyboardTension() {
  tension.value = Math.min(1, tension.value + 0.16);
  update(0, Math.min(1, 0.24 + tension.value * 0.74));
  update(3, Math.min(1, 0.18 + tension.value * 0.82));
  accepted.value = "The form remembers your contact.";
}
onUnmounted(() => cancelAnimationFrame(frame));
</script>

<template>
  <div class="sensory">
    <div class="sensory-top">
      <span class="sensory-index">ENCOUNTER 0{{ encounter + 1 }} / 04</span>
      <div class="sensory-progress" aria-hidden="true">
        <i v-for="i in 4" :key="i" :class="{ active: i - 1 <= encounter }" />
      </div>
    </div>
    <section v-if="encounter === 0" class="encounter">
      <div class="sensory-copy">
        <h1>Where does your attention go?</h1>
        <p>Don't search for meaning. Follow the attraction.</p>
      </div>
      <div class="forms" role="group" aria-label="Choose an abstract form">
        <button
          v-for="i in 6"
          :key="i"
          class="form-fragment"
          :class="['shape-' + i, { selected: selectedForm === i - 1 }]"
          :aria-label="`Abstract form ${i}`"
          :aria-pressed="selectedForm === i - 1"
          @click="select(1, (i - 1) / 6, 'A form has stayed with you.')">
          <svg viewBox="0 0 180 180" aria-hidden="true">
            <defs>
              <linearGradient :id="`f${i}`" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#d8f2e6" />
                <stop offset=".5" stop-color="#6badaf" />
                <stop offset="1" stop-color="#dcb16e" />
              </linearGradient>
            </defs>
            <g :stroke="`url(#f${i})`" fill="none" stroke-linecap="round">
              <circle
                v-if="i === 1 || i === 6"
                cx="90"
                cy="90"
                r="57"
                stroke-width="8"
                stroke-dasharray="29 14 58 12" />
              <path
                v-if="i === 2 || i === 4"
                d="M24 92 C40 8 132 8 151 83 C169 150 62 179 34 106 M51 111 C45 55 123 35 127 91 C130 138 74 141 70 100"
                stroke-width="8" />
              <path
                v-if="i === 3 || i === 5"
                d="M88 150 C76 108 55 84 31 49 M86 128 C89 89 109 55 146 34 M83 121 C65 78 77 38 86 20 M90 104 C116 102 140 120 158 143 M70 97 C49 104 35 126 23 150"
                stroke-width="7" />
              <circle v-if="i === 5" cx="94" cy="95" r="32" stroke-width="6" />
              <circle v-if="i === 6" cx="90" cy="90" r="30" stroke-width="9" stroke-dasharray="20 8" />
              <path
                v-if="i === 1"
                d="M35 90 C65 35 119 32 150 88 C116 152 57 152 35 90Z M60 91 C78 57 111 63 120 91 C102 123 78 124 60 91Z"
                stroke-width="5" />
            </g>
          </svg>
        </button>
      </div>
    </section>
    <section v-else-if="encounter === 1" class="encounter">
      <div class="sensory-copy">
        <h1>What draws you into the unknown?</h1>
        <p>Let light lead you.</p>
      </div>
      <div class="lights" role="group" aria-label="Choose an atmosphere">
        <button
          v-for="i in 6"
          :key="i"
          :class="['light-world', 'light-' + i, { selected: selectedLight === i - 1 }]"
          :aria-label="`Atmosphere ${i}`"
          :aria-pressed="selectedLight === i - 1"
          @click="select(4, (i - 1) / 6, 'This light remains.')">
          <span class="light-body"></span><span class="light-ring"></span>
        </button>
      </div>
    </section>
    <section v-else-if="encounter === 2" class="encounter tension-encounter">
      <div class="sensory-copy">
        <h1>How much tension can a form hold?</h1>
        <p>Press and hold. Release when the form feels complete.</p>
      </div>
      <button
        class="tension-field"
        :class="{ holding }"
        :style="{ '--tension': tension }"
        aria-label="Hold to transform the form. Press Enter or Space repeatedly as a keyboard alternative."
        @pointerdown="hold"
        @pointerup="release"
        @pointercancel="release"
        @pointerleave="release"
        @keydown.enter.prevent="keyboardTension"
        @keydown.space.prevent="keyboardTension">
        <span class="tension-core"></span
        ><span v-for="i in 9" :key="i" class="tension-fold" :style="{ '--i': i }"></span
        ><span class="tension-hint">{{ holding ? "BECOMING" : "TOUCH AND HOLD" }}</span>
      </button>
      <button
        class="reset-tension"
        @click="
          tension = 0.42;
          update(0, 0.5);
          update(3, 0.5);
          accepted = 'The form begins again.';
        ">
        Begin again
      </button>
    </section>
    <section v-else class="encounter">
      <div class="sensory-copy">
        <h1>Some things resist contact.</h1>
        <p>Touch a surface. Notice what it gives back.</p>
      </div>
      <div class="contacts" role="group" aria-label="Choose a responsive surface">
        <button
          v-for="i in 5"
          :key="i"
          :class="['contact', 'contact-' + i, { selected: selectedContact === i - 1 }]"
          :aria-label="`Surface ${i}`"
          :aria-pressed="selectedContact === i - 1"
          @click="select(2, (i - 1) / 5, 'A surface has answered.')">
          <span></span><i></i>
        </button>
      </div>
    </section>
    <p class="sensory-accepted" role="status">{{ accepted }}</p>
    <div class="sensory-actions">
      <button class="text-button" @click="back">← Back</button
      ><button class="primary" @click="advance">
        {{ encounter === 3 ? "Continue to morphogenesis" : "Continue" }} <span aria-hidden="true">↗</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.sensory {
  min-height: 620px;
  display: flex;
  flex-direction: column;
}
.sensory-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #a9b8b3;
  font-size: 11px;
  letter-spacing: 0.2em;
}
.sensory-progress {
  display: flex;
  gap: 8px;
}
.sensory-progress i {
  width: 28px;
  height: 2px;
  background: #42544f;
}
.sensory-progress i.active {
  background: #b8d8c9;
}
.encounter {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px 0 12px;
}
.sensory-copy {
  max-width: 700px;
  margin-bottom: 34px;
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
  margin: 0;
}
.forms,
.lights {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 13px;
}
.form-fragment,
.light-world,
.contact {
  border: 1px solid #34443f;
  background: #0b1312;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition:
    border-color 0.25s,
    transform 0.35s,
    box-shadow 0.35s;
}
.form-fragment:hover,
.light-world:hover,
.contact:hover {
  transform: translateY(-3px);
  border-color: #8dbdaf;
}
.form-fragment.selected,
.light-world.selected,
.contact.selected {
  border-color: #d4ddbd;
  box-shadow:
    0 0 0 1px #d4ddbd,
    0 0 35px #61c6aa25;
}
.form-fragment {
  height: 160px;
  border-radius: 48% 52% 43% 57% / 55% 40% 60% 45%;
  display: grid;
  place-items: center;
}
.form-fragment svg {
  height: 90%;
  width: 90%;
  filter: drop-shadow(0 0 14px #81bfc386);
  transition: transform 0.5s;
}
.form-fragment:hover svg {
  transform: rotate(10deg) scale(1.12);
}
.shape-2 {
  border-radius: 50% 40% 55% 35%;
}
.shape-3 {
  border-radius: 42% 57% 48% 58%;
}
.shape-4 {
  border-radius: 58% 42% 60% 40%;
}
.shape-5 {
  border-radius: 39% 60% 44% 58%;
}
.shape-6 {
  border-radius: 50%;
}
.light-world {
  height: 165px;
  border-radius: 50%;
  isolation: isolate;
}
.light-body {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background:
    radial-gradient(circle at 42% 39%, var(--c1), transparent 34%),
    conic-gradient(from 20deg, var(--c2), var(--c3), var(--c1), var(--c2));
  filter: blur(8px);
  animation: drift 8s ease-in-out infinite alternate;
}
.light-ring {
  position: absolute;
  inset: 20%;
  border: 2px solid #ffffff99;
  border-radius: 43% 57% 61% 39%;
  box-shadow:
    0 0 22px var(--c1),
    inset 0 0 24px var(--c2);
  transform: rotate(-28deg);
}
.light-1 {
  --c1: #20d5ee;
  --c2: #123661;
  --c3: #4ee0bc;
}
.light-2 {
  --c1: #76f4a5;
  --c2: #a631b1;
  --c3: #174c9a;
}
.light-3 {
  --c1: #ffcd70;
  --c2: #e44c3d;
  --c3: #983dbb;
}
.light-4 {
  --c1: #d9b4ff;
  --c2: #53e2ec;
  --c3: #e8a8a8;
}
.light-5 {
  --c1: #ffea9b;
  --c2: #908a4f;
  --c3: #5ab8da;
}
.light-6 {
  --c1: #ff4fa4;
  --c2: #4de4bf;
  --c3: #eeb850;
}
.tension-encounter {
  align-items: center;
}
.tension-encounter .sensory-copy {
  text-align: center;
}
.tension-field {
  width: min(420px, 75vw);
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  background: radial-gradient(circle, #305a5b 0, #142b2e 34%, #091210 70%);
  position: relative;
  cursor: pointer;
  touch-action: none;
  box-shadow:
    inset 0 0 80px #1b827b55,
    0 0 50px #388f8533;
  overflow: hidden;
}
.tension-core {
  position: absolute;
  inset: calc(29% - var(--tension) * 12%);
  border-radius: 48% 52% 58% 42%;
  background: radial-gradient(circle at 30% 28%, #d7f8ce, #6fd0b0 22%, #396895 53%, #161c31 75%);
  box-shadow: 0 0 45px #60d8bd;
  transition: inset 0.12s;
}
.tension-fold {
  position: absolute;
  width: calc(30% + var(--tension) * 35%);
  height: calc(12% + var(--tension) * 11%);
  left: 50%;
  top: 50%;
  border: 2px solid #caf2d7a6;
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(calc(var(--i) * 40deg)) translateY(calc(45px + var(--tension) * 85px));
  box-shadow: 0 0 18px #65dabe85;
  transition: transform 0.12s;
}
.tension-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8%;
  font-size: 11px;
  letter-spacing: 0.24em;
  color: #d6e7dd;
}
.reset-tension {
  border: 0;
  background: none;
  color: #b1c3bb;
  text-decoration: underline;
  padding: 14px;
  cursor: pointer;
}
.contacts {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}
.contact {
  height: 225px;
  border-radius: 48% 52% 42% 58% / 25% 27% 73% 75%;
}
.contact span {
  position: absolute;
  inset: 8%;
  border-radius: inherit;
  background: var(--surface);
  filter: blur(3px);
  transition:
    filter 0.3s,
    transform 0.6s;
}
.contact i {
  position: absolute;
  inset: 22%;
  border: 1px solid #ffffff99;
  border-radius: 50%;
  box-shadow: inset 0 0 22px #ffffff60;
  transition: transform 0.7s;
}
.contact:hover span,
.contact:focus-visible span {
  filter: blur(0);
  transform: scale(1.12) rotate(7deg);
}
.contact:hover i,
.contact:focus-visible i {
  transform: scale(1.4) rotate(50deg);
}
.contact-1 {
  --surface: radial-gradient(circle at 26% 27%, #e8fff7, #83bcd4 20%, #20324e 68%, #75c9d0);
}
.contact-2 {
  --surface: repeating-radial-gradient(circle at 35% 43%, #b2b49b 0 8px, #263e35 9px 15px, #e2d4a3 17px 21px);
}
.contact-3 {
  --surface: repeating-conic-gradient(from 70deg, #d9868e 0 16deg, #e7c0a8 17deg 31deg, #7c6b83 32deg 48deg);
}
.contact-4 {
  --surface: conic-gradient(#4ccbd1, #b18cf7, #f3c1b4, #5d789d, #4ccbd1);
}
.contact-5 {
  --surface: radial-gradient(circle at 45% 43%, #f7ef9c, #ec5f9b 25%, #522886 57%, #112a4f);
}
.sensory-accepted {
  height: 22px;
  color: #d1dcc8;
  font-size: 13px;
  margin: 8px 0;
}
.sensory-actions {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-top: 18px;
  border-top: 1px solid #34423d;
}
@keyframes drift {
  to {
    transform: rotate(35deg) scale(1.1);
  }
}
@media (max-width: 700px) {
  .sensory {
    min-height: 660px;
  }
  .forms,
  .lights {
    grid-template-columns: repeat(2, 1fr);
  }
  .form-fragment,
  .light-world {
    height: 130px;
  }
  .contacts {
    grid-template-columns: repeat(3, 1fr);
  }
  .contact {
    height: 145px;
  }
  .sensory-copy {
    margin-bottom: 24px;
  }
  .sensory-actions .primary {
    max-width: 70%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .light-body {
    animation: none;
  }
  * {
    transition: none !important;
  }
}
</style>
