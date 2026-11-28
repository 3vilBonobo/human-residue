import type { Family, Genome } from '../engine/genome'

// Shared by the renderer and observations, so a chromatic description follows the actual surfaces.
export function chromaticHues(hue: number): number[] {
  const environments: Record<number, number[]> = {
    188: [188, 202, 215, 170],
    142: [142, 166, 292, 195],
    22: [22, 350, 42, 28],
    275: [275, 195, 32, 250],
    42: [42, 28, 186, 55],
    322: [322, 176, 65, 280],
  }
  return environments[hue] ?? [hue, (hue + 48) % 360, (hue + 176) % 360, (hue + 278) % 360]
}

function hueName(hue: number) {
  const h = ((hue % 360) + 360) % 360
  return h < 15 ? 'red' : h < 35 ? 'amber' : h < 60 ? 'gold' : h < 90 ? 'yellow-green' : h < 155 ? 'green' : h < 185 ? 'blue-green' : h < 205 ? 'cyan' : h < 255 ? 'blue' : h < 290 ? 'violet' : h < 335 ? 'magenta' : 'rose'
}

const anatomy: Record<Family, string[]> = {
  Radiolaria: ['A continuous shell is opened by an irregular rhythm of pores.', 'A perforated toroidal body folds around its hollow passage.', 'Nested mineral surfaces articulate an open inner chamber.'],
  Amorphia: ['Smooth unions bring several lobes into a single unstable body.', 'A folded sheet bends through an irregular boundary.', 'Soft anatomy is interrupted by deep cavities and passages.'],
  Tentacularia: ['A folded canopy releases a field of descending extensions.', 'A floating ribbon twists into a self-supporting volume.', 'Overlapping canopies gather into a suspended anatomy.'],
  Mycelia: ['Branching growth fuses into a continuous vascular form.', 'An ascending network divides into an irregular crown.', 'A compressed fan gathers its branches along one plane.'],
  Colonialia: ['Many cellular volumes fuse into a shared body.', 'A spiral colony grows around a wandering axis.', 'An elongated collective connects irregular chambers.'],
  Anomalia: ['A gyroid field opens a labyrinth of continuous passages.', 'Fractal waves fold a mathematical surface through itself.', 'A warped field joins toroidal and labyrinthine structures.'],
}

const surfaces: Record<Genome['material'], string> = {
  Vitreous: 'A polished surface shifts colour at its edges.',
  Bioluminescent: 'Coloured tissue carries a low, continuous glow.',
  Mineralized: 'Opaque surfaces carry a matte, mineral finish.',
  Engraved: 'Rough, opaque surfaces break up the reflected light.',
  Membranous: 'A soft reflective finish gives the surface the suggestion of membrane.',
}

export function describeSpecimen(g: Genome, still = false) {
  const first = ['Vespera', 'Thalassa', 'Noctiluca', 'Auralis', 'Mnemora', 'Umbra', 'Pellucida', 'Eidolon', 'Sylva', 'Aether']
  const last = ['resonans', 'memoria', 'tenuis', 'vitrata', 'radialis', 'profunda', 'lucens', 'filamenta', 'mutabilis', 'silens']
  const name = `${first[g.seed % first.length]} ${last[Math.floor(g.seed / 11) % last.length]}`
  const colours = [...new Set(chromaticHues(g.hue).map(hueName))]
  const colour = colours.length === 1 ? colours[0] : `${colours.slice(0, -1).join(', ')} and ${colours.at(-1)}`
  const movement = still ? 'The specimen is held still for observation.' : 'The surface shifts slowly as the body turns in space.'
  return {
    name,
    description: [anatomy[g.family][g.seed % 3], surfaces[g.material], `The surfaces carry ${colour} tones.`, movement].filter(Boolean).join(' '),
    note: ['This anatomy is a translation of traces, rather than a likeness.', 'Its lineage records a process of formation, rather than a biological ancestry.', 'The specimen gives temporary structure to an otherwise intangible encounter.'][Math.floor(g.seed / 7) % 3],
  }
}
