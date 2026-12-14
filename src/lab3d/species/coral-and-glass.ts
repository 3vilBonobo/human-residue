import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { attachMesh, jointAt, point as v, sampleCurve, surface, taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const tau = Math.PI * 2;
const up = v(0, 1);
const fine = mx_noise_float(positionLocal.mul(103));

export function mountOctocoral(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.13, -0.22, -0.04);
  const chalk = new THREE.MeshStandardNodeMaterial({ roughness: 0.83, metalness: 0 });
  const stipple = mx_noise_float(positionLocal.mul(23));
  chalk.colorNode = mix(color(growth.motif === "inverted" ? 0x4c4461 : 0x9b433a), color(0xe4c49a),
    smoothstep(0.13, 0.84, uv().x.mul(0.65).add(stipple.mul(0.38)).add(fine.mul(0.16))));
  chalk.normalNode = bumpMap(stipple.mul(0.59).add(fine.mul(0.39)), float(0.028));
  const polypSkin = new THREE.MeshSSSNodeMaterial({ roughness: 0.49, side: THREE.DoubleSide, clearcoat: 0.12 });
  polypSkin.colorNode = mix(color(growth.motif === "inverted" ? 0x718ab3 : 0xc76c81), color(0xf4dbc4),
    smoothstep(0.11, 0.83, uv().x.add(fine.mul(0.24))));
  polypSkin.normalNode = bumpMap(fine, float(0.01));
  polypSkin.thicknessColorNode = color(0xd67f76).mul(0.51);
  const hollow = new THREE.MeshStandardMaterial({ color: 0x693b51, roughness: 0.69, side: THREE.DoubleSide });
  const cupGeo = surface(20, 28, (t, w) => {
    const a = w * tau;
    const ridge = 1 + (0.13 + t * 0.08) * Math.cos(a * 8 + t * 0.52);
    const r = (0.031 + t * t * 0.066) * ridge;
    return v(Math.cos(a) * r, t * 0.16, Math.sin(a) * r);
  });
  const mouthGeo = new THREE.SphereGeometry(1, 16, 11);
  const tentacles: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * tau;
    const radial = (r: number, y: number, offset = 0) => v(Math.cos(a + offset) * r, y, Math.sin(a + offset) * r);
    tentacles.push(taperedTube([radial(0.032, 0), radial(0.078, 0.072, 0.16), radial(0.145, 0.14, 0.25),
      radial(0.182, 0.15, 0.43)], 0.019, 0.07, 15, 6));
    for (let j = 0; j < 4; j++) {
      const r = 0.079 + j * 0.021;
      const center = radial(r, 0.071 + j * 0.016, 0.16 + j * 0.03);
      for (const sign of [-1, 1]) {
        const tip = radial(r + 0.020, center.y + 0.018, 0.16 + j * 0.03 + sign * 0.24);
        tentacles.push(taperedTube([center, center.clone().lerp(tip, 0.49).add(v(0, 0.01)), tip], 0.0044, 0.12, 6, 5));
      }
    }
  }
  const crownGeo = mergeGeometries(tentacles);
  tentacles.forEach(geo => geo.dispose());
  const base = v(0, -1.58);
  const roots: THREE.BufferGeometry[] = [];
  const branches: { curve: THREE.CatmullRomCurve3; count: number }[] = [];
  const trunk = new THREE.CatmullRomCurve3(form === 2 ? [
    base, v(-0.37, -0.97, -0.17), v(-0.52, -0.30, 0.06), v(-0.34, 0.41, 0.25),
    v(0.28, 0.90, 0.28), v(0.81, 0.73, 0.13), v(0.85, 0.17, -0.13),
    v(0.49, -0.11, -0.22), v(0.24, 0.12, -0.15),
  ] : [base, v(-0.15, -0.76, 0.02), v(0.16, 0.17, 0.06), v(0.37, 1.59, 0.17)]);
  const width = 0.76 + growth.width * 0.68;
  const height = 0.83 + growth.reach * 0.46;
  const branchCount = 5 + Math.round(growth.parts * 0.39);
  const scaled = (p: THREE.Vector3) => p.multiply(v(width, height, 1));
  roots.push(taperedTube(sampleCurve(18, t => scaled(trunk.getPoint(t))), 0.103, 0.25, 43, 12));
  branches.push({ curve: new THREE.CatmullRomCurve3(sampleCurve(13, t => scaled(trunk.getPoint(t)))), count: 8 });
  for (let i = 0; i < branchCount; i++) {
    const t = 0.17 + i / branchCount * 0.67;
    const stem = trunk.getPoint(t);
    const side = i % 2 ? -1 : 1;
    const span = (1.01 + rng() * 0.28) * (1 - 0.48 * t) * (growth.compact ? 0.78 : 1);
    const angle = form === 2 ? Math.atan2(stem.z * 1.55, stem.x) + 0.22 : side > 0 ? 0.12 : Math.PI + 0.13;
    const lateral = v(Math.cos(angle), 0, Math.sin(angle));
    const elevation = form === 1 ? 0.91 + rng() * 0.63 : 0.44 + rng() * 0.42;
    const rngBias = (rng() - 0.5) * 0.22;
    const rise = (u: number) => scaled(stem.clone().addScaledVector(lateral, span * u ** (form === 1 ? 0.60 : 1.04))
      .add(v(0.11 * Math.sin(u * Math.PI), elevation * u ** (form === 1 ? 2.05 : 0.81), (rngBias + 0.21) * Math.sin(u * Math.PI))));
    const main = sampleCurve(13, rise);
    roots.push(taperedTube(main, 0.045, 0.16, 37, 9));
    branches.push({ curve: new THREE.CatmullRomCurve3(main), count: 5 + Math.round(growth.density * 4) });
    for (let j = 0; j < (growth.compact ? 3 : 2); j++) {
      const root = rise(0.43 + j * 0.19);
      const end = root.clone().addScaledVector(lateral, 0.19 + rng() * 0.23).add(v(j % 2 ? -0.12 : 0.12, 0.31 + rng() * 0.21, side * 0.14));
      const twig = [root, root.clone().lerp(end, 0.51).add(v(side * 0.046, -0.06, 0.04)), end];
      roots.push(taperedTube(twig, 0.027, 0.12, 20, 7));
      branches.push({ curve: new THREE.CatmullRomCurve3(twig), count: 3 });
    }
  }
  attachMesh(body, mergeGeometries(roots), chalk);
  roots.forEach(geo => geo.dispose());
  const holdfast = attachMesh(body, mouthGeo, chalk);
  holdfast.position.copy(scaled(base.clone()));
  holdfast.scale.set(0.34, 0.15, 0.29);
  const parts: THREE.Mesh[] = [];
  const polyps: { crown: THREE.Group; anchor: THREE.Vector3; phase: number }[] = [];
  for (const { curve, count } of branches) {
    for (let i = 0; i < count; i++) {
      const t = 0.27 + i / Math.max(1, count - 1) * 0.72;
      const tangent = curve.getTangent(t);
      const across = v(-tangent.y, tangent.x, 0).normalize().multiplyScalar(i % 2 ? 1 : -1);
      const center = curve.getPoint(t).addScaledVector(across, 0.034);
      const normal = across.add(v(0.02, 0.47, 0.36 + rng() * 0.31)).normalize();
      const root = jointAt(body, center);
      root.quaternion.setFromUnitVectors(up, normal);
      root.scale.setScalar(0.38 + rng() * 0.37);
      parts.push(attachMesh(root, cupGeo, chalk));
      const crown = jointAt(root, v(0, 0.13));
      const mouth = attachMesh(crown, mouthGeo, hollow);
      mouth.scale.set(0.045, 0.023, 0.045);
      parts.push(attachMesh(crown, crownGeo, polypSkin));
      polyps.push({ crown, anchor: center.clone(), phase: rng() * tau });
    }
  }
  const animate: Specimen["animate"] = ({ time, contact }) => {
    const center = contact ? polyps[Math.floor(contact.part / 2)] : undefined;
    for (const polyp of polyps) {
      const feedback = center ? contact!.strength * Math.exp(-center.anchor.distanceToSquared(polyp.anchor) / 0.034) : 0;
      const pulse = Math.sin(time * growth.cadence * 0.85 + polyp.phase) * 0.037;
      polyp.crown.position.y = 0.13 - feedback * 0.115;
      polyp.crown.scale.set(1 + pulse - feedback * 0.84, 1 - feedback * 0.52, 1 + pulse - feedback * 0.84);
      polyp.crown.rotation.z = pulse * 1.5;
    }
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Veined sea fan", "Rising candelabrum", "Spiral reef crown"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${polyps.length} octocoral polyps`, animate });
}

