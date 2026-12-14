import { random } from "../engine/genome";
import { speciesCatalog } from "../lab3d/species/catalog";
import { spatialLineage, spatialMovement } from "../engine/lineages";
import type { PublicStudyKind } from "../lab3d/species/catalog";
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
      "A stroke passes down the flaps, each arriving just after the one ahead. How much of being one creature is keeping time together?",
      "The feeding nozzle curls while the rest of the body rows. There is a quiet division of labour even in a life we can barely recognise.",
    ],
  },
  barreleye: {
    genus: "Vitroculus", epithets: ["obscurus", "retroversus", "bifidus", "velatus"],
    observations: [
      "Behind the clear hood, the eyes turn. It takes a moment to realise the creature has been looking back.",
      "Its eyes have room to move inside the head. You can see the organ that looks out, and still have no way into what it sees.",
    ],
  },
  "chambered-shell": {
    genus: "Spirarca", epithets: ["costata", "recurva", "duplicata", "inclusa"],
    observations: [
      "The feeding arms retreat into the newest chamber. Behind them, the shell keeps the shape of all the space the animal has left.",
      "The shell grows around a succession of rooms. The creature carries its former scale through the water, long after it has outgrown it.",
    ],
  },
  ciliate: {
    genus: "Ciliotuba", epithets: ["tenuis", "flexilis", "ramulosa", "granulosa"],
    observations: [
      "The rim trembles even when the trumpet holds still. An entire life can be taking place in a movement almost too small to notice.",
      "A touch closes the rim, then the fringe begins its sweep again. Whatever interrupted this life has already become part of its next motion.",
    ],
  },
  "ediacaran-frond": {
    genus: "Vestigifronda", epithets: ["plicata", "declinata", "divaricata", "obtusa"],
    observations: [
      "The smallest fold repeats the shape of the whole frond. Look closer and it becomes hard to choose the scale at which the creature begins.",
      "The tips give way while the holdfast stays put. An anchored life still has to negotiate with everything that passes it.",
    ],
  },
  anemone: {
    genus: "Fauciluma", epithets: ["hians", "nutans", "pluriloba", "clausa"],
    observations: [
      "The nearest lobe folds at a touch. The distance between an open mouth and a hiding place is the thickness of that tissue.",
      "For a moment the crown closes over its own opening. The same edge that draws the world in can shut it out.",
    ],
  },
  octocoral: {
    genus: "Octacrista", epithets: ["fastigiata", "curvata", "ramifera", "cumulata"],
    observations: [
      "One crown disappears into its cup while the next stays open. It is difficult to decide where the life of one polyp ends and the colony begins.",
      "At every cup the same eight-part shape opens on a slightly different beat. Here, living together leaves room to be out of time.",
    ],
  },
  "glass-sponge": {
    genus: "Vitreovena", epithets: ["reticulata", "arcuata", "trifida", "perforata"],
    observations: [
      "Particles show the way through what looks like woven glass. To see the life inside the frame, watch what passes through it.",
      "An outlet narrows and the ribs hold. From the outside it seems unchanged, although the current has already found a different pace.",
    ],
  },
  "harp-sponge": {
    genus: "Nervilyra", epithets: ["erecta", "reclinata", "multiradia", "densa"],
    observations: [
      "A tiny tremor reveals where the threads meet the stalk. Most of the work of staying alive happens in the space the creature has left open.",
      "The threads tighten near the point of contact. The outline barely changes, but one part has felt a world the others have yet to notice.",
    ],
  },
  "brittle-star": {
    genus: "Articulumbra", epithets: ["radiata", "furcata", "gemella", "brevipes"],
    observations: [
      "One arm braces as another curls. The body looks less like a centre issuing orders than several limbs reaching an agreement.",
      "The bend begins at the touched joint and passes along the arm. For an instant you can see exactly where the outside became an event inside.",
    ],
  },
  larvacean: {
    genus: "Domivelum", epithets: ["pellucidum", "labyrinthicum", "plicatum", "crassum"],
    observations: [
      "A tail flick inside the transparent house sends particles through the folds. How much of an animal is the place it makes around itself?",
      "Follow the particles until one inlet pinches shut. The smallest movement redraws a boundary that only the current had made visible.",
    ],
  },
  siphonophore: {
    genus: "Nectovincula", epithets: ["linearis", "sinuosa", "triramosa", "conferta"],
    observations: [
      "The bells contract in succession while the lures lag beneath them. The colony holds together through a timing none of its members keeps alone.",
      "One bell empties as another opens. The outline belongs to the whole, but every small act of swimming happens somewhere in particular.",
    ],
  },
  "comb-jelly": {
    genus: "Ctenolux", epithets: ["vitrea", "undulata", "lobulifera", "adducta"],
    observations: [
      "Colour runs along the combs before you can make out the canals beneath. Light gives this creature a second outline that keeps slipping away.",
      "A lobe folds and the light changes course across it. Through the body wall, the canals are still there, indifferent to the colour we were following.",
    ],
  },
  deepwater: {
    genus: "Velateuthis", epithets: ["hyalina", "sinuata", "divergens", "occulta"],
    observations: [
      "The organs show through the mantle. Seeing so far into another body makes the distance between being visible and being known feel larger.",
      "The mantle conceals most of the soft interior. An arm curls and the suckers come into view one by one, as if the animal can only be seen in parts.",
    ],
  },
  anomalia: {
    genus: "Vaculoba", epithets: ["patens", "revoluta", "resupina", "coarctata"],
    observations: [
      "The lobes are busy keeping an empty centre open. It is the only part of the body they all seem to have in common.",
      "Touch one edge and the nearby tissue draws across the hollow. The gap was part of the creature all along.",
    ],
  },
  "stilt-walker": {
    genus: "Umbropes", epithets: ["altipes", "obliquus", "trifurcus", "armatus"],
    observations: [
      "The knees fold under a back that looks too heavy for them. Every step is a brief surrender of the ground it needs.",
      "Each leg sets down in its own time. It keeps its balance by letting go of a little of the world at once.",
    ],
  },
  "blade-crawler": {
    genus: "Laminivaga", epithets: ["serrata", "repanda", "bicarinata", "loricata"],
    observations: [
      "A seam opens as the wave passes beneath the plates. For a moment the armour gives away the soft thing it depends on.",
      "The nearest plates rise at a touch. Even a body built to keep the world out has to leave a way to feel it.",
    ],
  },
  "tripod-watcher": {
    genus: "Stilliculus", epithets: ["vigilans", "inclinatus", "trifissus", "fixus"],
    observations: [
      "A fin ray lifts and a space opens under the body. Its stillness was being made all along, one point of contact at a time.",
      "Three thin rays are all the body needs to hold itself above the dark. One folds, and what looked like a fixed arrangement becomes a choice again.",
    ],
  },
  "gulper-eel": {
    genus: "Voraganguis", epithets: ["vorax", "falx", "bifurca", "saccata"],
    observations: [
      "The pouch swells until its opening seems larger than the animal behind it. Take away the mouth and there is almost nothing left to recognise.",
      "The tail keeps its narrow ripple as the head opens. One part of the body continues as if the other had not just become enormous.",
    ],
  },
  "opposed-tunicate": {
    genus: "Siphonopetra", epithets: ["opposita", "declivis", "tristoma", "contracta"],
    observations: [
      "One mouth is closing as another opens. To see the whole colony, you have to remember a mouth that is already gone.",
      "The rim nearest a touch withdraws. Somewhere else in the same body, an opening remains untroubled.",
    ],
  },
  "hollow-bellows": {
    genus: "Follisoma", epithets: ["striatus", "curvus", "conexus", "cavatus"],
    observations: [
      "The ribs hold their shape while the flesh folds away. For a moment, you can see how much of the creature is empty.",
      "The soft chamber draws inward, and the frame makes that disappearance visible. Its outline tells you remarkably little about how much of it is present.",
    ],
  },
  "split-silica": {
    genus: "Silicafissa", epithets: ["rimosa", "obliqua", "trisulca", "porosa"],
    observations: [
      "The seam opens just enough to expose the fringe. The first sign of life here is a gap something keeps making.",
      "The valves look mineral until they part. The difficulty is deciding at what point the moving seam made this a living thing.",
    ],
  },
  "chambered-cell": {
    genus: "Loculomyxa", epithets: ["serialis", "reptans", "divisa", "mineralis"],
    observations: [
      "Threads slip out from the chambers and vanish into the dark. The boundary of this body lies somewhere beyond where you can still see it.",
      "The threads nearest a touch gather back into their chamber. A body with so many walls still has to venture outside itself.",
    ],
  },
  "flagellate-lantern": {
    genus: "Flagellux", epithets: ["lucens", "tortilis", "radiata", "loricata"],
    observations: [
      "Light escapes through the seams. Between flashes, it is hard to tell where the body ends.",
      "The trailing filament beats beyond the glow. The part that lets you see the creature and the part that reaches farthest are in different places.",
    ],
  },
  "bone-burrows": {
    genus: "Ossifovea", epithets: ["alveolata", "flexa", "dispersa", "congesta"],
    observations: [
      "A soft crown vanishes beneath the mineral bed. The place it has left behind is now the easiest place to see that something lives there.",
      "Some crowns stay extended when their neighbours retreat. You can mistake the colony for a surface until it starts to go missing in pieces.",
    ],
  },
  "aperture-mat": {
    genus: "Ostiospira", epithets: ["patula", "sinuosa", "lobata", "occlusa"],
    observations: [
      "The closures travel farther than the touch. By the time the last flap shuts, the body is answering something that is already over.",
      "A patch of pores goes smooth, then opens again. The shape of the disturbance lasts only as long as it takes to pass from flap to flap.",
    ],
  },
  "salp-chain": {
    genus: "Catenovela", epithets: ["elongata", "curvata", "ramulosa", "aggregata"],
    observations: [
      "Through the walls you can watch the openings shorten in turn. Much of the animal is a passage for things that will never be part of it.",
      "The bands tighten down the chain. For a moment each barrel has a different relation to the same water.",
    ],
  },
  "living-iris": {
    genus: "Iridofauces", epithets: ["circularis", "obversa", "divisa", "imbricata"],
    observations: [
      "One blade slides over another, bringing the edges closer. The empty centre is the most active thing in view.",
      "The gap keeps changing shape as the blades overlap. You can follow the whole movement without ever looking directly at the flesh.",
    ],
  },
  "double-ribbon": {
    genus: "Duotaenia", epithets: ["annulata", "contorta", "geminata", "constricta"],
    observations: [
      "Start anywhere on the ribbon and two waves will pass in opposite directions. The body gives you no obvious place to call the beginning.",
      "The fold deepens where you touch it, but the other wave keeps going. Two events can occupy the same tissue without quite belonging to each other.",
    ],
  },
  "inverted-ribs": {
    genus: "Costavice", epithets: ["suspensa", "recurvata", "bipartita", "introversa"],
    observations: [
      "The organ hangs where it can be seen between two banks of ribs. Its shelter also gives it away.",
      "One bank of ribs folds while the other stays open. The organ is hidden from one side and fully present from the other.",
    ],
  },
};

export function describeManifestation(kind: PublicStudyKind, growth: StudyGrowth, anatomy: string) {
  const spatial = spatialLineage(kind);
  if (spatial) {
    const epithet = growth.compact ? "congesta" : growth.axis === "forked" ? "furcata" : growth.axis === "curved" ? "curvata" : "tenuis";
    return { name: kind + " " + epithet, description: spatialMovement[spatial[2]], note: anatomy, classification: kind };
  }
  const original = kind as StudyKind;
  const { genus, epithets, observations } = lineages[original];
  const axis = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const draw = random(growth.seed ^ 0x585dd379);
  const epithet = growth.compact ? epithets[3] : epithets[axis]!;
  const observation = kind === "deepwater" ? Number(growth.compact) : Math.floor(draw() * observations.length);
  return {
    name: `${genus} ${epithet}`,
    description: observations[observation]!,
    note: anatomy,
    classification: speciesCatalog[original].label,
  };
}
