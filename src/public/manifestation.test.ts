import { describe, expect, it, vi } from "vitest";
import { random } from "../engine/genome";
import { publicSpeciesKinds, speciesKinds } from "../lab3d/species/catalog";
import { referenceTrace } from "../lab3d/species/growth";
import { chooseManifestation, choosePublicManifestation, readManifestationHistory, rememberManifestation } from "./manifestation";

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

  it("reaches all 60 public species and keeps expanded IDs in the variety history", () => {
    const sample = random(41023);
    const reached = new Set(Array.from({ length: 7200 }, (_, seed) =>
      choosePublicManifestation({
        gesture: [sample(), sample(), sample()],
        resonance: [sample(), sample(), sample()],
        instinct: [sample(), sample(), sample(), sample()],
        thought: "Encounter " + seed,
      }, seed, []).kind));
    expect(publicSpeciesKinds).toHaveLength(60);
    expect(reached).toEqual(new Set(publicSpeciesKinds));
    const recent: typeof publicSpeciesKinds = [];
    for (let seed = 0; seed < 100; seed++) {
      const { kind } = choosePublicManifestation(referenceTrace, seed, recent);
      expect(recent).not.toContain(kind);
      recent.push(kind);
      if (recent.length > 4) recent.shift();
    }
  });

  it("uses the stroke's proportions, voice rhythm and writing independently of entropy", () => {
    const seed = 54924;
    const plain = { ...referenceTrace, thought: "" };
    const horizontal: [number, number][] = [[.1, .4], [.5, .45], [.9, .4]];
    const vertical: [number, number][] = [[.4, .1], [.45, .5], [.4, .9]];
    const first = chooseManifestation({ ...plain, path: horizontal }, seed, []);
    const upright = chooseManifestation({ ...plain, path: vertical }, seed, []);
    const pulsating = chooseManifestation({ ...plain, resonance: [.76, .64, .48, .82] }, seed, []);
    const repeated = chooseManifestation({ ...plain, thought: "Still, still. Still, still. Still." }, seed, []);
    expect(first.growth.width - upright.growth.width).toBeGreaterThan(.4);
    expect(pulsating.growth.cadence).toBeGreaterThan(first.growth.cadence * 1.5);
    expect(pulsating.growth.rhythm).toBe(.82);
    expect(repeated.growth.motif).toBe("conjoined");
    expect(repeated.growth.parts).toBeGreaterThan(first.growth.parts);
    expect(chooseManifestation({ ...plain, path: horizontal }, 155, []).growth.width).toBe(first.growth.width);
    expect(new Set([first.kind, upright.kind, pulsating.kind, repeated.kind]).size).toBeGreaterThan(1);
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
    expect(change(3, .9).cadence).toBeLessThan(grow().cadence);
  });

  it("can change silhouette using only the six attention choices during a quiet run", () => {
    const quiet = { gesture: [.35, .4, .25], resonance: [.42, .5, .3], thought: "", instinct: [.5, .4, .5, .5, 0] };
    const draw = random(41023);
    const results = Array.from({ length: 128 }, () => {
      const seed = Math.floor(draw() * 2 ** 32);
      return Array.from({ length: 6 }, (_, index) =>
        chooseManifestation({ ...quiet, instinct: [.5, index / 6, .5, .5, 0] }, seed, []).kind);
    });
    expect(results.filter(kinds => new Set(kinds).size === 6).length).toBeGreaterThan(85);
    expect(new Set(results.flat()).size).toBeGreaterThan(12);
  });

  it("keeps local variety across reloads while storing only catalogue IDs", () => {
    let value = '["deepwater","retired-species"]';
    vi.stubGlobal("localStorage", {
      getItem: () => value,
      setItem: (_key: string, saved: string) => { value = saved; },
    });
    try {
      const recent = readManifestationHistory();
      expect(recent).toEqual(["deepwater"]);
      const traces = { ...referenceTrace, instinct: [.5, 0, .5, .42, 0] };
      const related = ["deepwater", "barreleye", "gulper-eel", "cambrian", "double-ribbon"];
      for (let seed = 0; seed < 100; seed++) {
        const { kind } = chooseManifestation(traces, seed, recent);
        expect(related).toContain(kind);
        expect(kind).not.toBe("deepwater");
      }
      for (const kind of speciesKinds.slice(0, 5)) rememberManifestation(recent, kind);
      expect(readManifestationHistory()).toEqual(speciesKinds.slice(1, 5));
      expect(JSON.parse(value)).toEqual(readManifestationHistory());
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
