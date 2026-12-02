import * as THREE from "three/webgpu";
import { taperedTube } from "./organic-mesh";
import { alien, annulus, bundle, burst, hide, joint, mesh, near, samples, signal, surface, tau, tissue, tube, v } from "./alien-kit";
import type { StudyTarget } from "./study";

export function mountBoneBurrows(target: StudyTarget) {
  const { g, form, rng, body, orb, pick, site, finish } = alien(target, -0.22, -0.31, 0.24);
  const bone = hide(0x6a5459, g.motif === "inverted" ? 0xa1ad9c : 0xdbccaa, 0.82, 45);
  const dark = hide(0x231923, 0x5d3c42, 0.77);
  const siphon = tissue(0x7d344a, 0xcc855f, 0.29);
  const rootWood = hide(0x543d43, 0xab7e6a, 0.71);
  const rootlets: THREE.BufferGeometry[] = [];
  const fragments = form === 0 ? [{ point: v(0, 0), length: 1.77, tilt: 0.09 }] : form === 1 ?
    [{ point: v(-0.74, 0.13, 0), length: 0.92, tilt: 0.43 }, { point: v(0.78, -0.15, -0.10), length: 0.92, tilt: -0.55 }] :
    [{ point: v(-0.84, -0.39), length: 0.98, tilt: 0.65 }, { point: v(0.27, 0.30, -0.14), length: 0.77, tilt: 0.20 },
      { point: v(1.05, -0.21, 0.12), length: 0.87, tilt: -0.72 }];
  const pores: { crown: THREE.Group; vein: number; index: number }[] = [];
  for (const [j, fragment] of fragments.entries()) {
    const shape = new THREE.Shape();
    const section = joint(body, fragment.point);
    section.rotation.z = fragment.tilt;
    const len = fragment.length * (0.84 + g.reach * 0.40);
    const peak = (0.31 + g.width * 0.48) * (fragments.length === 1 ? 1 : 0.75);
    const offset = (u: number) => Math.sin(u * 4.7 + j * 0.31) * 0.19;
    const side = (u: number) => Math.sin(Math.PI * u) ** 0.47 * (0.63 + 0.31 * Math.cos(u * tau) +
      0.13 * Math.sin(u * 19 + 0.4)) * peak;
    for (const sign of [1, -1]) {
      for (let k = 0; k <= 42; k++) {
        const u = sign === 1 ? k / 42 : 1 - k / 42;
        const x = (2 * u - 1) * len;
        const y = offset(u) + side(u) * sign;
        if (sign === 1 && k === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
    }
    shape.closePath();
    const count = fragments.length === 1 ? g.parts + 4 : Math.ceil(g.parts * 0.71);
    for (let i = 0; i < count; i++) {
      const u = 0.11 + 0.78 * (i + 0.25) / count;
      const x = len * (2 * u - 1);
      const y = offset(u) + (i % 2 ? 1 : -1) * side(u) * 0.43;
      const r = Math.min(side(u) * 0.46, 0.066 + rng() * 0.055);
      const hole = new THREE.Path();
      hole.absellipse(x, y, r, r * 0.82, 0, tau);
      shape.holes.push(hole);
      const jointed = joint(section, v(x, y, 0.24));
      const id = pores.length;
      pick(orb(section, v(x, y, 0.089), r, r * 0.87, 0.079, dark), id);
      const span = (0.23 + rng() * 0.15) * (0.70 + g.reach * 0.61);
      pick(tube(jointed, [v(0, 0), v(0.027, 0.033, span * 0.53), v(0.02, 0.06, span)], r * 0.57,
        siphon, 0.52, 18), id);
      const filaments = Array.from({ length: 10 }, (_, j) => {
        const a = j / 10 * tau;
        const radius = r * (1.1 + rng());
        return taperedTube([v(0.02, 0.06, span), v(radius * 0.61 * Math.cos(a), radius * 0.56 * Math.sin(a) + 0.07, span + 0.085),
          v(radius * Math.cos(a), radius * Math.sin(a) + 0.07, span + 0.12)], r * 0.11, 0.12, 12, 5);
      });
      pick(bundle(jointed, filaments, siphon), id);
      pores.push({ crown: jointed, vein: j, index: i });
    }
    const cortical = new THREE.ExtrudeGeometry(shape, { steps: 1, depth: 0.21, bevelEnabled: false, curveSegments: 7 });
    mesh(section, cortical, bone);
    if (j) {
      const prior = fragments[j - 1]!.point;
      rootlets.push(taperedTube([prior.clone().add(v(0.21, 0, -0.04)), prior.clone().lerp(fragment.point, 0.55).add(v(0, -0.15, -0.11)),
        fragment.point.clone()], 0.070, 0.59, 21));
    }
  }
  if (rootlets.length) bundle(body, rootlets, rootWood);
  return finish(["Single bone burrow bed", "Joined vertebral bed", "Broken bone arch"][form]!, `${pores.length} retractile crowns`, frame => {
    const hit = site(frame);
    const selected = hit === undefined ? undefined : pores[hit];
    const t = frame.time * g.cadence;
    for (const p of pores) {
      const close = Math.min(1, burst(t, 7.3, 1.38, p.index * 0.19 + p.vein * 0.52) * 0.44 +
        (selected && p.vein === selected.vein ? frame.contact!.strength * near(p.index, selected.index, 0.78) : 0));
      p.crown.scale.set(1 - close * 0.52, 1 - close * 0.52, 1 - close * 0.89);
      p.crown.rotation.y = Math.sin(t * 0.70 + p.index * 0.4) * 0.115 - close * 0.13;
    }
  });
}

export function mountApertureMat(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, 0.19, -0.31, 0.15);
  const base = hide(0x302a2b, g.motif === "inverted" ? 0x798970 : 0x927c68, 0.83, 25);
  const cups = hide(0x4f393c, 0xb99f79, 0.63, 24);
  const flap = tissue(0x4c263d, 0xa36364, 0.13);
  const dark = new THREE.MeshStandardMaterial({ color: 0x231824, roughness: 0.58 });
  const apertureSites: { lid: THREE.Group; key: number; row: number; col: number }[] = [];
  const panels = form === 0 ? [v(0, 0)] : form === 1 ? [v(-0.58, 0.07, 0.12), v(0.60, -0.12, -0.20)]
    : [v(-0.85, 0.34), v(0.78, 0.52, -0.16), v(0.12, -0.65, 0.15)];
  const edgeLen = (0.83 + g.reach * 0.49) * (panels.length === 1 ? 1.32 : 0.77);
  const tall = (0.76 + g.width * 0.66) * (panels.length === 1 ? 1 : 0.70);
  const cupGeo = surface(12, 26, (u, w) => {
    const a = w * tau;
    const r = (0.052 + 0.039 * u) * (1 + 0.13 * Math.cos(a * 6));
    return v(Math.cos(a) * r, Math.sin(a) * r, u * 0.065);
  });
  const flapGeo = surface(9, 17, (u, w) => {
    const bulge = Math.sin(u * Math.PI) ** 0.52;
    return v((w - 0.5) * 0.17 * bulge, -0.174 * u, 0.028 * Math.sin(w * Math.PI) * bulge);
  });
  for (const [j, center] of panels.entries()) {
    const panel = joint(body, center);
    panel.rotation.set(0.13 + j * 0.16, form === 1 ? (j ? -0.63 : 0.53) : j * 0.17, form === 2 ? (j - 1) * 0.48 : (j ? -0.28 : 0.11));
    function at(u: number, w: number) {
      const x = (2 * u - 1) * edgeLen;
      const y = (2 * w - 1) * tall * (0.61 + 0.39 * Math.sin(Math.PI * u) ** 0.42);
      return v(x, y + 0.16 * Math.sin(u * 9 + j) ** 3, 0.17 * Math.cos(u * Math.PI + j * 0.38) +
        0.22 * (w - 0.5) ** 2 + (form === 1 ? 0.22 * Math.sin(w * Math.PI + u * 1.7) : 0));
    }
    mesh(panel, surface(32, 29, at), base);
    const fibers = [0, 1].map(side => taperedTube(samples(33, t => at(t, side)), 0.052, 0.78, 38));
    bundle(panel, fibers, cups);
    const columns = (panels.length === 1 ? 11 : 6) + Math.round(g.parts * 0.16);
    const rows = panels.length === 1 ? 7 : 5;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const u = 0.085 + (col + (row % 2) * 0.40) / columns * 0.84;
        const w = 0.10 + row / (rows - 1) * 0.80;
        if (form === 2 && (col + row + j) % 9 === 0) continue;
        const pivot = joint(panel, at(u, w).add(v(0, 0, 0.011)));
        const size = panels.length > 1 ? 0.69 : 0.92;
        pivot.scale.setScalar(size);
        const id = apertureSites.length;
        pick(mesh(pivot, cupGeo, cups), id);
        pick(orb(pivot, v(0, 0, 0.032), 0.072, 0.064, 0.023, dark), id);
        const lid = joint(pivot, v(0, 0.081, 0.069));
        pick(mesh(lid, flapGeo, flap), id);
        apertureSites.push({ lid, key: j, row, col });
      }
    }
  }
  if (panels.length > 1) tube(body, panels.map(p => p.clone().add(v(0.01, 0, -0.09))), 0.11, base, 0.69, 33);
  return finish(["Single aperture sheet", "Folded double mat", "Three-lobed door colony"][form]!, `${apertureSites.length} hinged apertures`, frame => {
    const hit = site(frame);
    const selected = hit === undefined ? undefined : apertureSites[hit];
    const t = frame.time * g.cadence;
    for (const cell of apertureSites) {
      const distance = selected && selected.key === cell.key ? Math.hypot(cell.row - selected.row, cell.col - selected.col) : Infinity;
      const dt = frame.contact ? frame.contact.age - distance * 0.115 : -1;
      const close = dt > 0 ? Math.min(1, Math.sin(Math.PI * Math.min(1, dt / 0.90)) * 1.3) * Math.max(0, 1 - 0.18 * distance) : 0;
      const ambient = burst(t, 8.4, 1.25, cell.col * -0.20 + cell.row * -0.11 + cell.key * 0.61);
      cell.lid.rotation.x = -(1.12 - 1.02 * Math.max(ambient * 0.60, close));
    }
  });
}

