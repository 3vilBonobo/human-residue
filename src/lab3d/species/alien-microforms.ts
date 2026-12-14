import * as THREE from "three/webgpu";
import { taperedTube } from "./organic-mesh";
import { alien, breathingMesh, bundle, burst, hide, joint, mesh, near, samples, signal, surface, tau, tissue, tube, v } from "./alien-kit";
import type { StudyTarget } from "./study";

export function mountSplitSilica(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, -0.31, -0.38, 0.21);
  const mineral = tissue(0x426774, g.motif === "inverted" ? 0xc1aa90 : 0xa2d5ce, 0.31, 0.36);
  const rim = hide(0x2d3e50, 0xb9c9b2, 0.48, 34);
  const cilia = tissue(0x72626b, 0xc6a0ad, 0.16);
  const cytoplasm = tissue(0x2a3644, 0x48715d, 0.49);
  const organ = signal(0xd58c4c, 0.21);
  const sites = form === 0 ? [v(0, 0)] : form === 1 ? [v(-0.74, 0.25), v(0.66, -0.20, -0.14)] :
    [v(-0.75, -0.28), v(0.54, 0.44, -0.19), v(0.62, -0.76, 0.14)];
  const halves: { root: THREE.Group; fringe: THREE.Group; rest: number; site: number; side: number }[] = [];
  for (const [j, center] of sites.entries()) {
    const bodylet = joint(body, center);
    bodylet.rotation.set(j * 0.14, j * 0.22, form === 2 ? (j - 0.82) * 0.63 : j * 0.46);
    const scale = form === 0 ? 1 : form === 1 ? 0.66 : 0.60 - j * 0.045;
    bodylet.scale.setScalar(scale);
    const length = (1.09 + g.reach * 0.32) * (form === 1 ? 0.91 : 1);
    const peak = 0.47 + g.width * 0.32;
    const width = (u: number) => form === 0 ? Math.sin(Math.PI * u) ** 0.53 * peak
      : Math.min(1, u * 5, (1 - u) * 5) * peak * (1 + 0.14 * Math.sin(u * tau));
    orb(bodylet, v(0, 0, -0.05), length * 0.88, peak * 0.66, 0.27, cytoplasm);
    for (let k = 0; k < 7; k++) orb(bodylet, v(-0.72 + k * 0.22, Math.sin(k * 1.6) * 0.12, 0.17), 0.039, 0.039, 0.042, organ);
    for (const side of [-1, 1]) {
      const pivot = joint(bodylet, v(0, side * 0.099));
      const shape = new THREE.Shape();
      shape.moveTo(-length, 0.012);
      for (let i = 1; i <= 30; i++) {
        const u = i / 30;
        shape.lineTo((2 * u - 1) * length, side * (0.012 + width(u)));
      }
      shape.closePath();
      const pores = 13 + g.parts;
      for (let i = 1; i < pores - 1; i++) {
        const u = 0.085 + i / pores * 0.83;
        const spread = width(u);
        for (const row of [0.29, 0.61, 0.82]) {
          if (spread < 0.19 && row > 0.70) continue;
          const opening = new THREE.Path();
          opening.absellipse((2 * u - 1) * length + (row - 0.55) * 0.025, side * spread * row,
            0.018 + spread * 0.014, 0.014 + spread * 0.014, 0, tau, false, 0);
          shape.holes.push(opening);
        }
      }
      const plate = new THREE.ExtrudeGeometry(shape, { depth: 0.19, bevelEnabled: false, curveSegments: 6 });
      plate.translate(0, 0, 0.10);
      pick(mesh(pivot, plate, mineral), j);
      tube(pivot, samples(39, u => v((2 * u - 1) * length, side * (0.012 + width(u)), 0.28)), 0.022, rim, 0.98, 54);
      tube(pivot, [v(-length, 0.012, 0.28), v(0, 0.012, 0.28), v(length, 0.012, 0.28)], 0.017, rim, 0.89, 39);
      const fringe = joint(pivot, v(0, -side * 0.004, 0.20));
      const hairs = Array.from({ length: 28 }, (_, k) => {
        const x = (-0.84 + 1.68 * k / 27) * length;
        return taperedTube([v(x, 0), v(x + 0.03, -side * 0.082, 0.035),
          v(x + 0.067, -side * 0.16, 0.070)], 0.0058, 0.10, 7, 5);
      });
      bundle(fringe, hairs, cilia);
      halves.push({ root: pivot, rest: side * 0.099, fringe, site: j, side });
    }
  }
  if (sites.length > 1) tube(body, sites.map(center => center.clone().add(v(0, 0, -0.10))), 0.10, cytoplasm, 0.71, 34);
  return finish(["Pierced silica valve", "Offset paired valves", "Three-part silica box"][form]!, `${sites.length * 2} sliding valves`, frame => {
    const t = frame.time * g.cadence;
    const hit = site(frame);
    for (const half of halves) {
      const exposure = Math.min(1, burst(t, 6.2, 1.84, half.site * 0.44) * 0.57 +
        (hit === half.site ? frame.contact!.strength * 0.84 : 0));
      half.root.position.y = half.rest + half.side * exposure * 0.23;
      half.root.position.x = half.side * exposure * 0.12;
      half.fringe.scale.y = 0.21 + exposure * 1.21;
      half.fringe.rotation.y = Math.sin(exposure * Math.PI) * half.side * 0.19;
    }
  });
}

