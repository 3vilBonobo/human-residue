import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { createGenome, families3d, type Genome } from "../engine/genome";
import { createLivingOrganism, colonize } from "./living";
import { CreatureBehaviour } from "./behavior";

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
  it.each(["Helicozoa", "Cephalid"] as const)("moves only the contacted %s limb and leaves its attachment fixed", (family) => {
    const g = { ...createGenome(41911, family), morphology: 0 };
    const organism = createLivingOrganism(g);
    const meshes: THREE.Mesh[] = [];
    organism.traverse(object => { if (object instanceof THREE.Mesh) meshes.push(object); });
    const before = meshes.map(mesh => Array.from(mesh.geometry.getAttribute("position").array));
    const center = new THREE.Box3().setFromObject(organism).getCenter(new THREE.Vector3());
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.copy(center).add(new THREE.Vector3(1, 0.4, 5));
    camera.lookAt(center);
    camera.updateMatrixWorld();
    organism.updateMatrixWorld(true);
    const behavior = new CreatureBehaviour(organism, g);
    const ray = new THREE.Raycaster();
    const cursor = new THREE.Vector2(0.98, 0.98);
    behavior.disturb(cursor, camera);
    expect(behavior.reacting).toBe(false);
    let selected = -1;
    for (const [index, mesh] of meshes.entries()) {
      if (!mesh.userData.bend) continue;
      const positions = mesh.geometry.getAttribute("position");
      for (let vertex = 13; vertex < positions.count; vertex += 7) {
        const projected = new THREE.Vector3().fromBufferAttribute(positions, vertex).project(camera);
        cursor.set(projected.x, projected.y);
        ray.setFromCamera(cursor, camera);
        if (ray.intersectObject(organism, true)[0]?.object !== mesh) continue;
        selected = index;
        break;
      }
      if (selected !== -1) break;
    }
    expect(selected).toBeGreaterThan(-1);
    behavior.disturb(cursor, camera);
    behavior.update(0.04);
    behavior.update(0.04);
    for (const [index, mesh] of meshes.entries()) {
      const positions = Array.from(mesh.geometry.getAttribute("position").array);
      if (index === selected) {
        expect(positions).not.toEqual(before[index]);
        expect(positions.slice(0, 39)).toEqual(before[index]!.slice(0, 39));
      } else {
        expect(positions).toEqual(before[index]);
      }
    }
    expect(organism.position.lengthSq()).toBe(0);
    expect(organism.scale.toArray()).toEqual([1, 1, 1]);
    for (let frame = 0; frame < 180; frame++) behavior.update(1 / 60);
    expect(behavior.reacting).toBe(false);
    expect(Array.from(meshes[selected]!.geometry.getAttribute("position").array)).toEqual(before[selected]);
    for (const mesh of meshes) {
      mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach(material => material.dispose());
    }
  });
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
  }, 25000);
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
