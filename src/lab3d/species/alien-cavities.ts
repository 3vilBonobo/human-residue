import * as THREE from "three/webgpu";
import { alien, annulus, burst, hide, joint, mesh, near, samples, signal, surface, tau, tissue, tube, v } from "./alien-kit";
import type { StudyTarget } from "./study";

export function mountGulperEel(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, -0.035, -0.39, 0.15);
  const skin = hide(0x1d192c, g.motif === "inverted" ? 0x5d6d83 : 0x695466, 0.61, 43);
  const bladder = tissue(0x220e2c, 0xb66961, g.compact ? 0.14 : 0.38, 0.24);
  const mouth = hide(0x170c1c, 0x512b42, 0.78);
  const teeth = hide(0x442f36, 0xcbb68e, 0.73);
  const light = signal(0xd9a265, 0.27);
  const head = v(0.87, 0.16);
  const cheek = orb(body, head, 0.43, 0.22, 0.29, skin);
  pick(cheek, 0);
  const lower = joint(body, head.clone().add(v(0.058, -0.078)));
  const height = form === 1 ? 1.12 : 0.76;
  const width = (0.50 + g.width * 0.50) * (form === 1 ? 1.10 : 1);
  const pouch = surface(52, 48, (u, w) => {
    const side = Math.sin(w * tau);
    const a = Math.cos(w * tau);
    const profile = Math.sin(u * Math.PI) ** 0.67;
    return v(0.12 + u * 1.08, -0.057 - u * 0.19 - (1 - a) * 0.43 * height * profile,
      width * profile * side * 0.59);
  });
  pick(mesh(lower, pouch, bladder), 0);
  const throat = orb(lower, v(0.57, -0.12), 0.53, 0.083, width * 0.51, mouth);
  pick(throat, 0);
  const fronts = [1, -1].map(side => {
    const edge = (u: number) => v(0.10 + u * 1.16, -0.045 - u * 0.14 + (form === 1 ? 0.26 * Math.sin(Math.PI * u) : 0),
      side * Math.sin(u * Math.PI) ** 0.71 * width * 0.54);
    tube(lower, samples(18, edge), 0.049, skin, 0.64, 41);
    for (let i = 1; i < g.parts * 2; i++) {
      const u = i / (g.parts * 2);
      const base = edge(u);
      tube(lower, [base.clone(), base.clone().add(v(-0.027, 0.063, side * -0.027)),
        base.clone().add(v(-0.056, 0.079 + 0.04 * Math.sin(u * Math.PI), side * -0.050))], 0.011, teeth, 0.075, 7, 5);
    }
    return edge;
  });
  const upper = joint(body, head.clone().add(v(0.019, 0.06)));
  pick(mesh(upper, surface(36, 32, (u, w) => {
    const rim = fronts[0]!(u);
    const arc = Math.sin(Math.PI * u);
    return v(rim.x + Math.sin(w * Math.PI) * arc * 0.075,
      0.01 + rim.y * 0.51 + arc * (0.18 + (form === 1 ? 0.27 : 0.05) * Math.sin(w * Math.PI)),
      (w * 2 - 1) * rim.z * 0.82);
  }), skin), 0);
  for (const side of [-1, 1]) {
    tube(upper, samples(22, u => {
      const rim = fronts[0]!(u);
      return v(rim.x, 0.01 + rim.y * 0.51 + Math.sin(u * Math.PI) * 0.18, rim.z * side * 0.82);
    }), 0.034, skin, 0.31, 33);
  }
  for (const side of [-1, 1]) orb(body, head.clone().add(v(0.16, 0.11, side * 0.21)), 0.063, 0.039, 0.045, light);
  const tail: THREE.Group[] = [];
  let node: THREE.Object3D = body;
  const n = 16;
  for (let i = 0; i < n; i++) {
    const s = 0.14 + g.reach * 0.10 + i * 0.001;
    const root = joint(node, i === 0 ? head.clone().add(v(-0.38, 0.01)) : v(-s, 0));
    const r = (0.16 - 0.14 * i / n) * (1 + g.width * 0.15);
    pick(mesh(root, surface(9, 20, (u, w) => {
      const a = w * tau;
      const line = r * (1 - 0.14 * u + 0.045 * Math.sin(u * Math.PI));
      return v(0.017 - u * (s + 0.049), Math.cos(a) * line * 0.66, Math.sin(a) * line);
    }), skin), i + 1);
    tail.push(root);
    node = root;
  }
  const lure = signal(0xc55183, 0.82);
  orb(node, v(-0.17, 0), 0.045, 0.031, 0.032, lure);
  if (form === 2) {
    for (const side of [-1, 1]) {
      tube(node, [v(-0.10, 0), v(-0.32, side * 0.33, side * 0.14),
        v(-0.54, side * 0.57, side * 0.11)], 0.037, bladder, 0.095, 21);
      orb(node, v(-0.54, side * 0.57, side * 0.11), 0.036, 0.033, 0.020, lure);
    }
  }
  return finish(["Pouch-mouthed gulper", "Hooded jaw gulper", "Fork-lure whip eel"][form]!, "articulated jaw and segmented tail", frame => {
    const t = frame.time * g.cadence;
    const selected = site(frame);
    const contact = selected === 0 ? frame.contact!.strength : 0;
    const fill = burst(t, 6.8, 2.2, 0.45);
    lower.rotation.z = -(0.13 + fill * 0.55 + contact * 0.56);
    upper.rotation.z = 0.09 + fill * 0.23 + contact * 0.25;
    lower.scale.y = 0.78 + fill * 0.42 + contact * 0.22;
    for (const [i, joint] of tail.entries()) {
      const flinch = selected ? frame.contact!.strength * near(i + 1, selected, 1.3) : 0;
      joint.rotation.y = Math.sin(t * 3.2 - i * 0.58) * (0.048 + i * 0.0043) + flinch * 0.38;
      joint.rotation.z = 0.040 * Math.sin(t * 2.31 - i * 0.30) + (i > 6 ? -0.031 : 0.037);
    }
    lure.emissiveIntensity = 0.35 + burst(t, 4.7, 1.5, 1.4) * 0.74;
  });
}

