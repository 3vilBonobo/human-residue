export type CellForm = "lobe" | "ciliate" | "flagellate" | "bell" | "ribbon" | "test" | "colony" | "helio";
export type CellMotion = "flow" | "beat" | "dart" | "snap" | "bend" | "roll" | "relay" | "reach";

type CellLineage = readonly [
  anatomy: string, form: CellForm, motion: CellMotion, width: number, height: number,
  divisions: number, skew: number,
];

export const cellLineages = {
  Pseudopodia: ["three broad creeping lobes", "lobe", "flow", .75, .61, 3, .31],
  Reticulina: ["a web of narrow branching feet", "helio", "flow", .48, .37, 13, .26],
  Lobovelum: ["a broad advancing crescent", "lobe", "bend", .88, .53, 2, .65],
  Granulopoda: ["a beaded rim of short blunt feet", "lobe", "relay", .64, .75, 10, .09],
  Fissurina: ["a cleft fingered cell", "lobe", "reach", .56, .88, 5, .52],
  Soleocilia: ["a slipper cell with a ciliated rim", "ciliate", "beat", .43, .91, 24, .26],
  Bursacilia: ["a deep pouch with an oral groove", "ciliate", "roll", .7, .65, 33, .22],
  Stylocilia: ["a blade cell with stiff ventral cirri", "ciliate", "dart", .29, .92, 12, .48],
  Dorsocilia: ["a ridged crescent with a dorsal comb", "ciliate", "bend", .42, .84, 18, -.56],
  Spirostoma: ["a long ciliate with a twisting neck", "ciliate", "snap", .22, .97, 30, .71],
  Uniflagella: ["a teardrop with one trailing flagellum", "flagellate", "dart", .37, .55, 1, .2],
  Biflagella: ["a forked swimmer with paired flagella", "flagellate", "beat", .54, .52, 2, -.22],
  Mastigella: ["a needle cell with a crown of flagella", "flagellate", "reach", .23, .79, 6, .32],
  Collarica: ["a cupped collar on a stalk", "bell", "beat", .39, .46, 16, .08],
  Rotoflagella: ["a squat spinning cell with three lateral flagella", "flagellate", "roll", .6, .48, 3, .57],
  Campanella: ["a deep bell on a contractile stalk", "bell", "snap", .55, .55, 21, .22],
  Paterella: ["a shallow saucer on a curled stalk", "bell", "roll", .78, .32, 27, -.23],
  Calycina: ["a narrow fluted goblet on an oblique stalk", "bell", "reach", .31, .62, 9, .74],
  Geminibella: ["a pair of bells sharing a branched stalk", "bell", "relay", .35, .39, 12, -.46],
  Torquella: ["a twisted ribbon with a pointed taper", "ribbon", "roll", .34, .94, 3, .46],
  Undulosa: ["a wide ribbon with a rippling skirt", "ribbon", "bend", .62, .83, 5, .24],
  Falcivela: ["a sweeping sickle with a narrow hinge", "ribbon", "dart", .27, .99, 1, .83],
  Lamellica: ["a comb-edged ribbon with tight folds", "ribbon", "beat", .43, .89, 8, -.34],
  Monilivela: ["a string of membrane-linked beads", "ribbon", "relay", .28, .94, 6, .13],
  Scutellata: ["a rounded shield with one terminal aperture", "test", "flow", .63, .76, 1, .09],
  Triangulata: ["a three-cornered test with recessed pores", "test", "roll", .72, .69, 3, -.12],
  Septaria: ["a five-sided shell with radiating partitions", "test", "reach", .71, .72, 5, .24],
  Cribellata: ["a perforated oval shell with a toothed rim", "test", "beat", .58, .86, 11, .13],
  Urnaria: ["a pinched flask shell with a projecting foot", "test", "snap", .5, .82, 2, .58],
  Rosetella: ["a tight rosette of broad daughter cells", "colony", "relay", .35, .4, 6, .1],
  Catenella: ["an open chain of paired cells", "colony", "bend", .21, .3, 5, .57],
  Laminaris: ["a flattened colony of interlocking tiles", "colony", "beat", .23, .22, 16, -.55],
  Stellocella: ["a radial colony with cells at the spoke tips", "colony", "reach", .22, .3, 8, .19],
  Duplicella: ["two mirrored cells with a narrow bridge", "colony", "snap", .39, .63, 2, .32],
  Solisoma: ["a sun disc with straight radiating axopods", "helio", "reach", .38, .39, 24, .04],
  Spiculina: ["a long spindle with paired lateral spines", "helio", "dart", .21, .74, 16, .06],
  Plumaxonia: ["an oval core with feathered rays", "helio", "beat", .44, .53, 10, -.58],
  Orbivela: ["a low disc with long curved rays", "helio", "roll", .58, .32, 7, .59],
  Caudaspora: ["a lentil cell with a hooked trailing lash", "flagellate", "bend", .6, .37, 1, -.62],
  Rhizovela: ["an uneven cell with two long hooked feet", "lobe", "snap", .64, .53, 2, -.51],
} as const satisfies Record<string, CellLineage>;

export type SpatialForm = "valve" | "bell" | "chain" | "cage" | "fin" | "coil" | "fan" | "arms" | "vessel" | "walker";
export type SpatialMotion = "seal" | "contract" | "coil" | "spin" | "fold" | "flare" | "withdraw" | "strike" | "scatter";
type SpatialLineage = readonly [
  anatomy: string, form: SpatialForm, motion: SpatialMotion, count: number,
  width: number, length: number, twist: number,
];

