import { random } from "./genome";

export function suspendedMatter(seed: number, count: number) {
  const draw = random(seed ^ 0x8651da03);
  return Array.from({ length: count }, (_, index) => ({
    x: draw(),
    y: draw(),
    depth: draw(),
    size: .45 + draw() * .8,
    drift: .004 + draw() * .012,
    ascent: .007 + draw() * .016,
    phase: draw() * Math.PI * 2,
    strand: index % 5 === 0,
    bubble: index % 7 === 0,
  }));
}

export type Mote = ReturnType<typeof suspendedMatter>[number];

export function currentPosition(mote: Mote, seconds: number) {
  const wrap = (value: number) => value - Math.floor(value);
  return {
    x: wrap(mote.x + seconds * mote.drift + .029 * Math.sin(seconds * .42 + mote.phase)),
    y: wrap(mote.y - seconds * mote.ascent),
  };
}

export function paintMatter(ctx: CanvasRenderingContext2D, motes: readonly Mote[], seconds: number, foreground: boolean) {
  const { width, height } = ctx.canvas;
  const scale = Math.max(.8, Math.min(width, height) / 640);
  ctx.save();
  for (const mote of motes) {
    if ((mote.depth > .64) !== foreground) continue;
    const position = currentPosition(mote, seconds);
    const x = position.x * width;
    const y = position.y * height;
    const radius = scale * mote.size * (foreground ? 1.15 : .69);
    ctx.globalAlpha = foreground ? .29 : .17;
    ctx.fillStyle = "#b9e2d9";
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = scale * .55;
    ctx.beginPath();
    if (mote.strand) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + radius * 2.4, y - radius * 3);
      ctx.stroke();
    } else {
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      if (mote.bubble) ctx.stroke();
      else ctx.fill();
    }
  }
  ctx.restore();
}
