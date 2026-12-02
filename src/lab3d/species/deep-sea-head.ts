import * as THREE from "three/webgpu";
import { MarchingCubes } from "three/addons/objects/MarchingCubes.js";

type Lobe = { center: THREE.Vector3; radii: THREE.Vector3 };
export const frontEye = { center: new THREE.Vector3(0.54, 0.044, 0.315), radii: new THREE.Vector3(0.163, 0.113, 0.119) };
export const rearEye = { center: new THREE.Vector3(0.66, 0.009, -0.277), radii: new THREE.Vector3(0.099, 0.086, 0.094) };

function ellipsoidDistance(x: number, y: number, z: number, { center, radii }: Lobe) {
  return (Math.hypot((x - center.x) / radii.x, (y - center.y) / radii.y, (z - center.z) / radii.z) - 1) *
    Math.min(radii.x, radii.y, radii.z);
}

function blend(a: number, b: number, width: number) {
  const overlap = Math.max(0, width - Math.abs(a - b)) / width;
  return Math.min(a, b) - overlap * overlap * width * 0.25;
}

/** Sculpt the arm crown and both recessed eye sockets into the same surface. */
export function sculptHead(paths: THREE.Vector3[][], radii: readonly number[]) {
  const lobes: Lobe[] = [
    { center: new THREE.Vector3(0.45, -0.061, 0), radii: new THREE.Vector3(0.35, 0.247, 0.305) },
    { center: new THREE.Vector3(0.30, -0.081, 0), radii: new THREE.Vector3(0.21, 0.178, 0.189) },
    { center: new THREE.Vector3(0.76, -0.126, 0), radii: new THREE.Vector3(0.243, 0.217, 0.268) },
    { center: new THREE.Vector3(0.50, 0.148, 0.183), radii: new THREE.Vector3(0.193, 0.092, 0.090) },
    { center: new THREE.Vector3(0.60, -0.063, 0.203), radii: new THREE.Vector3(0.17, 0.080, 0.103) },
    ...paths.map(([root, next], i) => {
      const radius = radii[i]!;
      return { center: root!.clone().lerp(next!, 0.20), radii: new THREE.Vector3(radius * 1.95, radius * 1.07, radius * 0.91) };
    }),
  ];
  const resolution = 76;
  const capacity = 36000;
  const material = new THREE.MeshBasicMaterial();
  const volume = new MarchingCubes(resolution, material, false, false, capacity);
  const center = new THREE.Vector3(0.56, -0.09, 0);
  const scale = 0.62;
  const spacing = 2 * scale / resolution;
  volume.isolation = 0;
  for (let z = 0; z < resolution; z++) {
    for (let y = 0; y < resolution; y++) {
      for (let x = 0; x < resolution; x++) {
        const px = center.x - scale + x * spacing;
        const py = center.y - scale + y * spacing;
        const pz = center.z - scale + z * spacing;
        let skin = 1;
        for (const lobe of lobes) skin = blend(skin, ellipsoidDistance(px, py, pz, lobe), 0.083);
        skin = Math.max(skin, -ellipsoidDistance(px, py, pz, frontEye), -ellipsoidDistance(px, py, pz, rearEye));
        volume.field[x + y * resolution + z * resolution * resolution] = -skin;
      }
    }
  }
  volume.update();
  const vertexCount = Math.min(volume.geometry.drawRange.count, capacity * 3);
  const geometry = new THREE.BufferGeometry();
  for (const name of ["position", "normal"]) {
    geometry.setAttribute(name, new THREE.Float32BufferAttribute(
      volume.geometry.getAttribute(name).array.slice(0, vertexCount * 3), 3,
    ));
  }
  geometry.scale(scale, scale, scale).translate(center.x, center.y, center.z);
  const positions = geometry.getAttribute("position");
  const uv = new Float32Array(vertexCount * 2);
  for (let i = 0; i < vertexCount; i++) {
    uv[i * 2] = THREE.MathUtils.smoothstep(positions.getX(i), 0.18, 1.05);
    uv[i * 2 + 1] = THREE.MathUtils.smoothstep(positions.getY(i), -0.42, 0.27);
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  volume.geometry.dispose();
  material.dispose();
  return geometry;
}
