import type { Genome, Family } from "./genome";
import { cellLineage } from "./lineages";
import { cellExtent, paintCell } from "./cell-render";
import { contactAt, type Contact } from "./anatomy-response";
import { paintMatter, type Mote } from "./suspended-matter";
import { drawDeepForm } from "./deep-forms";
const TAU = Math.PI * 2;
export type Layers = { membrane: boolean; anatomy: boolean; surface: boolean; filaments: boolean };
export const allLayers: Layers = { membrane: true, anatomy: true, surface: true, filaments: true };
export interface Bounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}
/** Conservative normalized envelope for every geometry path, including the animated tip excursion and stroke allowance. */
export function organismBounds(g: Genome): Bounds {
  const lineage = cellLineage(g.family);
  if (lineage) {
    const extent = cellExtent(g, lineage);
    return { minX: -extent, minY: -extent, maxX: extent, maxY: extent };
  }
  const body = 1.34,
    tentacle =
      g.family === "Tentacularia" ||
      g.family === "Mycelia" ||
      g.hybrid === "Tentacularia" ||
      g.hybrid === "Mycelia" ||
      (g.family !== "Radiolaria" && g.family !== "Anomalia")
        ? 1.12
        : 0;
  const x = Math.max(body * g.width, tentacle) + 0.035,
    y = Math.max(body * g.elongation, tentacle) + 0.035;
  return { minX: -x, minY: -y, maxX: x, maxY: y };
}
function hash(seed: number, i: number) {
  let x = Math.imul((seed + i) | 0, 0x45d9f3b);
  x = (x ^ (x >>> 16)) * 0x45d9f3b;
  x = (x ^ (x >>> 16)) * 0x45d9f3b;
  return ((x ^ (x >>> 16)) >>> 0) / 4294967295;
}
let activeGenome: Genome = {
  seed: 1,
  family: "Amorphia",
  material: "Membranous",
  hue: 190,
  asymmetry: 0.3,
  complexity: 0.5,
  elongation: 1,
  chambers: 8,
  appendages: 8,
  phase: 0,
  lobes: 5,
  density: 0.5,
  width: 1,
};
function color(l: number, a: number) {
  const s = activeGenome.material === "Mineralized" ? 12 : 32;
  return `hsla(${activeGenome.hue},${s}%,${l}%,${a})`;
}
function organicPath(ctx: CanvasRenderingContext2D, g: Genome, phase: number, scale = 1, offset = 0, contact?: Contact) {
  const pts = 280;
  ctx.beginPath();
  for (let i = 0; i <= pts; i++) {
    const a = (i / pts) * TAU;
    const noise =
      1 +
      0.095 * Math.sin(3 * a + g.seed * 0.01) +
      0.055 * Math.sin(7 * a + g.phase) +
      g.asymmetry * 0.14 * Math.sin((g.lobes + 1) * a + g.seed);
    const r = scale * noise * (1 + 0.024 * Math.sin(phase * TAU + a * 2 + g.phase));
    const px = Math.cos(a) * r * g.width;
    const py = Math.sin(a) * r * g.elongation;
    const retreat = 1 - .24 * contactAt(contact, px, py, .64);
    const x = px * retreat + offset, y = py * retreat;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath();
}
function stipple(ctx: CanvasRenderingContext2D, g: Genome, count: number) {
  for (let i = 0; i < count; i++) {
    const a = hash(g.seed, i) * TAU,
      r = Math.sqrt(hash(g.seed, i + count)) * 0.92;
    ctx.beginPath();
    ctx.ellipse(
      Math.cos(a) * r * g.width,
      Math.sin(a) * r * g.elongation,
      0.0015 + hash(g.seed, i + 9) * 0.003,
      0.0015 + hash(g.seed, i + 9) * 0.003,
      0,
      0,
      TAU,
    );
    ctx.fillStyle = color(76, 0.08 + hash(g.seed, i + 77) * 0.25);
    ctx.fill();
  }
}
function membranes(ctx: CanvasRenderingContext2D, g: Genome, phase: number, contact?: Contact) {
  for (let k = 0; k < 4; k++) {
    ctx.save();
    ctx.translate(Math.sin(k * 4 + g.phase) * 0.012, Math.cos(k * 5 + g.phase) * 0.01);
    organicPath(ctx, g, phase, 0.81 + k * 0.065, 0, contact);
    const grad = ctx.createRadialGradient(-0.24, -0.3, 0.02, 0.04, 0.08, 0.9);
    grad.addColorStop(0, color(88, 0.34));
    grad.addColorStop(0.42, color(62, 0.13));
    grad.addColorStop(1, color(26, 0.015));
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 0.004;
    ctx.strokeStyle = color(86, 0.17 + k * 0.035);
    ctx.stroke();
    ctx.restore();
  }
}
function radiolaria(ctx: CanvasRenderingContext2D, g: Genome, phase: number, contact?: Contact) {
  // Deterministic irregular lattice: paired depth shells joined by ribs, with tapered spines.
  const nodes=Array.from({length:Math.max(22,g.chambers*3)},(_,i)=>{const a=hash(g.seed,i+600)*TAU,r=.18+Math.sqrt(hash(g.seed,i+800))*.46;return{x:Math.cos(a)*r*g.width,y:Math.sin(a)*r*g.elongation,depth:hash(g.seed,i+1100),i}})
  for(const p of nodes){const near=nodes.filter(q=>q.i!==p.i).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,3);for(const q of near){if(q.i<p.i)continue;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.quadraticCurveTo((p.x+q.x)*.5+(p.y-q.y)*.09,(p.y+q.y)*.5+(q.x-p.x)*.09,q.x,q.y);ctx.strokeStyle=color(58+p.depth*24,.3+p.depth*.25);ctx.lineWidth=.003+g.density*.003;ctx.stroke()}}
  const n = g.appendages;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + g.phase,
      rest = 0.48 + hash(g.seed, i) * 0.16,
      x = Math.cos(a),
      y = Math.sin(a),
      r = rest * (1 + .055 * Math.sin(phase * TAU - i * .64)
        - .42 * contactAt(contact, x * rest, y * rest));
    ctx.beginPath();
    ctx.moveTo(x * 0.07, y * 0.07);
    ctx.quadraticCurveTo(x * r * 0.64 - y * 0.1, y * r * 0.64 + x * 0.1, x * r, y * r);
    ctx.strokeStyle = color(82, 0.35 + hash(g.seed, i + 200) * 0.35);
    ctx.lineWidth = 0.0025 + g.density * 0.002;
    ctx.stroke();
    for (let j = 1; j < 5; j++) {
      const t = j / 5,
        px = x * r * t,
        py = y * r * t;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - y * 0.04, py + x * 0.04);
      ctx.strokeStyle = color(72, 0.22);
      ctx.lineWidth = 0.0018;
      ctx.stroke();
    }
  }
  for (let j = 0; j < 2; j++) {
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const a = (i / 240) * TAU,
        r = 0.4 + j * 0.12;
      const q = 1 + 0.1 * Math.sin(g.lobes * a + g.seed + j);
      i
        ? ctx.lineTo(Math.cos(a) * r * q * g.width, Math.sin(a) * r * q * g.elongation)
        : ctx.moveTo(Math.cos(a) * r * q * g.width, Math.sin(a) * r * q * g.elongation);
    }
    ctx.closePath();
    ctx.strokeStyle = color(75, 0.19);
    ctx.lineWidth = 0.003;
    ctx.stroke();
  }
}
function amoeba(ctx: CanvasRenderingContext2D, g: Genome, phase: number, contact?: Contact) {
  // Overlapping displaced compartments read as one fluid mass rather than isolated beads.
  const n = Math.max(5,Math.ceil(g.chambers*.62));
  ctx.save();ctx.globalAlpha=.38;
  for(let i=0;i<n;i++){const a=hash(g.seed,i)*TAU,r=.12+hash(g.seed,i+90)*.32,x=Math.cos(a)*r,y=Math.sin(a)*r;ctx.beginPath();ctx.ellipse(x,y,.16+hash(g.seed,i+20)*.09,.13+hash(g.seed,i+30)*.08,a,0,TAU);ctx.fillStyle=color(57,.36);ctx.fill()}
  ctx.restore();
  for (let i = 0; i < n; i++) {
    const a = hash(g.seed, i) * TAU,
      rad = 0.12 + hash(g.seed, i + 90) * 0.46,
      x = Math.cos(a) * rad,
      y = Math.sin(a) * rad;
    const fold = 1 + .065 * Math.sin(phase * TAU + i * .7) - .40 * contactAt(contact, x, y);
    ctx.beginPath();
    ctx.ellipse(x, y, (0.035 + hash(g.seed, i + 20) * 0.105) * fold,
      (0.035 + hash(g.seed, i + 30) * 0.085) * fold, a, 0.0, TAU);
    const gr = ctx.createRadialGradient(x - 0.018, y - 0.025, 0.002, x, y, 0.13);
    gr.addColorStop(0, color(86, 0.49));
    gr.addColorStop(0.45, color(69, 0.2));
    gr.addColorStop(1, color(40, 0.035));
    ctx.fillStyle = gr;
    ctx.fill();
    ctx.strokeStyle = color(80, 0.35);
    ctx.lineWidth = 0.0025;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y, 0.018, 0.014, a, 0, TAU);
    ctx.fillStyle = color(48, 0.5);
    ctx.fill();
  }
}
function tentacles(ctx: CanvasRenderingContext2D, g: Genome, phase: number, family: Family, contact?: Contact) {
  if(family==="Tentacularia"){
    // Off-centre bell and visible oral arms establish a medusoid body before its fine tentacles.
    const bell=ctx.createRadialGradient(-.09,-.17,.015,0,0,.38);bell.addColorStop(0,color(86,.48));bell.addColorStop(.55,color(58,.25));bell.addColorStop(1,color(25,.06));ctx.beginPath();ctx.ellipse(-.015,-.16,.30,.25,0,Math.PI,TAU);ctx.quadraticCurveTo(.22,.13,0,.09);ctx.quadraticCurveTo(-.23,.12,-.315,0);ctx.fillStyle=bell;ctx.fill();ctx.strokeStyle=color(81,.48);ctx.lineWidth=.008;ctx.stroke()
    for(let i=0;i<5;i++){const x=-.2+i*.09;ctx.beginPath();ctx.moveTo(x,.015);ctx.bezierCurveTo(x-.08,.12,x+.09,.18,x+.02,.32);ctx.strokeStyle=color(67,.52);ctx.lineWidth=.008;ctx.stroke()}
    for(let i=0;i<7;i++){const x=-.24+i*.08;ctx.beginPath();ctx.moveTo(x,-.28);ctx.bezierCurveTo(x-.10,-.48,x+.12,-.62,x+Math.sin(phase*TAU+i)*.05,-.88);ctx.strokeStyle=color(83,.34);ctx.lineWidth=.003+hash(g.seed,i)*.003;ctx.stroke()}
  }
  for (let i = 0; i < g.appendages; i++) {
    const a = (i / g.appendages) * TAU + g.phase;
    const rest = .5 + hash(g.seed, i + 45) * .45;
    const flinch = contactAt(contact, Math.cos(a) * rest * .68, Math.sin(a) * rest * .68, .68);
    const len = rest * (1 - .47 * flinch);
    const curl = .09 * Math.sin(phase * TAU - i * .8) + .64 * flinch;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 0.12, Math.sin(a) * 0.12);
    ctx.bezierCurveTo(
      Math.cos(a + 0.4) * 0.22,
      Math.sin(a + 0.4) * 0.3,
      Math.cos(a - .3 + curl * .4) * len * .8,
      Math.sin(a - .3 + curl * .4) * len * .8,
      Math.cos(a + curl) * len,
      Math.sin(a + curl) * len,
    );
    ctx.strokeStyle = color(81, 0.28 + g.density * 0.35);
    ctx.lineWidth = 0.0015 + hash(g.seed, i + 2) * 0.003;
    ctx.stroke();
    if (family === "Mycelia") {
      let x = Math.cos(a) * 0.35,
        y = Math.sin(a) * 0.35;
      for (let b = 0; b < 2; b++) {
        const side = (b ? 1 : -1) * (0.04 + hash(g.seed, i + b + 300) * 0.12);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(
          x + Math.cos(a + side) * 0.12,
          y + Math.sin(a + side) * 0.12,
          x + Math.cos(a + side) * 0.22,
          y + Math.sin(a + side) * 0.22,
        );
        ctx.strokeStyle = color(75, 0.24);
        ctx.lineWidth = 0.002;
        ctx.stroke();
      }
    }
  }
}
function colonies(ctx: CanvasRenderingContext2D, g: Genome, phase: number, contact?: Contact) {
  const n = g.chambers;
  for (let i = 0; i < n; i++) {
    const a = i * 2.399963 + g.phase,
      r = 0.06 + Math.sqrt(i / n) * 0.43,
      x = Math.cos(a) * r,
      y = Math.sin(a) * r,
      sz = (0.035 + hash(g.seed, i + 10) * 0.07) *
        (1 + .08 * Math.sin(phase * TAU - i * .88) - .45 * contactAt(contact, x, y));
    ctx.beginPath();
    ctx.arc(x, y, sz, 0, TAU);
    const gr = ctx.createRadialGradient(x - sz * 0.3, y - sz * 0.35, 0.002, x, y, sz);
    gr.addColorStop(0, color(91, 0.55));
    gr.addColorStop(0.55, color(68, 0.22));
    gr.addColorStop(1, color(35, 0.06));
    ctx.fillStyle = gr;
    ctx.fill();
    ctx.strokeStyle = color(84, 0.35);
    ctx.lineWidth = 0.002;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, sz * 0.22, 0, TAU);
    ctx.fillStyle = color(50, 0.56);
    ctx.fill();
  }
}
type ViewFrame = { contact?: Contact; motes?: readonly Mote[]; seconds?: number };

