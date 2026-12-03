import * as THREE from "three/webgpu";
import { bumpMap, color, float, mix, positionLocal, smoothstep, uniform, uv, vec3 } from "three/tsl";
import { alien, burst, grain, hide, joint, mesh, near, samples, signal, surface, tau, tissue, tube, v } from "./alien-kit";
import type { StudyTarget } from "./study";

export function mountLivingIris(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, 0.065, -0.30, 0.12);
  const shell = hide(0x282938, g.motif === "inverted" ? 0x8e9671 : 0x87717a, 0.75, 38);
  const skin = tissue(0x46293c, g.motif === "conjoined" ? 0xb194a3 : 0xa26558, 0.24);
  const nerve = tissue(0x2d233b, 0x736886, 0.22, 0.31);
  const lamps = signal(0xd78977, 0.24);
  const portals = form === 0 ? [v(0, 0)] : form === 1 ? [v(0, 0)] : [v(-0.74, 0.31), v(0.78, -0.34, -0.08)];
  const blades: { joint: THREE.Group; portal: number; row: number; angle: number }[] = [];
  const count = 7 + Math.round(g.parts * 0.38);
  for (const [j, center] of portals.entries()) {
    const root = joint(body, center);
    root.rotation.z = form === 1 ? 0.45 : (j ? -0.27 : 0.13);
    root.scale.set(form === 1 ? 1.22 : 1, form === 1 ? 0.65 : 1, 1);
    const size = (0.89 + g.width * 0.29) * (portals.length > 1 ? 0.74 : 1);
    const outline = (a: number) => size * (1 + 0.066 * Math.cos(a * 5 + j) + 0.031 * Math.sin(a * 9));
    const at = (a: number, radius: number, z: number) => v(Math.cos(a) * outline(a) * radius, Math.sin(a) * outline(a) * radius, z);
    for (const [z, r] of [[-0.18, 0.95], [-0.08, 1.04], [0.09, 1], [0.22, 0.91]]) {
      tube(root, samples(67, t => at(t * tau, r!, z!)), 0.057 + (z === 0.09 ? 0.031 : 0), shell, 0.96, 93);
    }
    for (let i = 0; i < count; i++) {
      const a = i / count * tau + j * 0.32;
      const frame = joint(root, at(a, 0.92, 0.12));
      frame.rotation.z = a;
      const pivot = joint(frame, v(0, 0));
      const l = size * (0.93 + 0.09 * Math.sin(i * 3.2));
      const broad = size * (0.25 + 0.06 * Math.sin(i * 2.4));
      const blade = (u: number, w: number) => {
        const flange = Math.sin(Math.PI * u) ** 0.62;
        const q = (w - 0.50) * broad * flange;
        return v(-l * u + Math.sin(u * 3.7) * q * 0.22, (0.34 * u * u + 0.17 * u) * size + q,
          0.08 * Math.sin(u * Math.PI) + 0.14 * u * u + Math.sin(w * Math.PI) * flange * 0.11);
      };
      pick(mesh(pivot, surface(36, 26, blade), skin), blades.length);
      tube(pivot, samples(19, t => blade(t, 0.73)), 0.021, nerve, 0.19, 28);
      tube(root, [at(a, 1, 0.09), at(a + 0.087, 1.22, -0.03), at(a + 0.19, 1.29, -0.19)], 0.043, shell, 0.12);
      orb(root, at(a + 0.05, 0.88, 0.03), 0.032, 0.027, 0.030, lamps);
      blades.push({ joint: pivot, portal: j, row: i, angle: a });
    }
  }
  if (portals.length > 1) {
    for (const k of [-1, 1]) {
      tube(body, [v(-0.46, 0.43 + k * 0.20, -0.15), v(-0.06, 0.14 + k * 0.24, -0.20),
        v(0.39, -0.25 + k * 0.23, -0.16)], 0.124, shell, 0.89, 36);
    }
  }
  return finish(["Open iris ring", "Oblique slit iris", "Conjoined irises"][form]!, `${blades.length} interlocking blades`, frame => {
    const hit = site(frame);
    const selected = hit === undefined ? undefined : blades[hit];
    const t = frame.time * g.cadence;
    for (const blade of blades) {
      const difference = selected ? Math.abs(blade.row - selected.row) : 0;
      const lag = Math.min(difference, count - difference) * 0.061;
      const response = selected && selected.portal === blade.portal ?
        burst(frame.contact!.age, 8, 1.12, -lag) * (difference === 0 ? 1 : 0.89 - lag * 0.46) : 0;
      const closed = Math.max(response, burst(t, 8.6, 1.84, -blade.row * 0.045 + blade.portal * 0.46) * 0.72);
      blade.joint.rotation.z = -0.83 + closed * 1.24;
      blade.joint.rotation.y = Math.sin(blade.angle + t * 0.36) * 0.035 - closed * 0.16;
      blade.joint.scale.x = 0.70 + closed * 0.36;
    }
    lamps.emissiveIntensity = 0.09 + burst(t, 8.6, 1.54, 0.23) * 0.51;
  });
}

