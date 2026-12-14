import * as THREE from "three/webgpu";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { bumpMap, color, float, mix, mx_noise_float, positionLocal, smoothstep, uv } from "three/tsl";
import { random } from "../../engine/genome";
import { growthFromTrace, referenceTrace, type StudyGrowth } from "./growth";
import { observeCanvas, rendererLabel, reactionCue, rhythmStep, studyResources, type StudyTarget, type StudyView } from "./study";

const tau = 2 * Math.PI;
const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
type Curve = THREE.CatmullRomCurve3;
type Member = { tissue: THREE.Mesh; joint: THREE.Group; phase: number; branch: number; rest: number; cadence: number };

function grid(rows: number, columns: number, sample: (u: number, w: number) => THREE.Vector3) {
  const positions: number[] = [];
  const uv: number[] = [];
  const faces: number[] = [];
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= columns; j++) {
      positions.push(...sample(i / rows, j / columns).toArray());
      uv.push(i / rows, j / columns);
      if (i === rows || j === columns) continue;
      const k = i * (columns + 1) + j;
      faces.push(k, k + columns + 1, k + 1, k + 1, k + columns + 1, k + columns + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

function tube(parent: THREE.Object3D, points: THREE.Vector3[], radius: number, material: THREE.Material,
  steps = 32, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points, closed);
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, steps, radius, 6, closed), material);
  parent.add(mesh);
  return mesh;
}

const samples = (curve: Curve, count: number) =>
  Array.from({ length: count }, (_, i) => curve.getPoint(i / (count - 1)));

function stem(growth: StudyGrowth): Curve {
  const swing = growth.axis === "straight" ? 0.13 : 0.67;
  const height = 1.58 + growth.reach * 0.81;
  const points = Array.from({ length: 9 }, (_, i) => {
    const u = i / 8;
    const input = growth.path?.[Math.round(u * (growth.path.length - 1))]?.[0] ?? 0.5;
    return v(swing * (Math.sin(tau * (u - 0.16)) * 0.68 + (input - 0.5) * 0.64),
      height * (1 - 2 * u), 0.2 * Math.sin(u * 5 + 0.4) + (u - 0.5) * 0.12);
  });
  return new THREE.CatmullRomCurve3(points);
}

function materials(growth: StudyGrowth, anomalia: boolean) {
  const base = anomalia ? 0x7d638e : 0xacdfdf;
  const edge = anomalia ? 0xe9a577 : 0x8db1d4;
  const interior = anomalia ? 0x664a46 : 0x833e54;
  const grain = mx_noise_float(positionLocal.mul(91));
  const fiber = mx_noise_float(positionLocal.mul(13)).add(grain.mul(0.18));
  const pigment = smoothstep(-0.15, 0.73, fiber.add(uv().x.mul(0.27)));
  const skin = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, roughness: 0.32, transmission: anomalia ? 0.58 : 0.89,
    thickness: 0.15, ior: 1.14, attenuationDistance: 1.1, attenuationColor: base,
    specularIntensity: 0.52, depthWrite: false, iridescence: anomalia ? 0.38 : 0.15,
  });
  skin.colorNode = mix(color(base), color(edge), pigment);
  skin.normalNode = bumpMap(grain, float(0.008));
  skin.transmissionNode = float(anomalia ? 0.76 : 0.94).sub(pigment.mul(growth.compact ? 0.44 : 0.25));
  skin.thicknessNode = float(0.035).add(pigment.mul(0.22));
  const core = new THREE.MeshStandardNodeMaterial({ color: interior, roughness: 0.58 });
  core.colorNode = mix(color(interior), color(anomalia ? 0x472640 : 0x492132), pigment);
  core.normalNode = bumpMap(grain, float(0.011));
  const vessel = new THREE.MeshStandardMaterial({ color: anomalia ? 0xb69aa8 : 0x558989, roughness: 0.43 });
  const lip = new THREE.MeshStandardMaterial({ color: edge, roughness: 0.37, metalness: 0.08 });
  const lure = new THREE.MeshStandardMaterial({
    color: anomalia ? 0xeab690 : 0x851d36,
    emissive: anomalia ? 0x3f1050 : 0xff1739, emissiveIntensity: anomalia ? 0.24 : 1.45, roughness: 0.46,
  });
  return { skin, core, vessel, lip, lure };
}
type Tissue = ReturnType<typeof materials>;

