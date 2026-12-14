import { contactAt, type Contact } from "./anatomy-response";
import type { Genome } from "./genome";
import type { cellLineage } from "./lineages";
import type { Layers } from "./render";

type Lineage = NonNullable<ReturnType<typeof cellLineage>>;
type Point = [number, number];
const { sin, cos, PI, abs } = Math;
const tau = PI * 2;

export function cellExtent(g: Genome, lineage: Lineage) {
  const [, form, , width, height] = lineage;
  const w = width * (.76 + g.width * .25);
  const h = height * (.78 + g.elongation * .19);
  const fringe = form === "flagellate" || form === "helio" ? .66 : form === "bell" || form === "test" ? .64 : .28;
  // A rolling or bending cell can move part of its long axis into the other axis.
  const spread = form === "colony" ? .75 : 0;
  return Math.max(w, h) + fringe + spread + .14;
}

export function paintCell(ctx: CanvasRenderingContext2D, g: Genome, lineage: Lineage, phase: number, layers: Layers, contact?: Contact) {
  const [, form, motion, width, height, divisions, skew] = lineage;
  const variant = g.morphology ?? g.seed % 3;
  const t = phase * 12;
  const strength = .72 + 3 * (g.motionAmplitude ?? .05);
  const w = width * (.76 + g.width * .25);
  const h = height * (.78 + g.elongation * .19);
  const offset = (g.seed % 97) / 97;
  const hue = g.hue;
  const ink = (shift: number, light: number, alpha: number) => `hsl(${hue + shift} 64% ${light}% / ${alpha})`;
  const line = (points: Point[], stroke: string, thickness: number, close = false) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (close) ctx.closePath();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = thickness;
    ctx.stroke();
  };
  const bend = (x: number, y: number): Point => {
    const gesture = g.spine?.[Math.min(g.spine.length - 1, Math.max(0, Math.round((y + 1) * (g.spine.length - 1) / 2)))];
    const center = (gesture?.[0] ?? 0) * .075 + .09 * skew * y * y;
    const wave = motion === "bend" ? .145 * strength * sin(t * 2.45 + y * 4.2) : 0;
    const recoil = contactAt(contact, x, y, .72) * .22;
    return [x * (1 - recoil) + center + wave, y * (1 - recoil)];
  };
  const snap = motion === "snap" ? (Math.max(0, cos(t * 1.7)) ** 9) * .29 * strength : 0;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.rotate(Math.max(-.34, Math.min(.34, g.phase * .18)) + (variant - 1) * .08);
  if (motion === "roll") ctx.rotate(t * .23);
  if (motion === "dart") {
    const burst = Math.max(0, sin(t * 2.6)) ** 7;
    ctx.translate(.055 * sin(t * .7), -.12 * burst);
  }
  ctx.scale(1 + snap * .42, 1 - snap);

  function silhouette(a: number, rx: number, ry: number, step: number): Point {
    const wave = sin(t * 2.4 - a * 2 + step);
    const relay = motion === "relay" ? 1 + .105 * sin(t * 2.4 - step * 1.4) : 1;
    const longitudinal = sin(a);
    let radius = relay;
    if (form === "lobe") {
      const lobes = .5 + .5 * cos(a * divisions + offset + .65 * sin(t + a));
      radius *= .71 + (.41 + .13 * wave * strength) * lobes ** (divisions > 6 ? 2 : 1);
    }
    if (form === "test" && divisions > 2 && divisions < 8) {
      const sector = tau / divisions;
      radius *= cos(sector / 2) / cos((a + PI) % sector - sector / 2);
    }
    if (form === "ciliate") radius *= 1 + .10 * sin(a * 2 + .75) + .043 * wave;
    if (form === "helio") radius *= .94 + .067 * cos(a * 2 + step);
    const taper = form === "flagellate" || form === "bell" || form === "test" ? 1 - longitudinal * (.23 + skew * .25) : 1;
    const crescent = form === "ribbon" || form === "ciliate" || form === "lobe" ? skew * (longitudinal ** 2 - .45) * .52 : 0;
    const fold = form === "ribbon"
      ? .7 + .28 * cos(divisions * PI * (longitudinal + 1) * .5 - t * 2.8)
      : 1;
    const x = rx * (cos(a) * radius * taper * fold + crescent);
    const y = ry * longitudinal * radius;
    return [x, y];
  }

  function cell(x: number, y: number, rx: number, ry: number, step = 0) {
    const edge = (a: number) => {
      const [px, py] = silhouette(a, rx, ry, step);
      return bend(x + px, y + py);
    };
    const contour = Array.from({ length: 112 }, (_, i) => edge(i / 112 * tau));
    const gradient = ctx.createLinearGradient(x - rx, y - ry, x + rx, y + ry);
    gradient.addColorStop(0, ink(23, 72, .66));
    gradient.addColorStop(.28, ink(8, 41, .83));
    gradient.addColorStop(.78, ink(-29, 19, .93));
    gradient.addColorStop(1, ink(-58, 60, .63));
    line(contour, ink(12, 72, .84), form === "test" ? .023 : .011, true);
    if (layers.membrane) {
      ctx.fillStyle = gradient;
      ctx.fill();
    }
    ctx.save();
    ctx.clip();
    if (layers.anatomy) {
      if (form === "ciliate" || form === "ribbon") {
        const groove = Array.from({ length: 22 }, (_, j): Point => {
          const s = j / 21;
          return bend(x + rx * (.2 + .23 * cos(s * PI + t * .6) - skew * .34), y + ry * (.66 - s * 1.11));
        });
        line(groove, ink(-22, 12, .66), .035);
        line(groove, ink(32, 75, .53), .009);
      }
      if (form === "test" && divisions > 2) {
        const center = bend(x, y);
        for (let i = 0; i < divisions; i++) {
          const rim = edge(i / divisions * tau);
          const inner: Point = [center[0] + (rim[0] - center[0]) * .31, center[1] + (rim[1] - center[1]) * .31];
          line([inner, rim], ink(23, 80, .38), .01);
        }
      }
      const count = form === "colony" ? 1 : Math.min(20, g.chambers);
      for (let i = 0; i < count; i++) {
        const a = i * 2.39996 + offset;
        const rad = .76 * Math.sqrt(i / count);
        const [px, py] = bend(x + rx * rad * cos(a), y + ry * rad * sin(a));
        const radius = Math.min(rx, ry) * (i ? .07 + .075 * abs(sin(a * 37)) : .26);
        ctx.beginPath();
        ctx.ellipse(px, py, radius, radius * (i ? .78 : 1.25), a, 0, tau);
        ctx.fillStyle = ink(i ? -34 : 24, i ? 56 : 76, i ? .23 : .54);
        ctx.fill();
        ctx.strokeStyle = ink(18, 82, .35);
        ctx.lineWidth = .006;
        ctx.stroke();
      }
    }
    if (layers.surface) {
      const grain = Math.round(34 + g.density * 64);
      const quartz = g.material === "Mineralized" || g.material === "Engraved";
      ctx.fillStyle = ink(25, 82, quartz ? .25 : .16);
      for (let i = 0; i < grain; i++) {
        const a = i * 2.39996 + offset;
        const rad = Math.sqrt(i / grain);
        const [px, py] = bend(x + rx * rad * cos(a), y + ry * rad * sin(a));
        const dot = .005 + abs(sin(i * 19)) * .008;
        ctx.fillRect(px, py, quartz ? dot * 2 : dot, dot);
      }
    }
    ctx.restore();
    if (!layers.filaments) return;

    if (form === "ciliate" || form === "helio" || form === "bell" || (form === "ribbon" && divisions > 6)) {
      const count = Math.round(divisions * (.88 + g.appendages * .009));
      for (let i = 0; i < count; i++) {
        const f = i / count;
        const a = form === "bell" ? PI * (1.07 + f * .86) : f * tau;
        const [px, py] = edge(a);
        const beat = sin(t * (motion === "beat" ? 12 : 3.2) - i * .72);
        const base = form === "helio" ? .48 + skew * .13 : .09 + abs(skew) * .12;
        const length = base * (1 + strength * .28 * beat) * (.8 + .2 * abs(cos(a * 1.6)));
        const push = form === "bell" ? -.85 : sin(a);
        const tip: Point = [px + cos(a) * length - push * beat * .065, py + push * length + cos(a) * beat * .065];
        line([[px, py], [px + cos(a) * length * .56, py + push * length * .68], tip], ink(20, 77, .77), .008);
        if (form === "helio" && skew < -.3) {
          line([tip, [tip[0] - .12 * cos(a + .48), tip[1] - .12 * sin(a + .48)]], ink(-12, 73, .6), .006);
        }
      }
    }
    if (form === "flagellate" || form === "test") {
      const count = form === "test" ? Math.min(divisions, 5) : divisions;
      for (let i = 0; i < count; i++) {
        const angle = count === 1 ? PI / 2 : PI * (.17 + 1.55 * i / count);
        const [px, py] = edge(angle);
        const reach = 1 + (form === "test" ? .32 : .10) * sin(t * 3 + i * .73);
        const length = (count === 1 ? .5 : form === "test" ? .22 : .43) * reach;
        line(
          Array.from({ length: 28 }, (_, j): Point => {
            const u = j / 27;
            const glide = sin(u * 8.5 - t * 9 + i * 1.25) * u * .13 * strength;
            return [px + cos(angle) * u * length - sin(angle) * glide, py + sin(angle) * u * length + cos(angle) * glide];
          }),
          ink(38, 78, .81), .012,
        );
      }
    }
  }

  if (form === "colony") {
    const sites = Array.from({ length: divisions }, (_, i): Point => {
      const a = i / divisions * tau;
      if (skew > .48) return [sin(a) * .17, (i / (divisions - 1) - .5) * 1.35];
      if (skew < -.4) return [((i % 4) - 1.5) * .37 + (i % 2) * .045, (Math.floor(i / 4) - 1.5) * .31];
      const radius = divisions === 2 ? .4 : skew > .15 ? .66 : .43;
      return [cos(a) * radius, sin(a) * radius * .85];
    });
    if (layers.anatomy)
      sites.forEach((site, i) => line([bend(...site), bend(...(skew > .48 ? sites[Math.max(0, i - 1)]! : ([0, 0] as Point)))], ink(15, 69, .62), .021));
    sites.forEach(([x, y], i) => {
      const beat = sin(t * 3.8 - i * .84);
      const shift = motion === "reach" ? .16 * strength * beat : 0;
      const scale = motion === "beat" ? 1 + .15 * strength * beat : 1;
      cell(x * (1 + shift), y * (1 + shift), w * scale, h / scale, i);
    });
  } else if (form === "bell") {
    const centers = skew < -.4 ? [-.41, .41] : [0];
    centers.forEach((x, i) => {
      if (layers.filaments) {
        line(Array.from({ length: 28 }, (_, j): Point => {
          const u = j / 27;
          const coil = sin(u * (6 + snap * 34) - t * 2) * u * (.045 + snap * .14);
          return bend(x * (1 - u) + skew * u * .25 + coil, -.29 + u * (.98 - snap * .68));
        }), ink(27, 77, .84), .016);
      }
      cell(x, -.37, w, h, i);
    });
  } else {
    cell(0, form === "flagellate" ? -.12 : 0, w, h);
  }
  ctx.restore();
}
