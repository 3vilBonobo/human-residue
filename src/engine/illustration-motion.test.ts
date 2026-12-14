import { expect, it } from "vitest";
import { contactAt, contactEnvelope } from "./anatomy-response";
import { createGenome, families, type Genome } from "./genome";
import { illustrationContact, renderOrganism } from "./render";
import { currentPosition, suspendedMatter } from "./suspended-matter";

function drawnPaths(g: Genome, phase: number, contact?: { x: number; y: number; strength: number }) {
  const paths: number[][] = [];
  const track = (...args: number[]) => { paths.push(args); };
  const noOp = () => {};
  const gradient = () => ({ addColorStop: noOp });
  const context = {
    canvas: { width: 720, height: 480 },
    arc: track, ellipse: track, moveTo: track, lineTo: track,
    bezierCurveTo: track, quadraticCurveTo: track,
    clearRect: noOp, fillRect: noOp, beginPath: noOp, closePath: noOp,
    fill: noOp, stroke: noOp, save: noOp, restore: noOp, scale: noOp,
    rotate: noOp, translate: noOp, createRadialGradient: gradient, createLinearGradient: gradient,
  } as unknown as CanvasRenderingContext2D;
  renderOrganism(context, g, 1, phase, undefined, { contact });
  return paths;
}

it.each(families)("%s draws changing anatomy while idle and responds to a nearby stimulus", family => {
  const g = createGenome(451, family);
  const rest = drawnPaths(g, 0);
  expect(drawnPaths(g, .21)).not.toEqual(rest);
  expect(drawnPaths(g, 0, { x: .25, y: 0, strength: .8 })).not.toEqual(rest);
  expect(drawnPaths(g, 0, { x: 8, y: 8, strength: .8 })).toEqual(rest);
});

it("keeps contact and drift in the specimen's frame", () => {
  const g = createGenome(18);
  expect(illustrationContact(g, 720, 480, 360, 240)).toEqual({ x: 0, y: 0 });
  expect(contactAt({ x: .35, y: 0, strength: .8 }, .35, 0)).toBe(.8);
  expect(contactEnvelope(.17)).toBeGreaterThan(contactEnvelope(1.3));
  expect(contactEnvelope(2)).toBe(0);
  const motes = suspendedMatter(18, 19);
  expect(motes).toEqual(suspendedMatter(18, 19));
  for (const mote of motes) {
    expect(currentPosition(mote, 7)).not.toEqual(currentPosition(mote, 0));
    const position = currentPosition(mote, 7000);
    expect(position.x >= 0 && position.x < 1 && position.y >= 0 && position.y < 1).toBe(true);
  }
});