function siphonophore(parent: THREE.Group, growth: StudyGrowth, tissue: Tissue) {
  const rng = random(growth.seed);
  const main = stem(growth);
  const axes = [main];
  if (growth.axis === "forked" || growth.axis === "curved") {
    const branchCount = growth.axis === "forked" ? 3 : 1;
    for (let i = 0; i < branchCount; i++) {
      const root = main.getPoint(0.27 + i * 0.18);
      const side = i % 2 ? -1 : 1;
      const span = (0.6 + growth.width * 1.24) * (1 - i * 0.12);
      axes.push(new THREE.CatmullRomCurve3([
        root, root.clone().add(v(side * span * 0.3, -0.22, -0.13)),
        root.clone().add(v(side * span * 0.69, -0.4 + (i % 2) * 0.17, 0.26 * side)),
        root.clone().add(v(side * span, -0.78 - growth.reach * 0.31, 0.13 * i)),
      ]));
    }
  }
  const members: Member[] = [];
  const lureShape = new THREE.SphereGeometry(1, 16, 10);
  for (const [j, axis] of axes.entries()) {
    tube(parent, samples(axis, 40), j === 0 ? 0.041 : 0.025, tissue.vessel, 76);
    const count = j === 0 ? growth.parts + 4 : Math.ceil(growth.parts * (0.44 + growth.density * 0.31));
    for (let i = 0; i < count; i++) {
      const u = 0.07 + 0.88 * i / Math.max(1, count - 1);
      const side = growth.motif === "conjoined" ? Math.floor(i / 2) % 2 : i % 2;
      const angle = (side ? 0.26 : -0.26) + Math.sin(i * 1.14 + j) * 0.35 +
        (growth.motif === "inverted" ? 0.65 : 0);
      const bell = new THREE.Group();
      bell.position.copy(axis.getPoint(u));
      const openingAngle = 0.52 + growth.speed * 0.50;
      bell.rotation.set(-0.2 + 0.39 * Math.sin(i + j), angle, side ? openingAngle : -openingAngle);
      parent.add(bell);
      const size = (0.58 + 0.44 * u + rng() * 0.22) * (j ? 0.78 : 1);
      const length = (0.40 + 0.15 * growth.reach) * size;
      const width = (0.17 + growth.width * 0.125) * size;
      const sample = (u: number, w: number) => {
        const a = w * tau;
        const profile = Math.sin(u * 1.91) ** 0.59 * (1 - 0.21 * u ** 7);
        const scallop = 1 + 0.09 * Math.cos(a * 5 + i) * u ** 3;
        return v(width * profile * scallop * Math.cos(a) + 0.10 * u * u,
          -length * u + width * Math.cos(a) * u ** 4 * 0.25,
          width * profile * scallop * Math.sin(a) * 0.72);
      };
      const skin = new THREE.Mesh(grid(25, 30, sample), tissue.skin);
      bell.add(skin);
      tube(bell, Array.from({ length: 25 }, (_, k) => sample(1, k / 25)), width * 0.061, tissue.lip, 36, true);
      for (let rib = 0; rib < 5; rib++) {
        tube(bell, Array.from({ length: 9 }, (_, k) => sample(k / 9, rib / 5 + k * 0.009)), 0.0045 * size, tissue.vessel, 16);
      }
      const node = new THREE.Mesh(lureShape, tissue.core);
      node.position.set(0.041, -length * 0.32, 0);
      node.scale.set(width * 0.32, length * 0.29, width * 0.28);
      bell.add(node);
      members.push({ tissue: skin, joint: bell, branch: j, phase: u * 10 + j * 0.66, rest: bell.rotation.z,
        cadence: 0.76 + u * 0.34 });

      if ((i + j) % (growth.compact ? 2 : 3) !== 0) continue;
      const reach = (0.49 + rng() * 0.50 + growth.reach * 0.41) * (growth.compact ? 0.53 : 1);
      const sx = side === 1 ? -1 : 1;
      const tip = v(sx * reach * 0.91, -reach * 0.75, reach * 0.19);
      tube(bell, [v(0, -length * 0.15), v(sx * reach * 0.37, -reach * 0.18, 0.07),
        v(sx * reach * 0.81, -reach * 0.31, 0.12), tip], 0.006 * size, tissue.vessel, 36);
      const flare = new THREE.Mesh(lureShape, tissue.lure);
      flare.position.copy(tip);
      flare.scale.set(0.029 * size, 0.051 * size, 0.026 * size);
      bell.add(flare);
    }
  }
  const float = new THREE.Mesh(lureShape, tissue.skin);
  float.position.copy(main.getPoint(0));
  float.scale.set(0.12, 0.27, 0.11);
  parent.add(float);
  return { members, structures: axes.length, anatomy: axes.length === 4 ? "Branched candelabrum" : axes.length === 2 ? "Split colony" : "Long chain" };
}

