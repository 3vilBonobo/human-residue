import * as THREE from "three";

/** Bend a swept limb in place. The first ring stays fixed and the centerline
 * keeps its segment lengths as the bend travels out from the contact. */
export function attachArticulation(mesh: THREE.Mesh, sides: number, axis: THREE.Vector3) {
  const position = mesh.geometry.getAttribute("position") as THREE.BufferAttribute;
  const normal = mesh.geometry.getAttribute("normal") as THREE.BufferAttribute;
  const rest = Float32Array.from(position.array);
  const restNormals = Float32Array.from(normal.array);
  position.setUsage(THREE.DynamicDrawUsage);
  normal.setUsage(THREE.DynamicDrawUsage);
  const stride = sides + 1;
  const rings = position.count / stride;
  const centers = Array.from({ length: rings }, (_, ring) => {
    const center = new THREE.Vector3();
    for (let side = 0; side < sides; side++) {
      const i = (ring * stride + side) * 3;
      center.x += rest[i]!;
      center.y += rest[i + 1]!;
      center.z += rest[i + 2]!;
    }
    return center.divideScalar(sides);
  });
  const rotation = new THREE.Quaternion();
  const center = new THREE.Vector3();
  const offset = new THREE.Vector3();
  mesh.geometry.computeBoundingSphere();
  mesh.geometry.boundingSphere!.radius += centers[0]!.distanceTo(centers.at(-1)!);
  mesh.userData.bend = (strength: number, origin: number, age: number) => {
    if (strength === 0) {
      position.array.set(rest);
      normal.array.set(restNormals);
      position.needsUpdate = normal.needsUpdate = true;
      return;
    }
    center.copy(centers[0]!);
    for (let ring = 1; ring < rings; ring++) {
      const t = ring / (rings - 1);
      const wave = THREE.MathUtils.smoothstep(t, 0, 0.45) *
        (0.32 + 0.68 * Math.exp(-10 * (t - origin - age * 0.8) ** 2));
      rotation.setFromAxisAngle(axis, strength * 2.8 * wave);
      const base = centers[ring]!;
      center.add(offset.subVectors(base, centers[ring - 1]!).applyQuaternion(rotation));
      for (let side = 0; side < stride; side++) {
        const index = ring * stride + side;
        const i = index * 3;
        offset.fromArray(rest, i).sub(base).applyQuaternion(rotation).add(center);
        position.setXYZ(index, offset.x, offset.y, offset.z);
        offset.fromArray(restNormals, i).applyQuaternion(rotation);
        normal.setXYZ(index, offset.x, offset.y, offset.z);
      }
    }
    position.needsUpdate = normal.needsUpdate = true;
  };
}

/** Raup-inspired growing aperture. The final opening is held fixed across seeds. */
export function growingShell(center: THREE.Vector3, width: number, rise: number, turns: number, ribs: number, shape: number) {
  const rows = 264;
  const columns = 48;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const angle = -Math.PI / 2 + (t - 1) * turns * Math.PI * 2;
    const growth = Math.exp((t - 1) * [1.32, 2.25, 1.65][shape]!) *
      (0.32 + 0.68 * THREE.MathUtils.smoothstep(t, 0, 0.31));
    const radial = width * growth;
    const band = (0.36 + shape * 0.022) * radial;
    const rib = 1 + 0.085 * Math.cos(t * Math.PI * 2 * ribs);
    const lip = 1 + 0.18 * Math.exp(-(((1 - t) * 125) ** 2));
    for (let side = 0; side <= columns; side++) {
      const a = side / columns * Math.PI * 2;
      const section = band * rib * lip * (1 + 0.055 * Math.cos(a * 5 + t * 9));
      const radius = radial + section * Math.cos(a);
      positions.push(center.x + radius * Math.cos(angle), center.y + radius * Math.sin(angle), center.z + rise * (growth - 1) + section * Math.sin(a) * (shape === 0 ? 0.76 : 1.22));
      uvs.push(t, side / columns);
      if (row < rows && side < columns) {
        const index = row * (columns + 1) + side;
        indices.push(index, index + columns + 1, index + 1, index + 1, index + columns + 1, index + columns + 2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
