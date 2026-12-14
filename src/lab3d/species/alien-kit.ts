import * as THREE from "three/webgpu";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv, vec3 } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace } from "./growth";
import { attachMesh, taperedTube } from "./organic-mesh";
import { mountSpecimen, type Specimen } from "./specimen-stage";
import type { StudyTarget } from "./study";

export { attachMesh as mesh, jointAt as joint, point as v, sampleCurve as samples, surface } from "./organic-mesh";
export const tau = Math.PI * 2;
export type Frame = Parameters<Specimen["animate"]>[0];

export function alien(target: StudyTarget, tilt = -0.10, yaw = -0.24, pitch = 0.26) {
  const g = target.growth ?? growthFromTrace(referenceTrace, 47611);
  const form = g.axis === "straight" ? 0 : g.axis === "curved" ? 1 : 2;
  const rng = random(g.seed);
  const body = new THREE.Group();
  body.rotation.set(pitch, yaw, tilt);
  const parts: THREE.Mesh[] = [];
  const sites: number[] = [];
  const sphere = new THREE.SphereGeometry(1, 24, 16);
  function orb(parent: THREE.Object3D, at: THREE.Vector3, x: number, y: number, z: number, finish: THREE.Material) {
    const piece = attachMesh(parent, sphere, finish);
    piece.position.copy(at);
    piece.scale.set(x, y, z);
    return piece;
  }
  function pick<T extends THREE.Mesh>(piece: T, site: number): T {
    parts.push(piece);
    sites.push(site);
    return piece;
  }
  return {
    g, form, rng, body, orb, pick,
    site: (frame: Frame) => frame.contact ? sites[frame.contact.part] : undefined,
    finish(anatomy: string, detail: string, animate: Specimen["animate"]) {
      animate({ time: 0, silhouette: false });
      return mountSpecimen(target, { body, parts, anatomy, readout: `${anatomy} · ${detail}`, animate });
    },
  };
}

export const grain = mx_noise_float(positionLocal.mul(86));
const mineral = mx_noise_float(positionLocal.mul(vec3(16, 29, 22)));

export function hide(base: number, edge: number, roughness = 0.60, ridges = 22) {
  const finish = new THREE.MeshStandardNodeMaterial({ roughness, side: THREE.DoubleSide, metalness: 0.035 });
  const folds = uv().x.mul(ridges * tau).add(uv().y.mul(4.5)).cos().mul(0.5).add(0.5).pow(2);
  finish.colorNode = mix(color(base), color(edge), smoothstep(-0.15, 0.89,
    mineral.mul(0.55).add(folds.mul(0.31)).add(uv().y.mul(0.37)).add(grain.mul(0.15))));
  finish.normalNode = bumpMap(folds.mul(0.38).add(grain.mul(0.31)).add(mineral.mul(0.24)), float(0.016));
  return finish;
}

export function tissue(base: number, edge: number, clarity = 0.36, shine = 0.19) {
  const finish = new THREE.MeshPhysicalNodeMaterial({
    transmission: clarity, thickness: 0.15, attenuationDistance: 1.05, attenuationColor: edge,
    roughness: 0.28 + (1 - clarity) * 0.21, ior: 1.12 + (1 - clarity) * 0.17, side: THREE.DoubleSide,
    clearcoat: shine, iridescence: shine * 0.58, depthWrite: !clarity,
  });
  const veins = mx_noise_float(positionLocal.mul(vec3(35, 13, 30)));
  const density = smoothstep(-0.17, 0.92, veins.mul(0.48).add(uv().x.mul(0.45)).add(grain.mul(0.15)));
  finish.colorNode = mix(color(base), color(edge), density);
  finish.normalNode = bumpMap(veins.mul(0.51).add(grain.mul(0.22)), float(0.008));
  if (clarity) finish.transmissionNode = float(clarity).sub(density.mul(0.13)).clamp(0, 1);
  return finish;
}

export function signal(tint: number, strength = 0.70) {
  return new THREE.MeshStandardMaterial({ color: tint, emissive: tint, emissiveIntensity: strength, roughness: 0.49 });
}

export function tube(parent: THREE.Object3D, trail: THREE.Vector3[], radius: number, finish: THREE.Material,
  tip = 0.22, steps = 26, sides = 8) {
  return attachMesh(parent, taperedTube(trail, radius, tip, steps, sides), finish);
}

export function bundle(parent: THREE.Object3D, geometries: THREE.BufferGeometry[], finish: THREE.Material) {
  if (geometries.length === 0) throw new Error("Cannot merge an empty anatomy bundle.");
  const combined = mergeGeometries(geometries);
  geometries.forEach(geometry => geometry.dispose());
  return attachMesh(parent, combined, finish);
}

export function burst(time: number, period: number, duration: number, offset = 0) {
  const t = ((time + offset) % period + period) % period;
  return t < duration ? Math.sin(Math.PI * t / duration) ** 2 : 0;
}

export const near = (a: number, b: number, reach: number) => Math.exp(-((a - b) ** 2) / reach);

export function limb(parent: THREE.Object3D, start: THREE.Vector3, pivot: THREE.Vector3, foot: THREE.Vector3,
  width: number, finish: THREE.Material) {
  return tube(parent, [start, start.clone().lerp(pivot, 0.66), pivot, pivot.clone().lerp(foot, 0.61), foot],
    width, finish, 0.17, 34, 9);
}

export function annulus(parent: THREE.Object3D, radius: number, thickness: number, height: number, finish: THREE.Material) {
  const shape = new THREE.TorusGeometry(radius, thickness, 9, 74);
  shape.rotateX(-Math.PI / 2);
  shape.translate(0, height, 0);
  return attachMesh(parent, shape, finish);
}

export function breathingMesh(geometry: THREE.BufferGeometry,
  deform: (x: number, y: number, z: number, u: number, amt: number) => THREE.Vector3) {
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  const rest = new Float32Array(position.array);
  let last = Number.NaN;
  return (amount: number) => {
    if (Math.abs(amount - last) < 0.003) return;
    for (let i = 0; i < position.count; i++) {
      const pose = deform(rest[i * 3]!, rest[i * 3 + 1]!, rest[i * 3 + 2]!, uv.getX(i), amount);
      position.setXYZ(i, pose.x, pose.y, pose.z);
    }
    position.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    last = amount;
  };
}