export const spatialLineages = {
  Bivalvia: ["two cupped valves on a long hinge", "valve", "seal", 2, .66, 1.15, .12],
  Imbricata: ["five overlapping shield plates", "valve", "fold", 5, .69, .74, .55],
  Trivalvia: ["a rose of three pointed valves", "valve", "seal", 3, .74, .64, 1.05],
  Umbrellata: ["a broad pleated umbrella and hanging fringe", "bell", "contract", 1, .9, .45, .2],
  Cymatophora: ["a tower of alternating fluted bells", "bell", "withdraw", 3, .49, .85, .55],
  Aureocorona: ["a ring of outward-flaring bells", "bell", "flare", 5, .41, .5, 1.3],
  Pendulata: ["a necklace of suspended counterweights", "chain", "contract", 7, .25, 1.05, .62],
  Dipleura: ["paired chambers on a recurved spine", "chain", "fold", 5, .38, 1.04, -.44],
  Racemaria: ["a dense hanging cluster of drop chambers", "chain", "scatter", 12, .23, .8, 1.2],
  Icosaedra: ["an angular open lattice around a small core", "cage", "spin", 5, .75, .89, .04],
  Prismaria: ["a long twisted prism with cross braces", "cage", "coil", 3, .54, 1.19, 1.1],
  Torolucens: ["a toroidal cage with an open central passage", "cage", "spin", 12, .83, .55, -.7],
  Vexillata: ["one broad asymmetric sail on a bent keel", "fin", "fold", 1, .89, 1.06, .48],
  Diploptera: ["two deeply swept lateral fins", "fin", "flare", 2, .81, .73, -.85],
  Tesseraptera: ["four narrow fins twisting around a spindle", "fin", "coil", 4, .55, 1.11, 1.45],
  Cornucopia: ["a widening hollow spiral horn", "coil", "coil", 2, .72, .68, .68],
  Duplicoila: ["two counterwound tendrils around a narrow axis", "coil", "withdraw", 2, .53, 1.17, -1.35],
  Volutaria: ["a flat ribbed scroll with a beaded outer edge", "coil", "spin", 4, .88, .29, .85],
  Pectinata: ["a one-sided comb of branching rays", "fan", "withdraw", 9, .72, 1.04, -.5],
  Plumulata: ["two feathery fans around a narrow stem", "fan", "fold", 7, .67, .92, .58],
  Dendrocorona: ["an open crown of forked upright branches", "fan", "flare", 12, .83, .73, 1.25],
  Triaxon: ["three long elbowed arms around a central disc", "arms", "strike", 3, .93, .41, .48],
  Ophiradia: ["seven articulated arms coiled around a low disc", "arms", "coil", 7, .83, .34, 1.2],
  Velocrista: ["five short claw arms with tall dorsal crests", "arms", "flare", 5, .73, .71, -.45],
  Ancoraria: ["a tall anchor-shaped feeding vessel with two mouths", "vessel", "contract", 2, .57, 1.19, -.65],
  Candeliforma: ["four flared chimneys rising from one manifold", "vessel", "flare", 4, .75, .78, .44],
  Funnelaria: ["one expanded funnel on a long lean siphon", "vessel", "withdraw", 1, .86, 1.05, .77],
  Hexapodella: ["three limb pairs under a high narrow thorax", "walker", "strike", 3, .64, .95, .3],
  Pelagigrada: ["five splayed pairs of jointed paddles", "walker", "fold", 5, .86, .65, -.28],
  Chelonella: ["a low stepped carapace with one enlarged claw", "walker", "seal", 4, .74, .87, .83],
} as const satisfies Record<string, SpatialLineage>;

export type CellFamily = keyof typeof cellLineages;
export type SpatialFamily = keyof typeof spatialLineages;

export function cellLineage(family: string): CellLineage | undefined {
  return Object.hasOwn(cellLineages, family) ? cellLineages[family as CellFamily] : undefined;
}

export function spatialLineage(family: string): SpatialLineage | undefined {
  return Object.hasOwn(spatialLineages, family) ? spatialLineages[family as SpatialFamily] : undefined;
}

export const cellFamilies = Object.keys(cellLineages) as CellFamily[];
export const spatialFamilies = Object.keys(spatialLineages) as SpatialFamily[];

export const cellMovement: Record<CellMotion, string> = {
  flow: "Lobes extend and recede in slow waves.",
  beat: "Successive rows of fine appendages beat out of phase.",
  dart: "The leading end surges forward and settles in short bursts.",
  snap: "The body gathers in a quick contraction, then extends gradually.",
  bend: "A lateral bend travels from one end to the other.",
  roll: "It turns slowly while the membrane changes profile.",
  relay: "Contraction passes from one part of the specimen to the next.",
  reach: "The outer processes extend and draw inward in staggered waves.",
};

export const spatialMovement: Record<SpatialMotion, string> = {
  seal: "Contact draws its plates inward in a brief protective contraction.",
  contract: "Contraction travels through the body. Contact briefly gathers its soft structures.",
  coil: "Its supporting frame twists, then gradually returns to its resting posture.",
  spin: "A disturbance briefly turns the supporting frame around its core.",
  fold: "Its flexible structures fold inward when disturbed.",
  flare: "Exposed processes spread outward when disturbed.",
  withdraw: "Exposed structures pull back from contact.",
  strike: "Its distal structures extend toward a nearby disturbance.",
  scatter: "Its outer chambers spread apart briefly after contact.",
};