function anomalous(parent: THREE.Group, growth: StudyGrowth, tissue: Tissue) {
  const rng = random(growth.seed);
  const members: Member[] = [];
  const twin = growth.motif === "conjoined";
  const inverse = growth.motif === "inverted";
  const centers = twin ? [v(-0.65, 0.34, 0.19), v(0.67, -0.54, -0.13)] : [v(0, 0)];
  const connections: THREE.Vector3[][] = [];
  const chamber = new THREE.SphereGeometry(1, 24, 16);
  const radius = 0.54 + growth.width * 0.64;
  let branch = 0;
  for (const center of centers) {
    const frame = new THREE.Group();
    frame.position.copy(center);
    frame.rotation.set(0.54 + branch * 0.24, branch * 0.56 - 0.32, branch * 0.6 - 0.30);
    parent.add(frame);
    const arms = Math.max(4, Math.round(growth.parts * (twin ? 0.60 : 1)));
    const yaw = growth.axis === "forked" ? 1.5 : growth.axis === "curved" ? 0.81 : 0.11;
    const h = (0.9 + growth.reach * 0.82) * (twin ? 0.77 : 1);
    const width = radius * (twin ? 0.74 : 1);
    const opening = growth.compact ? 0.37 : 0.85;
    const ring = Array.from({ length: 64 }, (_, i) => {
      const a = i / 64 * tau;
      return v(width * 0.51 * Math.cos(a), Math.sin(a * 3) * h * 0.07 - h * 0.51, width * 0.43 * Math.sin(a));
    });
    if (twin) {
      connections.push(Array.from({ length: 7 }, (_, i) => {
        const index = ((branch ? 32 : 0) + (i - 3) * 3 + 64) % 64;
        return ring[index]!.clone().applyQuaternion(frame.quaternion).add(frame.position);
      }));
    }
    tube(frame, ring, growth.compact ? 0.077 : 0.045, tissue.core, 84, true);
    for (let i = 0; i < arms; i++) {
      const angle = i / arms * tau;
      const shutter = new THREE.Group();
      shutter.position.copy(ring[Math.round(i / arms * 64) % 64]!);
      shutter.rotation.y = -angle;
      frame.add(shutter);
      const side = growth.axis === "forked" && i % 2 ? -1 : 1;
      const bend = (inverse ? -1.65 : 0.48) * yaw + (rng() - 0.5) * 0.32;
      const length = h * (0.83 + rng() * 0.36);
      const sample = (u: number, s: number) => {
        const spread = Math.sin(Math.PI * u) ** 0.74;
        const rib = Math.cos(u * 39 + i * 0.75) * spread * 0.061;
        const twist = u * bend;
        const arc = width * (Math.sin(u * 2.64) * opening + (inverse ? -u * 0.42 : u * 0.29));
        const sweep = (s - 0.5) * spread * (growth.compact ? 0.53 : 0.34) * width;
        return v(arc * Math.cos(twist) - sweep * Math.sin(twist),
          u * length * (side < 0 ? 0.50 : 1) + rib * s,
          arc * Math.sin(twist) + sweep * Math.cos(twist) + (side < 0 ? -u * 0.44 : 0));
      };
      const skin = new THREE.Mesh(grid(46, 18, sample), tissue.skin);
      shutter.add(skin);
      for (const w of [0, 0.48, 1]) {
        tube(shutter, Array.from({ length: 24 }, (_, k) => sample(k / 23, w)), w === 0.48 ? 0.034 : 0.0105,
          w === 0.48 ? tissue.core : tissue.lip, 42);
      }
      for (let j = 2; j < 17; j++) {
        tube(shutter, Array.from({ length: 6 }, (_, k) => sample(j / 18 + Math.sin(k / 5 * Math.PI) * 0.035, k / 5)),
          0.006, tissue.vessel, 9);
      }
      if (i % 2 === 0) {
        const seed = new THREE.Mesh(chamber, tissue.lure);
        seed.position.copy(sample(0.87, 0.48));
        seed.scale.set(0.051, 0.09, 0.044);
        shutter.add(seed);
      }
      members.push({ tissue: skin, joint: shutter, branch, phase: i * (tau / arms), rest: 0, cadence: 1 });
    }
    branch++;
  }
  if (twin) {
    const [a, b] = connections;
    const bridges = a!.map((left, i) => {
      const right = b![b!.length - 1 - i]!;
      return new THREE.CatmullRomCurve3([left, left.clone().lerp(right, 0.31).add(v(0, -0.15, 0.08)),
        left.clone().lerp(right, 0.66).add(v(0.06, 0.10, 0.18)), right]);
    });
    parent.add(new THREE.Mesh(grid(40, 30, (u, w) => {
      const i = Math.min(bridges.length - 2, Math.floor(w * (bridges.length - 1)));
      return bridges[i]!.getPoint(u).lerp(bridges[i + 1]!.getPoint(u), w * (bridges.length - 1) - i);
    }), tissue.skin));
    bridges.forEach((bridge, i) =>
      tube(parent, samples(bridge, 32), i % 3 ? 0.016 : 0.032, i % 2 ? tissue.vessel : tissue.core));
  }
  return { members, structures: centers.length, anatomy: twin ? "Conjoined cavities" : inverse ? "Inverted helix" : "Hollow crown" };
}