export function mountOpposedTunicate(target: StudyTarget) {
  const { g, form, body, pick, site, finish } = alien(target, 0.085, -0.31, 0.39);
  const hideSkin = tissue(0x352c2e, g.motif === "inverted" ? 0x76845b : 0x9c6d52, g.compact ? 0.11 : 0.23, 0.10);
  const wet = tissue(0x42263b, 0xbd856d, 0.34);
  const inner = hide(0x1e132a, 0x5a3339, 0.61);
  const stalk = hide(0x322c34, 0x655448, 0.74);
  const base = v(0, -1.42);
  const mouths = form === 0 ? [v(-0.66, 0.52, -0.13), v(0.72, 0.50, 0.19)]
    : form === 1 ? [v(-0.20, 1.13, -0.16), v(0.76, -0.12, 0.21)]
      : [v(-0.71, 0.62, 0.15), v(0.69, 0.91, -0.09), v(0.16, -0.06, 0.48)];
  const size = 0.82 + g.width * 0.46;
  const outlets = mouths.map((end, i) => {
    const neck = new THREE.CatmullRomCurve3([base, v((i - 0.5) * 0.15, -0.77, -0.11),
      end.clone().add(v(-end.x * 0.58, -0.40, -0.07)), end]);
    mesh(body, surface(48, 36, (u, w) => {
      const a = w * tau;
      const r = size * (0.16 + 0.27 * Math.sin(Math.PI * u) ** 0.71) * (1 + 0.09 * Math.cos(a * 6 + u * 4));
      return neck.getPoint(u).add(v(r * Math.cos(a), 0.18 * r * Math.cos(a), r * Math.sin(a)));
    }), hideSkin);
    const mouth = joint(body, end);
    mouth.rotation.set((i % 2 ? 0.46 : 0.72), 0, (i % 2 ? -0.65 : 0.70));
    const diaphragm = joint(mouth, v(0, -0.06));
    pick(mesh(diaphragm, surface(25, 40, (u, w) => {
      const a = w * tau;
      const fringe = 1 + (0.12 + 0.07 * u) * Math.cos(a * (6 + i * 2));
      const r = (0.14 + u ** 1.8 * 0.21) * fringe * size;
      return v(r * Math.cos(a), u * 0.26, r * Math.sin(a));
    }), wet), i);
    pick(annulus(diaphragm, 0.33 * size, 0.026, 0.26, wet), i);
    pick(mesh(mouth, surface(9, 30, (u, w) => {
      const a = w * tau;
      return v(0.17 * u * Math.cos(a), -0.09 + u * u * 0.08, 0.16 * u * Math.sin(a));
    }), inner), i);
    return diaphragm;
  });
  tube(body, [base.clone().add(v(-0.48, -0.11, 0.10)), v(-0.31, -1.48, 0.06), base,
    v(0.37, -1.54, 0.05), v(0.55, -1.58, -0.11)], 0.093, stalk, 0.26, 34);
  return finish(["Opposed siphons", "Stacked siphon pair", "Three-mouth tunicate"][form]!, `${outlets.length} independent siphons`, frame => {
    const t = frame.time * g.cadence;
    const hit = site(frame);
    for (const [i, diaphragm] of outlets.entries()) {
      const inhale = (1 + Math.sin(t * 2.4 - i * 1.62)) * .055;
      const shut = Math.min(1, inhale + burst(t, 6.1, 1.22, i * -1.68) * .48 + (hit === i ? frame.contact!.strength : 0));
      diaphragm.scale.set(1 - shut * 0.76, 1 - shut * 0.51, 1 - shut * 0.76);
      diaphragm.rotation.y = shut * (i % 2 ? -0.21 : 0.19);
    }
  });
}

