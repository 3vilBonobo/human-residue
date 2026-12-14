import * as THREE from "three/webgpu";
import { bumpMap, color, float, mix, mx_noise_float, normalView, positionLocal, positionViewDirection,
  smoothstep, uv, vec3 } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { attachMesh, jointAt, point as v, sampleCurve, surface, taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const tau = Math.PI * 2;

export function mountChamberedShell(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.13, -0.28, 0.14);
  const grit = mx_noise_float(positionLocal.mul(91));
  const shellLines = uv().x.mul((34 + growth.parts) * tau).sin().mul(0.5).add(0.5);
  const pearl = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, roughness: 0.34, clearcoat: 0.36, clearcoatRoughness: 0.25, iridescence: 0.66,
    iridescenceThicknessMinimum: 175, iridescenceThicknessMaximum: 490, transmission: 0.20,
    thickness: 0.15, ior: 1.29, attenuationColor: 0xe7bd91, attenuationDistance: 1.3, depthWrite: false,
  });
  const stripes = uv().x.mul(tau * (12 + growth.parts * 0.44)).add(uv().y.mul(tau).sin().mul(1.43))
    .add(grit.mul(0.47)).cos().mul(0.5).add(0.5);
  const band = smoothstep(0.35, 0.92, stripes);
  pearl.colorNode = mix(color(0xe4c6a9), color(growth.motif === "inverted" ? 0x4d786b : 0x9b513c), band.mul(0.78));
  pearl.normalNode = bumpMap(shellLines.mul(0.63).add(grit.mul(0.22)), float(0.016));
  pearl.transmissionNode = float(0.21).add(smoothstep(0.55, 0.93, uv().y).mul(0.36)).sub(band.mul(0.16));
  const nacre = new THREE.MeshPhysicalMaterial({
    color: 0xcaa7a5, roughness: 0.42, iridescence: 0.55, side: THREE.DoubleSide, specularIntensity: 0.54,
  });
  const tissue = new THREE.MeshSSSNodeMaterial({ color: 0xa16863, roughness: 0.58, side: THREE.DoubleSide });
  tissue.colorNode = mix(color(0x60404e), color(0xd79c81), smoothstep(0.10, 0.82, uv().x.add(grit.mul(0.27))));
  tissue.normalNode = bumpMap(grit, float(0.01));
  tissue.thicknessColorNode = color(0x9e5441).mul(0.42);
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x231e30, roughness: 0.25, clearcoat: 0.53 });
  const sphere = new THREE.SphereGeometry(1, 25, 16);
  const parts: THREE.Mesh[] = [];
  function growShell(parent: THREE.Group, mirror: number) {
    const turns = form === 0 ? 2.3 : form === 1 ? 1.74 : 1.96;
    const angleAt = (t: number) => 0.16 - (1 - t) * tau * turns;
    const exp = form === 1 ? 3.42 : 2.78;
    const spiral = (t: number) => {
      const theta = angleAt(t);
      const r = (0.94 + growth.reach * 0.28) * Math.exp((t - 1) * exp);
      return v(r * Math.cos(theta), r * Math.sin(theta), mirror * (form === 1 ? t * t * 0.31 : t * 0.08));
    };
    const shape = (t: number, w: number, scale = 1) => {
      const a = w * tau;
      const theta = angleAt(t);
      const rib = 1 + (0.05 + growth.density * 0.046) * Math.sin(t * (34 + growth.parts) * tau + a * 0.9);
      const r = (0.40 + (form === 1 ? 0.12 : 0.24) * growth.width) * Math.exp((t - 1) * (exp + 0.13)) * scale;
      return spiral(t).add(v(Math.cos(theta) * Math.cos(a) * r * rib, Math.sin(theta) * Math.cos(a) * r * rib,
        Math.sin(a) * r * 0.82 * rib));
    };
    parts.push(attachMesh(parent, surface(186, 57, (t, w) => shape(t, w)), pearl));
    attachMesh(parent, taperedTube(sampleCurve(49, w => shape(1, w)), 0.027, 0.88, 85), nacre);
    for (let i = 0; i < 10 + growth.parts; i++) {
      const t = 0.47 + i / (10 + growth.parts) * 0.47;
      attachMesh(parent, surface(8, 24, (r, w) => shape(t + 0.019 * (1 - r * r), w, r * 0.97)), nacre);
    }
    return spiral(1);
  }
  const mouth = growShell(body, 1);
  if (form === 2) {
    const other = jointAt(body, v(-0.74, 0.33, -0.24));
    other.rotation.set(0.33, 2.78, -0.68);
    other.scale.setScalar(0.72);
    growShell(other, -1);
    attachMesh(body, taperedTube([v(-0.68, 0.17, -0.22), v(-0.37, 0.12, -0.05), v(-0.13, 0.12, 0.09)], 0.13, 0.72, 29), nacre);
  }
  const mantle = jointAt(body, mouth);
  const collar = attachMesh(mantle, sphere, tissue);
  collar.position.set(0.06, 0.13, 0);
  collar.scale.set(0.31, 0.22, 0.23);
  parts.push(collar);
  const tentacles: { joint: THREE.Group; tip: THREE.Group; elevation: number }[] = [];
  const count = 11 + growth.parts;
  for (let i = 0; i < count; i++) {
    const a = i / count * tau;
    const span = 0.27 + 0.31 * (0.5 + 0.5 * Math.sin(i * 2.39)) + growth.reach * 0.18;
    const root = jointAt(mantle, v(0.12 + Math.cos(a) * 0.18, 0.28, Math.sin(a) * 0.19));
    const end = v(Math.cos(a) * span * 0.54 + 0.14, 0.23 + span * 0.42, Math.sin(a) * span * 0.58);
    parts.push(attachMesh(root, taperedTube([v(0, 0), end.clone().multiplyScalar(0.57).add(v(0, 0.06)), end],
      0.026, 0.44, 21), tissue));
    const tip = jointAt(root, end);
    parts.push(attachMesh(tip, taperedTube([v(0, 0), v(0.12, 0.10, Math.sin(a) * 0.10),
      v(0.19, 0.14, Math.sin(a) * 0.17)], 0.016, 0.08, 17), tissue));
    tentacles.push({ joint: root, tip, elevation: a });
  }
  for (const side of [-1, 1]) {
    const eye = attachMesh(mantle, sphere, dark);
    eye.position.set(0.17, 0.24, side * 0.20);
    eye.scale.set(0.068, 0.062, 0.055);
  }
  const siphon = jointAt(mantle, v(0.15, -0.016, 0.045));
  parts.push(attachMesh(siphon, surface(24, 28, (t, a) => {
    const angle = a * tau;
    const r = 0.092 - t * 0.044;
    return v(0.35 * t + Math.cos(angle) * r * 0.20, -0.10 * t ** 1.61 + Math.cos(angle) * r, Math.sin(angle) * r);
  }), tissue));
  const animate: Specimen["animate"] = ({ time, contact }) => {
    const phase = time * growth.cadence * 2.8;
    const recoil = contact?.strength ?? 0;
    mantle.position.copy(mouth).add(v(-recoil * 0.15, -recoil * 0.38));
    mantle.scale.setScalar(1 - recoil * 0.82);
    for (const [i, arm] of tentacles.entries()) {
      arm.joint.rotation.z = Math.sin(phase - i * 0.62) * 0.15 - recoil * (0.26 + 0.15 * Math.cos(arm.elevation));
      arm.joint.rotation.y = Math.cos(phase - i * 0.4) * 0.11;
      arm.tip.rotation.z = Math.sin(phase - i * 0.43 - 0.82) * 0.27 - recoil * 0.62;
    }
    siphon.scale.y = 0.80 + 0.22 * Math.sin(phase * 1.8);
    siphon.rotation.z = Math.cos(phase * 0.71) * 0.22 - recoil * 0.54;
  };
  animate({ time: 0, silhouette: false });
  const anatomy = ["Tight chamber coil", "Open chamber spiral", "Conjoined coils"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${count} feeding arms`, animate });
}

export function mountTrumpetCiliate(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const form = growth.axis === "straight" ? 0 : growth.axis === "curved" ? 1 : 2;
  const body = new THREE.Group();
  body.rotation.set(0.21, -0.31, -0.17);
  const cell = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, roughness: 0.27, transmission: 0.63, thickness: 0.19,
    ior: 1.12, iridescence: 0.24, attenuationColor: 0x409f92, attenuationDistance: 0.73, depthWrite: false,
  });
  const grooves = uv().y.mul(tau * (24 + growth.parts)).add(uv().x.mul(1.75)).cos().mul(0.5).add(0.5).pow(2);
  const fine = mx_noise_float(positionLocal.mul(vec3(59, 27, 62)));
  const granulated = smoothstep(0.05, 0.71, fine.add(grooves.mul(0.18)));
  cell.colorNode = mix(color(growth.motif === "inverted" ? 0x437083 : 0x326982), color(0x9edbae), granulated);
  cell.transmissionNode = float(growth.compact ? 0.51 : 0.68).sub(granulated.mul(0.19));
  cell.emissiveNode = color(0x123939).mul(grooves.mul(0.07).add(0.03));
  cell.normalNode = bumpMap(grooves.mul(0.58).add(fine.mul(0.17)), float(0.012));
  const cilium = new THREE.MeshStandardMaterial({ color: 0x9ebcab, roughness: 0.6 });
  const vacuole = new THREE.MeshPhysicalMaterial({ color: 0xcdc781, roughness: 0.42, clearcoat: 0.18 });
  const nucleus = new THREE.MeshPhysicalMaterial({ color: 0x784c8a, roughness: 0.59 });
  const sphere = new THREE.SphereGeometry(1, 16, 11);
  const bristleShape = taperedTube([v(0, 0), v(0.05, 0.12, -0.02), v(0.12, 0.19, -0.052)], 0.008, 0.1, 12, 5);
  const instances = 60 + growth.parts * 6;
  const count = form === 2 ? 2 : 1;
  const fringe = new THREE.InstancedMesh(bristleShape, cilium, instances * count);
  fringe.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  fringe.frustumCulled = false;
  body.add(fringe);
  const rows = 58;
  const columns = 48;
  const anchor = -1.32;
  const height = 2.50 + growth.reach * 0.53;
  const parts: THREE.Mesh[] = [];
  const baseWidth = 0.74 + growth.width * 0.48;
  function cellAt(stem: number, u: number, w: number) {
    const a = w * tau;
    const scale = stem ? 0.72 : 1;
    const helix = form === 0 ? 0.13 : 0.68;
    const fork = count > 1 ? (stem ? -0.76 : 0.81) * u ** 1.73 : 0;
    const crown = form === 1 ? 0.38 + 0.57 * Math.max(0, Math.sin(u * 3.5)) : 0.35 + u * u * 0.65;
    const r = (0.061 + u ** 1.8 * 0.67 * crown) * scale * baseWidth;
    const scallop = 1 + 0.14 * Math.cos(a * (form === 1 ? 6 : 8) + u * helix * 2) * u ** 3;
    return v(fork + helix * Math.sin(u * 3.3) * u + Math.cos(a) * r * scallop,
      anchor + u * height * scale + Math.sin(a * 2 + u) * 0.10 * u ** 6,
      Math.sin(a) * r * scallop * 0.80 - 0.18 * stem * u);
  }
  const sample = new THREE.Vector3();
  const stems = Array.from({ length: count }, (_, stem) => {
    const geometry = surface(rows, columns, (u, w) => cellAt(stem, u, w));
    const position = geometry.getAttribute("position");
    const rest = new Float32Array(position.array);
    const outline = attachMesh(body, geometry, cell);
    outline.frustumCulled = false;
    parts.push(outline);
    const organelles = Array.from({ length: 31 + growth.parts * 2 }, (_, i) => {
      const u = 0.16 + rng() * 0.79;
      const center = cellAt(stem, u, rng()).lerp(cellAt(stem, u, 0).lerp(cellAt(stem, u, 0.5), 0.5), 0.37 + rng() * 0.52);
      const bodyPart = attachMesh(body, sphere, i % 4 === 0 ? nucleus : vacuole);
      const size = 0.024 + rng() ** 2 * 0.043;
      bodyPart.scale.set(size, size * 0.89, size * 0.83);
      return { mesh: bodyPart, center, u };
    });
    return { geometry, position, rest, organelles, stem };
  });
  const transform = new THREE.Object3D();
  const animate: Specimen["animate"] = ({ time, contact }) => {
    const sweep = time * growth.cadence * 8.3;
    const localTouch = contact ? body.worldToLocal(sample.copy(contact.point)).y : 0;
    const site = Math.max(0, Math.min(1, (localTouch - anchor) / height));
    for (const { geometry, position, rest, organelles, stem } of stems) {
      function compression(u: number) {
        if (!contact || contact.part !== stem) return 0;
        const lag = contact.age - Math.abs(site - u) * 0.18;
        return lag <= 0 ? 0 : 0.79 * (1 - Math.exp(-lag * 30)) * Math.exp(-lag * 2.9);
      }
      function inset(dst: THREE.Vector3, src: THREE.Vector3, u: number) {
        const squeeze = compression(u);
        return dst.set(src.x * (1 - squeeze * 0.38), anchor + (src.y - anchor) * (1 - squeeze * 0.61),
          src.z * (1 + squeeze * 0.22));
      }
      if (contact || previousContact) {
        const original = new THREE.Vector3();
        const posed = new THREE.Vector3();
        for (let j = 0; j < position.count; j++) {
          original.fromArray(rest, j * 3);
          inset(posed, original, Math.floor(j / (columns + 1)) / rows);
          position.setXYZ(j, posed.x, posed.y, posed.z);
        }
        position.needsUpdate = true;
        geometry.computeVertexNormals();
        geometry.computeBoundingSphere();
      }
      for (const { mesh, center, u } of organelles) inset(mesh.position, center, u);
      for (let i = 0; i < instances; i++) {
        const angle = i / instances * tau;
        inset(transform.position, cellAt(stem, 1, i / instances), 1);
        const beat = Math.sin(sweep - angle * 9 + stem);
        transform.rotation.set(beat * 0.46, -angle, (0.30 + beat * 0.35) * (1 - compression(1)));
        transform.scale.setScalar(0.72 + 0.20 * Math.cos(angle * 7));
        transform.updateMatrix();
        fringe.setMatrixAt(stem * instances + i, transform.matrix);
      }
    }
    previousContact = !!contact;
    fringe.instanceMatrix.needsUpdate = true;
  };
  let previousContact = false;
  animate({ time: 0, silhouette: false });
  const anatomy = ["Single trumpet", "Fluted bell cell", "Forked double trumpet"][form]!;
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${count * instances} cilia`, animate });
}
