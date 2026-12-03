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
  const affinity = unit(instinct[1]);
  const surface = unit(instinct[2]);
  const atmosphere = Math.min(5, Math.floor(unit(instinct[4], 0) * 6));
  const turn = unit(gesture[1]) + (affinity - 0.5) * 0.34;
  const density = unit(instinct[3]);
  const rhythmDetail = unit(resonance[1]);
  const textSeed = textHash(thought.trim().toLowerCase());
  const phrase = thought.trim();
  const fragments = phrase.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const repetition = fragments.length > 1 ? 1 - new Set(fragments.map(word => word.toLowerCase())).size / fragments.length : 0;
  const articulation = phrase ? Math.min(1, (phrase.match(/[.!?;,:—\n]/g)?.length ?? 0) / 5) : 0;
  const path = trace.path;
  const profile = path?.length ? {
    x: Math.max(...path.map(point => point[0])) - Math.min(...path.map(point => point[0])),
    y: Math.max(...path.map(point => point[1])) - Math.min(...path.map(point => point[1])),
  } : undefined;
  return {
    seed: (seed ^ textSeed) >>> 0,
    axis: turn < 0.34 ? "straight" : turn < 0.69 ? "curved" : "forked",
    motif: (["alternating", "conjoined", "inverted"] as const)[(textSeed + 1 + Math.min(3, Math.floor(affinity * 4))) % 3]!,
    reach: unit(gesture[0]),
    speed: unit(gesture[2]),
    width: unit(instinct[0]),
    density,
    affinity,
    surface,
    atmosphere,
    compact: density >= 0.68,
    parts: Math.round(5 + rhythmDetail * 10),
    cadence: 0.48 + 1.53 * unit(resonance[0]) + 0.12 * unit(resonance[2]),
    rhythm: unit(resonance[3], 0),
    repetition,
    articulation,
    profile,
    path,
  } as const;
}

export const referenceTrace: Trace = {
  gesture: [0.44, 0.48, 0.40],
  resonance: [0.32, 0.49, 0.42],
  thought: "A trace remains.",
  instinct: [0.5, 0.5, 0.5, 0.42],
};
