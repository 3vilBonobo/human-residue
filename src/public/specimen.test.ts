import { describe, expect, it } from "vitest";
import { createGenome, families, materials } from "../engine/genome";
import { describeSpecimen } from "./specimen";

describe("specimen observations", () => {
  it("describes all six lineages and five surfaces without missing observations", () => {
    for (const family of families)
      for (const material of materials) {
        for (const seed of [0, 1, 2, 0xffffffff]) {
          const specimen = describeSpecimen(createGenome(seed, family, material));
          expect(specimen.name).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
          expect(specimen.description).not.toMatch(/\b(undefined|NaN|personality|temperament|your soul)\b/i);
          expect(specimen.description.length).toBeGreaterThan(150);
        }
      }
  });

  it("reports only counts represented by the selected anatomy", () => {
    const base = { ...createGenome(42), chambers: 5, appendages: 9 };
    expect(describeSpecimen({ ...base, family: "Amorphia" }).description).toContain("5 filtration chambers");
    expect(describeSpecimen({ ...base, family: "Colonialia" }).description).toContain("5 filtration chambers");
    expect(describeSpecimen({ ...base, family: "Tentacularia" }).description).toContain("5 filtration chambers");
    for (const family of ["Radiolaria", "Mycelia", "Anomalia"] as const) {
      expect(describeSpecimen({ ...base, family }).description).toContain("5 filtration chambers");
    }
  });

  it("does not claim movement when paused or exported as a still", () => {
    const g = createGenome(28);
    expect(describeSpecimen(g, true).description).toContain("held still");
    expect(describeSpecimen(g, true).description).not.toContain("Contraction waves");
    expect(describeSpecimen(g).description).toContain("Contraction waves");
    expect(describeSpecimen(g, true).name).toBe(describeSpecimen(g).name);
  });
});
