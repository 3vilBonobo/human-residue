import { alien, burst, hide, joint, limb, mesh, near, samples, signal, surface, tau, tissue, tube, v } from "./alien-kit";
import type { StudyTarget } from "./study";

export function mountStiltWalker(target: StudyTarget) {
  const { g, form, rng, body, orb, pick, site, finish } = alien(target, 0.02, -0.22, 0.30);
  const plates = hide(g.motif === "inverted" ? 0x363846 : 0x281b2b, 0x896655, 0.63, 26);
  const hard = hide(0x30222a, 0xcfac87, 0.72, 31);
  const soft = tissue(0x452a35, 0xb66961, 0.12);
  const eye = signal(0xd79857, 0.22);
  const count = 5 + Math.round(g.parts * 0.31);
  const length = 2.37 + g.reach * 0.84;
  const parts: { shoulder: ReturnType<typeof joint>; knee: ReturnType<typeof joint>; side: number; phase: number; row: number }[] = [];
  const axis = (u: number) => v((u - 0.5) * length, 0.19 + (form === 2 ? Math.sin(Math.PI * u) * 0.70 : Math.sin(Math.PI * u) * 0.11));
  tube(body, samples(18, axis), 0.18 + g.width * 0.13, soft, 0.55, 53, 14);
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1);
    const center = axis(u);
    const scale = 0.75 + 0.27 * Math.sin(Math.PI * u);
    orb(body, center.clone().add(v(0, 0.043)), length / count * 0.55, 0.24 * scale, 0.29 * scale, plates);
    for (const side of [-1, 1]) {
      const tall = (form === 1 ? 0.95 : 0.47) * (0.67 + 0.42 * Math.sin(Math.PI * u)) + rng() * 0.13;
      tube(body, [center.clone().add(v(0, 0.14, 0.14 * side)), center.clone().add(v(0.13, tall * 0.69, 0.23 * side)),
        center.clone().add(v(0.26, tall, 0.34 * side))], 0.075 * scale, hard, 0.065, 25);
      if (form === 1 && i % 2 === 0) {
        tube(body, [center.clone().add(v(0, 0.12, side * 0.08)), center.clone().add(v(-0.15, tall * 0.68, side * 0.05)),
          center.clone().add(v(-0.28, tall * 1.14, -side * 0.04))], 0.054, hard, 0.07);
      }
      const shoulder = joint(body, center.clone().add(v(0, -0.10, side * 0.15)));
      const shaft = v(-0.17, -0.38 + (form === 2 ? -0.11 : 0), side * (0.38 + g.width * 0.20));
      const id = parts.length;
      pick(tube(shoulder, [v(0, 0), shaft.clone().multiplyScalar(0.42).add(v(0.06, 0.03)), shaft], 0.062, plates, 0.56), id);
      const knee = joint(shoulder, shaft);
      const foot = v(0.17 + u * 0.09, -(0.52 + (form === 2 ? 0.4 * Math.sin(Math.PI * u) : g.reach * 0.24)), side * 0.17);
      pick(limb(knee, v(0, 0), foot.clone().multiplyScalar(0.55).add(v(0.06, 0)), foot, 0.052, soft), id);
      tube(knee, [foot.clone().add(v(0, 0.035)), foot, foot.clone().add(v(0.12, 0.015, side * 0.047))], 0.032, hard, 0.1, 12);
      parts.push({ shoulder, knee, side, row: i, phase: (i * 0.29 + (side < 0 ? 0.48 : 0)) % 1 });
    }
  }
  const skull = axis(1).add(v(0.19, 0.05));
  orb(body, skull, 0.28, 0.21, 0.23, plates);
  for (const side of [-1, 1]) {
    orb(body, skull.clone().add(v(0.15, 0.068, side * 0.17)), 0.07, 0.045, 0.044, eye);
    tube(body, [skull.clone().add(v(0.12, -0.073, side * 0.08)), skull.clone().add(v(0.30, -0.18, side * 0.16)),
      skull.clone().add(v(0.39, -0.15, side * 0.20))], 0.036, hard, 0.12);
  }
  const names = ["Long-legged fossil", "Double-spined palisade", "Raised arch walker"];
  return finish(names[form]!, `${count} pairs of articulated legs`, frame => {
    const id = site(frame);
    const hit = id === undefined ? undefined : parts[id];
    const t = frame.time * g.cadence;
    for (const leg of parts) {
      const phase = ((t % 4.9) * 1.45 + leg.phase) % 1;
      const walking = burst(t, 4.9, 2.65);
      const lift = phase < 0.41 ? Math.sin(phase / 0.41 * Math.PI) * walking : 0;
      const retreat = hit && hit.side === leg.side ? frame.contact!.strength * near(hit.row, leg.row, 0.46) : 0;
      leg.shoulder.rotation.z = Math.cos(phase * tau) * walking * 0.19 + retreat * 0.21;
      leg.shoulder.rotation.x = leg.side * (lift * 0.17 + retreat * 0.36);
      leg.knee.rotation.z = 0.035 + lift * 0.48 + retreat * 0.59;
    }
  });
}

