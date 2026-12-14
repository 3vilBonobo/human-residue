import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { createGenome, families3d, type Genome } from "../engine/genome";
import { createLivingOrganism, colonize } from "./living";

function fingerprint(g: Genome, materialSeed = 91) {
  const root = createLivingOrganism(g, { materialSeed });
  let hash = 2166136261,
    vertices = 0;
  root.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      const positions = o.geometry.getAttribute("position");
      vertices += positions.count;
      for (let i = 0; i < positions.array.length; i++)
        hash = Math.imul(hash ^ Math.round(positions.array[i]! * 100000), 16777619);
      o.geometry.dispose();
      o.material.dispose();
    }
  });
  return { hash, vertices };
}
describe("living anatomy", () => {
  it("makes finite, bounded geometry for every family and body plan", () => {
    for (const family of families3d)
      for (const morphology of [0, 1, 2]) {
        const g = { ...createGenome(921, family), morphology };
        const root = createLivingOrganism(g);
        expect(root.children.length).toBeLessThanOrEqual(4);
        const box = new THREE.Box3().setFromObject(root);
        expect(box.isEmpty()).toBe(false);
        expect(box.getSize(new THREE.Vector3()).length()).toBeLessThan(12);
        root.traverse((o) => {
          if (o instanceof THREE.Mesh) {
            expect(Array.from(o.geometry.getAttribute("position").array).every(Number.isFinite)).toBe(true);
            o.geometry.dispose();
            o.material.dispose();
          }
        });
      }
  }, 25000);
  it("gives every 3D family a distinct geometry at the same seed", () => {
    const hashes = families3d.map((family) => fingerprint(createGenome(921, family)).hash);
    expect(new Set(hashes).size).toBe(families3d.length);
  });
  it("reproduces geometry and keeps material randomness separate", () => {
    const g = createGenome(951, "Tentacularia");
    expect(fingerprint(g, 1)).toEqual(fingerprint(g, 992));
  });
  it("renders chamber, path and proportion changes in every family", () => {
    for (const family of families3d) {
      const g = { ...createGenome(951, family), chambers: 5 };
      const a = fingerprint(g);
      expect(fingerprint({ ...g, chambers: 17 })).not.toEqual(a);
      expect(
        fingerprint({
          ...g,
          spine: [
            [0.4, -0.3],
            [-0.4, 0],
            [0.4, 0.3],
          ],
        }),
      ).not.toEqual(a);
      expect(fingerprint({ ...g, elongation: g.elongation * 1.5 })).not.toEqual(a);
    }
  });
  it("grows connected branches with a bounded resource budget", () => {
    const nodes = colonize(123, 0.8, 0, 0.6);
    expect(nodes.length).toBeGreaterThan(15);
    expect(nodes.length).toBeLessThanOrEqual(190);
    nodes.slice(1).forEach((n, i) => {
      expect(n.parent).toBeLessThan(i + 1);
      expect(n.a.distanceTo(nodes[n.parent]!.b)).toBeLessThan(0.00001);
    });
  });
});
