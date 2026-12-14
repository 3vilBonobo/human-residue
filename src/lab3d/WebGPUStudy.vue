<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { TouchResponsiveStudy } from "./webgpu-study";

const legacyCanvas = ref<HTMLCanvasElement | null>(null);
const nodeCanvas = ref<HTMLCanvasElement | null>(null);
const backend = ref("INITIALISING NODE STUDY");
const interaction = ref("AWAITING CONTACT");
let study: TouchResponsiveStudy | undefined;

onMounted(async () => {
  if (!legacyCanvas.value || !nodeCanvas.value) return;
  study = new TouchResponsiveStudy(legacyCanvas.value, nodeCanvas.value, (nextBackend, nextInteraction) => {
    backend.value = nextBackend;
    interaction.value = nextInteraction;
  });
  await study.start();
});

onUnmounted(() => study?.dispose());
</script>

<template>
  <section class="node-study" aria-labelledby="node-study-title">
    <div class="node-study__heading">
      <div>
        <div class="eyebrow">RENDERING RESEARCH · PRIVATE LABORATORY</div>
        <h2 id="node-study-title">A body that notices.</h2>
        <p>
          Touch the right specimen. It chooses a short defensive response — withdrawal, contraction, or an outward
          filament strike — before it settles. The left canvas is a deliberately limited WebGL material baseline.
        </p>
      </div>
      <div class="node-study__readout" aria-live="polite">
        <strong data-testid="node-backend">{{ backend }}</strong>
        <span data-testid="node-interaction">{{ interaction }}</span>
      </div>
    </div>
    <div class="node-study__canvases">
      <figure>
        <canvas ref="legacyCanvas" aria-label="WebGL material baseline specimen"></canvas>
        <figcaption>WEBGL BASELINE · SURFACE-LEVEL RHYTHM</figcaption>
      </figure>
      <figure>
        <canvas ref="nodeCanvas" aria-label="Touch-responsive node-material specimen"></canvas>
        <figcaption>NODE MATERIAL · DRAG TO DISTURB TISSUE</figcaption>
      </figure>
    </div>
    <p class="node-study__note">
      The backend readout reports the renderer actually in use. A WebGL fallback keeps the study available where WebGPU
      is unavailable; it does not claim WebGPU-only capabilities on those devices.
    </p>
  </section>
</template>
