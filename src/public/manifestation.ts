import { random, type Family } from "../engine/genome";
import { spatialFamilies, spatialLineages, type SpatialForm } from "../engine/lineages";
import { publicSpeciesKinds, speciesKinds, type PublicStudyKind } from "../lab3d/species/catalog";
import { growthFromTrace, type StudyKind } from "../lab3d/species/growth";
import { textHash, type Trace } from "../engine/traces";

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

// Attention weights a silhouette group. Every group contains several independently grown anatomies.
const silhouettes: readonly (readonly StudyKind[])[] = [
  ["deepwater", "barreleye", "gulper-eel", "cambrian", "double-ribbon"],
  ["stilt-walker", "blade-crawler", "tripod-watcher", "brittle-star", "inverted-ribs"],
  ["ediacaran-frond", "octocoral", "harp-sponge", "bone-burrows", "glass-sponge"],
  ["siphonophore", "salp-chain", "chambered-cell", "opposed-tunicate", "hollow-bellows"],
  ["comb-jelly", "larvacean", "anomalia", "ciliate", "flagellate-lantern"],
  ["chambered-shell", "split-silica", "aperture-mat", "living-iris", "anemone"],
];
const silhouetteBySpecies = new Map(silhouettes.flatMap((kinds, index) => kinds.map(kind => [kind, index] as const)));
const illustrationFamilies: Record<StudyKind, Family> = {
  deepwater: "Cephalid", barreleye: "Cephalid", "gulper-eel": "Vermis", cambrian: "Carapacea",
  "double-ribbon": "Vermis", "stilt-walker": "Carapacea", "blade-crawler": "Carapacea",
  "tripod-watcher": "Echinida", "brittle-star": "Echinida", "inverted-ribs": "Echinida",
  "ediacaran-frond": "Mycelia", octocoral: "Mycelia", "harp-sponge": "Mycelia", "bone-burrows": "Colonialia",
  "glass-sponge": "Radiolaria", siphonophore: "Siphonophora", "salp-chain": "Siphonophora",
  "chambered-cell": "Colonialia", "opposed-tunicate": "Colonialia", "hollow-bellows": "Amorphia",
  "comb-jelly": "Tentacularia", larvacean: "Amorphia", anomalia: "Anomalia", ciliate: "Tentacularia",
  "flagellate-lantern": "Radiolaria", "chambered-shell": "Helicozoa", "split-silica": "Radiolaria",
  "aperture-mat": "Anomalia", "living-iris": "Helicozoa", anemone: "Tentacularia",
};

export function illustrationPlan(kind: StudyKind) {
  return illustrationFamilies[kind];
}
const historyKey = "human-residue:recent-3d";
const historySize = 4;

export function readManifestationHistory(): PublicStudyKind[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
    if (Array.isArray(saved)) {
      return saved.filter((kind): kind is PublicStudyKind => publicSpeciesKinds.includes(kind)).slice(-historySize);
    }
  } catch {
    // The in-memory history still works when storage is disabled.
  }
  return [];
}

export function rememberManifestation(recent: PublicStudyKind[], kind: PublicStudyKind) {
  recent.push(kind);
  if (recent.length > historySize) recent.shift();
  try {
    localStorage.setItem(historyKey, JSON.stringify(recent));
  } catch {
    // No participant inputs are needed to retain variety within this visit.
  }
}

export function chooseManifestation(trace: Trace, seed: number, recent: readonly PublicStudyKind[]) {
  const measured = growthFromTrace(trace, seed);
  const unit = (value: number) => Math.min(1, Math.max(0, value));
  const turn = Number.isFinite(trace.gesture[1]) ? trace.gesture[1]! : .5;
  const articulation = measured.articulation;
  const repetition = measured.repetition;
  const growth = {
    ...measured,
    axis: articulation >= .6 && turn >= .25 ? "forked" : measured.axis,
    motif: repetition >= .25 ? "conjoined" : articulation >= .6 ? "inverted" : measured.motif,
    width: unit(measured.width + (measured.profile ? (measured.profile.x - measured.profile.y) * .32 : 0)),
    parts: Math.min(15, measured.parts + Math.round(articulation * 3 + repetition * 4)),
    cadence: measured.cadence * (1.3 - measured.density * .6),
  } as const;
  const features = [
    growth.reach,
    unit(turn + articulation * .24),
    growth.speed,
    unit((measured.cadence - .48) / 1.65 + measured.rhythm * .25),
    unit((growth.density + (growth.parts - 5) / 10) / 2 + repetition * .2),
    growth.width,
  ];
  const affinity = Math.min(silhouettes.length - 1, Math.floor(growth.affinity * silhouettes.length));
  const ranked = speciesKinds.map(kind => {
    const profile = traits[kind];
    const distance = profile.reduce((sum, value, i) => {
      const weight = [.85, 1.3, .85, 1.55, 1.3, 1.05][i]!;
      return sum + weight * (value - features[i]!) ** 2;
    }, 0) + .42 * (profile[4]! - (1 - growth.surface)) ** 2
      + .27 * (profile[3]! - growth.atmosphere / 5) ** 2
      + (silhouetteBySpecies.get(kind) === affinity ? 0 : .27);
    return { kind, distance };
  }).sort((a, b) => a.distance - b.distance);
  const best = ranked[0]!;
  const group = silhouetteBySpecies.get(best.kind);
  // Fresh entropy varies closely matched species within the trace's preferred silhouette.
  const candidates = ranked.filter(result => silhouetteBySpecies.get(result.kind) === group && !recent.includes(result.kind));
  const chosen = candidates.reduce((choice, result) => {
    const score = result.distance + random(seed ^ textHash(result.kind))() * .16;
    return score < choice.score ? { kind: result.kind, score } : choice;
  }, { kind: best.kind, score: Infinity });
  return { kind: chosen.kind, growth };
}

const spatialSilhouette: Record<SpatialForm, number> = {
  fin: 0, coil: 0, arms: 1, walker: 1, fan: 2, chain: 3, vessel: 3, bell: 4, cage: 5, valve: 5,
};

// Each attention choice keeps its existing silhouette group across both sets of species.
export function choosePublicManifestation(trace: Trace, seed: number, recent: readonly PublicStudyKind[]) {
  const original = chooseManifestation(trace, seed, recent);
  const draw = random(seed ^ textHash(trace.thought) ^ 0x82bd33a9);
  if (draw() < .5) return original;
  const group = silhouetteBySpecies.get(original.kind);
  const matching = spatialFamilies.filter(family => spatialSilhouette[spatialLineages[family][1]] === group);
  const candidates = matching.filter(family => !recent.includes(family));
  const pool = candidates.length ? candidates : matching;
  return { kind: pool[Math.floor(draw() * pool.length)]!, growth: original.growth };
}