export function mountBladeCrawler(target: StudyTarget) {
  const { g, form, rng, body, orb, pick, site, finish } = alien(target, 0.12, -0.36, 0.47);
  const plates = hide(0x30353b, g.motif === "inverted" ? 0x708e7d : 0x9b806f, 0.67, 41);
  const edge = hide(0x4a2d32, 0xa27860, 0.68);
  const velvet = tissue(0x432936, 0xad5a4d, 0.11);
  const count = 8 + Math.round(g.parts * 0.46);
  const channels = form === 2 ? [-1, 1] : [0];
  const pieces: { root: ReturnType<typeof joint>; shell: ReturnType<typeof joint>; phase: number; lane: number; index: number }[] = [];
  for (const lane of channels) {
    for (let i = 0; i < count; i++) {
      const u = i / count;
      const width = (0.27 + 0.49 * Math.sin(u * Math.PI) ** 0.78) * (0.76 + g.width * 0.53) * (lane ? 0.68 : 1);
      const x = 1.47 - u * (2.91 + g.reach * 0.51);
      const at = v(x, -0.37 + (form === 1 ? 0.38 * Math.sin(u * Math.PI) : 0),
        lane * (0.09 + 0.62 * u ** 1.48));
      const root = joint(body, at);
      const id = pieces.length;
      pick(orb(root, v(0, 0.03), 0.23, 0.14, width, velvet), id);
      const shell = joint(root, v(0, 0.15));
      const scooped = surface(20, 32, (t, w) => {
        const side = 2 * w - 1;
        const ridge = (1 - side * side) ** 0.65;
        return v(0.18 - t * (0.38 + 0.19 * ridge), ridge * (0.15 + 0.10 * Math.sin(Math.PI * t)) + 0.044 * Math.sin(w * 18) * t,
          width * side * (0.78 + 0.22 * Math.sin(t * Math.PI)));
      });
      pick(mesh(shell, scooped, plates), id);
      for (const side of [-1, 1]) {
        const flare = (form === 1 ? 0.45 : 0.17) + rng() * 0.13;
        tube(shell, [v(0.03, 0.027, side * width * 0.65), v(-0.19, flare * 0.34, side * width * 1.08),
          v(-0.35 - rng() * 0.15, flare, side * width * 1.28)], 0.069, edge, 0.058, 21);
      }
      pieces.push({ root, shell, phase: i * 0.63 + lane * 0.23, lane, index: i });
    }
  }
  const head = joint(body, v(1.50, -0.29));
  orb(head, v(0, 0), 0.38, 0.19, 0.34, plates);
  for (const side of [-1, 1]) {
    tube(head, [v(0.17, -0.05, side * 0.17), v(0.32, -0.06, side * 0.27), v(0.44, -0.08, side * 0.25)], 0.043, velvet);
  }
  const names = ["Shingled shield", "Raised blade carapace", "Split-armored crawler"];
  return finish(names[form]!, `${pieces.length} overlapping plates`, frame => {
    const id = site(frame);
    const hit = id === undefined ? undefined : pieces[id];
    const t = frame.time * g.cadence;
    for (const piece of pieces) {
      const crawl = burst(t, 6.0, 1.45, piece.phase * 0.55);
      const contact = hit && piece.lane === hit.lane ? frame.contact!.strength * near(piece.index, hit.index, 1.1) : 0;
      piece.root.scale.y = 1 + crawl * 0.48 - contact * 0.25;
      piece.root.scale.z = 1 + crawl * 0.09;
      piece.shell.rotation.z = crawl * 0.15 + contact * 0.43;
      piece.shell.rotation.x = contact * (piece.index % 2 ? -0.24 : 0.24);
    }
  });
}

