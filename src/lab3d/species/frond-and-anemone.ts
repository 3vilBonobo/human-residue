import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv, vec3 } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { attachMesh, jointAt, point as v, sampleCurve, surface, taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const tau = Math.PI * 2;
const fuzz = mx_noise_float(positionLocal.mul(74));

export function mountEdiacaranFrond(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.20, -0.31, 0.06);
  const quilt = new THREE.MeshSSSNodeMaterial({ roughness: 0.83, side: THREE.DoubleSide, specularIntensity: 0.19 });
  const ribs = uv().x.mul(tau * (19 + growth.parts)).cos().mul(0.5).add(0.5);
  const growthLines = mx_noise_float(positionLocal.mul(vec3(16, 29, 32)));
  quilt.colorNode = mix(color(growth.motif === "inverted" ? 0x515e3a : 0x583241), color(growth.motif === "conjoined" ? 0xd1a981 : 0xae7862),
    smoothstep(0.04, 0.89, ribs.mul(0.30).add(uv().y.mul(tau).sin().mul(0.27)).add(growthLines.mul(0.34)).add(fuzz.mul(0.23)).add(0.23)));
  quilt.normalNode = bumpMap(ribs.mul(0.49).add(fuzz.mul(0.21)), float(0.016));
  quilt.thicknessColorNode = color(0xd38f61).mul(0.36);
  const stemSkin = new THREE.MeshStandardMaterial({ color: 0x744e5b, roughness: 0.76 });
  const height = 0.82 + growth.reach * 0.41;
  const holdfast = attachMesh(body, new THREE.SphereGeometry(1, 38, 22), stemSkin);
  holdfast.position.y = -1.73 * height;
  holdfast.scale.set(0.44, 0.16, 0.39);
  const axes = form === 2 ? [
    [v(0, -1.67), v(-0.49, -0.78, 0.02), v(-0.93, 0.47, 0.16), v(-1.28, 1.15, 0.23)],
    [v(0, -1.67), v(0.13, -0.59, 0.14), v(0.34, 0.63, 0.23), v(0.72, 1.66, 0.28)],
    [v(0, -1.67), v(0.40, -0.73, -0.28), v(0.83, 0.31, -0.37), v(1.17, 0.91, -0.42)],
  ] : [[v(0, -1.67), v(form === 1 ? -0.42 : -0.09, -0.56),
    v(form === 1 ? 0.1 : 0.08, 0.48, 0.11), v(form === 1 ? 0.76 : 0.19, 1.63, 0.2)]];
  const parts: THREE.Mesh[] = [];
  const branches: { joint: THREE.Group; anchor: THREE.Vector3; restYaw: number; phase: number; size: number }[] = [];
  for (const [j, points] of axes.entries()) {
    const spine = new THREE.CatmullRomCurve3(points.map(p => p.multiply(v(1, height, 1))));
    attachMesh(body, taperedTube(sampleCurve(23, t => spine.getPoint(t)), 0.083, 0.09, 58, 12), stemSkin);
    const rows = form === 2 ? Math.ceil(growth.parts * 0.68) + 4 : growth.parts + 7;
    for (let i = 0; i < rows; i++) {
      const t = 0.20 + i / rows * 0.77;
      const cross = i % 2 ? -1 : 1;
      const root = spine.getPoint(t);
      const yaw = form === 1 ? t * tau * 0.77 : (rng() - 0.5) * 0.28 + j * 0.42;
      const size = (0.25 + 0.69 * (1 - t) ** 0.68) * (0.67 + growth.width * 0.68) * (form === 2 ? 0.73 : 1);
      const joint = jointAt(body, root);
      const bits: THREE.BufferGeometry[] = [];
      function bud(start: THREE.Vector3, angle: number, length: number, width: number, depth: number) {
        const along = v(Math.cos(angle), Math.sin(angle));
        const sideways = v(-along.y, along.x);
        const center = (u: number) => start.clone().addScaledVector(along, length * u)
          .addScaledVector(sideways, length * 0.17 * u * u).add(v(0, 0, u * u * length * 0.24));
        bits.push(surface(depth ? 16 : 9, depth ? 15 : 10, (u, w) => {
          const a = w * tau;
          const seam = 1 + 0.15 * Math.sin(u * 18 + w * 4);
          const profile = Math.sin(Math.PI * u) ** 0.59;
          return center(u).addScaledVector(sideways, Math.cos(a) * width * profile * seam)
            .add(v(0, 0, Math.sin(a) * width * profile * (0.43 + growth.density * 0.39)));
        }));
        if (depth > 0) {
          const n = depth === 2 ? 5 : 3;
          for (let k = 0; k < n; k++) {
            const s = 0.25 + 0.59 * k / n;
            bud(center(s), angle + (k % 2 ? -0.67 : 0.66), length * (0.48 - 0.24 * s), width * 0.52, depth - 1);
          }
        }
      }
      bud(v(0, 0), cross === 1 ? 0.34 : Math.PI - 0.34, size, size * (growth.compact ? 0.26 : 0.20), 2);
      parts.push(attachMesh(joint, mergeGeometries(bits), quilt));
      bits.forEach(bit => bit.dispose());
      branches.push({ joint, anchor: root.clone(), restYaw: yaw, phase: t * 5 + j * 0.79, size });
    }
  }
  body.updateMatrixWorld(true);
  for (const branch of branches) body.localToWorld(branch.anchor);
  const animate: Specimen["animate"] = ({ time, contact }) => {
    for (const branch of branches) {
      const current = Math.sin(time * growth.cadence * 0.82 - branch.phase) * 0.095;
      const flex = contact ? contact.strength * Math.exp(-branch.anchor.distanceToSquared(contact.point) / 0.39) : 0;
      branch.joint.rotation.set(current * 1.2 + flex * 0.23, branch.restYaw + current + flex * 0.56,
        current * branch.size * 0.35 - flex * 0.15);
    }
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Quilted feather", "Spiral frond", "Three-axis thicket"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${branches.length} quilted branches`, animate });
}

export function mountFlytrapAnemone(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.26, -0.37, -0.06);
  const skin = new THREE.MeshSSSNodeMaterial({ roughness: 0.49, clearcoat: 0.15, side: THREE.DoubleSide, specularIntensity: 0.35 });
  const waves = uv().y.mul(tau * 12).cos().mul(0.5).add(0.5);
  const texture = mx_noise_float(positionLocal.mul(vec3(35, 18, 30))).add(fuzz.mul(0.31));
  skin.colorNode = mix(color(growth.motif === "inverted" ? 0x824538 : 0x432139), color(0xbf6d72),
    smoothstep(0.07, 0.89, uv().x.mul(0.59).add(waves.mul(0.24)).add(texture.mul(0.37))));
  skin.normalNode = bumpMap(waves.mul(0.40).add(texture.mul(0.44)), float(0.022));
  skin.thicknessColorNode = color(0xac554f).mul(0.62);
  const feelers = new THREE.MeshSSSNodeMaterial({ roughness: 0.48, clearcoat: 0.20, side: THREE.DoubleSide });
  feelers.colorNode = mix(color(0x86445c), color(growth.motif === "conjoined" ? 0xc3bb99 : 0xd89978),
    smoothstep(0.12, 0.97, uv().x.add(fuzz.mul(0.10))));
  feelers.thicknessColorNode = color(0xe8a062).mul(0.53);
  const mouth = new THREE.MeshStandardMaterial({ color: 0x522036, roughness: 0.65 });
  const cols = form === 2 ? [v(-0.80, 0.12, 0.15), v(0.76, 0.41, -0.13)] : [v(0, 0.31)];
  const base = v(0, -1.59);
  const anchor = attachMesh(body, new THREE.SphereGeometry(1, 32, 24), skin);
  anchor.position.copy(base);
  anchor.scale.set(0.43, 0.24, 0.41);
  const parts: THREE.Mesh[] = [];
  const hitLobes: number[] = [];
  const lobes: { joint: THREE.Group; polyp: number; rest: number;
    tendrils: { root: THREE.Group; tip: THREE.Group }[] }[] = [];
  const width = (0.81 + growth.width * 0.42) * (growth.compact ? 0.80 : 1);
  for (const [polyp, center] of cols.entries()) {
    center.y += growth.reach * 0.36;
    const mid = center.clone().lerp(base, 0.57).add(v(polyp ? -0.24 : 0.19, 0.05, 0.12));
    attachMesh(body, taperedTube([base, mid, center], 0.29, 0.58, 49, 18), skin);
    const baseDisk = attachMesh(body, new THREE.SphereGeometry(1, 28, 17), mouth);
    baseDisk.position.copy(center);
    baseDisk.scale.set(width * 0.35, 0.078, width * 0.38);
    const lobeCount = form === 1 ? 3 : 2;
    for (let i = 0; i < lobeCount; i++) {
      const frame = jointAt(body, center);
      frame.rotation.y = -i / lobeCount * tau + (polyp ? 0.54 : -0.41);
      const joint = jointAt(frame, v(0, 0));
      const scale = width * (cols.length > 1 ? 0.75 : 1) * (0.88 + rng() * 0.19);
      const arc = Math.PI / lobeCount;
      function leaf(u: number, w: number) {
        const a = (2 * w - 1) * arc * (0.69 + u * 0.31);
        const radial = scale * (0.13 + u * (0.95 - 0.26 * Math.abs(2 * w - 1) ** 2));
        const rise = u ** 1.8 * (0.35 + (form === 1 ? (i === 0 ? 0.79 : 0.40) : 0.11) * Math.sin(w * Math.PI));
        return v(Math.cos(a) * radial, rise + Math.sin(w * 24 + i) * 0.030 * u * u, Math.sin(a) * radial);
      }
      parts.push(attachMesh(joint, surface(49, 54, leaf), skin));
      hitLobes.push(lobes.length);
      const tendrils = [];
      const plan = 9 + growth.parts;
      for (let j = 0; j < plan; j++) {
        const t = (j + 0.4) / plan;
        const root = leaf(0.86 + (j % 2) * 0.13, t);
        const finger = jointAt(joint, root);
        const spread = 0.10 + 0.15 * Math.sin(t * Math.PI) + rng() * 0.15;
        const elbow = v(spread * 0.68, 0.30, (t - 0.5) * 0.17);
        const radius = 0.022 + rng() * 0.011;
        parts.push(attachMesh(finger, taperedTube([v(0, 0), v(spread * 0.36, 0.15, (t - 0.5) * 0.10), elbow],
          radius, 0.52, 19), feelers));
        const tip = jointAt(finger, elbow);
        parts.push(attachMesh(tip, taperedTube([v(0, 0), v(-spread * 0.05, 0.052, (t - 0.5) * 0.035),
          v(-spread * 0.32, 0.11, (t - 0.5) * 0.070)], radius * 0.56, 0.14, 12), feelers));
        hitLobes.push(lobes.length, lobes.length);
        tendrils.push({ root: finger, tip });
      }
      lobes.push({ joint, polyp, tendrils, rest: form === 1 ? 0.24 : 0.07 });
    }
  }
  const animate: Specimen["animate"] = ({ time, contact }) => {
    const hit = contact ? lobes[hitLobes[contact.part]!] : undefined;
    const phase = time * growth.cadence * 1.30;
    for (const [i, lobe] of lobes.entries()) {
      const closure = hit?.polyp === lobe.polyp ? contact!.strength * (hit === lobe ? 1.23 : 0.51) : 0;
      lobe.joint.rotation.z = lobe.rest + Math.sin(phase * 0.52 + i * 0.64) * 0.092 + closure;
      for (const [j, { root, tip }] of lobe.tendrils.entries()) {
        const wave = phase - j * 0.36 + i * 0.63;
        root.rotation.z = Math.sin(wave) * 0.20 + closure * 0.50;
        root.rotation.x = Math.cos(phase - j * 0.27) * 0.16;
        tip.rotation.z = Math.sin(wave - 0.58) * 0.31 + closure * 0.29;
      }
    }
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Two-lobed flytrap", "Three-lobed crown", "Twin fused mouths"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${lobes.length} folding lobes`, animate });
}
