import { textHash, type Trace } from "./traces";

const unit = (value: number | undefined, fallback = 0.5) =>
  Number.isFinite(value) ? Math.min(1, Math.max(0, value!)) : fallback;

/** Maps visual traits independently so a fixed seed can isolate each input. */
export function tissueFromTrace(trace: Trace, seed: number) {
  const { gesture, resonance, instinct } = trace;
  const thought = trace.thought.normalize("NFC").trim();
  const diversity = new Set(thought.toLowerCase().replace(/\s/gu, "")).size;
  const clarity = unit(instinct[2]);
  const affinity = unit(instinct[3]);
  const threshold = 0.38 + (textHash(String(seed)) / 0x100000000) * 0.28;
  const energy = unit(resonance[0]);
  const thoughtVariation = thought ? textHash(thought) / 0x100000000 : 0.5;
  return {
    grainAngle: Number.isFinite(gesture[3]) ? gesture[3]! : 0,
    grainStretch: 0.55 + unit(gesture[0]) * 2.2,
    grainCurve: unit(gesture[1]) * 1.65,
    pigmentScale: 13 + Math.min(diversity, 25) * 1.15,
    pigmentCluster: 0.14 + Math.min(diversity, 28) * 0.021,
    pigmentOffset: thoughtVariation * 12,
    transmission: 0.31 + clarity * 0.59,
    roughness: 0.63 - clarity * 0.39,
    lightOrgans: affinity >= threshold,
    glowStrength: 0.45 + energy * 2.8,
    pulseRate: 0.35 + unit(resonance[2]) * 1.4,
    pulseWidth: 0.22 + unit(resonance[1]) * 0.65,
  };
}