export function mountHollowBellows(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, -0.12, -0.23, 0.35);
  const shell = hide(0x353440, g.motif === "inverted" ? 0x628e8b : 0xbdb481, 0.72, 27);
  const muscle = tissue(0x371533, 0xb66b64, 0.28);
  const opening = hide(0x1c1221, 0x663344, 0.57);
  const cores = form === 0 ? [v(0, 0)] : form === 1 ? [v(-0.72, -0.14), v(0.72, 0.17, 0.07)]
    : [v(-0.86, 0.39), v(0.84, 0.35, -0.08), v(0.04, -0.73, 0.18)];
  const chambers: { pad: THREE.Group; vents: THREE.Group[] }[] = [];
  const ribs = 7 + Math.round(g.parts * 0.43);
  for (const [i, center] of cores.entries()) {
    const frame = joint(body, center);
    frame.rotation.z = form === 0 ? -0.15 : (i - 0.67) * 0.53;
    const scale = cores.length === 1 ? 1 : cores.length === 2 ? 0.70 : 0.58;
    frame.scale.setScalar(scale);
    const breadth = 0.77 + g.width * 0.39;
    const axial = 1.08 + g.reach * 0.27;
    const pad = joint(frame, v(0, 0));
    pick(mesh(pad, surface(56, 48, (u, w) => {
      const a = w * tau;
      const folds = 1 + 0.19 * Math.cos(u * 11 * tau);
      const profile = Math.sin(Math.PI * u) ** 0.57 * folds;
      return v(Math.cos(a) * profile * breadth * 0.65, (2 * u - 1) * axial * 0.85, Math.sin(a) * profile * breadth * 0.49);
    }), muscle), i);
    const vents = [-1, 1].map(side => {
      const jointed = joint(frame, v(0, side * axial));
      pick(annulus(jointed, breadth * 0.40, 0.043, 0, shell), i);
      const dark = orb(jointed, v(0, -side * 0.035), breadth * 0.33, 0.066, breadth * 0.33, opening);
      pick(dark, i);
      return jointed;
    });
    for (let j = 0; j < ribs; j++) {
      const a = j / ribs * tau;
      const radial = (r: number, y: number) => v(Math.cos(a) * r * breadth, y, Math.sin(a) * r * breadth);
      pick(tube(frame, [radial(0.40, -axial), radial(0.74, -axial * 0.55), radial(0.88, 0),
        radial(0.81, axial * 0.51), radial(0.40, axial)], 0.045, shell, 0.62, 36), i);
    }
    chambers.push({ pad, vents });
  }
  if (cores.length > 1) {
    cores.slice(1).forEach(center => tube(body, [cores[0]!.clone(), cores[0]!.clone().lerp(center, 0.5).add(v(0, -0.11, -0.31)),
      center.clone()], 0.16, shell, 0.81, 32));
  }
  return finish(["Suspended bellows", "Paired saddle bellows", "Three-lobed bellows"][form]!,
    `${cores.length} breathing ${cores.length === 1 ? "chamber" : "chambers"}`, frame => {
    const t = frame.time * g.cadence;
    const hit = site(frame);
    for (const [i, { pad, vents }] of chambers.entries()) {
      const squeeze = Math.min(1, burst(t, 7.4, 1.8, i * -0.88) * 0.56 + (hit === i ? frame.contact!.strength * 0.94 : 0));
      pad.scale.set(1 - squeeze * 0.35, 1 - squeeze * 0.62, 1 - squeeze * 0.35);
      for (const vent of vents) vent.scale.set(1 - squeeze * 0.18, 1, 1 - squeeze * 0.18);
    }
  });
}
