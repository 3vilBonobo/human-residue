import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const tau = Math.PI * 2;
const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
type Joint = { pivot: THREE.Group; segment: number; forkOpening: number };
type Arm = { mount: THREE.Group; joints: Joint[]; angle: number; disc: number };

export function mountBrittleStar(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const body = new THREE.Group();
  body.rotation.set(0.75, -0.22, -0.17);
  const walker = new THREE.Group();
  body.add(walker);
  const plated = new THREE.MeshStandardNodeMaterial({ roughness: 0.67, metalness: 0.04 });
  const grain = mx_noise_float(positionLocal.mul(98));
  const mineral = mx_noise_float(positionLocal.mul(18)).add(grain.mul(0.25));
  const accent = growth.motif === "inverted" ? 0x869b69 : 0xdfa671;
  plated.colorNode = mix(color(0x653437), color(accent),
    smoothstep(-0.18, 0.59, mineral.add(uv().y.mul(0.21))));
  plated.normalNode = bumpMap(grain, float(0.016));
  const seam = new THREE.MeshStandardMaterial({ color: 0x693241, roughness: 0.74 });
  const pore = new THREE.MeshStandardMaterial({ color: 0x291e34, roughness: 0.49 });
  const ball = new THREE.SphereGeometry(1, 24, 16);
  const ridge = new THREE.SphereGeometry(1, 12, 9);
  ridge.scale(0.77, 0.56, 1.15);
  const spines: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const z = i * 0.45 - 0.50;
      const spine = taperedTube([v(side * 0.43, 0.06, z), v(side * 0.89, 0.18, z + 0.33),
        v(side * (1.25 - i * 0.12), 0.13, z + 0.62)], 0.12 - 0.02 * i, 0.09, 8, 6);
      spines.push(spine);
    }
  }
  const plateShape = mergeGeometries([ridge, ...spines]);
  for (const geometry of [ridge, ...spines]) geometry.dispose();

  const twin = growth.axis === "forked" || growth.motif === "conjoined";
  const fork = growth.axis !== "straight" || growth.motif === "inverted";
  const centers = twin ? [v(-0.61, 0, -0.24), v(0.56, 0.04, 0.45)] : [v(0, 0)];
  const armCount = Math.round(4 + growth.parts * 0.21);
  const arms: Arm[] = [];
  const parts: THREE.Mesh[] = [];
  const sites: { arm: number; segment: number }[] = [];
  const bridges: THREE.Vector3[] = [];
  for (const [disc, center] of centers.entries()) {
    const discRadius = (0.32 + growth.width * 0.16) * (twin ? 0.79 : 1);
    const disk = new THREE.Mesh(ball, seam);
    disk.position.copy(center);
    disk.scale.set(discRadius, discRadius * 0.34, discRadius);
    walker.add(disk);
    for (let ring = 1; ring <= 3; ring++) {
      for (let k = 0; k < ring * 7; k++) {
        const angle = k / (ring * 7) * tau + ring * 0.48;
        const rad = discRadius * ring * 0.27;
        const tile = new THREE.Mesh(ball, ring === 1 && k % 2 ? pore : plated);
        tile.position.copy(center).add(v(rad * Math.cos(angle), discRadius * (0.34 - 0.045 * ring), rad * Math.sin(angle)));
        const size = discRadius * (0.11 + rng() * 0.035);
        tile.scale.set(size, size * 0.63, size * 1.3);
        tile.rotation.y = -angle;
        walker.add(tile);
      }
    }
    if (twin) bridges.push(center.clone().lerp(centers[1 - disc]!, 0.24));
    const spokes = twin ? Math.max(4, armCount - 2) : armCount;
    for (let armIndex = 0; armIndex < spokes; armIndex++) {
      const span = twin ? Math.PI * 1.44 : tau;
      const angle = span * armIndex / (twin ? spokes - 1 : spokes) + (twin ? disc * Math.PI + 0.87 : -0.10)
        + (rng() - 0.5) * 0.14;
      const mount = new THREE.Group();
      mount.position.copy(center).add(v(Math.sin(angle) * discRadius * 0.87, 0, Math.cos(angle) * discRadius * 0.87));
      mount.rotation.y = angle;
      walker.add(mount);
      const joints: Joint[] = [];
      const length = (1.45 + growth.reach * 1.02) * (twin ? 0.72 : 1) * (0.80 + rng() * 0.28);
      const segments = 13;
      const buildChain = (parent: THREE.Group, size: number, count: number, firstSegment: number, branch?: number) => {
        let next = parent;
        for (let seg = 0; seg < count; seg++) {
          const t = seg / count;
          const pivot = new THREE.Group();
          next.add(pivot);
          const stride = size / count * (1.24 - t * 0.44);
          const radius = (growth.compact ? 0.103 : 0.081) * (branch === undefined ? 1 : 0.48) * (1 - 0.80 * t ** 0.86);
          const plate = new THREE.Mesh(plateShape, plated);
          plate.position.z = stride * 0.48;
          plate.scale.set(radius, radius, stride * 0.54);
          pivot.add(plate);
          const jointTissue = new THREE.Mesh(ball, seam);
          jointTissue.position.z = stride * 0.83;
          jointTissue.scale.set(radius * 0.46, radius * 0.45, stride * 0.60);
          pivot.add(jointTissue);
          joints.push({ pivot, segment: firstSegment + seg, forkOpening: (branch ?? 0) * (seg ? 0.047 : 0.45) });
          sites.push({ arm: arms.length, segment: firstSegment + seg });
          parts.push(plate);
          next = new THREE.Group();
          next.position.z = stride;
          pivot.add(next);
        }
        return next;
      };
      const split = fork && (armIndex + disc) % 2 === 0;
      if (split) {
        const tip = buildChain(mount, length * 0.74, 10, 0);
        buildChain(tip, length * 0.31, 5, 10, -1);
        buildChain(tip, length * 0.38, 6, 10, 1);
      } else {
        buildChain(mount, length, segments, 0);
      }
      arms.push({ mount, joints, angle, disc });
    }
  }
  if (twin) {
    for (const side of [-1, 1]) {
      const center = bridges[0]!.clone().lerp(bridges[1]!, 0.50).add(v(side * 0.18, 0.07, -side * 0.12));
      walker.add(new THREE.Mesh(taperedTube([bridges[0]!, center, bridges[1]!], 0.098, 0.75, 28, 12), plated));
    }
  }

  const animate: Specimen["animate"] = ({ time, contact }) => {
    const cycle = time * growth.cadence * (0.65 + growth.speed * 0.45) * tau / 2.2;
    const touched = contact ? sites[contact.part] : undefined;
    const lead = touched ? (touched.arm + Math.round(arms.length * 0.42)) % arms.length : 0;
    const restHeading = arms[0]!.angle;
    const turn = arms[lead]!.angle - restHeading;
    const redirect = contact ? THREE.MathUtils.smoothstep(contact.age, 0.09, 0.41)
      * (1 - THREE.MathUtils.smoothstep(contact.age, 0.92, 1.44)) : 0;
    const heading = restHeading + Math.atan2(Math.sin(turn), Math.cos(turn)) * redirect;
    const stride = Math.sin(cycle * 0.35) * 0.17 + Math.sin(cycle * 0.70) * 0.035;
    walker.position.set(Math.sin(heading) * stride, 0.024 * Math.sin(cycle * 2.0) ** 2, Math.cos(heading) * stride);
    for (const [i, arm] of arms.entries()) {
      const offset = arm.angle - heading;
      const flank = Math.sin(offset);
      const row = Math.abs(flank) * (0.67 + 0.33 * Math.cos(offset));
      const phase = cycle - arm.disc * 0.63 + flank * 0.39;
      const reach = 0.24 * Math.sin(phase) * row * Math.sign(flank);
      const exact = touched?.arm === i && contact ? contact.strength : 0;
      arm.mount.rotation.y = arm.angle + reach - exact * flank * 0.17;
      for (const joint of arm.joints) {
        const k = joint.segment;
        const u = Math.min(1, k / 13);
        const coordinated = Math.sin(phase - u * 2.1) * row;
        const local = touched ? exact * Math.exp(-((k - touched.segment) ** 2) / 30) : 0;
        joint.pivot.rotation.y = 0.027 * Math.sin(i * 3 + u * 3) + coordinated * (0.073 + u * 0.089)
          + joint.forkOpening + local * (0.21 + u * 0.17);
        joint.pivot.rotation.x = -Math.max(0, Math.sin(phase + u * 3)) * row * 0.036 + local * 0.13;
      }
    }
  };
  animate({ time: 0, silhouette: false });
  const anatomy = twin ? "Conjoined disks" : fork ? "Fork-tailed rower" : "Whip-armed rower";
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${arms.length} primary arms`, animate });
}
