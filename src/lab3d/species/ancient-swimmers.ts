import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { attachMesh, jointAt, point as v, sampleCurve, surface, taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const tau = Math.PI * 2;
const grain = mx_noise_float(positionLocal.mul(86));

function membrane(base: number, rim: number) {
  const skin = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, roughness: 0.41, clearcoat: 0.13, transmission: 0.44,
    thickness: 0.09, attenuationColor: rim, attenuationDistance: 0.68, ior: 1.18, depthWrite: false,
  });
  skin.colorNode = mix(color(base), color(rim), smoothstep(0.06, 0.97, uv().x.add(grain.mul(0.075))));
  skin.normalNode = bumpMap(grain, float(0.006));
  return skin;
}

function fin(samples: (u: number, w: number) => THREE.Vector3, joint: THREE.Group, skin: THREE.Material,
  veins: THREE.Material, count: number) {
  const flap = attachMesh(joint, surface(32, 24, samples), skin);
  const fibers = Array.from({ length: count }, (_, i) =>
    taperedTube(sampleCurve(9, t => samples(0.03 + t * 0.94, (i + 1) / (count + 1))),
      0.008, 0.1, 13, 5));
  attachMesh(joint, mergeGeometries(fibers), veins);
  fibers.forEach(fiber => fiber.dispose());
  return flap;
}

