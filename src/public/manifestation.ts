import { random } from "../engine/genome";
import { speciesKinds } from "../lab3d/species/catalog";
import { growthFromTrace, type StudyKind } from "../lab3d/species/growth";
import type { Trace } from "../engine/traces";

// Each profile describes a reach, turn, speed, rhythm, part density and breadth.
const traits: Record<StudyKind, readonly number[]> = {
  cambrian: [.75, .40, .79, .64, .72, .62], barreleye: [.67, .28, .52, .41, .32, .42],
  "chambered-shell": [.41, .70, .31, .49, .69, .62], ciliate: [.40, .69, .66, .72, .39, .49],
  "ediacaran-frond": [.82, .42, .16, .15, .55, .54], anemone: [.42, .53, .34, .39, .53, .77],
  octocoral: [.54, .58, .22, .29, .72, .83], "glass-sponge": [.66, .61, .10, .24, .81, .64],
  "harp-sponge": [.78, .36, .12, .21, .48, .85], "brittle-star": [.52, .60, .75, .63, .37, .88],
  larvacean: [.65, .56, .39, .46, .40, .84], siphonophore: [.88, .70, .60, .57, .70, .61],
  "comb-jelly": [.53, .49, .52, .69, .39, .56], deepwater: [.73, .55, .68, .47, .54, .64],
  anomalia: [.47, .87, .43, .52, .71, .76], "stilt-walker": [.79, .41, .60, .39, .53, .43],
  "blade-crawler": [.55, .30, .30, .34, .85, .56], "tripod-watcher": [.76, .27, .23, .23, .32, .76],
  "gulper-eel": [.90, .38, .68, .41, .43, .27], "opposed-tunicate": [.36, .62, .32, .52, .60, .55],
  "hollow-bellows": [.37, .54, .25, .48, .63, .64], "split-silica": [.49, .54, .29, .40, .72, .65],
  "chambered-cell": [.83, .55, .20, .33, .78, .33], "flagellate-lantern": [.45, .60, .77, .70, .63, .40],
  "bone-burrows": [.53, .44, .22, .29, .82, .67], "aperture-mat": [.28, .63, .33, .50, .89, .88],
  "salp-chain": [.83, .43, .56, .66, .36, .43], "living-iris": [.38, .81, .39, .55, .57, .79],
  "double-ribbon": [.60, .82, .68, .61, .43, .83], "inverted-ribs": [.49, .71, .31, .42, .63, .76],
};

export function chooseManifestation(trace: Trace, seed: number, recent: readonly StudyKind[]) {
  const growth = growthFromTrace(trace, seed);
  const turn = trace.gesture[1] ?? .5;
  const features = [growth.reach, Number.isFinite(turn) ? Math.min(1, Math.max(0, turn + (growth.affinity - .5) * .34)) : .5,
    growth.speed, (growth.cadence - .48) / 1.65,
    (growth.density + (growth.parts - 5) / 10) / 2, growth.width];
  const available = speciesKinds.filter(kind => !recent.includes(kind));
  const ranked = (available.length ? available : speciesKinds).map(kind => ({
    kind, score: traits[kind].reduce((sum, value, i) => sum + (value - features[i]!) ** 2, 0)
      + 0.08 * (traits[kind][4]! - (1 - growth.surface)) ** 2
      + 0.09 * (traits[kind][3]! - growth.atmosphere / 5) ** 2,
  })).sort((a, b) => a.score - b.score).slice(0, 7);
  const weights = ranked.map(({ score }) => Math.exp(-4.3 * (score - ranked[0]!.score)));
  let draw = random(growth.seed ^ 0xabfad3e1)() * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [i, weight] of weights.entries()) {
    draw -= weight;
    if (draw <= 0) return { kind: ranked[i]!.kind, growth };
  }
  return { kind: ranked.at(-1)!.kind, growth };
}
