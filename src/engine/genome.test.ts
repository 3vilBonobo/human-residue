import { describe, expect, it } from "vitest";
import { createGenome, families, materials } from "./genome";
import { organismBounds } from "./render";

describe("procedural genome", () => {
  it("reproduces every parameter for the same seed", () => {
    expect(createGenome(4182)).toEqual(createGenome(4182));
  });
  it("keeps generated parameters inside finite bounded ranges", () => {
    for (const seed of [0, 1, 0xffffffff, 42, 20261128]) {
      const g = createGenome(seed);
      expect(families).toContain(g.family);
      expect(materials).toContain(g.material);
      expect(Object.values(g).every((v) => typeof v !== "number" || Number.isFinite(v))).toBe(true);
      expect(g.chambers).toBeGreaterThanOrEqual(5);
      expect(g.chambers).toBeLessThanOrEqual(24);
      expect(g.appendages).toBeGreaterThanOrEqual(3);
      expect(g.appendages).toBeLessThanOrEqual(23);
    }
  });
  it("honors family and material overrides", () => {
    expect(createGenome(7, "Mycelia", "Mineralized")).toMatchObject({ family: "Mycelia", material: "Mineralized" });
  });
  it("provides stable bounds that enclose extreme body and appendage envelopes", () => {
    for (const family of families)
      for (const material of materials) {
        const g = {
          ...createGenome(912, family, material),
          width: 1.3,
          elongation: 1.73,
          appendages: 23,
          asymmetry: 1,
          lobes: 10,
        };
        const a = organismBounds(g),
          b = organismBounds(g);
        expect(a).toEqual(b);
        expect(a.minX).toBeLessThan(-1);
        expect(a.minY).toBeLessThan(-1.7);
        expect(a.maxX).toBeGreaterThan(1);
        expect(a.maxY).toBeGreaterThan(1.7);
      }
  });
});