export function mountCambrianSwimmer(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.25, -0.22, 0.13);
  const armor = new THREE.MeshStandardNodeMaterial({ roughness: 0.63 });
  armor.colorNode = mix(color(0x302938), color(growth.motif === "inverted" ? 0x918d57 : 0xb87a59),
    smoothstep(0.03, 0.87, uv().y.mul(tau * 2).cos().mul(0.19).add(mx_noise_float(positionLocal.mul(10)).mul(0.54)).add(0.33)));
  armor.normalNode = bumpMap(grain, float(0.018));
  const skin = membrane(0x5d333b, growth.motif === "conjoined" ? 0xe7a66f : 0xc98b72);
  const rays = new THREE.MeshStandardMaterial({ color: 0xcc8d6a, roughness: 0.63 });
  const socket = new THREE.MeshStandardMaterial({ color: 0x64434d, roughness: 0.62 });
  const pupil = new THREE.MeshPhysicalMaterial({ color: 0x18272a, roughness: 0.20, clearcoat: 0.48 });
  const lens = new THREE.MeshStandardMaterial({ color: 0x92844b, roughness: 0.40, metalness: 0.17 });
  const pearl = new THREE.SphereGeometry(1, 25, 16);
  const parts: THREE.Mesh[] = [];
  const flaps: { joint: THREE.Group; row: number; side: number }[] = [];
  const dorsal: THREE.Group[] = [];
  const count = 7 + Math.round(growth.parts * 0.62);
  const length = 2.26 + growth.reach * 0.90;
  const axial = (t: number) => v(0.88 - t * length, 0.19 - 0.26 * Math.sin(t * Math.PI) + (form === 1 ? 0.27 * t * t : 0));
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const mid = axial(t);
    const girth = 0.39 * (1 - 0.71 * t ** 1.45) * (0.78 + growth.width * 0.55);
    const plate = attachMesh(body, pearl, armor);
    plate.position.copy(mid);
    plate.scale.set(length / count * 0.73, girth * 0.59, girth);
    plate.rotation.z = -0.28 + t * 0.52;
    if (form === 1 && i > 1 && i < count - 2) {
      const joint = jointAt(body, mid.clone().add(v(0, girth * 0.48)));
      const span = 0.39 + 0.45 * Math.sin(t * Math.PI) ** 2;
      fin((u, w) => v((w - 0.48) * 0.23 - u * 0.42, u * span * (0.13 + 0.87 * Math.sin(Math.PI * w)),
        0.12 * u * u * (w - 0.23)), joint, skin, rays, 6);
      dorsal.push(joint);
    }
    for (const side of [-1, 1]) {
      const joint = jointAt(body, mid.clone().add(v(0, -0.035, side * girth * 0.78)));
      const size = (0.26 + Math.sin(t * Math.PI * 0.87) * 0.59) * (0.77 + growth.width * 0.67) * (0.91 + rng() * 0.18);
      parts.push(fin((u, w) => {
        const blade = Math.sin(Math.PI * w) ** 0.78;
        const lobe = form === 2 ? 1 - 0.29 * Math.sin(w * 2 * Math.PI) ** 2 * u ** 3 : 1;
        return v((w - 0.66) * (0.26 + u * 0.38) - u * (form === 1 ? 0.64 : 0.36),
          (form === 1 ? 0.45 : 0.14) * u ** 1.3 * blade - 0.20 * u + Math.sin(17 * w) * u * 0.018,
          side * u * size * (0.48 + 0.52 * blade) * lobe);
      }, joint, skin, rays, 7));
      flaps.push({ joint, row: i, side });
    }
  }
  const head = attachMesh(body, pearl, armor);
  head.position.set(1.02, 0.16, 0);
  head.scale.set(0.39, 0.29, 0.38);
  for (let i = 0; i < 5; i++) {
    const spread = (i - 2) / 2;
    const top = v(1.20 - Math.abs(spread) * 0.19, 0.51 - Math.abs(spread) * 0.12, spread * 0.41);
    attachMesh(body, taperedTube([v(1.02, 0.21, spread * 0.17), v(1.05, 0.41, spread * 0.33), top], 0.047, 0.55, 16), socket);
    const eyeball = attachMesh(body, pearl, lens);
    eyeball.position.copy(top);
    eyeball.scale.set(0.084, 0.078, 0.077);
    const eye = attachMesh(body, pearl, pupil);
    eye.position.copy(top).add(v(0.046, 0.012, 0.045));
    eye.scale.set(0.053, 0.050, 0.048);
  }
  const nozzle: THREE.Group[] = [];
  const tipLength = 0.093 + growth.reach * 0.048;
  let node: THREE.Object3D = body;
  for (let i = 0; i < 9; i++) {
    const joint = jointAt(node, i === 0 ? v(1.23, -0.01, 0.06) : v(tipLength, 0));
    const tip = attachMesh(joint, pearl, socket);
    const radius = 0.080 - i * 0.0043;
    tip.scale.set(tipLength * 0.76, radius, radius * 0.82);
    tip.position.x = tipLength * 0.37;
    parts.push(tip);
    nozzle.push(joint);
    node = joint;
  }
  const jaws = [-1, 1].map(side => {
    const jaw = jointAt(node, v(tipLength * 0.63, 0, side * 0.023));
    attachMesh(jaw, taperedTube([v(0, 0), v(0.13, side * 0.085), v(0.21, side * 0.04)], 0.032, 0.12, 14), armor);
    return jaw;
  });
  const tail = jointAt(body, axial(1));
  const forkRays: THREE.Group[] = [];
  if (form === 2) {
    for (const side of [-1, 1]) {
      const fork = jointAt(tail, v(0, 0, side * 0.048));
      const end = v(-0.74, side * 0.46, side * 0.13);
      attachMesh(fork, taperedTube([v(0, 0), v(-0.34, side * 0.16, side * 0.11), end], 0.078, 0.43, 26), armor);
      const leaf = jointAt(fork, end);
      fin((u, w) => v(-u * (0.46 + 0.19 * Math.sin(Math.PI * w)),
        side * u * (0.26 + 0.30 * w) + (w - 0.5) * 0.24, u * (w - 0.5) * 0.41), leaf, skin, rays, 10);
      forkRays.push(fork);
    }
  }
  const tailCount = form === 2 ? 0 : form === 1 ? 3 : 2;
  for (let i = 0; i < tailCount; i++) {
    const angle = (i - (tailCount - 1) * 0.5) * 0.68;
    const lobe = jointAt(tail, v(0, 0));
    lobe.rotation.x = angle;
    fin((u, w) => v(-u * (0.57 + 0.20 * Math.sin(w * Math.PI)), Math.sin(Math.PI * w) * 0.16 * u,
      (w - 0.5) * 0.54 * u + angle * u * 0.53), lobe, skin, rays, 7);
  }
  const animate: Specimen["animate"] = ({ time, contact }) => {
    const beat = time * growth.cadence * (4.4 + growth.speed * 1.9);
    const hit = contact ? flaps[contact.part] : undefined;
    for (const flap of flaps) {
      const tuck = hit && hit.side === flap.side ? contact!.strength * Math.exp(-((hit.row - flap.row) ** 2) / 1.7) : 0;
      flap.joint.rotation.x = flap.side * (0.33 * Math.sin(beat - flap.row * 0.65) - 0.91 * tuck);
      flap.joint.rotation.y = flap.side * (0.12 * Math.cos(beat - flap.row * 0.65) + 0.18 * tuck);
    }
    dorsal.forEach((gill, i) => { gill.rotation.x = Math.sin(beat - 0.86 * i) * 0.19; });
    const recoil = contact && !hit ? contact.strength : 0;
    for (const [i, joint] of nozzle.entries()) {
      joint.rotation.z = -0.06 + Math.sin(beat * 0.45 - i * 0.45) * 0.092 - recoil * (0.16 + i * 0.014);
      joint.rotation.y = Math.sin(beat * 0.32 - i * 0.32) * 0.025;
    }
    jaws.forEach((jaw, i) => { jaw.rotation.z = (i ? -1 : 1) * recoil * 0.32; });
    tail.rotation.y = Math.sin(beat - count * 0.65) * 0.23;
    forkRays.forEach((fork, i) => { fork.rotation.z = Math.cos(beat - count * 0.65 - i * 0.95) * 0.14; });
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Low flap cruiser", "High gill sail", "Split tail fan"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${count} flap pairs`, animate });
}