export function mountDoubleRibbon(target: StudyTarget) {
  const { g, form, body, pick, site, finish } = alien(target, -0.23, -0.51, 0.46);
  const phase = uniform(0);
  const stages = form === 0 ? [
    { center: v(-0.37, 0), a: 1.12, b: 0.92, turn: 0.17, incline: 0.20 },
    { center: v(0.70, 0.08, 0.06), a: 0.91, b: 0.77, turn: -0.46, incline: 1.15 },
  ] : form === 1 ? [
    { center: v(-0.54, -0.06), a: 1.34, b: 0.51, turn: 0.25, incline: -0.12 },
    { center: v(0.45, 0.07, 0.05), a: 1.29, b: 0.50, turn: 1.12, incline: 0.73 },
  ] : [
    { center: v(-0.57, -0.09, 0.05), a: 0.97, b: 0.65, turn: -0.59, incline: 0.52 },
    { center: v(0.40, 0.33, 0.13), a: 0.88, b: 0.73, turn: 0.65, incline: 1.0 },
    { center: v(0.69, -0.55, -0.23), a: 0.68, b: 0.48, turn: -0.42, incline: -0.56 },
  ];
  const curls = stages.map((parameters, i) => {
    const root = joint(body, parameters.center);
    root.rotation.set(parameters.incline, i * 0.44, parameters.turn);
    const mat = tissue(i % 2 ? 0x2d344e : 0x4c263f, i % 2 ? 0x8c949d : g.motif === "inverted" ? 0x98a17f : 0xbd745d, 0.14, 0.24);
    const phaseDirection = i % 2 ? -1 : 1;
    const vital = uv().x.mul(tau * (4 + Math.floor(g.parts * 0.31))).sub(phase.mul(phaseDirection)).sin();
    const tread = uv().y.mul(tau * 3).cos().abs().pow(5);
    const activation = uniform(0);
    const touchedAt = uniform(0);
    const contactMask = smoothstep(0.64, 0.995, uv().x.mul(tau).sub(touchedAt).cos()).mul(activation);
    const angle = uv().x.mul(tau);
    const change = vital.mul(vital).mul(vital).mul(0.074).sub(contactMask.mul(0.14));
    mat.positionNode = positionLocal.add(vec3(angle.cos().mul(change), angle.sin().mul(change),
      vital.mul(tread).mul(0.038).add(contactMask.mul(0.17))));
    mat.colorNode = mix(color(i % 2 ? 0x354352 : 0x473047), color(i % 2 ? 0x949d98 : 0xbb7966),
      smoothstep(-0.20, 0.85, tread.mul(0.52).add(vital.mul(0.16)).add(grain.mul(0.24)).add(uv().y.mul(0.37))));
    mat.normalNode = bumpMap(tread.mul(0.58).add(grain.mul(0.20)), float(0.016));
    pick(mesh(root, surface(144, 39, (u, w) => {
      const a = u * tau;
      const b = w * tau;
      const twist = (form === 0 ? 2 : 3) * a + i * 0.47;
      const spread = (0.19 + g.width * 0.14) * (1 + 0.21 * Math.cos(a * (4 + i)));
      const cross = spread * Math.cos(b);
      const seam = (0.043 + 0.073 * Math.sin(a * 5) ** 2) * Math.sin(b);
      const offset = cross * Math.cos(twist) - seam * Math.sin(twist);
      const length = parameters.a * (0.88 + g.reach * 0.31);
      return v((length + offset) * Math.cos(a), (parameters.b + offset) * Math.sin(a),
        cross * Math.sin(twist) + seam * Math.cos(twist) + 0.084 * Math.sin(a * 3 + i));
    }), mat), i);
    return { root, activation, touchedAt, incline: parameters.incline };
  });
  const world = v(0, 0);
  return finish(["Linked ribbon pair", "Skewed figure-eight", "Triple ribbon link"][form]!, `${stages.length} closed muscular loops`, frame => {
    phase.value = frame.time * g.cadence * 2.9;
    const hit = site(frame);
    for (const [i, curl] of curls.entries()) {
      curl.root.rotation.x = curl.incline + Math.sin(phase.value * .62 - i * 1.9) * .048;
      const contact = hit === i ? frame.contact : undefined;
      curl.activation.value = contact?.strength ?? 0;
      if (contact) {
        curl.root.worldToLocal(world.copy(contact.point));
        curl.touchedAt.value = Math.atan2(world.y, world.x);
      }
    }
  });
}

