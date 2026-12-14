import * as THREE from "three/webgpu";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  bumpMap, color, float, mix, mx_noise_float, normalView, positionLocal,
  positionViewDirection, smoothstep, uv, vec3,
} from "three/tsl";
import { random } from "../../engine/genome";

import { observeCanvas, rendererLabel, reactionCue, rhythmStep, studyResources, type StudyTarget, type StudyView } from "./study";

export function mountCombJelly({ canvas, report, appearance, controls, params = new URLSearchParams(), growth }: StudyTarget): StudyView {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04090f);
  const animal = new THREE.Group();
  animal.rotation.set(0.10, -0.22, -0.32);
  scene.add(animal, new THREE.HemisphereLight(0xcbefff, 0x412034, 0.53));

  function light(color: number, strength: number, x: number, y: number, z: number) {
    const lamp = new THREE.DirectionalLight(color, strength);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  }
  light(0xdeefff, 3.2, -3, 5, 4);
  light(0x7ca9ff, 3.6, 2, 1, -3);
  light(0xe9a4bd, 1.4, 3, -3, 2);

  function patch(rows: number, columns: number, point: (u: number, w: number) => THREE.Vector3) {
    const positions: number[] = [];
    const coordinates: number[] = [];
    const faces: number[] = [];
    for (let i = 0; i <= rows; i++) {
      for (let j = 0; j <= columns; j++) {
        positions.push(...point(i / rows, j / columns).toArray());
        coordinates.push(i / rows, j / columns);
        if (i === rows || j === columns) continue;
        const a = i * (columns + 1) + j;
        const b = a + columns + 1;
        faces.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(coordinates, 2));
    geometry.setIndex(faces);
    geometry.computeVertexNormals();
    return geometry;
  }

  function bodyAt(u: number, a: number) {
    const width = growth ? 0.78 + growth.width * 0.58 : 1;
    const profile = Math.sin(Math.PI * u) ** 0.61 * (0.50 + u * 0.55) * width;
    const rib = 1 + 0.049 * Math.cos(a * 8 + u * 1.5);
    const bend = growth?.axis === "curved" ? 0.26 : growth?.axis === "forked" ? -0.18 : 0.075;
    const length = growth ? 0.8 + growth.reach * 0.52 : 1;
    return v(profile * rib * Math.cos(a) + bend * Math.sin(u * 3.6),
      (1.78 - 3.22 * u) * length, profile * rib * Math.sin(a) * 0.77);
  }

  const mantleMaterial = new THREE.MeshPhysicalNodeMaterial({
    transmission: 0.94, thickness: 0.22, attenuationDistance: 1.5,
    attenuationColor: 0x9abbd1, ior: 1.08, roughness: 0.19, depthWrite: false, specularIntensity: 0.42,
  });
  const grain = mx_noise_float(positionLocal.mul(46));
  const bodyTissue = mx_noise_float(positionLocal.mul(9)).add(grain.mul(0.16));
  const bodyWall = smoothstep(-0.02, 0.66, bodyTissue);
  mantleMaterial.colorNode = mix(color(0xd0e7e5), color(0x768aab), bodyWall);
  mantleMaterial.transmissionNode = float(0.98).sub(bodyWall.mul(0.15));
  mantleMaterial.thicknessNode = float(0.07).add(bodyWall.mul(0.34));
  mantleMaterial.normalNode = bumpMap(grain, float(0.006));
  const mantle = new THREE.Mesh(patch(90, 100, (u, w) => bodyAt(u, -w * tau)), mantleMaterial);
  animal.add(mantle);

  function vessel(points: THREE.Vector3[], radius: number, material: THREE.Material) {
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(12, points.length * 3), radius, 6), material);
  }

  const gutMaterial = new THREE.MeshStandardNodeMaterial({ roughness: 0.62, color: 0x702640 });
  gutMaterial.colorNode = mix(color(0x491328), color(0xb14953),
    smoothstep(-0.30, 0.47, mx_noise_float(positionLocal.mul(9)).add(grain.mul(0.15))));
  gutMaterial.normalNode = bumpMap(grain, float(0.018));
  const gutGeometry = patch(48, 36, (u, w) => {
    const a = -w * tau;
    const width = Math.sin(Math.PI * u) ** 0.75 * (0.12 + u * 0.16);
    const folds = 1 + Math.cos(a * 5 + u * 10) * 0.13 + Math.cos(u * 45) * 0.09;
    return v(width * folds * Math.cos(a) + 0.08 * Math.sin(u * 5),
      1.27 - u * 2.45, width * folds * Math.sin(a) * 0.66 - 0.02);
  });
  const gut = new THREE.Mesh(gutGeometry, gutMaterial);
  if (growth) gut.scale.y = 0.72 + growth.reach * 0.45;
  animal.add(gut);

  const canalMaterial = new THREE.MeshStandardMaterial({ color: 0xaf7582, roughness: 0.63 });
  const paleTube = new THREE.MeshStandardMaterial({ color: 0x879baa, roughness: 0.63 });
  if (growth?.motif === "conjoined") {
    const twin = new THREE.Mesh(gutGeometry, gutMaterial);
    twin.scale.set(0.56, 0.59, 0.59);
    twin.position.set(-0.2, -0.25, 0.19);
    twin.rotation.z = -0.19;
    animal.add(twin, vessel([v(-0.06, 0.28, 0), v(-0.14, 0.10, 0.16), v(-0.22, -0.34, 0.19)], 0.029, canalMaterial));
  }
  for (let branch = 0; branch < 8; branch++) {
    const angle = branch / 8 * tau + 0.24;
    const points = Array.from({ length: 19 }, (_, i) => {
      const u = i / 18;
      const p = bodyAt(0.13 + u * 0.72, angle + 0.14 * Math.sin(u * 7 + branch));
      p.x *= 0.37 + 0.41 * Math.sin(u * Math.PI * 0.92);
      p.z *= 0.54 + 0.27 * Math.sin(u * Math.PI);
      return p;
    });
    animal.add(vessel(points, branch % 2 ? 0.009 : 0.016, branch % 2 ? paleTube : canalMaterial));
  }

  const lobeMaterial = new THREE.MeshPhysicalNodeMaterial({
    color: 0x9abacd, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    roughness: 0.31, specularIntensity: 0.42, iridescence: 0.15,
  });
  const span = uv().y;
  const grazing = normalView.dot(positionViewDirection).abs().oneMinus().pow(2);
  const fibers = mx_noise_float(positionLocal.mul(vec3(23, 8, 24)));
  lobeMaterial.colorNode = mix(color(0x8094af), color(0xc5cfe3), grazing.add(fibers.mul(0.26)).clamp(0, 1));
  lobeMaterial.opacityNode = float(0.15).add(grazing.mul(0.30))
    .add(smoothstep(0.84, 0.99, span).mul(0.28)).add(fibers.mul(0.09)).clamp(0.08, 0.79);

  const lobeVeins = new THREE.MeshStandardMaterial({
    color: 0xa2b4c6, transparent: true, opacity: 0.36, roughness: 0.49, depthWrite: false,
  });
  const bellRim = new THREE.MeshStandardMaterial({
    color: 0xabc4d8, transparent: true, opacity: 0.56, roughness: 0.42, depthWrite: false,
  });
  function lobePoint(side: number, u: number, s: number, offset: number, depth: number) {
    const root = bodyAt(0.41 + 0.55 * u + offset, side > 0 ? depth : Math.PI - depth);
    const spread = Math.sin(Math.PI * u) ** 0.80;
    const frill = Math.sin(u * 31 + side * 0.65) * 0.038 + Math.sin(u * 55) * 0.015;
    const openness = growth ? (growth.compact ? 0.51 : 0.86 + growth.width * 0.55) : 1;
    const width = ((side > 0 ? 0.89 : 0.58) + 0.38 * u + frill) * spread * openness;
    root.x += side * width * s;
    const direction = growth?.motif === "inverted" ? -0.84 : 1;
    root.y -= direction * (0.16 + (side > 0 ? 0.35 : 0.50) * u) * spread * s;
    root.z += (0.30 * Math.sin(s * Math.PI * 0.86) + 0.28 * s * s) * spread
      + frill * s * s * spread * 1.6;
    return root;
  }

  function makeLobe(side: number, offset = 0, depth = 0.74) {
    const point = (u: number, s: number) => lobePoint(side, u, s, offset, depth);
    const tissue = new THREE.Mesh(patch(62, 30, point), lobeMaterial);
    const rim = vessel(Array.from({ length: 54 }, (_, i) => point(i / 53, 1)), 0.013, bellRim);
    const veins = Array.from({ length: 13 }, (_, i) => vessel(
      Array.from({ length: 8 }, (_, j) => {
        const s = j / 8;
        return point(0.11 + 0.060 * i + s * (0.038 + 0.02 * Math.sin(i)), s).add(v(0, 0, 0.006));
      }), i % 3 === 0 ? 0.0058 : 0.0032, lobeVeins,
    ));
    const parts = [tissue, rim, ...veins].map(mesh => {
      mesh.renderOrder = 2;
      const position = mesh.geometry.getAttribute("position") as THREE.BufferAttribute;
      const rest = new Float32Array(position.array);
      position.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      animal.add(mesh);
      return { mesh, position, rest };
    });
    return { side, tissue, parts };
  }
  const lobes = [makeLobe(-1), makeLobe(1)];
  if (growth?.axis === "forked") lobes.push(makeLobe(1, -0.31, -0.45), makeLobe(-1, -0.24, -0.7));
  else if (growth?.axis === "curved") lobes.push(makeLobe(1, -0.20, -0.9));

  // Each raised plate pitches around its attachment. Its highlight comes from
  // the moving surface normal and thin film response to the scene lights.
  const plate = patch(8, 8, (u, w) => {
    const edge = 2 * w - 1;
    return v(edge * (0.68 + 0.32 * u), 0.36 * (1 - edge * edge) * u + 0.09 * Math.sin(u * Math.PI),
      u * (1 - 0.23 * edge * edge));
  });
  const combMaterial = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, roughness: 0.29, iridescence: 0.74, iridescenceIOR: 1.37,
    iridescenceThicknessMinimum: 165, iridescenceThicknessMaximum: 410, specularIntensity: 0.72,
  });
  const angleHue = normalView.dot(positionViewDirection).abs();
  const film = mix(color(0x426e89), color(0xefaec1), smoothstep(0.17, 0.56, angleHue));
  const cilia = uv().y.mul(8 * tau).cos().mul(0.08).add(0.92);
  combMaterial.colorNode = mix(film, color(0xade0bd), smoothstep(0.55, 0.91, angleHue))
    .mul(smoothstep(0.02, 0.52, uv().x).mul(0.50).add(0.50)).mul(cilia);
  const railMaterial = new THREE.MeshStandardMaterial({ color: 0x556f81, roughness: 0.56 });
  const columns = growth ? 10 + growth.parts * 2 : 34;
  const rowCount = growth?.motif === "inverted" ? 6 : 8;
  const combs = new THREE.InstancedMesh(plate, combMaterial, rowCount * columns);
  combs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  combs.frustumCulled = false;
  animal.add(combs);
  const rng = random(growth?.seed ?? 64199);
  const pitch = new THREE.Vector3(1, 0, 0);
  const placements = Array.from({ length: rowCount }, (_, row) => {
    const angle = (row + 0.36) * tau / rowCount;
    const rowAt = (u: number) => bodyAt(u, angle + 0.13 * Math.sin(u * 5));
    const rail = Array.from({ length: 32 }, (_, i) => rowAt(0.085 + i / 31 * 0.79));
    animal.add(vessel(rail, 0.008, railMaterial));
    return Array.from({ length: columns }, (_, index) => {
      const u = 0.093 + index / (columns - 1) * 0.77;
      const p = rowAt(u);
      const tangent = rowAt(u - 0.002).sub(rowAt(u + 0.002)).normalize();
      const outward = v(Math.cos(angle), 0, Math.sin(angle));
      outward.addScaledVector(tangent, -outward.dot(tangent)).normalize();
      const sideways = new THREE.Vector3().crossVectors(tangent, outward).normalize();
      p.addScaledVector(outward, 0.013);
      const base = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(sideways, tangent, outward));
      const size = (0.73 + rng() * 0.27) * Math.sin(u * Math.PI) ** 0.41;
      return { p, base, size, phase: u * 22 + row * 0.42, side: Math.sign(p.x - 0.075) };
    });
  }).flat();

  const renderer = new THREE.WebGPURenderer({ canvas, antialias: true,
    forceWebGL: params.has("fallback") });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 45);
  const orbit = new OrbitControls(camera, canvas);
  orbit.enablePan = false;
  orbit.enableDamping = true;
  function resetView() {
    const distance = Math.max(6.65, 6.55 / camera.aspect);
    camera.position.set(0, 0.06, distance);
    orbit.target.set(0, -0.07, 0);
    orbit.minDistance = distance * 0.55;
    orbit.maxDistance = distance * 1.7;
    orbit.update();
  }
  const runtime = studyResources(scene, renderer, resetView, camera, orbit, canvas, appearance);
  const { signal } = runtime;
  controls?.querySelector("#reset")?.addEventListener("click", resetView, { signal });

  canvas.dataset.lobes = String(lobes.length);
  canvas.dataset.combPlates = String(placements.length);
  let reaction: { index: number; y: number; started: number; } | undefined;
  function react(index: number, y: number) {
    reaction = { index, y, started: performance.now() };
    canvas.dataset.reacting = index === 0 ? "left" : index === 1 ? "right" : `lobe-${index + 1}`;
  }
  canvas.addEventListener("keydown", event => {
    if (!runtime.interactive || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    react(event.key === "ArrowLeft" ? 0 : 1, -0.82);
  }, { signal });
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const hitSurfaces = lobes.map(lobe => lobe.tissue);
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || !runtime.interactive) return;
    const box = canvas.getBoundingClientRect();
    pointer.set((event.clientX - box.left) / box.width * 2 - 1, 1 - (event.clientY - box.top) / box.height * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(hitSurfaces, false)[0];
    if (!hit) return;
    react(hitSurfaces.findIndex(surface => surface === hit.object), animal.worldToLocal(hit.point).y);
    event.stopImmediatePropagation();
  }, { capture: true, signal });

  let deformedLobe = -1;
  function foldLobe(index: number, y: number, strength: number) {
    for (const [iLobe, lobe] of lobes.entries()) {
      if (iLobe !== index && iLobe !== deformedLobe) continue;
      for (const { mesh, position, rest } of lobe.parts) {
        for (let i = 0; i < position.count; i++) {
          const x = rest[3 * i]!;
          const h = rest[3 * i + 1]!;
          const z = rest[3 * i + 2]!;
          const distal = THREE.MathUtils.smoothstep(Math.abs(x - 0.075), 0.37, 1.13);
          const locality = 0.33 + 0.67 * Math.exp(-((h - y) ** 2) / 0.29);
          const fold = iLobe === index ? strength * distal * locality : 0;
          position.setXYZ(i, x - lobe.side * fold * 0.35, h + fold * 0.22, z + fold * 0.29);
        }
        position.needsUpdate = true;
        mesh.geometry.computeVertexNormals();
        if (mesh === lobe.tissue) mesh.geometry.computeBoundingSphere();
      }
    }
    deformedLobe = index;
  }

  const transform = new THREE.Object3D();
  const rotation = new THREE.Quaternion();
  const cue = reactionCue(lobes.length, index => react(index, -0.82));
  async function start() {
    if (!await runtime.start(() => observeCanvas(canvas, renderer, camera, resetView))) return;
    let time = 0;
    let previous = performance.now();
    let lastFold = -Infinity;
    await renderer.setAnimationLoop(now => {
      orbit.update();
      if (runtime.idleMotion) time += rhythmStep(Math.min(0.05, Math.max(0, (now - previous) / 1000)), time, appearance);
      cue.update(Math.max(0, Math.min(0.05, (now - previous) / 1000)), runtime.idleMotion && !reaction);
      previous = now;
      const age = reaction ? Math.max(0, (now - reaction.started) / 1000) : 0;
      if (reaction && age >= (reduced.matches ? 0.80 : 1.45)) {
        reaction = undefined;
        delete canvas.dataset.reacting;
      }
      const strength = reaction ? (reduced.matches ? 0.62 : 9.5 * age * Math.exp(-4.05 * age)) : 0;
      if ((reaction || deformedLobe >= 0) && now - lastFold > 20) {
        foldLobe(reaction?.index ?? -1, reaction?.y ?? 0, strength);
        lastFold = now;
      }
      for (const [i, placement] of placements.entries()) {
        const affected = reaction && lobes[reaction.index]!.side === placement.side
          ? strength * Math.exp(-((placement.p.y - reaction.y) ** 2) / 0.55) : 0;
        const wave = time * (growth ? 5.2 + growth.cadence * 4.8 : 10.3) - placement.phase - affected * 2.7;
        const beat = (Math.sin(wave) + Math.sin(2 * wave + 0.6) * 0.28) * 0.75;
        transform.position.copy(placement.p);
        transform.quaternion.copy(placement.base).multiply(rotation.setFromAxisAngle(pitch, beat * (1 - affected * 0.71)));
        transform.scale.set(0.063 * placement.size, 0.080 * placement.size, 0.131 * placement.size);
        transform.updateMatrix();
        combs.setMatrixAt(i, transform.matrix);
      }
      combs.instanceMatrix.needsUpdate = true;
      runtime.render(now);
    });
    if (!signal.aborted) report(rendererLabel(renderer));
  }

  void start().catch(error => {
    if (signal.aborted) return;
    report("The renderer could not start.");
    console.error(error);
  });
  return {
    ...runtime.view(() => orbit.dispose()),
    promptReaction() { if (runtime.interactive && !reduced.matches) cue.prompt(); },
  };
}
