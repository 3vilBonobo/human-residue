import { describe, expect, it } from "vitest";
import { speciesKinds } from "../lab3d/species/catalog";
import { growthFromTrace, referenceTrace } from "../lab3d/species/growth";
import { describeManifestation } from "./field-guide";

describe("3D field guide", () => {
  const growth = growthFromTrace(referenceTrace, 417);

  it("keeps a specimen's name and observation stable and distinct across its catalogue", () => {
    const names = new Set<string>();
    for (const kind of speciesKinds) {
      for (const variant of [
        { ...growth, axis: "straight", compact: false },
        { ...growth, axis: "curved", compact: false },
        { ...growth, axis: "forked", compact: false },
        { ...growth, compact: true },
      ] as const) {
        const specimen = describeManifestation(kind, variant, "6 lobes");
        expect(describeManifestation(kind, variant, "6 lobes")).toEqual(specimen);
        expect(specimen.name).toMatch(/^[A-Z][a-z]+ [a-z]+$/);
        expect(specimen.note).toBe("6 lobes");
        expect(specimen.description.length).toBeGreaterThan(45);
        names.add(specimen.name);
      }
    }
    expect(names.size).toBe(speciesKinds.length * 4);
  });

  it("describes the actual visibility of the deepwater organs", () => {
    expect(describeManifestation("deepwater", { ...growth, compact: false }, "").description).toContain("organs show");
    expect(describeManifestation("deepwater", { ...growth, compact: true }, "").description).toContain("conceals");
  });
});
