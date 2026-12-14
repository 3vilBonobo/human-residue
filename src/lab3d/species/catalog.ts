import { alienRoster, type AlienKind } from "./alien-roster";
import type { StudyKind } from "./growth";
import { spatialFamilies, type SpatialFamily } from "../../engine/lineages";
import type { StudyTarget } from "./study";

const earlierSpecies = {
  cambrian: { label: "Cambrian flap swimmer", load: async () => (await import("./ancient-swimmers")).mountCambrianSwimmer },
  barreleye: { label: "Barreleye fish", load: async () => (await import("./ancient-swimmers")).mountBarreleye },
  "chambered-shell": { label: "Chambered shell swimmer", load: async () => (await import("./shell-and-cell")).mountChamberedShell },
  ciliate: { label: "Microscopic trumpet ciliate", load: async () => (await import("./shell-and-cell")).mountTrumpetCiliate },
  "ediacaran-frond": { label: "Ediacaran frond", load: async () => (await import("./frond-and-anemone")).mountEdiacaranFrond },
  anemone: { label: "Flytrap anemone", load: async () => (await import("./frond-and-anemone")).mountFlytrapAnemone },
  octocoral: { label: "Octocoral", load: async () => (await import("./coral-and-glass")).mountOctocoral },
  "glass-sponge": { label: "Glass sponge", load: async () => (await import("./coral-and-glass")).mountGlassSponge },
  "harp-sponge": { label: "Harp sponge", load: async () => (await import("./harp-sponge")).mountHarpSponge },
  "brittle-star": { label: "Brittle star", load: async () => (await import("./brittle-star")).mountBrittleStar },
  larvacean: { label: "Giant larvacean", load: async () => (await import("./larvacean")).mountLarvacean },
  siphonophore: { label: "Siphonophore", load: async () => (await import("./colonies")).mountColony },
  "comb-jelly": { label: "Abyssal comb jelly", load: async () => (await import("./comb-jelly")).mountCombJelly },
  deepwater: { label: "Deepwater", load: async () => (await import("./deepwater")).mountDeepwater },
  anomalia: { label: "Anomalia", load: async () => {
    const { mountColony } = await import("./colonies");
    return (target: StudyTarget) => mountColony(target, true);
  } },
} satisfies Record<Exclude<StudyKind, AlienKind>, { label: string; load: typeof alienRoster["living-iris"]["load"] }>;

export { alienRoster, earlierSpecies };
export const speciesCatalog = { ...earlierSpecies, ...alienRoster };
export const speciesKinds = Object.keys(speciesCatalog) as StudyKind[];

export type PublicStudyKind = StudyKind | SpatialFamily;

export const publicSpeciesKinds = [...speciesKinds, ...spatialFamilies];
export const spatialRoster = Object.fromEntries(spatialFamilies.map(family => [family, {
  label: family,
  load: async () => {
    const { mountSpatialFamily } = await import("./spatial-study");
    return (target: StudyTarget) => mountSpatialFamily(target, family);
  },
}])) as Record<SpatialFamily, (typeof speciesCatalog)[StudyKind]>;

export const publicSpeciesCatalog = { ...speciesCatalog, ...spatialRoster };

export function anatomyReadout(kind: PublicStudyKind, canvas: HTMLCanvasElement) {
  const { readout, arms, sails, lobes, combPlates, anatomy, members } = canvas.dataset;
  if (readout) return readout;
  if (kind === "deepwater") return `${arms} arms · ${sails} ${sails === "1" ? "sail" : "sails"}`;
  if (kind === "comb-jelly") return `${lobes} lobes · ${combPlates} comb plates`;
  if (kind === "siphonophore" || kind === "anomalia") {
    return `${anatomy} · ${members} ${kind === "anomalia" ? "lobes" : "bells"}`;
  }
  return publicSpeciesCatalog[kind].label;
}
