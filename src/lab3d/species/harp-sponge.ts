import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv, vec3 } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { taperedTube } from "./organic-mesh";
import { mountSpecimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

export function mountHarpSponge(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const body = new THREE.Group();
  body.rotation.set(0.10, -0.25, 0.06);
  const carbonate = new THREE.MeshStandardNodeMaterial({ roughness: 0.76 });
  const pores = mx_noise_float(positionLocal.mul(103));
  carbonate.normalNode = bumpMap(pores, float(0.011));
  carbonate.colorNode = mix(color(0x513646), color(0xddcfab),
    smoothstep(0.05, 0.72, uv().x.add(mx_noise_float(positionLocal.mul(13)).mul(0.22))));
  const silk = new THREE.MeshStandardMaterial({ color: 0x916d6b, roughness: 0.73 });
  const spicule = new THREE.MeshStandardMaterial({ color: 0xcbb291, roughness: 0.68 });
  const capsule = new THREE.MeshPhysicalNodeMaterial({
    transmission: 0.72, roughness: 0.25, thickness: 0.15,
    attenuationColor: 0xe9a07b, attenuationDistance: 0.69, ior: 1.17,
    iridescence: 0.24, clearcoat: 0.12, depthWrite: false,
  });
  capsule.colorNode = mix(color(0x98717e), color(0xeed4b4), smoothstep(0.07, 0.76, uv().y.add(pores.mul(0.24))));
  capsule.normalNode = bumpMap(mx_noise_float(positionLocal.mul(vec3(50, 20, 50))), float(0.007));
  const seed = new THREE.MeshStandardMaterial({ color: 0xad6d53, roughness: 0.7 });
  const bulbShape = new THREE.SphereGeometry(1, 25, 17);
  const bulbPosition = bulbShape.getAttribute("position");
  for (let i = 0; i < bulbPosition.count; i++) {
    const h = bulbPosition.getY(i);
    const a = Math.atan2(bulbPosition.getZ(i), bulbPosition.getX(i));
    const lobes = 1 + (0.10 * Math.cos(a * 5 + h * 2) + 0.045 * Math.sin(h * 9)) * (1 - h * h);
    bulbPosition.setXYZ(i, bulbPosition.getX(i) * lobes, h + 0.16 * (1 - h * h), bulbPosition.getZ(i) * lobes);
  }
  bulbShape.computeVertexNormals();

  const directions = growth.axis === "straight" ? [-0.18] : growth.axis === "curved"
    ? [-0.20, Math.PI + 0.13] : [-0.16, 1.30, 2.88, 4.12];
  const anatomy = directions.length === 1 ? "Single fan" : directions.length === 2 ? "Double-sided lyre" : "Asymmetric cage";
  const threads: { joint: THREE.Group; worldRoot: THREE.Vector3; phase: number; direction: number }[] = [];
  const parts: THREE.Mesh[] = [];
  let stalks = 0;
  const base = -1.6;
  for (let i = 0; i < 9; i++) {
    const angle = i * Math.PI * 2 / 9;
    const reach = 0.47 + rng() * 0.32;
    const end = v(Math.cos(angle) * reach, base - 0.17 - rng() * 0.12, Math.sin(angle) * reach * 0.67);
    body.add(new THREE.Mesh(taperedTube([v(0, base + 0.15), end.clone().multiply(v(0.51, 1, 0.51)), end],
      0.055, 0.05, 20), carbonate));
  }
  for (const [j, angle] of directions.entries()) {
    const outward = v(Math.cos(angle), 0, Math.sin(angle));
    const across = v(-outward.z, 0, outward.x);
    const extent = (1.36 + growth.width * 0.96 + growth.reach * 0.56) * (j ? 0.76 + rng() * 0.23 : 1);
    const arch = (u: number) => outward.clone().multiplyScalar(u * extent)
      .addScaledVector(across, Math.sin(u * Math.PI * 1.2) * (0.07 + 0.11 * j))
      .add(v(0, base + u * u * 0.19));
    body.add(new THREE.Mesh(taperedTube(Array.from({ length: 10 }, (_, i) => arch(i / 9)), 0.096, 0.13, 52, 12), carbonate));
    const count = directions.length === 4 ? Math.max(4, Math.round(growth.parts * 0.59)) : growth.parts;
    let previous: ((u: number) => THREE.Vector3) | undefined;
    for (let i = 0; i < count; i++) {
      const t = 0.12 + 0.86 * i / (count - 1);
      const top = 0.59 + (1.8 + growth.reach * 0.88) * (growth.motif === "inverted" ? 1 - t * 0.67 : t ** 0.81)
        + rng() * 0.30 + (j % 2 ? -0.17 : 0);
      const root = arch(t);
      const sway = (rng() - 0.5) * 0.32 + (growth.motif === "conjoined" ? (i % 2 ? 0.21 : -0.16) : 0);
      const stalk = (u: number) => root.clone()
        .addScaledVector(outward, (0.13 + sway) * u ** 1.7)
        .addScaledVector(across, Math.sin(u * 3.15 + i) * 0.085 * u)
        .add(v(0, top * u));
      const shaft = new THREE.Mesh(taperedTube(Array.from({ length: 7 }, (_, k) => stalk(k / 6)),
        0.036 + (1 - t) * 0.011, 0.18, 30, 10), carbonate);
      body.add(shaft);
      parts.push(shaft);
      stalks++;
      const tip = stalk(1);
      const size = 0.066 + rng() * 0.041 + t * 0.015;
      const bulb = new THREE.Mesh(bulbShape, capsule);
      bulb.position.copy(tip);
      bulb.scale.set(size * 0.83, size * 1.52, size * 0.79);
      const interior = new THREE.Mesh(bulbShape, seed);
      interior.position.copy(tip);
      interior.scale.set(size * 0.41, size * 0.87, size * 0.40);
      body.add(bulb, interior);
      parts.push(bulb);

      const threadCount = growth.compact ? 14 : 8 + Math.round(growth.density * 4);
      const bands = Array.from({ length: 4 }, (_, band) => ({
        root: stalk(0.19 + (band + 0.5) * 0.74 / 4),
        filaments: [] as THREE.BufferGeometry[],
        thorns: [] as THREE.BufferGeometry[],
      }));
      for (let k = 0; k < threadCount; k++) {
        const u = 0.19 + k / threadCount * 0.74;
        const start = stalk(u);
        const band = bands[Math.floor(k / threadCount * bands.length)]!;
        const offset = start.clone().sub(band.root);
        const neighbor = previous?.(Math.min(0.97, u * (1.01 + t * 0.15)));
        const span = (neighbor ? neighbor.sub(start) : outward.clone().multiplyScalar(-0.15))
          .multiplyScalar(0.77);
        span.y -= 0.044;
        for (const s of [-1, 1]) {
          const end = span.clone().addScaledVector(across, s * (0.038 + rng() * 0.072));
          const mid = end.clone().multiplyScalar(0.52).add(v(0, -0.044 - rng() * 0.038));
          band.filaments.push(taperedTube([v(0, 0), mid, end], 0.0048, 0.15, 10, 5)
            .translate(offset.x, offset.y, offset.z));
          if (k % 3 === 0) {
            const thorn = mid.clone().addScaledVector(across, s * 0.071).add(v(0, -0.051));
            band.thorns.push(taperedTube([mid, mid.clone().lerp(thorn, 0.47).add(v(0, -0.013)), thorn],
              0.004, 0.09, 6, 5).translate(offset.x, offset.y, offset.z));
          }
        }
      }
      for (const [k, band] of bands.entries()) {
        const joint = new THREE.Group();
        joint.position.copy(band.root);
        body.add(joint);
        for (const [geometries, material] of [[band.filaments, silk], [band.thorns, spicule]] as const) {
          if (!geometries.length) continue;
          const tissue = new THREE.Mesh(mergeGeometries(geometries), material);
          joint.add(tissue);
          if (material === silk) parts.push(tissue);
          for (const geometry of geometries) geometry.dispose();
        }
        threads.push({ joint, worldRoot: band.root.clone(), phase: i * 0.59 + k * 0.52, direction: j % 2 ? -1 : 1 });
      }
      previous = stalk;
    }
  }
  body.updateMatrixWorld(true);
  for (const thread of threads) body.localToWorld(thread.worldRoot);
  return mountSpecimen(target, {
    body, parts, anatomy, readout: `${anatomy} · ${stalks} upright stalks`,
    animate({ time, contact }) {
      for (const { joint, worldRoot, phase, direction } of threads) {
        const nearby = contact ? contact.strength * Math.exp(-worldRoot.distanceToSquared(contact.point) / 0.19) : 0;
        joint.rotation.x = Math.sin(time * growth.cadence * 0.71 - phase) * 0.034 + direction * nearby * 1.1;
        joint.rotation.z = Math.sin(time * growth.cadence * 0.43 + phase) * 0.023 + nearby * 0.77;
      }
    },
  });
}