export function mountSalpChain(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, -0.23, -0.39, 0.14);
  const gel = tissue(0x445667, g.motif === "inverted" ? 0x94b89b : 0x9ca5c5, g.compact ? 0.36 : 0.67, 0.39);
  const bands = hide(0x504258, 0xb7929f, 0.43, 24);
  const muscle = tissue(0x69364b, 0xd89073, 0.25);
  const seed = signal(0xd88672, 0.22);
  const count = 5 + Math.round(g.parts * 0.60);
  const strands = form === 2 ? [-1, 1] : [0];
  const barrels: { pump: THREE.Group; ring: THREE.Group; line: number; index: number }[] = [];
  const radius = 0.33 + g.width * 0.19;
  for (const line of strands) {
    const n = form === 2 ? Math.ceil(count * 0.72) : count;
    function at(u: number) {
      if (form === 1) {
        const a = -2.29 + u * 4.47;
        return v((1.22 + g.reach * 0.32) * Math.cos(a), 1.06 * Math.sin(a), (u - 0.5) * 0.28);
      }
      const span = 2.98 + g.reach * 0.83;
      return v((u - 0.5) * span, 0.24 * Math.sin(u * tau) + line * (0.39 + 0.25 * Math.sin(u * Math.PI)),
        0.20 * Math.sin(u * tau) + line * 0.19 * Math.cos(u * tau));
    }
    tube(body, samples(22, at), 0.055, muscle, 0.81, 43);
    for (let i = 0; i < n; i++) {
      const u = (i + 0.4) / n;
      const angle = at(Math.min(1, u + 0.025)).sub(at(Math.max(0, u - 0.025))).normalize();
      const unit = joint(body, at(u));
      unit.quaternion.setFromUnitVectors(v(0, 1), angle);
      const pump = joint(unit, v(0, 0));
      const id = barrels.length;
      const r = radius * (1 + 0.09 * Math.sin(i * 1.5)) * (form === 2 ? 0.77 : 1);
      const height = (form === 1 ? 5.02 : 3.74) / n * 0.52;
      pick(mesh(pump, surface(29, 42, (u, w) => {
        const a = w * tau;
        const size = r * (0.53 + 0.46 * Math.sin(Math.PI * u) ** 0.68) * (1 + 0.048 * Math.cos(a * 7 + u * 4));
        return v(Math.cos(a) * size, (2 * u - 1) * height, Math.sin(a) * size * 0.81);
      }), gel), id);
      for (const y of [-0.79, -0.41, 0.16, 0.56]) {
        const ring = joint(pump, v(0, height * y));
        ring.scale.z = 0.84;
        annulus(ring, r * (0.91 - Math.abs(y) * 0.37), 0.012, 0, bands);
      }
      const ring = joint(pump, v(0, height * 0.97));
      ring.scale.z = 0.82;
      pick(annulus(ring, r * 0.58, 0.021, 0, muscle), id);
      orb(pump, v(r * 0.66, 0.019, r * 0.31), r * 0.14, 0.051, r * 0.14, seed);
      barrels.push({ pump, ring, line, index: i });
    }
  }
  return finish(["Single salp train", "Open ring salp colony", "Paired barrel chains"][form]!, `${barrels.length} hollow barrels`, frame => {
    const hit = site(frame);
    const selected = hit === undefined ? undefined : barrels[hit];
    const t = frame.time * g.cadence;
    for (const item of barrels) {
      const contact = selected && item.line === selected.line ? frame.contact!.strength * near(item.index, selected.index, 0.59) : 0;
      const pulse = Math.min(1, burst(t, 6.4, 1.41, -item.index * 0.25 + item.line * 0.44) * 0.71 + contact);
      item.pump.scale.set(1 - pulse * 0.42, 1 + pulse * 0.12, 1 - pulse * 0.43);
      item.ring.scale.set(1 - pulse * 0.33, 1, 0.82 * (1 - pulse * 0.33));
    }
  });
}
