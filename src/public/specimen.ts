import type { Genome } from "../engine/genome";
import { cellLineage, cellMovement, spatialLineage, spatialMovement } from "../engine/lineages";
import { familyAnatomyNames, anatomyVariant } from "../engine/morphology";

// Shared by the renderer and observations, so a chromatic description follows the actual surfaces.
export function chromaticHues(hue: number): number[] {
  const environments: Record<number, number[]> = {
    188: [188, 202, 215, 170],
    142: [142, 166, 292, 195],
    22: [22, 350, 42, 28],
    275: [275, 195, 32, 250],
    42: [42, 28, 186, 55],
    322: [322, 176, 65, 280],
  };
  return environments[hue] ?? [hue, (hue + 48) % 360, (hue + 176) % 360, (hue + 278) % 360];
}

function hueName(hue: number) {
  const h = ((hue % 360) + 360) % 360;
  return h < 15
    ? "red"
    : h < 35
      ? "amber"
      : h < 60
        ? "gold"
        : h < 90
          ? "yellow-green"
          : h < 155
            ? "green"
            : h < 185
              ? "blue-green"
              : h < 205
                ? "cyan"
                : h < 255
                  ? "blue"
                  : h < 290
                    ? "violet"
                    : h < 335
                      ? "magenta"
                      : "rose";
}

const surfaces: Record<Genome["material"], string> = {
  Vitreous: "A polished surface shifts colour at its edges.",
  Bioluminescent: "Coloured tissue carries a low, continuous glow.",
  Mineralized: "Opaque surfaces carry a matte, mineral finish.",
  Engraved: "Rough, opaque surfaces break up the reflected light.",
  Membranous: "A soft reflective finish gives the surface the suggestion of membrane.",
};

const reflections: Partial<Record<Genome["family"], string>> = {
  Radiolaria: "Look through the lattice and the spaces start to feel as much a part of the body as the struts.",
  Amorphia: "Every fold leaves a place that can only be seen when another part of the body moves aside.",
  Tentacularia: "The feelers reach into the dark beyond the body. It is hard to say where the creature ends.",
  Mycelia: "A branch makes a boundary only until something grows beyond it.",
  Colonialia: "The same chamber recurs with slight differences. How many times can a life repeat before it becomes something else?",
  Anomalia: "The eye keeps trying to find a centre. The anatomy has made room for several.",
  Carapacea: "The armour gives the body an edge. Look at the joins to see what the edge cannot protect.",
  Siphonophora: "The chain keeps its outline only while so many small parts stay together.",
  Helicozoa: "The spiral takes each turn past a place it has already been, a little farther out.",
  Echinida: "From any one arm, the rest of the body lies in several directions at once.",
  Vermis: "A segment may look like the one before it. A bend passing through them makes each briefly different.",
  Cephalid: "The arms occupy more of the dark than the mantle. A small body can reach well beyond what it can keep.",
};

export function describeSpecimen(g: Genome, still = false) {
  const genera: Partial<Record<Genome["family"], readonly string[]>> = {
    Radiolaria: ["Asterocrypta", "Luminarch", "Orbivora"], Amorphia: ["Velafold", "Mollispectra", "Rugosa"],
    Tentacularia: ["Nectavela", "Umbrolith", "Peloris"], Mycelia: ["Dendromyra", "Fungora", "Vasculis"],
    Colonialia: ["Sociella", "Catenara", "Myrioform"], Anomalia: ["Kinetarch", "Vesperion", "Orphicline"],
    Carapacea: ["Elytrion", "Scutella", "Clypeora"], Siphonophora: ["Pneumara", "Candelara", "Nectophore"],
    Helicozoa: ["Spiravora", "Volutella", "Concharis"], Echinida: ["Asterophaga", "Ophirion", "Crownidae"],
    Vermis: ["Annulora", "Setivermis", "Pelorina"], Cephalid: ["Nautilune", "Velocoris", "Mantyra"],
  };
  const epithets = ["cineris", "praedans", "abyssalis", "fugax", "stellaris", "pallida", "nocturna", "ferox", "lateralis", "undulata", "tenebris", "serrata", "peregri", "lucida", "mutans", "sibilans", "caerulea", "silvatica"];
  const familyGenius = genera[g.family] ?? [g.family];
  const cell = cellLineage(g.family);
  const spatial = spatialLineage(g.family);
  const name = `${familyGenius[Math.floor(g.seed / 17) % familyGenius.length]} ${epithets[Math.floor(g.seed / 47) % epithets.length]}`;
  const colours = [...new Set(chromaticHues(g.hue).map(hueName))];
  const colour = colours.length === 1 ? colours[0] : `${colours.slice(0, -1).join(", ")} and ${colours.at(-1)}`;
  const movement = still
    ? "The specimen is held still for observation."
    : cell ? cellMovement[cell[2]]
    : spatial ? spatialMovement[spatial[2]]
    : g.family === "Carapacea" || g.family === "Vermis"
      ? "Jointed segments hold their posture, then gather in short defensive contractions."
      : g.family === "Echinida" || g.family === "Cephalid"
        ? "The longest limbs flex out of step. A disturbance draws back the parts nearest to it."
        : g.family === "Mycelia"
          ? "Distal branches sway around their supporting conduits."
          : "Contraction waves travel through its anatomy at offset phases.";
  const chamberCount = Math.max(4, Math.min(24, Math.round(g.chambers)));
  const architecture: Partial<Record<Genome["family"], string>> = {
    Carapacea: "Overlapping plates shield the jointed limbs.",
    Vermis: "Fine bristles follow the body’s segmented curve.",
    Echinida: "Articulated arms radiate from a compact disc.",
    Siphonophora: "Hollow bells and fine stems share a common axis.",
    Helicozoa: "Repeated chambers turn outward in a widening coil.",
    Cephalid: "Two translucent fins open beside an elongated mantle.",
  };
  const structure = cell ? cell[0] + "." : `${spatial?.[0] ?? familyAnatomyNames(g.family)[anatomyVariant(g)]}. ${architecture[g.family] ??
    `${chamberCount} filtration chambers follow its growth structure.`}`;
  return {
    name,
    description: [
      structure[0]!.toUpperCase() + structure.slice(1),
      surfaces[g.material],
      `The surfaces carry ${colour} tones.`,
      movement,
    ]
      .filter(Boolean)
      .join(" "),
    note: reflections[g.family] ?? (cell?.[0] ?? spatial?.[0] ?? g.family) + ".",
  };
}
