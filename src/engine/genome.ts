import { cellFamilies, spatialFamilies, type CellFamily, type SpatialFamily } from "./lineages";

export const families = [
  "Radiolaria",
  "Amorphia",
  "Tentacularia",
  "Mycelia",
  "Colonialia",
  "Anomalia",
  "Carapacea",
  "Siphonophora",
  "Helicozoa",
  "Echinida",
  "Vermis",
  "Cephalid",
] as const;
export type SharedFamily = (typeof families)[number];
export type Family = SharedFamily | CellFamily | SpatialFamily;
export const families2d = [...families, ...cellFamilies];
export const families3d = [...families, ...spatialFamilies];
export type Dimension = "2d" | "3d";
export const familiesFor = (dimension?: Dimension): readonly Family[] =>
  dimension === "2d" ? families2d : dimension === "3d" ? families3d : families;
export const materials = ["Vitreous", "Bioluminescent", "Mineralized", "Engraved", "Membranous"] as const;
export type Material = (typeof materials)[number];
export interface Genome {
  seed: number;
  /** Independent surface entropy. Geometry stays reproducible when this changes. */
  materialSeed?: number;
  family: Family;
  material: Material;
  hue: number;
  asymmetry: number;
  complexity: number;
  elongation: number;
  chambers: number;
  appendages: number;
  phase: number;
  lobes: number;
  density: number;
  width: number;
  hybrid?: Family;
  morphology?: number;
  branching?: number;
  motionRate?: number;
  motionAmplitude?: number;
  spine?: [number, number][];
  surfaceRoughness?: number;
}
export function random(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function createGenome(seed: number, family?: Family, material?: Material, dimension?: Dimension): Genome {
  const pool = familiesFor(dimension);
  const r = random(seed),
    f = family ?? pool[Math.floor(r() * pool.length)]!,
    m = material ?? materials[Math.floor(r() * 5)]!;
  return {
    seed: seed >>> 0,
    family: f,
    material: m,
    hue: 160 + r() * 125,
    asymmetry: 0.12 + r() * 0.82,
    complexity: 0.22 + r() * 0.78,
    elongation: 0.68 + r() * 1.05,
    chambers: 5 + Math.floor(r() * 20),
    appendages: 3 + Math.floor(r() * 21),
    phase: r() * Math.PI * 2,
    lobes: 3 + Math.floor(r() * 8),
    density: 0.28 + r() * 0.68,
    width: 0.45 + r() * 0.85,
  };
}
