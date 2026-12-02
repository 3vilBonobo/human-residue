import type { StudyTarget, StudyView } from "./study";

type Entry = { label: string; load: () => Promise<(target: StudyTarget) => StudyView> };

export const alienRoster = {
  "stilt-walker": { label: "Cambrian stilt walker", load: async () => (await import("./alien-limbs")).mountStiltWalker },
  "blade-crawler": { label: "Blade-backed crawler", load: async () => (await import("./alien-limbs")).mountBladeCrawler },
  "tripod-watcher": { label: "Tripod watcher", load: async () => (await import("./alien-limbs")).mountTripodWatcher },
  "gulper-eel": { label: "Gulper eel", load: async () => (await import("./alien-cavities")).mountGulperEel },
  "opposed-tunicate": { label: "Opposed-mouth tunicate", load: async () => (await import("./alien-cavities")).mountOpposedTunicate },
  "hollow-bellows": { label: "Hollow bellows", load: async () => (await import("./alien-cavities")).mountHollowBellows },
  "split-silica": { label: "Split silica box", load: async () => (await import("./alien-microforms")).mountSplitSilica },
  "chambered-cell": { label: "Chambered single cell", load: async () => (await import("./alien-microforms")).mountChamberedCell },
  "flagellate-lantern": { label: "Flagellate lantern", load: async () => (await import("./alien-microforms")).mountFlagellateLantern },
  "bone-burrows": { label: "Bone-burrow colony", load: async () => (await import("./alien-colonies")).mountBoneBurrows },
  "aperture-mat": { label: "Aperture mat", load: async () => (await import("./alien-colonies")).mountApertureMat },
  "salp-chain": { label: "Chain of salps", load: async () => (await import("./alien-colonies")).mountSalpChain },
  "living-iris": { label: "Living iris", load: async () => (await import("./alien-structures")).mountLivingIris },
  "double-ribbon": { label: "Double ribbon ring", load: async () => (await import("./alien-structures")).mountDoubleRibbon },
  "inverted-ribs": { label: "Inverted rib cage", load: async () => (await import("./alien-structures")).mountInvertedRibs },
} satisfies Record<string, Entry>;

export type AlienKind = keyof typeof alienRoster;

export function isAlienKind(kind: string): kind is AlienKind {
  return Object.hasOwn(alienRoster, kind);
}