function illustrationFrame(g: Genome, width: number, height: number, size = 1) {
  const b = organismBounds(g);
  const scale = Math.min(width * .88 / (b.maxX - b.minX), height * .88 / (b.maxY - b.minY)) / size;
  return { scale, cx: width / 2 - (b.minX + b.maxX) * .5 * scale, cy: height / 2 - (b.minY + b.maxY) * .5 * scale };
}

export function illustrationContact(g: Genome, width: number, height: number, x: number, y: number) {
  const { scale, cx, cy } = illustrationFrame(g, width, height);
  return { x: (x - cx) / scale, y: (y - cy) / scale };
}

export function renderOrganism(
  ctx: CanvasRenderingContext2D,
  g: Genome,
  size: number,
  phase = 0,
  layers: Layers = allLayers,
  frame: ViewFrame = {},
) {
  activeGenome = g;
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  if (frame.motes) {
    ctx.save();
    const haze = ctx.createRadialGradient(width * .36, height * .38, 0, width * .44, height * .46, Math.max(width, height) * .64);
    haze.addColorStop(0, `hsla(${g.hue}, 28%, 31%, .37)`);
    haze.addColorStop(.51, `hsla(${g.hue}, 24%, 17%, .34)`);
    haze.addColorStop(1, "#080d11");
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
    paintMatter(ctx, frame.motes, frame.seconds ?? 0, false);
  }
  ctx.save();
  const { scale: s, cx, cy } = illustrationFrame(g, width, height, size);
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  const shadow = ctx.createRadialGradient(0, 0.08, 0.05, 0, 0, 1.2);
  shadow.addColorStop(0, color(24, 0.16));
  shadow.addColorStop(1, color(12, 0));
  ctx.fillStyle = shadow;
  ctx.fillRect(-1.5, -1.5, 3, 3);
  const contact = frame.contact;
  const cell = cellLineage(g.family);
  if (cell) {
    paintCell(ctx, g, cell, phase, layers, contact);
    ctx.restore();
    if (frame.motes) paintMatter(ctx, frame.motes, frame.seconds ?? 0, true);
    return;
  }
  if (drawDeepForm({ ctx, g, t: phase * TAU, contact, colour: color })) {
    ctx.restore();
    if (frame.motes) paintMatter(ctx, frame.motes, frame.seconds ?? 0, true);
    return;
  }
  if (g.family === "Radiolaria") radiolaria(ctx, g, phase, contact);
  if (g.family === "Amorphia") amoeba(ctx, g, phase, contact);
  if (g.family === "Tentacularia" || g.family === "Mycelia") tentacles(ctx, g, phase, g.family, contact);
  if (g.family === "Colonialia") colonies(ctx, g, phase, contact);
  if (g.family === "Anomalia") {
    radiolaria(ctx, g, phase, contact);
    amoeba(ctx, { ...g, chambers: Math.ceil(g.chambers * 0.45) }, phase, contact);
  }
  if (g.hybrid === "Mycelia" || g.hybrid === "Tentacularia")
    tentacles(ctx, { ...g, appendages: Math.ceil(g.appendages * 0.55) }, phase, g.hybrid, contact);
  if (
    layers.membrane &&
    (g.family === "Amorphia" || g.family === "Colonialia" || g.material === "Vitreous" || g.material === "Membranous")
  )
    membranes(ctx, g, phase, contact);
  if (layers.anatomy) {
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    for (let i = 0; i < 5; i++) {
      const x = (hash(g.seed, i) - 0.5) * 0.75,
        y = (hash(g.seed, i + 18) - 0.5) * 0.7;
      ctx.beginPath();
      ctx.ellipse(
        x,
        y,
        0.07 + hash(g.seed, i + 24) * 0.11,
        0.04 + hash(g.seed, i + 40) * 0.09,
        hash(g.seed, i + 60) * TAU,
        0,
        TAU,
      );
      ctx.fillStyle = color(36, 0.15);
      ctx.fill();
    }
    ctx.restore();
  }
  if (layers.surface) stipple(ctx, g, Math.floor(170 + g.density * 620));
  if (layers.filaments && g.family !== "Radiolaria")
    tentacles(ctx, { ...g, appendages: Math.ceil(g.appendages * 0.55) }, phase, "Tentacularia", contact);
  // Directional rim light and a compact internal organ lend depth without bloom.
  const shine = ctx.createLinearGradient(-0.7, -0.8, 0.65, 0.75);
  shine.addColorStop(0, color(94, 0.22));
  shine.addColorStop(0.35, color(85, 0.035));
  shine.addColorStop(1, color(15, 0.19));
  organicPath(ctx, g, phase, 0.79, 0, contact);
  ctx.strokeStyle = shine;
  ctx.lineWidth = 0.009;
  ctx.stroke();
  const organ = ctx.createRadialGradient(-0.08, -0.12, 0.005, 0, 0, 0.22);
  organ.addColorStop(0, `hsla(${(g.hue + 24) % 360},65%,68%,.56)`);
  organ.addColorStop(0.24, color(53, 0.3));
  organ.addColorStop(1, color(24, 0));
  ctx.beginPath();
  ctx.ellipse(0, 0, 0.16, 0.13, g.phase, 0, TAU);
  ctx.fillStyle = organ;
  ctx.fill();
  ctx.restore();
  if (frame.motes) paintMatter(ctx, frame.motes, frame.seconds ?? 0, true);
}
