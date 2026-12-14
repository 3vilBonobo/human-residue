import { createGenome, familiesFor, materials, random, type Dimension, type Genome } from "./genome";

export type GesturePoint = { x: number; y: number; t: number };
export type Trace = {
  gesture: number[];
  resonance: number[];
  thought: string;
  instinct: number[];
  path?: [number, number][];
};
const unit = (v: number) => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));
const read = (a: number[], i: number, fallback = 0.5) => unit(a[i] ?? fallback);
export function textHash(text: string) {
  let hash = 2166136261;
  for (const character of text.normalize("NFC")) hash = Math.imul(hash ^ character.codePointAt(0)!, 16777619);
  return hash >>> 0;
}

/** Arc-length sampling keeps anatomy independent of pointer event frequency. */
export function measureGesture(points: GesturePoint[]): Pick<Trace, "gesture" | "path"> {
  if (points.length < 2) return { gesture: [0.35, 0.4, 0.25], path: undefined };
  const distances = [0];
  let turn = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!,
      b = points[i]!;
    distances.push(distances[i - 1]! + Math.hypot(b.x - a.x, b.y - a.y));
  }
  const distance = distances.at(-1)!;
  if (distance < 0.001) return { gesture: [0.35, 0.4, 0.25], path: undefined };
  const path: [number, number][] = [];
  let cursor = 1;
  for (let i = 0; i < 9; i++) {
    const target = (distance * i) / 8;
    while (cursor < points.length - 1 && distances[cursor]! < target) cursor++;
    const a = points[cursor - 1]!,
      b = points[cursor]!;
    const t = (target - distances[cursor - 1]!) / Math.max(0.000001, distances[cursor]! - distances[cursor - 1]!);
    path.push([a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t]);
  }
  for (let i = 2; i < path.length; i++) {
    const a = path[i - 2]!,
      b = path[i - 1]!,
      c = path[i]!;
    turn += Math.abs(
      Math.atan2(
        (c[1] - b[1]) * (b[0] - a[0]) - (c[0] - b[0]) * (b[1] - a[1]),
        (c[0] - b[0]) * (b[0] - a[0]) + (c[1] - b[1]) * (b[1] - a[1]),
      ),
    );
  }
  const seconds = Math.max(0.1, (points.at(-1)!.t - points[0]!.t) / 1000);
  const speed = distance / seconds;
  return {
    gesture: [
      distance / (distance + 1.5),
      turn / (turn + Math.PI * 2),
      speed / (speed + 0.8),
      Math.atan2(path[8]![1] - path[0]![1], path[8]![0] - path[0]![0]),
    ],
    path,
  };
}

/** Entropy varies the individual; participant traits directly control anatomy. */
export function genomeFromTrace(trace: Trace, entropy: number, dimension?: Dimension): Genome {
  const { gesture, resonance, instinct, thought } = trace;
  const seed = (textHash(thought) ^ entropy) >>> 0;
  const pool = familiesFor(dimension);
  const family = pool[Math.floor(random(seed ^ 0x6a09e667)() * pool.length)]!;
  const material = materials[Math.floor(random(seed ^ 0x3c6ef372)() * materials.length)]!;
  const g = createGenome(seed, family, material);
  const words = thought.trim().split(/\s+/u).filter(Boolean);
  const sentences = thought.split(/[.!?;\n]+/u).filter((s) => s.trim()).length;
  const diversity = new Set(Array.from(thought.toLowerCase())).size;
  const organisation = words.length / (words.length + 8);
  g.hue = [188, 142, 22, 275, 42, 322][Math.min(5, Math.floor(read(instinct, 4, 0) * 6))]!;
  g.phase = Number.isFinite(gesture[3]) ? gesture[3]! : 0;
  g.elongation = 0.65 + read(gesture, 0) * 1.7;
  g.asymmetry = 0.08 + read(gesture, 1) * 0.75 + read(instinct, 1) * 0.17;
  g.complexity = unit(0.15 + read(resonance, 1) * 0.55 + diversity / 100);
  g.chambers = 4 + Math.round(organisation * 16);
  g.appendages = 4 + Math.round(read(gesture, 2) * 12 + read(resonance, 2) * 12);
  g.density = 0.2 + read(instinct, 3) * 0.8;
  g.width = 0.45 + read(instinct, 0) * 0.95;
  g.morphology = (sentences + Math.floor(random(seed ^ 0xbb67ae85)() * 3)) % 3;
  g.branching = 0.15 + organisation * 0.4 + read(resonance, 2) * 0.25 + read(instinct, 1) * 0.2;
  g.motionRate = 0.35 + read(resonance, 0) * 1.8;
  g.motionAmplitude = 0.025 + read(resonance, 1) * 0.085;
  g.surfaceRoughness = .18 + read(instinct, 2) * .5;
  g.spine = trace.path?.map(([x, y]) => [unit(x) - 0.5, unit(y) - 0.5]);
  g.materialSeed = (seed ^ 0x8da6b343) >>> 0;
  return g;
}

export const anatomyKey = (g: Genome) => `${g.family}/${g.morphology ?? g.seed % 3}`;

/** Preserve input traits while avoiding the last four body plans and consecutive lineages.
 * The caller stores anatomy keys only, never participant text, sound or drawing data. */
export function chooseNovelGenome(trace: Trace, entropy: number, recent: readonly string[], dimension?: Dimension): Genome {
  let candidate = genomeFromTrace(trace, entropy, dimension);
  for (let attempt = 0; attempt < 64; attempt++) {
    candidate = genomeFromTrace(trace, (entropy + Math.imul(attempt, 0x9e3779b9)) >>> 0, dimension);
    const previousFamily = recent.at(-1)?.split('/')[0];
    if (!recent.slice(-4).includes(anatomyKey(candidate)) && candidate.family !== previousFamily) break;
  }
  return candidate;
}
