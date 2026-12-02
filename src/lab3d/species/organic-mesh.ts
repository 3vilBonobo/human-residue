import * as THREE from "three/webgpu";

export const point = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

export function attachMesh(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material) {
  const mesh = new THREE.Mesh(geometry, material);
  parent.add(mesh);
  return mesh;
}

export function jointAt(parent: THREE.Object3D, position: THREE.Vector3) {
  const joint = new THREE.Group();
  joint.position.copy(position);
  parent.add(joint);
  return joint;
}

export function sampleCurve(count: number, sample: (u: number) => THREE.Vector3) {
  return Array.from({ length: count }, (_, i) => sample(i / (count - 1)));
}

export function surface(rows: number, columns: number, point: (u: number, w: number) => THREE.Vector3) {
  const positions: number[] = [];
  const uv: number[] = [];
  const faces: number[] = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      positions.push(...point(i / rows, j / columns).toArray());
      uv.push(i / rows, j / columns);
      if (i === rows || j === columns) continue;
      const a = i * (columns + 1) + j;
      const b = a + columns + 1;
      faces.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

export function taperedTube(points: THREE.Vector3[], radius: number, tip = 0.28, steps = 30, sides = 8) {
  const curve = new THREE.CatmullRomCurve3(points);
  const tube = new THREE.TubeGeometry(curve, steps, radius, sides, false);
  const vertex = new THREE.Vector3();
  const position = tube.getAttribute("position");
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const center = curve.getPointAt(u);
    const taper = 1 - u ** 0.78 * (1 - tip);
    for (let j = 0; j <= sides; j++) {
      const index = i * (sides + 1) + j;
      vertex.fromBufferAttribute(position, index).sub(center).multiplyScalar(taper).add(center);
      position.setXYZ(index, vertex.x, vertex.y, vertex.z);
    }
  }
  tube.computeVertexNormals();
  return tube;
}
