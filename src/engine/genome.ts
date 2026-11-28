export const families = ['Radiolaria', 'Amorphia', 'Tentacularia', 'Mycelia', 'Colonialia', 'Anomalia'] as const
export type Family = typeof families[number]
export const materials = ['Vitreous', 'Bioluminescent', 'Mineralized', 'Engraved', 'Membranous'] as const
export type Material = typeof materials[number]
export interface Genome { seed: number; family: Family; material: typeof materials[number]; hue: number; asymmetry: number; complexity: number; elongation: number; chambers: number; appendages: number; phase: number }
export function hashSeed(seed: number, salt = 0) { let t = (seed + salt * 0x6d2b79f5) >>> 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return (t ^ t >>> 14) >>> 0 }
export function random(seed: number) { let state = seed >>> 0; return () => { state += 0x6d2b79f5; let t = state; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
export function createGenome(seed: number, family?: Family, material?: Genome['material']): Genome {
  const r = random(seed); return { seed: seed >>> 0, family: family ?? families[Math.floor(r()*families.length)]!, material: material ?? materials[Math.floor(r()*materials.length)]!, hue: 165+r()*110, asymmetry: r()*.7, complexity: .38+r()*.58, elongation: .75+r()*.6, chambers: 5+Math.floor(r()*12), appendages: 5+Math.floor(r()*16), phase:r()*Math.PI*2 }
}
