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

export const specimenNotes: Record<StudyKind, string> = {
  cambrian: "Overlapping swimming flaps beat in sequence beneath a row of stalked eyes. Its jointed feeding nozzle curls separately.",
  barreleye: "Tubular eyes swivel under a clear shield. The small fins steady the fish between tail strokes.",
  "chambered-shell": "A pearlescent shell encloses a series of chambers. The feeding arms withdraw toward the opening when disturbed.",
  ciliate: "Fine cilia sweep around each trumpet. A contraction travels through the contacted cell before the rim opens again.",
  "ediacaran-frond": "Smaller quilted branches repeat the outline of each larger branch. The holdfast anchors the frond as its tips flex.",
  anemone: "A fringe of curved tentacles surrounds each mouth. A touched lobe folds inward.",
  octocoral: "Eight tentacles surround each polyp. Nearby polyps retract into their cups when disturbed.",
  "glass-sponge": "Particles pass through woven silica ribs. An outlet constricts while the skeleton holds its shape.",
  "harp-sponge": "Upright stalks carry fine capture threads. A local disturbance flexes the threads around a stalk.",
  "brittle-star": "Jointed arms take turns bracing and rowing. The joints nearest a contact curl first.",
  larvacean: "A small tail pumps particles through a translucent filter house. A disturbed inlet pinches shut and slows the flow.",
  siphonophore: "Hollow swimming bells contract along the colony's axis. Red lures hang from slender filaments.",
  "comb-jelly": "Fine canals show through the body. Staggered comb strokes catch the light as a contacted lobe folds.",
  deepwater: "Inset suckers follow the arms as they curl. The mantle encloses the specimen's organs and canals.",
  anomalia: "Thin lobes gather around a hollow center. A disturbance closes the nearby lobes around the cavity.",
  "stilt-walker": "Paired legs lift and plant in sequence beneath a spine-covered back. A disturbed leg folds at the knee.",
  "blade-crawler": "A muscular wave passes under overlapping plates. Contact lifts the plates nearest the disturbance.",
  "tripod-watcher": "Three long fin rays hold the body above the ground. It lifts one support at a time.",
  "gulper-eel": "A narrow tail trails behind a deep jaw pouch. A disturbance near the head opens the jaw and stretches the pouch.",
  "opposed-tunicate": "The siphons open at different intervals. A touched rim draws inward while the other mouths remain open.",
  "hollow-bellows": "Pleated tissue compresses inside rigid ribs. Each chamber works on its own cycle.",
  "split-silica": "Pierced valves slide at the seam to expose a fine fringe underneath.",
  "chambered-cell": "Delicate strands extend from a chain of mineral chambers. They withdraw first around the point of contact.",
  "flagellate-lantern": "A single filament lashes behind the plated body. Small pulses of light are visible between the plates.",
  "bone-burrows": "Soft crowns emerge through holes in a mineral bed and retreat down their individual burrows.",
  "aperture-mat": "Hinged flaps cover the openings in a continuous sheet. A disturbance starts a short wave of closures.",
  "salp-chain": "Muscle bands tighten around successive hollow barrels. Each barrel contracts around its own opening.",
  "living-iris": "Overlapping blades draw across an opening in succession, narrowing the empty center.",
  "double-ribbon": "Muscular waves travel in opposite directions around linked loops. The fold deepens near the contact point.",
  "inverted-ribs": "An organ hangs between two banks of ribs. When one bank is touched, its ribs fold inward.",
};

export function chooseManifestation(trace: Trace, seed: number, recent: readonly StudyKind[]) {
  const growth = growthFromTrace(trace, seed);
  const turn = trace.gesture[1];
  const features = [growth.reach, Number.isFinite(turn) ? Math.min(1, Math.max(0, turn!)) : .5,
    growth.speed, (growth.cadence - .48) / 1.65,
    (growth.density + (growth.parts - 5) / 10) / 2, growth.width];
  const available = speciesKinds.filter(kind => !recent.includes(kind));
  const ranked = (available.length ? available : speciesKinds).map(kind => ({
    kind, score: traits[kind].reduce((sum, value, i) => sum + (value - features[i]!) ** 2, 0),
  })).sort((a, b) => a.score - b.score).slice(0, 7);
  const weights = ranked.map(({ score }) => Math.exp(-4.3 * (score - ranked[0]!.score)));
  let draw = random(growth.seed ^ 0xabfad3e1)() * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [i, weight] of weights.entries()) {
    draw -= weight;
    if (draw <= 0) return { kind: ranked[i]!.kind, growth };
  }
  return { kind: ranked.at(-1)!.kind, growth };
}
