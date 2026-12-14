import * as THREE from "three";
import type { Genome } from "../engine/genome";
import type { spatialLineage } from "../engine/lineages";

type Lineage = NonNullable<ReturnType<typeof spatialLineage>>;
type Sample = (t: number, u: number) => THREE.Vector3;
type AnatomyTools = {
  add: (geometry: THREE.BufferGeometry, role?: number) => void;
  line: (points: THREE.Vector3[], width: number, role?: number, taper?: number, ribs?: number) => void;
  chamber: (center: THREE.Vector3, radius: number, height: number, angle: number, role?: number) => void;
  sheet: (sample: Sample) => THREE.BufferGeometry;
  tendril: (center: THREE.Vector3, angle: number, length: number, width?: number, role?: number) => void;
};

const { sin, cos, PI } = Math;
const tau = PI * 2;
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const radial = (a: number, radius: number, y = 0) => v(cos(a) * radius, y, sin(a) * radius);
const samples = (steps: number, sample: (t: number) => THREE.Vector3) =>
  Array.from({ length: steps + 1 }, (_, i) => sample(i / steps));

export function growSpatialAnatomy(g: Genome, lineage: Lineage, variant: number, tools: AnatomyTools) {
  const [, form, , count, width, length, twist] = lineage;
  const { add, line, chamber, sheet, tendril } = tools;
  const w = width * (.72 + g.width * .32);
  const h = length * (.74 + g.elongation * .31);
  const base = g.phase * .4 + variant * .32;
  const roll = twist * (1 + (variant - 1) * .17);
  const ribs = Math.round(5 + g.density * 7);
  const relief = .08 + g.complexity * .09;
  const membrane = (sample: Sample, role = 0) => {
    add(sheet(sample), role);
    line(samples(30, (t) => sample(t, 1)), .013, 1, .06);
  };

  if (form === "valve") {
    for (let i = 0; i < count; i++) {
      const angle = base + (count === 5 ? i * .82 : i / count * tau);
      const y = count === 5 ? (i - 2) * h * .31 : 0;
      const shell: Sample = (t, u) => {
        const a = angle + (t - .5) * (count === 3 ? 1.8 : 2.85) + roll * u * .37;
        const span = w * (.12 + u * (.46 + .44 * sin(t * PI) ** .68));
        const ridge = 1 + .055 * cos(t * PI * ribs * 2) * u;
        return radial(a, span * ridge, y + h * ((t - .5) * (count === 5 ? .62 : 1.24) + .21 * sin(u * PI)));
      };
      membrane(shell);
      for (let j = 1; j < ribs; j++) line(samples(12, (u) => shell(j / ribs, u)), .009, 1, .26);
      const anchor = shell(.5, .15);
      chamber(anchor, .10, h * .29, angle * .17, 2);
      tendril(shell(.5, .87), angle, .24, .009, 3);
    }
    line([v(0, -h * .66), v(0, h * .66)], .032, 2, .15);
  } else if (form === "bell") {
    for (let i = 0; i < count; i++) {
      const angle = base + i / count * tau;
      const ring = count > 3;
      const center = ring ? radial(angle, .53, .13) : v(sin(i * 2.1) * roll * .36, (.5 - i / count) * h * 1.72, 0);
      const radius = w * (1 - (ring ? 0 : i * .12));
      const bell: Sample = (t, u) => {
        const a = t * tau;
        const flare = radius * (.045 + .955 * sin(u * PI * .53)) * (1 + relief * u * cos(a * ribs));
        return radial(a, flare, h * (.35 * cos(u * PI * .77) + .12 * u ** 3 * cos(a * ribs)))
          .applyAxisAngle(v(-sin(angle), 0, cos(angle)), ring ? -.68 : roll * .24)
          .add(center);
      };
      membrane(bell);
      for (let j = 0; j < ribs; j++) {
        const t = j / ribs;
        line(samples(12, (u) => bell(t, u)), .009, 1, .52);
        if (j % 2 === 0) tendril(bell(t, .88), t * tau, .18 + .34 * g.density, .01, 3);
      }
      chamber(center, radius * .21, h * .48, ring ? -.45 : 0, 2);
    }
  } else if (form === "chain") {
    const centers = Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      const a = i * (roll > 1 ? 2.4 : roll) + base;
      const radius = roll > 1 ? sin(t * PI) * .56 : .14 + t * .3;
      return radial(a, radius, h * (1 - 2 * t));
    });
    line(centers, .031, 1, .29);
    centers.forEach((center, i) => {
      const a = base + i * (roll < 0 ? PI : 2.4);
      const tip = center.clone().add(radial(a, w * (roll < 0 ? .9 : 1.4), -w * .57));
      line([center, tip], .015, 1, .42);
      chamber(tip, w * (1 - i / count * .48), w * (roll > 1 ? 2.8 : 1.72), -cos(a) * .48, i % 3 === 0 ? 2 : 0);
      tendril(tip, a, .19 + i / count * .37, .007, 3);
      if (roll < 0) chamber(center.clone().lerp(tip, -.85), w * .69, w * 1.2, cos(a) * .38, 0);
    });
  } else if (form === "cage") {
    const levels = twist < 0 ? 10 : 4 + variant;
    const point = (side: number, level: number) => {
      const t = level / levels;
      if (twist < 0) {
        const b = t * tau, a = side / count * tau + base;
        return radial(a, w * (.78 + .32 * cos(b)), h * .44 * sin(b) + .12 * sin(a * 2));
      }
      const a = side / count * tau + base + roll * t + (count === 5 ? (level % 2) * PI / count : 0);
      return radial(a, w * (.32 + .68 * sin(t * PI) ** .65), h * (2 * t - 1));
    };
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < levels; j++) {
        const a = point(i, j), b = point(i + 1, j), c = point(i, j + 1);
        line([a, b], .014, 1, 0);
        line([a, c], .018, 0, 0);
        if (count < 12 || j % 3 === 0) line([b, c], .009, 3, 0);
        if (j === Math.floor(levels / 3)) chamber(a, .045, .12, 0, 2);
      }
    }
    if (twist >= 0) chamber(v(), .17, h * .91, .21, 2);
  } else if (form === "fin") {
    const keel = (t: number) => v(.18 * sin(t * PI) * roll, h * (t - .5) * 1.85, .09 * cos(t * tau));
    line(samples(26, keel), .047, 2, .38);
    for (let i = 0; i < count; i++) {
      const fin: Sample = (t, u) => {
        const a = base + i / count * tau + t * roll;
        const span = w * u * (1 - .63 * t) * sin(t * PI) ** .63;
        return keel(t).add(radial(a, span, -.44 * u * sin(t * PI) + relief * u * sin(t * ribs * PI)));
      };
      membrane(fin);
      for (let j = 1; j < ribs; j++) line(samples(12, (u) => fin(j / ribs, u)), .009, 1, .52);
      for (let j = 2; j < ribs; j += 3) tendril(fin(j / ribs, .88), i / count * tau, .16 + .18 * g.density, .007, 3);
    }
  } else if (form === "coil") {
    const coils = roll < 0 ? 2 : 1;
    for (let i = 0; i < coils; i++) {
      const curve = (t: number) => {
        const a = base + i * PI + t * tau * (count * .68 + .46) * Math.sign(roll);
        if (roll < 0) return radial(a, w * (.52 + .42 * sin(t * PI)), h * (2 * t - 1));
        return v(w * t * cos(a), w * t * sin(a), h * (t - .5) * .74);
      };
      if (twist === .68) {
        const horn: Sample = (t, u) => {
          const a = base + t * tau * (count * .68 + .46);
          const flare = .018 + w * .31 * t ** 1.7;
          return curve(t).add(v(cos(a) * cos(u * tau) * flare, sin(a) * cos(u * tau) * flare, sin(u * tau) * flare));
        };
        membrane(horn);
        for (let j = 1; j < ribs; j++) line(samples(28, (u) => horn(j / ribs, u)), .009, 1, 0);
      } else {
        line(samples(65, curve), roll < 0 ? .057 : .083, 0, .48, .17);
        for (let j = 1; j <= ribs; j++) {
          const p = curve(j / ribs);
          chamber(p, .048, .17, .4 * cos(j), 2);
          tendril(p, j * 2.4, .14 + j / ribs * .15, .008, 3);
        }
      }
    }
    if (coils === 2) line([v(0, -h), v(0, h)], .034, 1, .2);
  } else if (form === "fan") {
    const stem = v(0, -h * .72);
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const a = base + (roll > 1 ? t * tau : (t - .5) * 2.65);
      const tip = roll < 0
        ? v((t * 2 - 1) * w, h * (.9 - t * .7), .18 * sin(t * tau))
        : radial(a, w * (.72 + .28 * sin(t * PI)), h * (.54 + .23 * cos(t * tau)));
      const joint = stem.clone().lerp(tip, .54).add(v(.13 * sin(a), .09, .11 * cos(a)));
      line([stem, joint, tip], .027, 1, .77);
      for (let j = 1; j <= (roll > 1 ? 2 : 4); j++) {
        const node = joint.clone().lerp(tip, j / 5);
        for (const side of [-1, 1]) {
          const spur = node.clone().add(radial(a + side * 1.18, .16 + .22 * g.density, .22 - j * .025));
          line([node, node.clone().lerp(spur, .48).add(v(0, .06, 0)), spur], .01, 3, .81);
        }
      }
      chamber(tip, roll < 0 ? .037 : .069, .17, cos(a) * .48, 2);
    }
    chamber(stem, .17, h * .38, .14, 0);
  } else if (form === "arms") {
    chamber(v(), w * .34, h * .51, .08, 2);
    for (let i = 0; i < count; i++) {
      const a = i / count * tau + base;
      const arm = (t: number) => radial(a + roll * t * t, w * (.24 + t * .94), h * sin(t * PI * 1.6) * (.18 + .16 * cos(a)));
      line(samples(20, arm), .071, 0, .7, .23);
      const claw = arm(.82);
      for (const side of [-1, 1]) line([claw, arm(1).add(radial(a + side, .11)), arm(1.13)], .017, 3, .72);
      if (roll < 0) membrane((t, u) => arm(.16 + t * .53).add(v(0, h * .51 * u * sin(t * PI), .06 * u)));
    }
  } else if (form === "vessel") {
    for (let i = 0; i < count; i++) {
      const a = base + i / count * tau;
      const foot = radial(a, count === 1 ? .03 : .21, -h * .61);
      const tube: Sample = (t, u) => {
        const theta = t * tau;
        const rise = h * u * (1.45 - .21 * (i % 3));
        const lip = w * (count === 1 ? 1 : .53) * (.16 + .83 * u ** (roll < 0 ? 2.6 : 1.85));
        return foot.clone().add(radial(a, roll * u * u * .53, rise)).add(radial(theta, lip * (1 + .095 * cos(theta * ribs)), u ** 3 * .11 * sin(theta)));
      };
      membrane(tube);
      for (let j = 0; j < ribs; j++) line(samples(14, (u) => tube(j / ribs, u)), .01, 1, .18);
      tendril(tube(.25, .66), a, .35, .01, 3);
      chamber(foot, .11, h * .33, .3, 2);
      line([v(0, -h * .71), foot], .027, 1, 0);
    }
  } else {
    line([v(0, -h * .7), v(0, h * .8)], .088, 2, .35);
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const y = (t - .5) * h * 1.38;
      const shell: Sample = (s, u) => {
        const a = s * tau;
        return radial(a, (.08 + w * .39 * u) * (1 - .32 * t), y + h * (.19 * cos(a) * u + .11 * sin(u * PI)));
      };
      membrane(shell);
      for (const side of [-1, 1]) {
        const joint = v(side * w * .47, y + h * .13, side * .06);
        const heel = v(side * w * (.65 + t * .2), y - .12, -.16 - sin(t * PI) * .29);
        const tip = v(side * w * (twist > .65 && i === count - 1 && side === 1 ? 1.38 : .92), y - .36, -.39);
        line([v(0, y, -.07), joint, heel, tip], .037, 3, .67, .16);
        chamber(joint, .055, .15, side * .72, 2);
        if (twist < 0) membrane((s, u) => heel.clone().lerp(tip, s).add(v(side * .22 * u * sin(s * PI), .03 * u, -.12 * u)));
      }
    }
  }

  // Keep the filtration chambers on a shared duct. In the toroidal cage the duct follows the rim.
  const chambers = Math.min(24, Math.max(4, Math.round(g.chambers)));
  const duct = (t: number) => form === "cage" && twist < 0
    ? radial(t * tau + base, w * .86, h * .14)
    : v(.055 * sin(t * tau + base), h * (t - .5) * .81, .045 * cos(t * tau));
  line(samples(24, duct), .012, 2, .15);
  for (let i = 0; i < chambers; i++) {
    const t = (i + .5) / chambers;
    chamber(duct(t), .025 + w * .018, .06, .24 * sin(i), 2);
  }
}