export function mountBarreleye(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.12, -0.36, 0.075);
  const scales = new THREE.MeshStandardNodeMaterial({ side: THREE.DoubleSide, roughness: 0.56, metalness: 0.07 });
  const u = uv().x;
  const w = uv().y;
  const stamps = u.mul(tau * (19 + growth.parts)).sin().mul(w.mul(tau * 15).cos()).abs().pow(5);
  scales.colorNode = mix(color(growth.motif === "inverted" ? 0x1e3244 : 0x242a34), color(0x667f80),
    smoothstep(-0.15, 0.68, mx_noise_float(positionLocal.mul(13)).mul(0.47).add(stamps.mul(0.37)).add(w.mul(tau).cos().mul(0.16))));
  scales.normalNode = bumpMap(stamps.mul(0.70).add(grain.mul(0.25)), float(0.0065));
  const soft = membrane(0x303d5e, growth.motif === "conjoined" ? 0xb9858e : 0x789aa9);
  const veins = new THREE.MeshStandardMaterial({ color: 0x8e9da7, roughness: 0.66 });
  const skin = new THREE.MeshPhysicalNodeMaterial({ transmission: 0.96, roughness: 0.15, thickness: 0.18, ior: 1.10,
    clearcoat: 0.33, attenuationColor: 0x9bd5c3, attenuationDistance: 1.35, depthWrite: false });
  skin.colorNode = mix(color(0xc5ddd4), color(0x577a82), smoothstep(0.22, 0.91, mx_noise_float(positionLocal.mul(8))));
  const globes = new THREE.MeshStandardMaterial({ color: 0x727047, roughness: 0.54 });
  const lens = new THREE.MeshPhysicalMaterial({ color: 0x91cf47, roughness: 0.29, clearcoat: 0.56, emissive: 0x34511c, emissiveIntensity: 0.31 });
  const ret = new THREE.MeshStandardMaterial({ color: 0x232e2e, roughness: 0.63 });
  const pearl = new THREE.SphereGeometry(1, 36, 24);
  const parts: THREE.Mesh[] = [];
  const width = 0.77 + growth.width * 0.50;
  const height = form === 1 ? 1.21 : form === 2 ? 0.79 : 0.91;
  const extent = 1.78 + growth.reach * 0.76 + (form === 2 ? 0.31 : 0);
  attachMesh(body, surface(90, 68, (t, a) => {
    const theta = a * tau;
    const y = Math.sin(theta);
    const profile = Math.sin(Math.PI * t) ** 0.61 * (0.83 - 0.41 * t);
    const dorsal = t < 0.24 && y > 0 ? 0.50 : 1;
    return v(1.36 - t * extent, -0.14 + y * profile * 0.64 * height * dorsal,
      Math.cos(theta) * profile * 0.47 * width);
  }), scales);
  const dome = attachMesh(body, pearl, skin);
  dome.position.set(0.92, 0.14, 0);
  dome.scale.set(0.51, 0.39 * height, 0.34 * width);
  parts.push(dome);
  const eyes = [-1, 1].map(side => {
    const eye = jointAt(body, v(0.91 - side * 0.05, 0.045 - side * 0.023, side * (0.15 + width * 0.025)));
    const barrel = attachMesh(eye, pearl, globes);
    barrel.scale.set(0.115, 0.145, 0.10);
    barrel.position.y = 0.10;
    const focus = attachMesh(eye, pearl, lens);
    focus.scale.set(0.103, 0.055, 0.092);
    focus.position.y = 0.196;
    const center = attachMesh(eye, pearl, ret);
    center.position.y = 0.234;
    center.scale.set(0.045, 0.022, 0.042);
    return eye;
  });
  const jaw = jointAt(body, v(1.22, -0.25, 0));
  attachMesh(jaw, taperedTube([v(-0.17, 0, -0.18), v(0.10, -0.044, 0), v(-0.17, 0, 0.18)], 0.031, 0.76, 24), ret);
  const fins = [-1, 1].map(side => {
    const joint = jointAt(body, v(0.47, -0.25, side * width * 0.24));
    const flow = (t: number, w: number) => v(-0.43 * t - w * 0.22, -t * (0.28 + w * 0.14 + (form === 2 ? 0.24 * w * w : 0)),
      side * t * (0.19 + Math.sin(w * Math.PI) * 0.47));
    parts.push(fin(flow, joint, soft, veins, 10));
    return joint;
  });
  const crest = jointAt(body, v(0.13, 0.12 * height, 0));
  parts.push(fin((t, w) => v(-0.80 * w - t * 0.25,
    t * Math.sin(w * Math.PI) ** 0.7 * (form === 1 ? 0.91 : 0.25), t * w * 0.09), crest, soft, veins, 13));
  const tail = jointAt(body, v(1.38 - extent, -0.14, 0));
  const stalk = attachMesh(tail, taperedTube([v(0.11, 0), v(-0.20, 0), v(-0.45, 0.02)], 0.068, 0.37, 22), scales);
  parts.push(stalk);
  const caudal = jointAt(tail, v(-0.38, 0.02));
  for (const side of [-1, 1]) {
    parts.push(fin((t, w) => v(-t * (form === 2 ? 0.36 + 0.51 * Math.sin(Math.PI * w) + 0.41 * w
      : 0.18 + 0.38 * Math.sin(Math.PI * w) + 0.16 * w), side * t * (0.07 + w * (form === 2 ? 0.78 : 0.43)),
      t * Math.sin(w * Math.PI) * side * 0.07), caudal, soft, veins, 11));
  }
  const animate: Specimen["animate"] = ({ time, contact }) => {
    const cycle = time * growth.cadence * (4.5 + growth.speed);
    const hit = contact?.part ?? -1;
    const strength = contact?.strength ?? 0;
    const sweep = Math.sin(cycle) * (0.22 + 0.49 * Math.max(0, Math.sin(cycle * 0.27)) ** 4);
    for (const [i, pivot] of fins.entries()) {
      pivot.rotation.x = (i ? 1 : -1) * (Math.sin(cycle * 1.63 + i * 0.55) * 0.22 + (hit === i + 1 ? strength * 0.94 : 0));
      pivot.rotation.y = Math.cos(cycle * 1.63 + i * 0.55) * 0.14;
    }
    for (const [i, eye] of eyes.entries()) {
      const glance = 0.29 + 0.26 * Math.sin(cycle * 0.19 + i * 0.21);
      eye.rotation.z = -(glance + (hit === 0 ? strength * 0.70 : 0));
      eye.rotation.x = Math.cos(cycle * 0.17 + i * 0.45) * 0.14;
    }
    jaw.rotation.z = hit === 0 ? strength * 0.14 : 0;
    crest.rotation.x = Math.sin(cycle * 0.84) * 0.055 - (hit === 3 ? strength * 0.57 : 0);
    tail.rotation.y = sweep + (hit >= 4 ? strength * 0.79 : 0);
    caudal.rotation.y = Math.sin(cycle - 0.95) * 0.26 - (hit >= 4 ? strength * 0.34 : 0);
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Narrow fin scout", "High crest fish", "Long-forked fish"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: anatomy, animate });
}