export function mountInvertedRibs(target: StudyTarget) {
  const { g, form, rng, body, orb, pick, site, finish } = alien(target, -0.055, -0.21, 0.17);
  const rib = hide(0x47343c, g.motif === "inverted" ? 0xc3b88a : 0xb18a80, 0.78, 42);
  const sleeve = tissue(0x483044, 0x9e6d74, 0.36, 0.26);
  const tendon = tissue(0x493040, 0xa07078, 0.18);
  const vital = tissue(0x281735, 0xbe6357, 0.28);
  const lamp = signal(0xc95b62, 0.30);
  const centers = form === 0 ? [v(0, 0)] : form === 1 ? [v(0, 0)] : [v(-0.74, -0.28), v(0.85, 0.30, 0.09)];
  const rows = 5 + Math.round(g.parts * 0.38);
  const arms: { root: THREE.Group; elbow: THREE.Group; side: number; row: number; cage: number }[] = [];
  const organs: THREE.Mesh[] = [];
  for (const [cage, center] of centers.entries()) {
    const frame = joint(body, center);
    if (form === 1) frame.rotation.z = -1.14;
    if (form === 2) frame.rotation.set(0.20 * cage, 0.29 * cage, cage ? 0.73 : -0.76);
    const scale = centers.length > 1 ? 0.72 : 1;
    frame.scale.setScalar(scale);
    const elongation = 0.98 + g.reach * 0.54;
    const outline = (u: number) => v((u * 2 - 1) * elongation, -0.38 + Math.sin(u * Math.PI) * -0.25, -0.07 + 0.20 * Math.sin(u * 4));
    tube(frame, samples(21, outline), 0.108, rib, 0.61, 43, 13);
    const hanging = orb(frame, v(0.12, 0.06, 0.01), 0.32, 0.44, 0.29, vital);
    organs.push(hanging);
    for (const side of [-1, 1]) {
      tube(frame, [v(0.12, 0.04, 0.01), v(0.47 * side, 0.44, 0.099), v(0.72 * side, 0.83, -0.15)], 0.019, tendon, 0.51, 29);
      const light = orb(frame, v(0.05 + side * 0.12, 0.102, 0.23), 0.073, 0.103, 0.036, lamp);
      light.renderOrder = 1;
    }
    for (let i = 0; i < rows; i++) {
      const u = (i + 0.4) / rows;
      const at = outline(u);
      for (const side of [-1, 1]) {
        const id = arms.length;
        const size = (0.51 + 0.54 * Math.sin(u * Math.PI) ** 0.68) * (0.77 + g.width * 0.51);
        const root = joint(frame, at.clone().add(v(0, 0, side * 0.04)));
        const lead = (u - 0.41) * 0.42;
        const shift = side * (0.69 + (cage ? 0.15 : 0)) * size;
        const hook = v(lead + (side === -1 ? 0.09 : -0.05), size * 0.83, shift);
        pick(tube(root, [v(0, 0), v(lead * 0.25, size * 0.27, shift * 0.63),
          v(lead * 0.51, size * 0.68, shift * 1.04), hook], 0.055 + rng() * 0.015, rib, 0.52, 33), id);
        const elbow = joint(root, hook);
        const claw = v(lead * 0.43 + 0.059, size * 0.53, -shift * 0.57);
        pick(tube(elbow, [v(0, 0), v(lead * 0.25, size * 0.34, -shift * 0.14), claw], 0.035, rib, 0.075, 24), id);
        if (i % 2 === 0) {
          pick(mesh(root, surface(29, 13, (u, w) => v(lead * u + (w - 0.5) * 0.16 * Math.sin(u * Math.PI),
            size * u * 0.87, shift * Math.sin(u * Math.PI * 0.52) * (0.87 + w * 0.18))), sleeve), id);
        }
        arms.push({ root, elbow, side, row: i, cage });
      }
    }
  }
  if (centers.length > 1) tube(body, [centers[0]!.clone().add(v(0.17, -0.26)), v(0.02, -0.18, -0.19),
    centers[1]!.clone().add(v(-0.29, -0.13))], 0.115, rib, 0.89, 36);
  return finish(["Open rib cradle", "Raised split keel", "Opposed organ cradles"][form]!, `${arms.length} hinged ribs`, frame => {
    const hit = site(frame);
    const selected = hit === undefined ? undefined : arms[hit];
    const t = frame.time * g.cadence;
    for (const arm of arms) {
      const press = selected && arm.cage === selected.cage && arm.side === selected.side ?
        frame.contact!.strength * (0.55 + 0.45 * near(arm.row, selected.row, 3.51)) : 0;
      const inhale = burst(t, 9.1, 1.64, -arm.row * 0.085 + arm.cage * 0.57) * 0.36;
      const fold = Math.max(press, inhale);
      arm.root.rotation.x = arm.side * -fold * 0.91;
      arm.elbow.rotation.x = arm.side * -fold * 0.66;
      arm.elbow.rotation.z = fold * Math.sin(arm.row * 1.5) * 0.15;
    }
    for (const organ of organs) organ.scale.y = 0.44 * (1 + burst(t, 5.3, 0.91) * 0.09);
    lamp.emissiveIntensity = 0.20 + burst(t, 5.3, 1.1) * 0.49;
  });
}