export function mountColony({ canvas, report, appearance, controls, params = new URLSearchParams(),
  growth = growthFromTrace(referenceTrace, 47611) }: StudyTarget, anomalia = false): StudyView {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040a10);
  const specimen = new THREE.Group();
  specimen.rotation.set(0.04, -0.25, anomalia ? -0.09 : -0.33);
  scene.add(specimen, new THREE.HemisphereLight(0xc9f0e2, 0x443049, 0.62));
  for (const [color, strength, x, y, z] of [[0xf1dfd5, 3.2, -3, 5, 4], [0xa1b6ff, 3.9, 3, 1, -3], [0xcc85ab, 0.9, 3, -3, 2]]) {
    const light = new THREE.DirectionalLight(color, strength);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const tissue = materials(growth, anomalia);
  const result = anomalia ? anomalous(specimen, growth, tissue) : siphonophore(specimen, growth, tissue);
  const { members } = result;
  canvas.dataset.structures = String(result.structures);
  canvas.dataset.members = String(members.length);
  canvas.dataset.anatomy = result.anatomy;
  const bounds = new THREE.Box3().setFromObject(specimen);
  const center = bounds.getCenter(v(0, 0));
  const size = bounds.getSize(v(0, 0));
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: true, forceWebGL: params.has("fallback") });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.13;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 90);
  const orbit = new OrbitControls(camera, canvas);
  orbit.enablePan = false;
  orbit.enableDamping = true;
  function resetView() {
    const distance = Math.max(4.5, (Math.max(size.y, size.x / camera.aspect) * 0.67 + size.z * 0.20) / Math.tan(35 * Math.PI / 360));
    orbit.target.copy(center);
    camera.position.copy(center).add(v(0, 0.11, distance));
    orbit.minDistance = distance * 0.48;
    orbit.maxDistance = distance * 2;
    orbit.update();
  }
  const runtime = studyResources(scene, renderer, resetView, camera, orbit, canvas, appearance);
  const { signal } = runtime;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  controls?.querySelector("#reset")?.addEventListener("click", resetView, { signal });
  let touched = -1;
  let starting = -Infinity;
  function react(index: number) {
    touched = index;
    starting = performance.now();
    canvas.dataset.reacting = String(index + 1);
  }
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const surfaces = members.map(({ tissue }) => tissue);
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || !runtime.interactive) return;
    const rect = canvas.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(surfaces, false)[0];
    if (!hit) return;
    react(surfaces.findIndex(surface => surface === hit.object));
    event.stopImmediatePropagation();
  }, { capture: true, signal });
  canvas.addEventListener("keydown", event => {
    if (!runtime.interactive || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    react(event.key === "ArrowLeft" ? Math.floor(members.length * 0.27) : Math.floor(members.length * 0.72));
  }, { signal });
  const cue = reactionCue(members.length, react);
  async function start() {
    if (!await runtime.start(() => observeCanvas(canvas, renderer, camera, resetView))) return;
    let time = 0;
    let previous = performance.now();
    await renderer.setAnimationLoop(now => {
      orbit.update();
      if (runtime.idleMotion) time += rhythmStep(Math.max(0, Math.min(0.05, (now - previous) / 1000)), time, appearance);
      cue.update(Math.max(0, Math.min(0.05, (now - previous) / 1000)), runtime.idleMotion && touched < 0);
      previous = now;
      const age = Math.max(0, (now - starting) / 1000);
      const response = age < 1.5 ? (reduced.matches ? 0.78 : 8.6 * age * Math.exp(-4.3 * age)) : 0;
      if (touched >= 0 && age >= 1.5) {
        touched = -1;
        delete canvas.dataset.reacting;
      }
      const target = members[touched];
      for (const [i, member] of members.entries()) {
        const contact = target === member ? response : target && target.branch === member.branch && Math.abs(i - touched) === 1 ? response * 0.42 : 0;
        const cycle = time * growth.cadence * member.cadence * (anomalia ? 2.2 : 4.2) - member.phase;
        const pulse = (Math.sin(cycle - contact * 2.5) * 0.5 + 0.5) ** 5;
        const squeeze = (1 - contact) * pulse * (anomalia ? 0.12 : 0.24) + contact * (anomalia ? 0.36 : 0.59);
        member.joint.scale.set(1 - squeeze, 1 + (anomalia ? -0.19 : 0.32) * squeeze, 1 - squeeze);
        member.joint.rotation.z = member.rest + contact * (i % 2 ? -0.46 : 0.46);
      }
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
    ...runtime.view(() => orbit.dispose(), Object.values(tissue)),
    promptReaction() { if (runtime.interactive && !reduced.matches) cue.prompt(); },
  };
}
