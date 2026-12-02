import { textHash, type Trace } from "../../engine/traces";
import type { AlienKind } from "./alien-roster";

export type StudyKind = "deepwater" | "comb-jelly" | "siphonophore" | "anomalia"
  | "harp-sponge" | "brittle-star" | "larvacean" | "cambrian" | "barreleye" | "chambered-shell" | "ciliate"
  | "ediacaran-frond" | "anemone" | "octocoral" | "glass-sponge" | AlienKind;
export type StudyGrowth = ReturnType<typeof growthFromTrace>;

const unit = (value: number | undefined, fallback = 0.5) =>
  value === undefined || !Number.isFinite(value) ? fallback : Math.min(1, Math.max(0, value));

export function growthFromTrace(trace: Trace, seed: number) {
  const { gesture, resonance, instinct, thought } = trace;
  const turn = unit(gesture[1]);
  const density = unit(instinct[3]);
  const rhythmDetail = unit(resonance[1]);
  const textSeed = textHash(thought.trim().toLowerCase());
  return {
    seed: (seed ^ textSeed) >>> 0,
    axis: turn < 0.34 ? "straight" : turn < 0.69 ? "curved" : "forked",
    motif: (["alternating", "conjoined", "inverted"] as const)[textSeed % 3]!,
    reach: unit(gesture[0]),
    speed: unit(gesture[2]),
    width: unit(instinct[0]),
    density,
    compact: density >= 0.68,
    parts: Math.round(5 + rhythmDetail * 10),
    cadence: 0.48 + 1.65 * unit(resonance[0]),
    path: trace.path,
  } as const;
}

export const referenceTrace: Trace = {
  gesture: [0.44, 0.48, 0.40],
  resonance: [0.32, 0.49, 0.42],
  thought: "A trace remains.",
  instinct: [0.5, 0.5, 0.5, 0.42],
};
