import { describe, expect, it } from "vitest";
import { random } from "../engine/genome";
import { speciesKinds } from "../lab3d/species/catalog";
import { referenceTrace } from "../lab3d/species/growth";
import { chooseManifestation } from "./manifestation";

describe("public manifestation", () => {
  it("replays the species and its growth for the same trace and seed", () => {
    const first = chooseManifestation(referenceTrace, 41023, []);
    expect(chooseManifestation(referenceTrace, 41023, [])).toEqual(first);
    expect(speciesKinds).toContain(first.kind);
  });

  it("avoids the most recent four manifestations", () => {
    const recent: typeof speciesKinds = [];
    for (let i = 0; i < 30; i++) {
      const { kind } = chooseManifestation(referenceTrace, 41023, recent);
      expect(recent).not.toContain(kind);
      recent.push(kind);
      if (recent.length > 4) recent.shift();
    }
  });

  it("lets traces affect both the selected species and anatomy", () => {
    const first = chooseManifestation(referenceTrace, 41023, []);
    const alternate = chooseManifestation({
      ...referenceTrace, gesture: [.91, .92, .85], resonance: [.94, .94, .91],
      instinct: [.91, .5, .5, .90], thought: "An opening.",
    }, 41023, []);
    expect(alternate.kind).not.toBe(first.kind);
    expect(alternate.growth.axis).toBe("forked");
    expect(alternate.growth.parts).toBeGreaterThan(first.growth.parts);
    expect(speciesKinds).toHaveLength(30);
  });

  it("can reach every catalog species across a range of encounters", () => {
    const sample = random(41023);
    const selected = new Set(Array.from({ length: 2400 }, (_, seed) =>
      chooseManifestation({
        gesture: [sample(), sample(), sample()],
        resonance: [sample(), sample(), sample()],
        instinct: [sample(), sample(), sample(), sample()],
        thought: `Encounter ${seed}`,
      }, seed, []).kind));
    expect([...selected].sort()).toEqual([...speciesKinds].sort());
  });

  it("carries each instinct choice into public growth at a fixed seed", () => {
    const base = { ...referenceTrace, instinct: [.5, .5, .5, .42, 0] };
    const grow = (trace = base) => chooseManifestation(trace, 41023, []).growth;
    const change = (index: number, value: number) =>
      grow({ ...base, instinct: base.instinct.map((entry, i) => i === index ? value : entry) });
    expect(change(1, 0).motif).not.toBe(grow().motif);
    expect(change(2, .8).surface).toBe(.8);
    expect(change(4, 5 / 6).atmosphere).toBe(5);
    expect(change(0, .9).width).toBe(.9);
    expect(change(3, .9).compact).toBe(true);
  });
});