export function mountChamberedCell(target: StudyTarget) {
  const { g, form, rng, body, orb, pick, site, finish } = alien(target, 0.27, -0.29, 0.25);
  const carbonate = hide(0x5d5454, g.motif === "inverted" ? 0xa9a796 : 0xddd4ab, 0.79, 45);
  const inner = hide(0x382a34, 0x805752, 0.69, 37);
  const fiber = tissue(0x50443e, 0xb8a5ae, 0.18);
  const chambers: { strands: THREE.Group; index: number; axis: number }[] = [];
  const count = 6 + Math.round(g.parts * 0.61);
  const axes = form === 2 ? [-1, 1] : [0];
  for (const branch of axes) {
    function axis(u: number) {
      return form === 0 ? v(-1.36 + u * 2.71, -0.23 + u * 0.34 + 0.17 * Math.sin(u * 3.4), -0.13 + u * 0.31)
        : form === 1 ? v(-1.16 + u * 2.30, -0.76 + Math.sin(u * 2.58) * 1.46, 0.24 * Math.sin(u * tau))
          : v((u ** 1.25) * branch * 1.59, -1.02 + u * 2.17, 0.25 * Math.sin(u * 4 + branch) + branch * u * 0.16);
    }
    tube(body, samples(26, axis), 0.11, inner, 0.81, 43);
    const n = axes.length > 1 ? Math.ceil(count * 0.68) : count;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.2) / n;
      const jointed = joint(body, axis(u));
      const id = chambers.length;
      const size = (0.12 + Math.sin(Math.PI * u * 0.70) * 0.25 + 0.040 * rng()) *
        (0.85 + g.width * 0.32) * (i % 3 === 1 ? 0.80 : 1);
      pick(mesh(jointed, surface(31, 36, (t, w) => {
        const a = w * tau;
        const profile = Math.sin(t * Math.PI) ** 0.61;
        const grains = 1 + 0.077 * Math.cos(a * 11 + t * 7) + 0.05 * Math.sin(t * 34 + a * 4);
        return v((t * 2 - 1) * size * 0.54, size * profile * Math.cos(a) * grains, size * 0.91 * profile * Math.sin(a) * grains);
      }), carbonate), id);
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * tau + i * 0.63;
        const latch = v(0.038, Math.cos(a) * size * 0.94, Math.sin(a) * size * 0.87);
        orb(jointed, latch, 0.032, 0.027, 0.028, inner);
      }
      const strands = joint(jointed, v(0, 0, size * 0.55));
      const felt: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 8; k++) {
        const angle = k / 8 * tau + i * 0.49;
        const span = (0.17 + rng() * 0.30) * (g.compact ? 0.76 : 1);
        const f = (u: number) => v(Math.cos(angle) * span * u + u * u * 0.10, Math.sin(angle) * span * u,
          (0.23 + span * 0.40) * u ** 0.87);
        felt.push(taperedTube(samples(8, f), 0.008, 0.1, 12, 5));
        if (k % 2 === 0) {
          const start = f(0.5);
          const end = f(0.85).add(v(0.09, -0.11, 0.045));
          felt.push(taperedTube([start, start.clone().lerp(end, 0.55).add(v(0, 0.027)), end], 0.005, 0.06, 9, 5));
        }
      }
      pick(bundle(strands, felt, fiber), id);
      chambers.push({ strands, index: i, axis: branch });
    }
  }
  return finish(["Mineral chamber train", "Arced test chain", "Bifurcated cell test"][form]!, `${chambers.length} enclosed chambers`, frame => {
    const hit = site(frame);
    const selected = hit === undefined ? undefined : chambers[hit];
    const t = frame.time * g.cadence;
    for (const cell of chambers) {
      const withdraw = selected && selected.axis === cell.axis ? frame.contact!.strength * near(selected.index, cell.index, 0.85) : 0;
      const reach = 0.73 + burst(t, 6.8, 2.1, cell.index * 0.29) * 0.36;
      cell.strands.scale.setScalar(Math.max(0.13, reach - withdraw * 0.83));
      cell.strands.rotation.z = withdraw * 0.43 + reach * 0.09;
    }
  });
}

