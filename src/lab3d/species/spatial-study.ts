import * as THREE from "three/webgpu";
import { spatialLineages, type SpatialFamily } from "../../engine/lineages";
import { genomeFromTrace } from "../../engine/traces";
import { createLivingOrganism } from "../../public/living";
import { growthFromTrace, referenceTrace } from "./growth";
import { mountSpecimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

export function mountSpatialFamily(target: StudyTarget, family: SpatialFamily) {
  const trace = target.trace ?? referenceTrace;
  const growth = target.growth ?? growthFromTrace(trace, 921);
  const genome = genomeFromTrace(trace, growth.seed, "3d");
  genome.family = family;
  genome.morphology = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  genome.chambers = growth.parts;
  const [anatomy, form, response] = spatialLineages[family];
  const body = createLivingOrganism(genome);
  const parts = body.children.filter((part): part is THREE.Mesh => part instanceof THREE.Mesh);
  const surfaces = parts.map(part => {
    const positions = part.geometry.getAttribute("position") as THREE.BufferAttribute;
    positions.setUsage(THREE.DynamicDrawUsage);
    return { part, positions, rest: Float32Array.from(positions.array) };
  });
  let restingTime = -1;
  let hadContact = false;

  return mountSpecimen(target, {
    body,
    parts,
    anatomy,
    readout: anatomy[0]!.toUpperCase() + anatomy.slice(1) + ".",
    animate({ time, contact, silhouette }) {
      if (time === restingTime && !contact && !hadContact) return;
      restingTime = time;
      hadContact = !!contact;
      const t = time * growth.cadence;
      const strength = silhouette ? 0 : Math.min(.09, genome.motionAmplitude ?? .05);
      const touch = contact ? body.worldToLocal(contact.point.clone()) : undefined;
      for (const [index, surface] of surfaces.entries()) {
        const { positions, rest, part } = surface;
        part.rotation.y = contact?.part === index && response === "spin" ? contact.strength * .31 : 0;
        for (let i = 0; i < positions.count; i++) {
          const offset = i * 3;
          let x = rest[offset]!, y = rest[offset + 1]!, z = rest[offset + 2]!;
          const wave = Math.sin(t * 2.4 - y * (form === "chain" ? 6.2 : 3.8));
          if (form === "fin" || form === "fan") {
            z += strength * Math.min(1, Math.hypot(x, z)) * wave;
          } else if (form === "coil") {
            const twist = strength * wave;
            [x, z] = [x * Math.cos(twist) - z * Math.sin(twist), x * Math.sin(twist) + z * Math.cos(twist)];
          } else {
            const pulse = strength * wave * (form === "valve" || form === "cage" || form === "walker" ? .22 : 1);
            x *= 1 + pulse;
            z *= 1 + pulse;
            y = form === "chain" ? y + pulse * .65 : y * (1 - pulse * .54);
          }
          if (contact?.part === index && touch) {
            const dx = x - touch.x, dy = y - touch.y, dz = z - touch.z;
            const falloff = Math.max(0, 1 - Math.hypot(dx, dy, dz) / .95);
            const outward = response === "flare" || response === "strike" || response === "scatter";
            const flex = contact.strength * falloff ** 2 * (outward ? .66 : -.57);
            x *= 1 + flex;
            z *= 1 + flex;
            y *= 1 + flex * .64;
            if (response === "coil" || response === "fold") z += flex * dy;
          }
          positions.setXYZ(i, x, y, z);
        }
        positions.needsUpdate = true;
      }
    },
  });
}
