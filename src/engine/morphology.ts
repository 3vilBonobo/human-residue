import type { Family, Genome, SharedFamily } from "./genome";
import { cellLineage, spatialLineage } from "./lineages";

export const anatomyNames: Record<SharedFamily, readonly string[]> = {
  Radiolaria: ["fenestrated lantern", "helical reliquary", "counter-wound cage"],
  Tentacularia: ["feeding veil", "enclosed siphon", "bell colony"],
  Amorphia: ["pleated mantle", "helical fins", "ruffled swimmer"],
  Mycelia: ["vascular crown", "filter fan", "sensory thicket"],
  Colonialia: ["chambered swimmer", "spiral collective", "paired colony"],
  Anomalia: ["axial collector", "radial choir", "coiled vessel"],
  Carapacea: ["shielded crawler", "lantern carapace", "plate procession"],
  Siphonophora: ["gas float colony", "nectar chain", "hunting candelabrum"],
  Helicozoa: ["spiral pilgrim", "chambered coil", "reef grazer"],
  Echinida: ["crown hunter", "brittle constellation", "armed rosette"],
  Vermis: ["bristle runner", "burrowing annulus", "ribbon crawler"],
  Cephalid: ["sail-headed pursuer", "mantle diver", "many-armed watchman"],
};
export function familyAnatomyNames(family: Family): readonly string[] {
  const anatomy = (cellLineage(family) ?? spatialLineage(family))?.[0];
  return anatomy
    ? [anatomy, anatomy + " · offset posture", anatomy + " · swept posture"]
    : anatomyNames[family as SharedFamily];
}

export const anatomyVariant = (g: Genome, override?: number) =>
  Math.abs(Math.trunc(override ?? g.morphology ?? g.seed)) % 3;