export function mountFlagellateLantern(target: StudyTarget) {
  const { g, form, rng, body, orb, pick, site, finish } = alien(target, 0.15, -0.39, 0.31);
  const armor = hide(0x18202d, g.motif === "inverted" ? 0x6da292 : 0x767099, 0.62, 33);
  const spine = tissue(0x34304a, 0x8d8387, 0.27);
  const filament = tissue(0x483a59, 0x9496c2, 0.29);
  const lamp = signal(0x409fb6, 0.19);
  const underlight = signal(0xcd8178, 0.28);
  const n = form === 1 ? 7 : form === 2 ? 5 : 6;
  const width = 0.65 + g.width * 0.41;
  const height = 0.83 + g.reach * 0.24;
  const caps: THREE.Group[] = [];
  const seam = joint(body, v(0, 0));
  const articulator = orb(body, v(0, 0), width * 0.87, height * 0.83, width * 0.67, spine);
  pick(articulator, n);
  for (let i = 0; i < n; i++) {
    const a = i / n * tau;
    const node = joint(seam, v(Math.cos(a) * 0.09, 0, Math.sin(a) * 0.09));
    const skin = surface(27, 21, (u, w) => {
      const angle = a + (w - 0.5) * tau / n * (0.96 - Math.abs(u - 0.5) * 0.13);
      const r = Math.sin(Math.PI * u) ** 0.56 * (0.88 + 0.17 * Math.cos(angle * n));
      return v(width * r * Math.cos(angle), (2 * u - 1) * height, width * r * 0.71 * Math.sin(angle));
    });
    pick(mesh(node, skin, armor), i);
    for (let k = 0; k < 8; k++) {
      const angle = a + (k - 3.5) * 0.12;
      const spread = 0.94 + rng() * 0.05;
      orb(node, v(Math.cos(angle) * width * spread, -0.05 + Math.sin(k * 1.4) * 0.096,
        Math.sin(angle) * width * 0.71 * spread), 0.027, 0.026, 0.033, i % 3 ? lamp : underlight);
    }
    caps.push(node);
  }
  const prongs = form === 0 ? [[-0.18, 1], [1.01, -1]] : form === 1 ? [[0, 1], [2.4, 1], [4.1, -1]]
    : [[0.38, 1], [2.08, 1], [3.51, -1], [5.15, -1]];
  for (const [a, side] of prongs) {
    const path = [v(Math.cos(a!) * width * 0.45, side! * height * 0.68, Math.sin(a!) * width * 0.35),
      v(Math.cos(a!) * width * 1.07, side! * height * 1.02, Math.sin(a!) * width * 0.79),
      v(Math.cos(a!) * width * 1.17, side! * height * (form ? 1.73 : 1.23), Math.sin(a!) * width * 1.13)];
    tube(body, path, 0.19, armor, 0.067, 36, 11);
  }
  const flex = joint(body, v(width * 0.55, -0.13, width * 0.45));
  const trail = surface(64, 10, (u, w) => {
    const a = w * tau;
    const radius = 0.035 * (1 - 0.91 * u);
    return v(u * 0.91, -u * (0.87 + g.reach * 0.74) + radius * Math.cos(a), u * 0.87 + radius * Math.sin(a));
  });
  pick(mesh(flex, trail, filament), n);
  const bend = breathingMesh(trail, (x, y, z, u, amt) =>
    v(x + Math.sin(amt - u * 7.3) * u * 0.38, y + Math.cos(amt - u * 7.3) * u * 0.17, z + Math.sin(amt - u * 8.3) * u * 0.21));
  return finish(["Two-horned lantern", "Trident lantern", "Counter-spined lantern"][form]!, `${n} armored plates and one flagellum`, frame => {
    const t = frame.time * g.cadence;
    const hit = site(frame);
    const intensity = frame.contact?.strength ?? 0;
    bend(t * 4.7 + (hit === n ? intensity * 3.6 : 0));
    const step = burst(t, 7.2, 1.80);
    seam.rotation.y = 0.17 * Math.sin(t * 1.4) * step;
    for (const [i, cap] of caps.entries()) {
      const pinch = hit === i ? intensity * 0.54 : 0;
      cap.rotation.x = pinch * (i % 2 ? -1 : 1);
      cap.scale.y = 1 - pinch * 0.26;
    }
    flex.rotation.y = step * 0.24 + (hit === n ? intensity * 0.47 : 0);
    lamp.emissiveIntensity = 0.09 + burst(t, 5.3, 1.45, 0.3) * 0.57 + intensity * 0.56;
    underlight.emissiveIntensity = 0.11 + burst(t, 5.3, 1.5, 1.1) * 0.33;
  });
}