export function mountGlassSponge(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.16, -0.29, -0.025);
  const silica = new THREE.MeshPhysicalNodeMaterial({
    transmission: 0.33, thickness: 0.065, attenuationDistance: 0.59, attenuationColor: 0x82bdcc,
    roughness: 0.28, clearcoat: 0.24, iridescence: 0.59, iridescenceThicknessMinimum: 160,
    iridescenceThicknessMaximum: 415, specularIntensity: 0.59, depthWrite: false,
  });
  silica.colorNode = mix(color(growth.motif === "inverted" ? 0x7d80ae : 0x5d8799), color(0xc8e6e2),
    smoothstep(-0.16, 0.74, mx_noise_float(positionLocal.mul(8)).add(fine.mul(0.15))));
  silica.normalNode = bumpMap(fine, float(0.0046));
  const rib = new THREE.MeshStandardNodeMaterial({ roughness: 0.54, metalness: 0.04 });
  rib.colorNode = mix(color(0x41586d), color(growth.motif === "conjoined" ? 0xa2c8bc : 0xdcd6bd),
    smoothstep(0.13, 0.85, uv().x.mul(0.63).add(fine.mul(0.22))));
  const silk = new THREE.MeshStandardMaterial({ color: 0x6d93a0, roughness: 0.50 });
  const spot = new THREE.MeshBasicMaterial({ color: 0xaad7c1, toneMapped: false, transparent: true, opacity: 0.66, depthWrite: false });
  const base = v(0, -1.61);
  const outlets = form === 0 ? [v(-0.09, 1.57)] : form === 1 ? [v(-0.66, 1.37, 0.11), v(0.64, 1.05, -0.16)]
    : [v(-0.91, 1.18, 0.05), v(0.18, 1.61, -0.37), v(0.99, 0.87, 0.20)];
  const anchors = Array.from({ length: 13 }, (_, i) => {
    const a = i / 13 * tau;
    const end = v(Math.cos(a) * (0.48 + rng() * 0.25), -1.83 + rng() * 0.11, Math.sin(a) * 0.49);
    return taperedTube([base, base.clone().lerp(end, 0.56).add(v(0, -0.003)), end], 0.022, 0.13, 17, 7);
  });
  attachMesh(body, mergeGeometries(anchors), rib);
  anchors.forEach(geo => geo.dispose());
  const fibers = 11 + growth.parts;
  const parts: THREE.Mesh[] = [];
  const streams: { paths: THREE.CatmullRomCurve3[]; time: number; lining: THREE.Group }[] = [];
  for (const [j, end] of outlets.entries()) {
    end.x *= 0.78 + growth.width * 0.44;
    end.y *= 0.83 + growth.reach * 0.37;
    const start = base.clone().add(v(0.16 * (j - (outlets.length - 1) / 2), 0));
    const axis = new THREE.CatmullRomCurve3([start, start.clone().lerp(end, 0.36).add(v(-0.16, 0, 0.09)),
      start.clone().lerp(end, 0.68).add(v(0.11 + 0.14 * j, 0, 0.21 * Math.sin(j * 2.1))), end]);
    const radius = (outlets.length === 1 ? 0.63 : outlets.length === 2 ? 0.43 : 0.34)
      * (0.78 + growth.width * 0.41);
    const twist = (form === 0 ? 0.30 : form === 1 ? 0.70 : 1.16) * (j % 2 ? -1 : 1);
    const wall = (u: number, a: number) => {
      const r = radius * (0.19 + 0.33 * u + 0.52 * Math.sin(u * Math.PI * 0.76) +
        (form === 2 ? 0.49 : 0.16) * u ** 7) * (1 + 0.087 * Math.cos(a * 5 + u * 10 + j));
      return axis.getPoint(u).add(v(r * Math.cos(a) * (0.94 + u * 0.12), Math.sin(a * 2 + j) * 0.07 * u ** 3,
        r * Math.sin(a) * 0.89));
    };
    const lattice: THREE.BufferGeometry[] = [];
    for (let i = 0; i < fibers; i++) {
      const angle = i / fibers * tau;
      for (const hand of [-1, 1]) {
        lattice.push(taperedTube(sampleCurve(29, u => wall(u, angle + hand * (1.1 + twist * 0.45) * u * tau / 2)),
          i % 5 === 0 ? 0.014 : 0.009, 0.72, 47, 6));
      }
    }
    parts.push(attachMesh(body, mergeGeometries(lattice), silica));
    lattice.forEach(geo => geo.dispose());
    const ribs: THREE.BufferGeometry[] = [];
    const bands = 8 + Math.round(growth.density * 10);
    for (let i = 0; i <= bands; i++) {
      const u = 0.10 + i / bands * 0.89;
      ribs.push(taperedTube(sampleCurve(43, t => wall(u, t * tau)), i === bands ? 0.028 : 0.0065, 0.97, 60, 6));
    }
    for (let i = 0; i < 5; i++) {
      ribs.push(taperedTube(sampleCurve(33, u => wall(u, i / 5 * tau + twist * u * 4.8)), 0.022, 0.72, 49, 7));
    }
    parts.push(attachMesh(body, mergeGeometries(ribs), rib));
    ribs.forEach(geo => geo.dispose());
    const lining = jointAt(body, end);
    const aperture = wall(1, 0).distanceTo(end) * 0.79;
    const petals = Array.from({ length: 16 }, (_, i) => {
      const a = i / 16 * tau;
      const rad = (r: number, y: number, h = 0) => v(Math.cos(a + h) * aperture * r, y, Math.sin(a + h) * aperture * r);
      return taperedTube([rad(1, -0.02), rad(0.75, -0.03, 0.08), rad(0.36, 0.018, 0.29)], 0.012, 0.15, 13, 6);
    });
    parts.push(attachMesh(lining, mergeGeometries(petals), silk));
    petals.forEach(geo => geo.dispose());
    const paths = Array.from({ length: 6 }, (_, i) => {
      const a = i / 6 * tau;
      const start = wall(0.26 + 0.079 * i, a).add(v(Math.cos(a) * 0.23, -0.02, Math.sin(a) * 0.23));
      const mid = axis.getPoint(0.63).add(v(Math.cos(a) * radius * 0.30, 0.11, Math.sin(a) * radius * 0.30));
      return new THREE.CatmullRomCurve3([start, axis.getPoint(0.37 + i * 0.077), mid,
        axis.getPoint(0.91), end.clone().add(v(Math.cos(a) * 0.11, 0.37 + 0.10 * Math.sin(i), Math.sin(a) * 0.13))]);
    });
    streams.push({ paths, time: 0, lining });
  }
  const population = 24 * outlets.length + growth.parts * 4;
  const motes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), spot, population);
  motes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  motes.frustumCulled = false;
  motes.renderOrder = 3;
  body.add(motes);
  const distribution = Array.from({ length: population }, (_, i) => ({
    stream: i % streams.length, path: Math.floor(rng() * 6), offset: rng(), pace: 0.23 + rng() * 0.23, size: 0.006 + rng() ** 2 * 0.018,
  }));
  const transform = new THREE.Object3D();
  let priorTime = 0;
  const animate: Specimen["animate"] = ({ time, contact, silhouette }) => {
    const delta = Math.min(0.05, Math.max(0, time - priorTime));
    priorTime = time;
    const hit = contact ? Math.floor(contact.part / 3) : -1;
    for (const [j, stream] of streams.entries()) {
      const intake = hit === j ? contact!.strength : 0;
      stream.time += delta * growth.cadence * (1 - intake * 0.89);
      const breath = Math.sin(time * growth.cadence * 1.7 - j * 1.41) * .042;
      stream.lining.scale.set(1 - intake * .36 + breath, 1 - intake * .19 - breath * .45, 1 - intake * .36 + breath);
    }
    motes.visible = !silhouette;
    if (silhouette) return;
    for (const [i, dot] of distribution.entries()) {
      const stream = streams[dot.stream]!;
      const u = (stream.time * dot.pace + dot.offset) % 1;
      stream.paths[dot.path]!.getPoint(u, transform.position);
      transform.scale.setScalar(dot.size * Math.sin(Math.PI * u) ** 0.38);
      transform.updateMatrix();
      motes.setMatrixAt(i, transform.matrix);
    }
    motes.instanceMatrix.needsUpdate = true;
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Lattice vase", "Twin glass chimneys", "Branched silica chalice"][form]!;
  return mountSpecimen(target, { body, parts, anatomy,
    readout: `${anatomy} · ${outlets.length} water ${outlets.length === 1 ? "outlet" : "outlets"}`, animate });
}
