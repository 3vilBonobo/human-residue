import { expect, it } from "vitest";
import { collectResonance } from "./resonance-profile";

it("keeps the spectral distribution of a whole utterance and distinguishes pauses", () => {
  const bass = new Uint8Array(64).fill(200, 2, 12);
  const treble = new Uint8Array(64).fill(200, 12);
  const sustained = collectResonance();
  const interrupted = collectResonance();
  expect(sustained(0, bass, 1 / 60)).toBeUndefined();
  for (let i = 0; i < 180; i++) {
    sustained(.2, i < 90 ? bass : treble, 1 / 60);
    interrupted(i % 30 < 15 ? .2 : 0, bass, 1 / 60);
  }
  const held = sustained(.2, treble, 1 / 60)!;
  const pulsed = interrupted(.2, bass, 1 / 60)!;
  expect(held[1]).toBeGreaterThan(.3);
  expect(held[2]).toBeGreaterThan(.3);
  expect(pulsed[3]).toBeGreaterThan(held[3]! * 3);
});
