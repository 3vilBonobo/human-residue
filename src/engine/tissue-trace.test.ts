import { describe, expect, it } from "vitest";
import { tissueFromTrace } from "./tissue-trace";
import type { Trace } from "./traces";

const trace: Trace = {
  gesture: [0.35, 0.1, 0.4, 0],
  resonance: [0.27, 0.26, 0.18],
  thought: "silt",
  instinct: [0.5, 0.5, 0.9, 0.94],
};

describe("tissue from participant traces", () => {
  const sample = (changes: Partial<Trace> = {}) => tissueFromTrace({ ...trace, ...changes }, 41911);
  const baseline = sample();

  it("reproduces the same material traits for the same trace and seed", () => {
    expect(sample()).toEqual(baseline);
  });

  it("lets a gesture turn the grain without changing the pigment or light rhythm", () => {
    const changed = sample({ gesture: [0.65, 0.74, 0.4, 1.8] });
    expect(changed.grainAngle).toBe(1.8);
    expect(changed.grainCurve).toBeGreaterThan(baseline.grainCurve);
    expect(changed.pigmentOffset).toBe(baseline.pigmentOffset);
    expect(changed.pulseRate).toBe(baseline.pulseRate);
  });

  it("changes pigment with thought and pulse with resonance", () => {
    const thought = sample({ thought: "Something luminous twists in the sediment." });
    expect(thought.pigmentScale).toBeGreaterThan(baseline.pigmentScale);
    expect(thought.pigmentOffset).not.toBe(baseline.pigmentOffset);
    const sound = sample({ resonance: [0.85, 0.79, 0.9] });
    expect(sound.pulseRate).toBeGreaterThan(baseline.pulseRate);
    expect(sound.pulseWidth).toBeGreaterThan(baseline.pulseWidth);
    expect(sound.glowStrength).toBeGreaterThan(baseline.glowStrength);
    expect(sound.pigmentOffset).toBe(baseline.pigmentOffset);
  });

  it("can generate a matte specimen with no light organs", () => {
    const dark = sample({ instinct: [0.5, 0.5, 0.15, 0.1] });
    expect(baseline.lightOrgans).toBe(true);
    expect(dark.lightOrgans).toBe(false);
    expect(dark.transmission).toBeLessThan(baseline.transmission);
    expect(dark.roughness).toBeGreaterThan(baseline.roughness);
  });
});
