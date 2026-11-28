export const families = ['Radiolaria', 'Amorphia', 'Tentacularia', 'Mycelia', 'Colonialia', 'Anomalia'] as const
export type Family = typeof families[number]
export const materials = ['Vitreous', 'Bioluminescent', 'Mineralized', 'Engraved', 'Membranous'] as const
export type Material = typeof materials[number]
export interface Genome { seed:number; family:Family; material:Material; hue:number; asymmetry:number; complexity:number; elongation:number; chambers:number; appendages:number; phase:number; lobes:number; density:number; width:number; hybrid?:Family }
export function random(seed:number){let state=seed>>>0;return()=>{state+=0x6d2b79f5;let t=state;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
export function createGenome(seed:number,family?:Family,material?:Material):Genome{const r=random(seed),f=family??families[Math.floor(r()*6)]!,m=material??materials[Math.floor(r()*5)]!;return{seed:seed>>>0,family:f,material:m,hue:160+r()*125,asymmetry:.12+r()*.82,complexity:.22+r()*.78,elongation:.68+r()*1.05,chambers:5+Math.floor(r()*20),appendages:3+Math.floor(r()*21),phase:r()*Math.PI*2,lobes:3+Math.floor(r()*8),density:.28+r()*.68,width:.45+r()*.85}}