export function mountTripodWatcher(target: StudyTarget) {
  const { g, form, body, orb, pick, site, finish } = alien(target, 0.04, -0.45, 0.21);
  const skin = hide(0x221f34, g.motif === "inverted" ? 0x7d7a47 : 0x676978, 0.56, 38);
  const tendon = tissue(0x583947, 0x8e8692, 0.17);
  const lamp = signal(0xc5c48d, 0.28);
  const height = 0.90 + g.reach * 0.36 + (form === 2 ? 0.34 : 0);
  const torso = v(-0.12, height, 0);
  const length = form === 1 ? 1.74 : 1.43;
  mesh(body, surface(58, 46, (u, w) => {
    const a = w * tau;
    const profile = Math.sin(u * Math.PI) ** 0.62 * (0.58 + u * 0.69);
    return v(torso.x - length * 0.79 + u * length, torso.y + profile * 0.30 * Math.cos(a), profile * 0.28 * Math.sin(a));
  }), skin);
  const skull = orb(body, torso.clone().add(v(0.33, 0.032)), 0.31, 0.24, 0.28, skin);
  pick(skull, 3);
  const jaw = joint(body, torso.clone().add(v(0.44, -0.078)));
  orb(jaw, v(0.15, 0), 0.23, 0.058, 0.19, tendon);
  const pupils = [-1, 1].map(side => {
    const pupil = joint(body, torso.clone().add(v(0.50, 0.08, side * 0.201)));
    orb(pupil, v(0.033, 0), 0.069, 0.04, 0.046, lamp);
    return pupil;
  });
  const s = 0.88 + g.width * 0.50 + (form === 1 ? 0.52 : 0);
  const feet = [v(-0.91 * s, -1.35, -0.26 * s), v(0.73 * s, -1.35, -0.68 * s), v(0.45 * s, -1.35, 0.79 * s)];
  const supports = feet.map((foot, i) => {
    const start = torso.clone().add(v(i < 1 ? -0.85 : 0.02, -0.11, i === 1 ? -0.13 : 0.13));
    const base = joint(body, start);
    const mid = start.clone().lerp(foot, 0.59).sub(start).add(v(i === 0 ? 0.26 : -0.17, 0.16, i === 1 ? -0.05 : 0.08));
    pick(limb(base, v(0, 0), mid.clone().multiplyScalar(0.48), mid, 0.069, skin), i);
    const end = joint(base, mid);
    const tip = foot.clone().sub(start).sub(mid);
    pick(limb(end, v(0, 0), tip.clone().multiplyScalar(0.55).add(v(0.07, 0.08)), tip, 0.049, tendon), i);
    tube(end, [tip.clone().add(v(0, 0.04)), tip, tip.clone().add(v(0.13, 0.015, i === 1 ? -0.04 : 0.08))], 0.026, skin);
    return { base, end };
  });
  const antennae = form === 2 ? [-1, 1].map(side => {
    const pivot = joint(body, torso.clone().add(v(0.02, 0.18, side * 0.11)));
    tube(pivot, [v(0, 0), v(-0.21, 0.38, side * 0.21), v(-0.48, 0.64, side * 0.31)], 0.027, tendon, 0.07);
    orb(pivot, v(-0.48, 0.64, side * 0.31), 0.034, 0.042, 0.031, lamp);
    return pivot;
  }) : [];
  const names = ["Tripod sentinel", "Wide brace watcher", "Fork-sensory tripod"];
  return finish(names[form]!, "three fin-ray supports", frame => {
    const hit = site(frame);
    const t = frame.time * g.cadence;
    for (const [i, support] of supports.entries()) {
      const step = burst(t, 7.8, 0.78, -i * 0.91);
      const lift = hit === i ? frame.contact!.strength : 0;
      support.base.rotation.z = (step + lift) * (i === 0 ? -0.22 : 0.24);
      support.end.rotation.z = (step + lift) * (i === 0 ? 0.45 : -0.52);
      support.base.rotation.x = (step + lift) * (i === 1 ? -0.13 : 0.14);
    }
    const orient = hit === 3 ? frame.contact!.strength : 0;
    pupils.forEach((pupil, i) => { pupil.rotation.y = Math.sin(t * 0.52 + i * 0.4) * 0.13 + orient * 0.39; });
    jaw.rotation.z = -burst(t, 6, 1.24, 1.7) * 0.11 - orient * 0.23;
    antennae.forEach((item, i) => { item.rotation.x = Math.sin(t * 0.81 - i * 0.64) * 0.056 + orient * 0.2; });
  });
}
