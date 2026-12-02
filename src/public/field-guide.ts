import { random } from "../engine/genome";
import { speciesCatalog } from "../lab3d/species/catalog";
import type { StudyGrowth, StudyKind } from "../lab3d/species/growth";

type Lineage = {
  genus: string;
  epithets: readonly [string, string, string, string];
  observations: readonly [string, string];
};

const lineages: Record<StudyKind, Lineage> = {
  cambrian: {
    genus: "Velapraeda", epithets: ["pennata", "falcata", "geminata", "imbricata"],
    observations: [
      "A stroke travels down the overlapping flaps beneath the stalked eyes. The jointed feeding nozzle curls on its own.",
      "Watch the edges of the flaps. Each catches up with the one in front as the feeding nozzle bends toward the underside.",
    ],
  },
  barreleye: {
    genus: "Vitroculus", epithets: ["obscurus", "retroversus", "bifidus", "velatus"],
    observations: [
      "Behind the clear hood, the tubular eyes swivel in their sockets. Small fins steady the fish between tail strokes.",
      "The head gives very little away. Look through its shield to see the eyes move while the tail sets the pace.",
    ],
  },
  "chambered-shell": {
    genus: "Spirarca", epithets: ["costata", "recurva", "duplicata", "inclusa"],
    observations: [
      "Fine ribs travel around the pearlescent shell. The feeding arms draw back toward the opening when disturbed.",
      "The feeding crown gives the shell away as a living thing. Its arms gather tightly against the lip of the last chamber.",
    ],
  },
  ciliate: {
    genus: "Ciliotuba", epithets: ["tenuis", "flexilis", "ramulosa", "granulosa"],
    observations: [
      "A moving fringe of cilia traces the rim of each trumpet. On contact, a contraction passes down the cell before the rim opens again.",
      "Granules show through the cell wall while the cilia sweep past one another around the mouth.",
    ],
  },
  "ediacaran-frond": {
    genus: "Vestigifronda", epithets: ["plicata", "declinata", "divaricata", "obtusa"],
    observations: [
      "The outline of the frond repeats at the scale of a branch, then again at the scale of a lobe. The tips yield around a fixed holdfast.",
      "Like a quilt pinned at one end, the frond flexes from its outer lobes while the rooted base holds still.",
    ],
  },
  anemone: {
    genus: "Fauciluma", epithets: ["hians", "nutans", "pluriloba", "clausa"],
    observations: [
      "Curved tentacles reach past the rim of the mouth. The lobe nearest a touch folds inward.",
      "The rim opens on a slow rhythm. Brush one lobe and part of the crown disappears into the mouth.",
    ],
  },
  octocoral: {
    genus: "Octacrista", epithets: ["fastigiata", "curvata", "ramifera", "cumulata"],
    observations: [
      "Eight tentacles open around each polyp. When disturbed, nearby polyps gather into the cups along the branch.",
      "Follow a branch from base to tip. The same eight-part crown opens at each cup, with a different rhythm at every site.",
    ],
  },
  "glass-sponge": {
    genus: "Vitreovena", epithets: ["reticulata", "arcuata", "trifida", "perforata"],
    observations: [
      "A thread of particles passes through the woven silica. Its outlet can constrict inside the rigid frame.",
      "The current makes the glasswork legible. Particles pass between ribs whose shape holds even as the outlet tightens.",
    ],
  },
  "harp-sponge": {
    genus: "Nervilyra", epithets: ["erecta", "reclinata", "multiradia", "densa"],
    observations: [
      "The upright stalks carry fine capture threads. A touch flexes the threads around a single stalk.",
      "The silhouette is drawn mostly in thread. Look for the small tremor where the capture fibres meet an upright stalk.",
    ],
  },
  "brittle-star": {
    genus: "Articulumbra", epithets: ["radiata", "furcata", "gemella", "brevipes"],
    observations: [
      "The jointed arms take turns bracing and rowing. The joints nearest a contact curl first.",
      "A bend passes through one row of joints while other arms hold their positions. Several limbs can be doing different work at once.",
    ],
  },
  larvacean: {
    genus: "Domivelum", epithets: ["pellucidum", "labyrinthicum", "plicatum", "crassum"],
    observations: [
      "A small tail pumps particles through a translucent house. A disturbed inlet pinches shut and slows the flow through it.",
      "Trace the drifting specks through the filter. Their path reveals folds that are nearly invisible in the membrane itself.",
    ],
  },
  siphonophore: {
    genus: "Nectovincula", epithets: ["linearis", "sinuosa", "triramosa", "conferta"],
    observations: [
      "Hollow swimming bells contract in sequence. Red lures hang from slender filaments under the colony.",
      "The colony takes its shape from the interval between bells. Below them, the lures lag behind the swimming strokes.",
    ],
  },
  "comb-jelly": {
    genus: "Ctenolux", epithets: ["vitrea", "undulata", "lobulifera", "adducta"],
    observations: [
      "Canals show through the body as staggered comb strokes catch the light. The lobe nearest a touch folds inward.",
      "A band of colour moves along each comb row as its plates beat. The canals beneath stay visible through the tissue.",
    ],
  },
  deepwater: {
    genus: "Velateuthis", epithets: ["hyalina", "sinuata", "divergens", "occulta"],
    observations: [
      "Canals and organs show through the mantle. A curl runs along an arm, carrying the inset suckers with it.",
      "The pigmented mantle conceals most of the soft interior. Small inset suckers come into view along the inside of a curled arm.",
    ],
  },
  anomalia: {
    genus: "Vaculoba", epithets: ["patens", "revoluta", "resupina", "coarctata"],
    observations: [
      "The body gathers in thin lobes around an empty centre. The nearest lobes close around the cavity when disturbed.",
      "A hollow is held open by a frame of soft tissue. Touch one edge and watch the nearby folds narrow the opening.",
    ],
  },
  "stilt-walker": {
    genus: "Umbropes", epithets: ["altipes", "obliquus", "trifurcus", "armatus"],
    observations: [
      "Paired legs lift and plant in sequence beneath a spine-covered back. A disturbed leg folds at the knee.",
      "Watch the knees under the heavy back. Each clears its own small arc before being put down again.",
    ],
  },
  "blade-crawler": {
    genus: "Laminivaga", epithets: ["serrata", "repanda", "bicarinata", "loricata"],
    observations: [
      "A muscular wave passes under the overlapping plates. Contact lifts the plates nearest the disturbance.",
      "The seam between plates opens and disappears as a wave travels beneath the armour.",
    ],
  },
  "tripod-watcher": {
    genus: "Stilliculus", epithets: ["vigilans", "inclinatus", "trifissus", "fixus"],
    observations: [
      "Long fin rays support the body. It lifts one support at a time.",
      "The body balances on fine tips while an individual ray folds away, opening a gap under one side.",
    ],
  },
  "gulper-eel": {
    genus: "Voraganguis", epithets: ["vorax", "falx", "bifurca", "saccata"],
    observations: [
      "A narrow tail trails behind a deep jaw pouch. A disturbance near the head opens the jaw and stretches the pouch.",
      "The tail keeps its narrow ripple as the head opens. For an instant the pouch is the largest part of the animal.",
    ],
  },
  "opposed-tunicate": {
    genus: "Siphonopetra", epithets: ["opposita", "declivis", "tristoma", "contracta"],
    observations: [
      "The siphons open at different intervals. A touched rim draws inward while the other mouths remain open.",
      "One siphon is already closing as another opens. The colony exposes only some of its mouths at any given moment.",
    ],
  },
  "hollow-bellows": {
    genus: "Follisoma", epithets: ["striatus", "curvus", "conexus", "cavatus"],
    observations: [
      "Soft pleats compress inside rigid ribs. Each chamber works on its own cycle.",
      "The ribs give the eye a fixed point while the tissue inside draws into folds. The neighbouring chambers follow at their own pace.",
    ],
  },
  "split-silica": {
    genus: "Silicafissa", epithets: ["rimosa", "obliqua", "trisulca", "porosa"],
    observations: [
      "Pierced valves part at the seam and a fine fringe appears beneath them.",
      "Look between the perforations for a moving seam. Its opening is just wide enough to show the delicate tissue underneath.",
    ],
  },
  "chambered-cell": {
    genus: "Loculomyxa", epithets: ["serialis", "reptans", "divisa", "mineralis"],
    observations: [
      "Delicate strands extend from a chain of mineral chambers. They withdraw first around the point of contact.",
      "The mineral walls hold while almost imperceptible threads extend from the chambers and gather back in.",
    ],
  },
  "flagellate-lantern": {
    genus: "Flagellux", epithets: ["lucens", "tortilis", "radiata", "loricata"],
    observations: [
      "A filament lashes behind the plated body. Small pulses of light are visible between the plates.",
      "The plates leave narrow places for the light to escape. The trailing filament beats beyond the edge of the glow.",
    ],
  },
  "bone-burrows": {
    genus: "Ossifovea", epithets: ["alveolata", "flexa", "dispersa", "congesta"],
    observations: [
      "Soft crowns emerge through the mineral bed and retreat down individual burrows.",
      "Look for a bare opening among the crowns. The surrounding ones can remain extended as one vanishes below the surface.",
    ],
  },
  "aperture-mat": {
    genus: "Ostiospira", epithets: ["patula", "sinuosa", "lobata", "occlusa"],
    observations: [
      "Hinged flaps cover the openings in a continuous sheet. A disturbance starts a short wave of closures.",
      "Where a flap folds down, the texture changes from open pore to smooth skin. For a moment that change travels across the mat.",
    ],
  },
  "salp-chain": {
    genus: "Catenovela", epithets: ["elongata", "curvata", "ramulosa", "aggregata"],
    observations: [
      "Muscle bands tighten around successive hollow barrels. Each barrel contracts around its own opening.",
      "Look through the barrels as they pulse. The hollow passages shorten in turn, giving the chain its rhythm.",
    ],
  },
  "living-iris": {
    genus: "Iridofauces", epithets: ["circularis", "obversa", "divisa", "imbricata"],
    observations: [
      "Overlapping blades draw across an opening in succession, narrowing the empty centre.",
      "The centre changes shape as one blade crosses the next. The gap stays visible between the moving edges.",
    ],
  },
  "double-ribbon": {
    genus: "Duotaenia", epithets: ["annulata", "contorta", "geminata", "constricta"],
    observations: [
      "Muscular waves run in opposite directions around linked loops. The fold nearest a touch deepens.",
      "Follow one edge around the ribbon until a second wave meets it from the other direction. The folds briefly overlap.",
    ],
  },
  "inverted-ribs": {
    genus: "Costavice", epithets: ["suspensa", "recurvata", "bipartita", "introversa"],
    observations: [
      "An organ hangs between two banks of ribs. When one bank is touched, its ribs fold inward.",
      "The organ is easiest to see through the spaces between ribs. One bank can fold while the other continues to expose it.",
    ],
  },
};

export function describeManifestation(kind: StudyKind, growth: StudyGrowth, anatomy: string) {
  const { genus, epithets, observations } = lineages[kind];
  const axis = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const draw = random(growth.seed ^ 0x585dd379);
  const epithet = growth.compact ? epithets[3] : epithets[axis]!;
  const observation = kind === "deepwater" ? Number(growth.compact) : Math.floor(draw() * observations.length);
  return {
    name: `${genus} ${epithet}`,
    description: observations[observation]!,
    note: anatomy,
    classification: speciesCatalog[kind].label,
  };
}
