import { random, type Genome } from "./genome";
import { anatomyVariant } from "./morphology";
import { contactAt, type Contact } from "./anatomy-response";

type Frame = {
  ctx: CanvasRenderingContext2D;
  g: Genome;
  t: number;
  contact?: Contact;
  colour: (light: number, opacity: number) => string;
};

function film({ ctx, colour }: Frame, x: number, y: number, w: number, h: number, angle: number, light = 78) {
  const tint = ctx.createLinearGradient(x - w, y - h, x + w, y + h);
  tint.addColorStop(0, colour(light + 11, .6));
  tint.addColorStop(.38, colour(light, .25));
  tint.addColorStop(.72, colour(light - 27, .61));
  tint.addColorStop(1, colour(light, .40));
  ctx.beginPath();
  ctx.ellipse(x, y, w, h, angle, 0, Math.PI * 2);
  ctx.fillStyle = tint;
  ctx.fill();
  ctx.strokeStyle = colour(light + 8, .68);
  ctx.lineWidth = .005;
  ctx.stroke();
  if (Math.min(w, h) < .078) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = colour(light + 10, .19);
  ctx.lineWidth = .003;
  for (let rib = -2; rib <= 2; rib++) {
    const along = rib * w * .26;
    ctx.beginPath();
    ctx.moveTo(along - w * .08, -h * .74);
    ctx.quadraticCurveTo(along + w * .21, 0, along - w * .04, h * .75);
    ctx.stroke();
  }
  ctx.restore();
}

function crawler(frame: Frame, armoured: boolean) {
  const { ctx, g, t, contact, colour } = frame;
  const plan = anatomyVariant(g);
  const count = Math.max(6, Math.min(20, g.chambers));
  const end = .39 + .30 * Math.min(g.elongation, 1.8);
  for (let i = count - 1; i >= 0; i--) {
    const u = i / (count - 1);
    const x = (u * 2 - 1) * end;
    const y = Math.sin(u * (armoured ? 3.2 : 5.2) + plan * .6) * (.13 + g.asymmetry * .13) +
      Math.sin(t * 1.3 - u * 7) * (armoured ? .013 : .054);
    const width = (.13 + Math.sin(Math.PI * u) * .17) * g.width * (1 - .41 * u);
    for (const side of [-1, 1]) {
      const withdraw = contactAt(contact, x, y + side * width * 1.5, .47);
      const stroke = Math.sin(t * 2.4 - i * .65 + side) * .055 + withdraw * .14;
      ctx.beginPath();
      ctx.moveTo(x, y + side * width * .7);
      ctx.quadraticCurveTo(x + .066 + stroke, y + side * width * 1.4, x + .19 - withdraw * .14,
        y + side * width * (armoured ? 1.68 : 1.45) * (1 - .4 * withdraw));
      ctx.lineWidth = armoured ? .012 : .005;
      ctx.strokeStyle = colour(78, .54);
      ctx.stroke();
    }
    film(frame, x, y, .085 + .042 * (1 - u), width, .16 + plan * .17, armoured ? 64 : 77);
  }
}

function canopy(frame: Frame, floating: boolean) {
  const { ctx, g, t, contact, colour } = frame;
  const count = Math.max(5, Math.min(13, g.appendages));
  const plan = anatomyVariant(g);
  const draw = random(g.seed);
  for (let i = count - 1; i >= 0; i--) {
    const u = i / (count - 1);
    const angle = floating ? -1.32 + u * 2.7 + plan * .12 : i * Math.PI * 2 / count + g.phase;
    const length = (.48 + .39 * draw()) * (1 + g.asymmetry * .24);
    const baseY = floating ? -.45 + u * .94 : 0;
    const baseX = floating ? .20 * Math.sin(u * 5 + plan) : 0;
    const endX = baseX + (floating ? (i % 2 ? -1 : 1) : Math.cos(angle)) * length;
    const endY = baseY + (floating ? .28 : Math.sin(angle)) * length;
    const response = contactAt(contact, endX, endY, .53);
    const ripple = .055 * Math.sin(t * 1.6 - i * .56);
    const x = baseX + (endX - baseX) * (1 - response * .45);
    const y = baseY + (endY - baseY) * (1 - response * .43) + ripple;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY);
    ctx.quadraticCurveTo((baseX + x) * .58 + ripple, (baseY + y) * .54 - .15, x, y);
    ctx.strokeStyle = colour(76, .64);
    ctx.lineWidth = floating ? .012 : .018 * (1 - u * .44);
    ctx.stroke();
    for (let j = 1; j <= 4; j++) {
      const f = j / 5;
      film(frame, baseX + (x - baseX) * f, baseY + (y - baseY) * f - .21 * f * (1 - f),
        floating ? .056 : .034, floating ? .092 : .019, angle + f * .7, 73);
    }
    film(frame, x, y, floating ? .044 : .027, floating ? .067 : .036, u * 2.4, 88);
  }
  film(frame, 0, floating ? -.49 : 0, floating ? .14 : .21, floating ? .17 : .18, 0, 68);
}

function spiral(frame: Frame, mantle: boolean) {
  const { ctx, g, t, contact, colour } = frame;
  const plan = anatomyVariant(g);
  const turns = 1.2 + plan * .32;
  if (!mantle) {
    const count = Math.max(8, g.chambers);
    for (let i = count - 1; i >= 0; i--) {
      const u = i / (count - 1);
      const angle = turns * u * Math.PI * 2 + g.phase;
      const radius = .14 + u ** 1.3 * .55;
      const x = Math.cos(angle) * radius * g.width;
      const y = Math.sin(angle) * radius * (.72 + g.elongation * .26);
      const aperture = 1 + .057 * Math.sin(t * 1.5 - i * .72) - .36 * contactAt(contact, x, y);
      film(frame, x, y, (.043 + u * .12) * aperture, (.05 + u * .14) * aperture, angle, 71);
    }
    return;
  }
  for (const side of [-1, 1]) {
    const fin = 1 + .09 * Math.sin(t * 1.9 + side) - .36 * contactAt(contact, -.29, side * .34);
    film(frame, -.29, side * .24, (.40 + plan * .06) * fin, (.09 + g.width * .05) * fin, side * .26, 78);
  }
  film(frame, -.25, 0, .35 + g.elongation * .12, .14 + g.width * .074, 0, 67);
  film(frame, .20, 0, .12, .10, 0, 59);
  const count = Math.max(5, Math.min(11, g.appendages));
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? 1 : -1;
    const y = side * (.14 + i * .045);
    const x = .54 + (i % 4) * .065;
    const close = contactAt(contact, x, y, .57);
    const curl = .072 * Math.sin(t * 2 - i * .48);
    ctx.beginPath();
    ctx.moveTo(.23, side * .043);
    ctx.bezierCurveTo(.47, y * .21, x - .15, y + curl, x - .22 * close, y + curl - side * .17 * close);
    ctx.strokeStyle = colour(78, .61);
    ctx.lineWidth = .007 - i * .00035;
    ctx.stroke();
  }
}

export function drawDeepForm(frame: Frame) {
  switch (frame.g.family) {
    case "Carapacea": crawler(frame, true); return true;
    case "Vermis": crawler(frame, false); return true;
    case "Echinida": canopy(frame, false); return true;
    case "Siphonophora": canopy(frame, true); return true;
    case "Helicozoa": spiral(frame, false); return true;
    case "Cephalid": spiral(frame, true); return true;
    default: return false;
  }
}
