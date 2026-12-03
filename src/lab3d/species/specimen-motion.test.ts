import { expect, it, vi } from "vitest";
import * as THREE from "three/webgpu";
import { speciesCatalog, speciesKinds } from "./catalog";
import { growthFromTrace, referenceTrace, type StudyKind } from "./growth";
import type { Specimen } from "./specimen-stage";

const mount = vi.hoisted(() => ({ specimen: undefined as Specimen | undefined }));
vi.mock("./specimen-stage", () => ({
  mountSpecimen: (_target: unknown, specimen: Specimen) => {
    mount.specimen = specimen;
    return {};
  },
}));

const bespokeRenderers: StudyKind[] = ["deepwater", "comb-jelly", "siphonophore", "anomalia"];

function anatomicalPose(body: THREE.Group) {
  body.updateMatrixWorld(true);
  const pose: number[] = [];
  body.traverse(part => {
    if (!(part instanceof THREE.Mesh)) return;
    pose.push(...part.matrixWorld.elements);
    if (part instanceof THREE.InstancedMesh) {
      const instance = new THREE.Matrix4();
      for (const index of [0, Math.floor(part.count / 2), part.count - 1]) {
        part.getMatrixAt(index, instance);
        pose.push(...instance.elements);
      }
    }
    const position = part.geometry.getAttribute("position");
    for (const index of [0, Math.floor(position.count / 2), position.count - 1]) {
      pose.push(position.getX(index), position.getY(index), position.getZ(index));
    }
  });
  return pose;
}

it.each(speciesKinds.filter(kind => !bespokeRenderers.includes(kind)))("%s moves anatomical parts at rest", async kind => {
  const create = await speciesCatalog[kind].load();
  mount.specimen = undefined;
  create({ canvas: { dataset: {} } as HTMLCanvasElement, growth: growthFromTrace(referenceTrace, 417), report: () => {} });
  const specimen = mount.specimen as Specimen | undefined;
  expect(specimen).toBeDefined();
  if (!specimen) return;
  const body = specimen.body;
  const pose = anatomicalPose(body);
  const root = [...body.matrixWorld.elements];
  specimen.animate({ time: 1.37, silhouette: false });
  const later = anatomicalPose(body);
  expect(later.some((value, i) => Math.abs(value - pose[i]!) > .0001)).toBe(true);
  expect(body.matrixWorld.elements).toEqual(root);
});
