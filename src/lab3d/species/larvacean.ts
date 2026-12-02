import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, normalView, positionLocal, positionViewDirection, smoothstep, uv } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { surface, taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

const tau = Math.PI * 2;
const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

export function mountLarvacean(target: StudyTarget) {
  const growth = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const rng = random(growth.seed);
  const body = new THREE.Group();
  body.rotation.set(0.13, -0.22, -0.21);
  const house = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, roughness: 0.32, specularIntensity: 0.52,
  });
  const edge = normalView.dot(positionViewDirection).abs().oneMinus().pow(2.4);
  const membraneGrain = mx_noise_float(positionLocal.mul(66));
  const passages = mx_noise_float(positionLocal.mul(12));
  house.colorNode = mix(color(0x567c92), color(0xb9dbcf), smoothstep(0.1, 0.82, edge.add(passages.mul(0.23))));
  house.opacityNode = float(growth.compact ? 0.13 : 0.059).add(edge.mul(0.37))
    .add(smoothstep(0.85, 1, uv().x).mul(0.16)).add(passages.mul(0.11)).clamp(0.04, 0.63);
  house.normalNode = bumpMap(membraneGrain, float(0.0048));
  const sieve = new THREE.MeshStandardMaterial({ color: 0x7f9d99, roughness: 0.72, transparent: true,
    depthWrite: false, opacity: growth.compact ? 0.44 : 0.29 });
  const canal = new THREE.MeshStandardMaterial({ color: 0x8db6bc, roughness: 0.46, transparent: true, depthWrite: false, opacity: 0.62 });
  const animalMaterial = new THREE.MeshPhysicalNodeMaterial({ transmission: 0.50, thickness: 0.30,
    depthWrite: false, roughness: 0.34, attenuationColor: 0xc98d5d, attenuationDistance: 1.01, ior: 1.14 });
  animalMaterial.colorNode = mix(color(0xcf8e5c), color(0xdacdb1), smoothstep(-0.2, 0.50, passages));
  animalMaterial.normalNode = bumpMap(membraneGrain, float(0.007));
  const organMaterial = new THREE.MeshStandardMaterial({ color: 0x7f3b4e, roughness: 0.64 });
  const sphere = new THREE.SphereGeometry(1, 26, 18);
  const larva = new THREE.Mesh(sphere, animalMaterial);
  larva.scale.set(0.25, 0.38, 0.21);
  larva.rotation.z = -0.21;
  larva.position.set(0, -0.11, 0.18);
  const stomach = new THREE.Mesh(sphere, organMaterial);
  stomach.scale.set(0.096, 0.21, 0.085);
  stomach.rotation.z = -0.28;
  stomach.position.set(0.02, -0.17, 0.21);
  body.add(larva, stomach);

  const tailLength = 0.96 + growth.reach * 0.56;
  function tailPoint(u: number, w: number, t: number) {
    const angle = w * tau;
    const radius = (1 - 0.96 * u ** 0.64) * (0.092 + Math.sin(u * 3.14) * 0.07);
    const travel = Math.sin(t - u * 7.3) * Math.sin(u * 1.6) * (0.11 + growth.speed * 0.24);
    return v(0.01 + travel + radius * Math.cos(angle), -0.37 - u * tailLength,
      0.18 - u * 0.28 + radius * Math.sin(angle) * 0.44);
  }
  const tailRows = 39;
  const tailColumns = 12;
  const tailGeometry = surface(tailRows, tailColumns, (u, w) => tailPoint(u, w, 0));
  const tail = new THREE.Mesh(tailGeometry, animalMaterial);
  tail.frustumCulled = false;
  body.add(tail);
  const tailVertices = tailGeometry.getAttribute("position");

  const labyrinth = growth.axis === "curved";
  const folded = growth.axis === "forked" || growth.motif === "conjoined";
  const inletLayout = folded ? [v(-1.33, 1.52, -0.16), v(1.32, 1.73, -0.39), v(-1.42, -1.03, 0.16), v(1.47, -1.16, -0.13)]
    : labyrinth ? [v(-1.64, 0.54, 0.12), v(1.02, 1.37, -0.56), v(1.49, -0.67, -0.38)]
      : [v(-1.65, 0.58, 0.05), v(1.65, 0.58, 0.05)];
  const panels: { group: THREE.Group; time: number; paths: THREE.CatmullRomCurve3[] }[] = [];
  const parts: THREE.Mesh[] = [];
  for (const [i, inlet] of inletLayout.entries()) {
    inlet.x *= 0.75 + growth.width * 0.56;
    inlet.y *= 0.80 + growth.reach * 0.55;
    const side = Math.sign(inlet.x);
    const out = inlet.clone().normalize();
    const up = v(-out.y, out.x, 0).normalize();
    const forward = new THREE.Vector3().crossVectors(out, up).normalize();
    if (forward.z < 0) forward.negate();
    const bend = labyrinth ? 0.43 + i * 0.11 : folded ? -0.31 : 0.13;
    const pivot = new THREE.Group();
    body.add(pivot);
    const duct = new THREE.CatmullRomCurve3([
      v(0, 0, 0.08), inlet.clone().multiplyScalar(0.23).addScaledVector(up, -bend * 0.66),
      inlet.clone().multiplyScalar(0.59).addScaledVector(up, bend).addScaledVector(forward, -0.18),
      inlet.clone().multiplyScalar(0.81).addScaledVector(up, -bend * 0.23), inlet,
    ]);
    function wall(u: number, w: number, size = 1) {
      const a = w * tau;
      const pleatWidth = folded ? (i < 2 ? 0.77 : 0.65) : 1;
      const sizeAt = (Math.sin(Math.PI * u) ** 1.08 * (0.62 + growth.density * 0.40) + u ** 3 * 0.23 + 0.04) * size * pleatWidth;
      const ridges = 1 + (0.11 + i * 0.011) * Math.cos(a * 5 + u * (folded ? 9 : 3))
        + 0.06 * Math.sin(u * 37 + a * 3);
      return duct.getPoint(u).addScaledVector(up, sizeAt * ridges * Math.cos(a))
        .addScaledVector(forward, sizeAt * ridges * Math.sin(a) * (folded ? 0.78 : 1.02))
        .addScaledVector(out, Math.cos(a + u * 3) * Math.sin(Math.PI * u) * 0.30 * side);
    }
    const envelope = new THREE.Mesh(surface(60, 56, wall), house);
    envelope.renderOrder = 2;
    pivot.add(envelope);
    parts.push(envelope);
    const ribs: THREE.BufferGeometry[] = [];
    for (let k = 0; k < 10; k++) {
      ribs.push(taperedTube(Array.from({ length: 16 }, (_, j) => wall(j / 15, k / 10 + Math.sin(j * 0.2) * 0.023, 0.87)),
        0.0059, 0.58, 26, 5));
    }
    const pleats = 10 + growth.parts * 2;
    for (let k = 1; k < pleats; k++) {
      const u = k / pleats;
      ribs.push(taperedTube(Array.from({ length: 19 }, (_, j) => wall(u + Math.sin(j / 18 * tau) * 0.013, j / 18, 0.84)),
        k % 5 === 0 ? 0.0073 : 0.0037, 0.63, 23, 5));
    }
    const net = new THREE.Mesh(mergeGeometries(ribs), sieve);
    net.renderOrder = 1;
    pivot.add(net);
    for (const rib of ribs) rib.dispose();
    pivot.add(new THREE.Mesh(taperedTube(Array.from({ length: 16 }, (_, j) => duct.getPoint(j / 15)), 0.033, 0.42, 43), canal));
    const paths = Array.from({ length: 5 }, (_, n) => {
      const sideOffset = up.clone().multiplyScalar((n - 2) * 0.115);
      return new THREE.CatmullRomCurve3([
        inlet.clone().addScaledVector(out, 0.32).add(sideOffset),
        inlet.clone().addScaledVector(sideOffset, 0.78), duct.getPoint(0.74).addScaledVector(sideOffset, 1.48),
        duct.getPoint(0.54).addScaledVector(sideOffset, 1.4).addScaledVector(forward, 0.113),
        duct.getPoint(0.27).addScaledVector(sideOffset, 0.47), v(0.04 * side, -0.16, 0.23),
      ]);
    });
    panels.push({ group: pivot, time: 0, paths });
  }

  const particles = inletLayout.length * (growth.compact ? 26 : 20);
  const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xd7e9be, toneMapped: false, transparent: true, opacity: 0.73, depthWrite: false });
  const dots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), particleMaterial, particles);
  dots.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dots.frustumCulled = false;
  dots.renderOrder = 3;
  body.add(dots);
  const particlesAt = Array.from({ length: particles }, (_, i) => ({
    panel: i % panels.length, path: Math.floor(rng() * 5), phase: rng(), pace: 0.18 + rng() * 0.25, size: 0.005 + rng() ** 2 * 0.015,
  }));
  const transform = new THREE.Object3D();
  let priorTime = 0;
  let priorTail = -1;
  const animate: Specimen["animate"] = ({ time, contact, silhouette }) => {
    const elapsed = Math.max(0, Math.min(0.05, time - priorTime));
    priorTime = time;
    const phase = time * growth.cadence * (4.8 + growth.speed * 1.5);
    if (phase !== priorTail) {
      for (let i = 0; i <= tailRows; i++) {
        for (let j = 0; j <= tailColumns; j++) {
          const point = tailPoint(i / tailRows, j / tailColumns, phase);
          tailVertices.setXYZ(i * (tailColumns + 1) + j, point.x, point.y, point.z);
        }
      }
      tailVertices.needsUpdate = true;
      tailGeometry.computeVertexNormals();
      priorTail = phase;
    }
    for (const [i, panel] of panels.entries()) {
      const pinch = contact?.part === i ? contact.strength : 0;
      panel.group.scale.set(1 - pinch * 0.23, 1 - pinch * 0.17, 1 - pinch * 0.28);
      panel.group.rotation.z = (i % 2 ? 1 : -1) * pinch * 0.16;
      panel.group.updateMatrix();
      panel.time += elapsed * growth.cadence * (1 - pinch * 0.82);
    }
    dots.visible = !silhouette;
    if (!silhouette) {
      for (const [i, dot] of particlesAt.entries()) {
        const panel = panels[dot.panel]!;
        const u = (panel.time * dot.pace + dot.phase) % 1;
        const point = panel.paths[dot.path]!.getPoint(u);
        transform.position.copy(point).applyMatrix4(panel.group.matrix);
        transform.scale.setScalar(dot.size * Math.sin(Math.PI * u) ** 0.45);
        transform.updateMatrix();
        dots.setMatrixAt(i, transform.matrix);
      }
      dots.instanceMatrix.needsUpdate = true;
    }
  };
  animate({ time: 0, silhouette: false });
  const anatomy = folded ? "Folded double chamber" : labyrinth ? "Lopsided labyrinth" : "Paired funnels";
  return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${panels.length} inlets`, animate });
}
