import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { random, type Genome } from "../engine/genome";
import { familyAnatomyNames, anatomyVariant } from "../engine/morphology";
import { spatialLineage, type SpatialForm } from "../engine/lineages";
import { growSpatialAnatomy } from "./spatial-anatomy";
import { chromaticHues } from "./specimen";
import type { RenderOptions } from "./implicit";
import { attachArticulation, growingShell } from "./articulation";

const TAU = Math.PI * 2;
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
type Branch = { a: THREE.Vector3; b: THREE.Vector3; parent: number; load: number };

/** Runions et al. (2007): attractors compete for the nearest growing tip.
 * The envelope here represents a fictional filter organ, rather than a tree.
 * https://algorithmicbotany.org/papers/colonization.egwnp2007.html */
export function colonize(seed: number, density: number, variant: number, branching: number): Branch[] {
  const r = random(seed),
    nodes: Branch[] = [{ a: v(0, -0.9), b: v(0, -0.76), parent: -1, load: 1 }];
  let attractors = Array.from({ length: 65 + Math.round(density * 110) }, () => {
    const angle = r() * TAU,
      height = r(),
      radius = Math.sqrt(r()) * (0.35 + 0.6 * Math.sin(height * Math.PI * 0.8));
    return v(
      Math.cos(angle) * radius,
      -0.6 + height * 1.65,
      Math.sin(angle) * radius * (variant === 1 ? 0.16 : variant === 2 ? 0.55 : 0.9),
    );
  });
  for (let iteration = 0; iteration < 36 && attractors.length && nodes.length < 190; iteration++) {
    const pulls = new Map<number, THREE.Vector3>();
    attractors = attractors.filter((target) => {
      let closest = -1,
        distance = 0.5 + branching * 0.4;
      for (let i = 0; i < nodes.length; i++) {
        const d = target.distanceTo(nodes[i]!.b);
        if (d < 0.12) return false;
        if (d < distance) {
          closest = i;
          distance = d;
        }
      }
      if (closest >= 0) {
        const direction = target.clone().sub(nodes[closest]!.b).normalize();
        if (!pulls.has(closest)) pulls.set(closest, v());
        pulls.get(closest)!.add(direction);
      }
      return true;
    });
    if (!pulls.size) break;
    for (const [parent, direction] of pulls) {
      if (nodes.length >= 190) break;
      const a = nodes[parent]!.b.clone(),
        b = a.clone().addScaledVector(direction.normalize(), 0.105);
      if (nodes.some((n) => n.b.distanceToSquared(b) < 0.003)) continue;
      nodes.push({ a, b, parent, load: 1 });
    }
  }
  // A pipe-model radius: proximal conduits support their distal branches.
  for (let i = nodes.length - 1; i > 0; i--) nodes[nodes[i]!.parent]!.load += nodes[i]!.load;
  return nodes;
}

/** A tapered sweep with optional circumferential annulation, not a constant tube. */
function sweep(points: THREE.Vector3[], radius: number, taper = 0.85, annulation = 0, sides = 7, startTaper = 0) {
  const curve = new THREE.CatmullRomCurve3(points),
    steps = Math.max(8, Math.min(90, points.length * 6));
  const frames = curve.computeFrenetFrames(steps, false),
    positions: number[] = [],
    normals: number[] = [],
    uvs: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps,
      p = curve.getPoint(t);
    const width = radius * (1 - taper * t) * (1 + annulation * Math.sin(t * Math.PI * 28)) *
      (1 - startTaper * (1 - THREE.MathUtils.smoothstep(t, 0, 0.28)));
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * TAU,
        n = frames.normals[i]!.clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[i]!, Math.sin(a));
      positions.push(p.x + n.x * width, p.y + n.y * width, p.z + n.z * width);
      normals.push(n.x, n.y, n.z);
      uvs.push(t, j / sides);
      if (i < steps && j < sides) {
        const k = i * (sides + 1) + j;
        indices.push(k, k + 1, k + sides + 1, k + 1, k + sides + 2, k + sides + 1);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/** Open, corrugated mantle: increasing edge length creates an undulating rim. */
function mantle(center: THREE.Vector3, radius: number, height: number, lobes: number, phase: number, openness: number) {
  const rows = 24,
    columns = 96,
    positions: number[] = [],
    uvs: number[] = [],
    indices: number[] = [];
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= columns; i++) {
      const t = j / rows,
        a = (i / columns) * TAU;
      const r = radius * (0.12 + 0.88 * Math.sin(t * openness)) * (1 + 0.1 * t * t * Math.sin(a * lobes + phase));
      positions.push(
        center.x + Math.cos(a) * r,
        center.y + height * Math.cos(t * openness) + 0.09 * t ** 3 * Math.sin(a * lobes + phase),
        center.z + Math.sin(a) * r,
      );
      uvs.push(i / columns, t);
      if (j < rows && i < columns) {
        const k = j * (columns + 1) + i;
        indices.push(k, k + 1, k + columns + 1, k + 1, k + columns + 2, k + columns + 1);
      }
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function finSheet(sample: (t: number, u: number) => THREE.Vector3) {
  const rows = 48,
    columns = 20,
    positions: number[] = [],
    uvs: number[] = [],
    indices: number[] = [];
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= columns; i++) {
      const p = sample(j / rows, i / columns);
      positions.push(p.x, p.y, p.z);
      uvs.push(j / rows, i / columns);
      if (j < rows && i < columns) {
        const k = j * (columns + 1) + i;
        indices.push(k, k + 1, k + columns + 1, k + 1, k + columns + 2, k + columns + 1);
      }
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Surface and skeleton share the same deformation field, so their attachments move together.
// Coupled phase offsets along the body are inspired by central pattern generators.
const deformation = `
uniform float uLifeTime;
uniform float uLifeRate;
uniform float uLifeAmplitude;
uniform float uLifeMode;
uniform float uLifePhase;
vec3 lifeDeform(vec3 p) {
  float phase = uLifeTime * uLifeRate + uLifePhase;
  // Resting life is restrained tissue pressure, not lateral optical wobble.
  if (uLifeMode < 0.5) {
    float pulse = 1.0 + uLifeAmplitude * 0.24 * sin(phase * 1.4 - p.y * 3.5);
    p.xz *= pulse;
  } else if (uLifeMode < 1.5) {
    p.xz *= 1.0 + uLifeAmplitude * 0.18 * sin(phase * 1.4 - p.y * 2.0);
  } else if (uLifeMode < 2.5) {
    p.xz *= 1.0 + uLifeAmplitude * 0.12 * sin(phase * 1.1 + p.y * 1.5);
  } else if (uLifeMode < 3.5) {
    p.xz *= 1.0 + uLifeAmplitude * 0.21 * sin(phase * 1.25 - p.y * 3.0);
  } else if (uLifeMode < 4.5) {
    float pulse = sin(phase * 2.0 - p.y * 3.8);
    p.xz *= 1.0 + uLifeAmplitude * pulse;
    p.y *= 1.0 - uLifeAmplitude * pulse * 0.54;
  } else if (uLifeMode < 5.5) {
    float wave = sin(phase * 2.5 - p.y * 6.2);
    p.y += uLifeAmplitude * wave * 0.69;
    p.xz *= 1.0 + uLifeAmplitude * wave * 0.62;
  } else if (uLifeMode < 6.5) {
    float distal = min(1.0, length(p.xz));
    p.z += uLifeAmplitude * distal * sin(phase * 2.6 - p.y * 4.5) * 1.4;
  } else {
    float twist = uLifeAmplitude * sin(phase * 1.6 - p.y * 2.5);
    p.xz = mat2(cos(twist), sin(twist), -sin(twist), cos(twist)) * p.xz;
  }
  return p;
}
`;

const spatialModes: Record<SpatialForm, number> = {
  valve: 3, bell: 4, chain: 5, cage: 3, fin: 6, coil: 7, fan: 6, arms: 4, vessel: 4, walker: 3,
};

export function createLivingOrganism(g: Genome, options: RenderOptions = {}) {
  const articulated = g.family === "Helicozoa" || g.family === "Cephalid";
  const group = new THREE.Group(),
    variant = anatomyVariant(g, options.archetype),
    r = random(g.seed);
  const lineage = spatialLineage(g.family);
  const time = { value: options.phase ?? 0 },
    hues = chromaticHues(g.hue),
    finish = random(options.materialSeed ?? g.materialSeed ?? g.seed);
  const defaultProfile = { Vitreous: 4, Bioluminescent: 9, Mineralized: 8, Engraved: 1, Membranous: 10 }[g.material];
  const profile = Math.abs(options.materialKey ?? defaultProfile) % 11;
  const finishes = [
    [0.2, 0.85],
    [0.48, 0.65],
    [0.24, 0.7],
    [0.42, 0.7],
    [0.2, 0.1],
    [0.32, 0.22],
    [0.5, 0.4],
    [0.16, 0.9],
    [0.65, 0.02],
    [0.4, 0.12],
    [0.24, 0.08],
  ];
  const materials = hues.map((hue, i) => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color().setHSL(
        (hue / 360 + (finish() - 0.5) * 0.025) % 1,
        i === 0 ? 0.32 : 0.48,
        i === 0 ? 0.54 : i === 2 ? 0.26 : 0.42,
      ),
      roughness: options.roughness ?? g.surfaceRoughness ?? finishes[profile]![0],
      metalness: options.metalness ?? finishes[profile]![1],
      clearcoat: 0.48,
      side: THREE.DoubleSide,
      iridescence: options.iridescence ?? (profile === 4 || profile === 10 ? 0.65 : 0.15),
      transmission: options.transmission ?? (g.material === "Membranous" && i === 0 ? 0.15 : profile === 4 ? 0.1 : 0),
      thickness: 0.12,
      emissive: new THREE.Color().setHSL(hue / 360, 0.7, 0.24),
      emissiveIntensity: options.emission ?? (g.material === "Bioluminescent" ? (i === 2 ? 0.55 : 0.12) : 0.015),
    });
    if (options.effects?.spectral) {
      mat.iridescence = 0.9;
      mat.iridescenceIOR = 1.3;
      mat.clearcoat = 0.8;
    }
    mat.customProgramCacheKey = () => JSON.stringify(options.effects ?? {});
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, {
        uLifeTime: time,
        uLifeRate: { value: g.motionRate ?? 0.65 + g.complexity },
        uLifeAmplitude: { value: articulated ? 0 : Math.min(lineage ? 0.085 : 0.035, g.motionAmplitude ?? (lineage ? 0.065 : 0.025)) },
        uLifeMode: {
          value: lineage ? spatialModes[lineage[1]] : g.family === "Mycelia" || g.family === "Echinida" ? 2 : g.family === "Tentacularia" || g.family === "Amorphia" || g.family === "Cephalid" ? 1 : 0,
        },
        uLifePhase: { value: g.phase },
      });
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${deformation}\nvarying vec3 vLifeRest;`)
        .replace(
          "#include <beginnormal_vertex>",
          `#include <beginnormal_vertex>\nvec3 lifeTangent = normalize(abs(normal.y) < 0.9 ? cross(normal, vec3(0.,1.,0.)) : cross(normal, vec3(1.,0.,0.)));\nvec3 lifeBitangent = cross(normal, lifeTangent);\nvec3 lifeOrigin = lifeDeform(position);\nobjectNormal = normalize(cross(lifeDeform(position + lifeTangent * .002) - lifeOrigin, lifeDeform(position + lifeBitangent * .002) - lifeOrigin));`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>\nvLifeRest = position;\ntransformed = lifeDeform(position);\n${options.effects?.displacement ? "transformed += objectNormal * .002 * sin(position.y * 92.0 + sin(position.x * 35.0));" : ""}`,
        );
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vLifeRest;")
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>\n${options.effects?.patterns === false ? "" : "float striae = pow(0.5 + 0.5 * sin(vLifeRest.y * 115.0 + sin(vLifeRest.x * 23.0) * 2.0 + vLifeRest.z * 28.0), 10.0);\nfloat pores = pow(max(0.0, sin(vLifeRest.x * 83.0) * sin(vLifeRest.y * 79.0) * sin(vLifeRest.z * 87.0)), 6.0);\ndiffuseColor.rgb *= 1.0 - 0.16 * striae - 0.22 * pores;"}`,
        );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>\n${options.effects?.emission || g.material === "Bioluminescent" ? "float lifeVein = pow(max(0.0, sin(vLifeRest.y * 37.0 + sin(vLifeRest.x * 23.0)) * sin(vLifeRest.z * 31.0)), 8.0);\ntotalEmissiveRadiance += diffuseColor.rgb * lifeVein * .25;" : ""}`,
      );
    };
    return mat;
  });
  const buckets: THREE.BufferGeometry[][] = [[], [], [], []];
  const limbs = new THREE.Group();
  const limb = (points: THREE.Vector3[], width: number, bendAxis: THREE.Vector3) => {
    const sides = 12;
    const mesh = new THREE.Mesh(sweep(points, width, 0.94, 0.045, sides), materials[3]);
    attachArticulation(mesh, sides, bendAxis.normalize());
    limbs.add(mesh);
  };
  const add = (geo: THREE.BufferGeometry, role = 0) => buckets[role]!.push(geo);
  const line = (points: THREE.Vector3[], width: number, role = 1, taper = 0.8, ribs = 0) =>
    add(sweep(points, width, taper, ribs), role);
  const spine = (t: number) => {
    const angle = t * TAU * (variant === 1 ? 0.8 : 0.25) + g.phase;
    const landmarks = g.spine;
    let x = Math.sin(t * Math.PI * (1 + variant)) * g.asymmetry * 0.26,
      z = Math.cos(angle) * g.asymmetry * 0.13;
    if (landmarks?.length) {
      const index = t * (landmarks.length - 1),
        a = landmarks[Math.floor(index)]!,
        b = landmarks[Math.min(landmarks.length - 1, Math.floor(index) + 1)]!,
        f = index % 1;
      x += (a[0] + (b[0] - a[0]) * f) * 0.85;
      z += (a[1] + (b[1] - a[1]) * f) * 0.55;
    }
    return v(x, (t - 0.5) * 1.7 * g.elongation, z);
  };
  const axis = Array.from({ length: 25 }, (_, i) => spine(i / 24));
  const tendril = (start: THREE.Vector3, angle: number, length: number, width = 0.018, role = 1) => {
    const points = Array.from({ length: 13 }, (_, j) => {
      const t = j / 12,
        curl = t * t * (2 + variant * 2) + angle;
      return start
        .clone()
        .add(
          v(
            Math.cos(angle) * length * 0.3 * t + Math.sin(curl) * 0.15 * t,
            -length * t,
            Math.sin(angle) * length * 0.3 * t + Math.cos(curl) * 0.15 * t,
          ),
        );
    });
    line(points, width, role, 0.95, 0.15);
  };
  const chamber = (center: THREE.Vector3, radius: number, height: number, angle: number, role = 0) => {
    const points = Array.from({ length: 25 }, (_, j) => {
      const t = j / 24,
        profile = (0.15 + 0.85 * Math.sin(t * Math.PI)) * (1 + 0.05 * Math.sin(t * Math.PI * 12));
      return new THREE.Vector2(radius * profile, (t - 0.5) * height);
    });
    const geo = new THREE.LatheGeometry(points, 32);
    geo.rotateZ(angle);
    geo.translate(center.x, center.y, center.z);
    add(geo, role);
    // Helical vascular seam follows the chamber surface.
    const seam = Array.from({ length: 45 }, (_, j) => {
      const t = j / 44,
        rr = radius * (0.15 + 0.85 * Math.sin(t * Math.PI)),
        a = t * TAU * 3;
      return v(Math.cos(a) * rr, (t - 0.5) * height, Math.sin(a) * rr)
        .applyAxisAngle(v(0, 0, 1), angle)
        .add(center);
    });
    line(seam, 0.008, 3, 0);
  };
  const segments = Math.max(4, Math.min(24, Math.round(g.chambers)));
  const appendages = Math.max(3, Math.min(28, Math.round(g.appendages)));
  const branching = g.branching ?? 0.25 + g.complexity * 0.6;

  if (lineage) {
    growSpatialAnatomy(g, lineage, variant, { add, line, chamber, sheet: finSheet, tendril });
    // Carry a recorded gesture through every surface so the joints stay attached.
    if (g.spine?.length) {
      for (const geometry of buckets.flat()) {
        const points = geometry.getAttribute("position");
        for (let i = 0; i < points.count; i++) {
          const y = points.getY(i);
          const t = THREE.MathUtils.clamp(.5 + y / (2.9 * g.elongation), 0, 1);
          const offset = spine(t);
          points.setXYZ(i, points.getX(i) + offset.x * .64, y, points.getZ(i) + offset.z * .64);
        }
        geometry.computeVertexNormals();
      }
    }
  } else if (g.family === "Mycelia") {
    const nodes = colonize(g.seed, g.density, variant, branching);
    const branchPoint = (p: THREE.Vector3) => {
      const t = THREE.MathUtils.clamp((p.y + 0.9) / 2, 0, 1),
        bend = spine(t);
      return v(p.x * g.width + bend.x, p.y * g.elongation, p.z * g.width + bend.z);
    };
    nodes.forEach((node) => {
      node.a = branchPoint(node.a);
      node.b = branchPoint(node.b);
    });
    const parents = new Set(nodes.map((n) => n.parent));
    for (const node of nodes) {
      const width = 0.009 + Math.sqrt(node.load) * 0.0045;
      line(
        [
          node.a,
          node.a
            .clone()
            .lerp(node.b, 0.5)
            .add(v(0, 0, 0.01)),
          node.b,
        ],
        width,
        1,
        0.12,
        0.12,
      );
    }
    const tips = nodes.filter((_, i) => !parents.has(i));
    tips.forEach((node, i) => {
      chamber(node.b, 0.025 + g.width * 0.022, 0.09 + g.complexity * 0.08, ((i % 3) - 1) * 0.5, 2);
      if (i < appendages) for (let k = 0; k < 3; k++) tendril(node.b, (k * TAU) / 3, 0.12 + g.density * 0.12, 0.005, 3);
    });
    // Input-controlled filtration chambers live along the basal conduit.
    for (let i = 0; i < segments; i++)
      chamber(
        branchPoint(v(Math.sin(i * 2.399) * 0.05, -0.85 + (i / segments) * 0.45, Math.cos(i * 2.399) * 0.05)),
        0.035,
        0.09,
        0,
        0,
      );
    group.userData.branchCount = nodes.length;
  } else if (g.family === "Radiolaria") {
    const ribs = 10 + Math.round(g.density * 18),
      radius = 0.36 + g.width * 0.24;
    for (let i = 0; i < ribs; i++) {
      const points = Array.from({ length: 33 }, (_, j) => {
        const t = j / 32,
          a = (i / ribs) * TAU + t * (variant === 1 ? TAU : variant === 2 ? -2 : 0.35);
        const rr = radius * Math.sin(t * Math.PI) ** 0.7 * (1 + 0.1 * Math.sin(t * TAU * segments));
        return spine(t).add(v(Math.cos(a) * rr, 0, Math.sin(a) * rr));
      });
      line(points, 0.012 + g.density * 0.009, 1, 0, 0.16);
    }
    for (let j = 1; j <= segments; j++) {
      const t = j / (segments + 1),
        center = spine(t),
        rr = radius * Math.sin(t * Math.PI) ** 0.7;
      line(
        Array.from({ length: 49 }, (_, i) =>
          center
            .clone()
            .add(
              v(Math.cos((i / 48) * TAU) * rr, 0.018 * Math.sin((i / 48) * TAU * ribs), Math.sin((i / 48) * TAU) * rr),
            ),
        ),
        0.01,
        0,
        0,
      );
      chamber(center, 0.045 + 0.07 * Math.sin(t * Math.PI), 0.12, 0, 2);
    }
    line(axis, 0.022, 3, 0.25);
    for (let i = 0; i < appendages; i++) tendril(spine(0), (i / appendages) * TAU, 0.25 + r() * 0.35, 0.009, 3);
  } else if (g.family === "Amorphia") {
    line(axis, 0.026, 3, 0.3);
    const fins = variant === 1 ? 3 : 2;
    for (let k = 0; k < fins; k++) {
      const sample = (t: number, u: number) => {
        const a = (k / fins) * TAU + (variant === 1 ? t * TAU * 0.8 : variant === 2 ? Math.sin(t * TAU) * 0.8 : 0);
        const span = (0.25 + g.width * 0.6) * Math.sin(Math.PI * t) ** 0.75 * u;
        const ruffle = 0.08 * u * u * Math.sin(t * TAU * (5 + g.complexity * 7) + u * 4 + g.phase);
        return spine(t).add(v(Math.cos(a) * span, ruffle * 0.7, Math.sin(a) * span + ruffle));
      };
      add(finSheet(sample), 0);
      for (let j = 1; j < segments; j++) {
        const t = j / segments;
        line(
          Array.from({ length: 13 }, (_, i) => sample(t, i / 12)),
          0.006,
          1,
          0.5,
        );
      }
      line(
        Array.from({ length: 49 }, (_, i) => sample(i / 48, 1)),
        0.008,
        1,
        0.15,
      );
    }
    for (let i = 0; i < segments; i++)
      chamber(spine((i + 0.5) / segments), 0.045 + g.width * 0.045, ((1.7 * g.elongation) / segments) * 0.9, 0, 2);
    for (let i = 0; i < appendages; i++)
      tendril(spine(0.05 + (i / appendages) * 0.9), i * 2.399, 0.15 + g.density * 0.3, 0.005, 3);
  } else if (g.family === "Tentacularia") {
    const bellCount = variant === 2 ? Math.max(2, Math.min(5, Math.round(segments / 4))) : 1;
    for (let k = 0; k < bellCount; k++) {
      const t = bellCount === 1 ? 0.65 : 0.3 + (k / bellCount) * 0.65,
        center = spine(t);
      const radius = (0.3 + g.width * 0.35) * (1 - (k / (bellCount + 1)) * 0.5);
      const height = 0.28 + g.elongation * 0.15;
      const openness = variant === 1 ? Math.PI * 0.94 : Math.PI * 0.62;
      const lobes = 6 + Math.round(g.complexity * 12);
      add(mantle(center, radius, height, lobes, g.phase, openness));
      // Meridional support ribs match the mantle equation exactly.
      for (let i = 0; i < lobes; i++) {
        const a = (i / lobes) * TAU;
        const points = Array.from({ length: 25 }, (_, j) => {
          const u = j / 24,
            rr = radius * (0.12 + 0.88 * Math.sin(u * openness)) * (1 + 0.1 * u * u * Math.sin(a * lobes + g.phase));
          return center
            .clone()
            .add(
              v(
                Math.cos(a) * rr,
                height * Math.cos(u * openness) + 0.09 * u ** 3 * Math.sin(a * lobes + g.phase),
                Math.sin(a) * rr,
              ),
            );
        });
        line(points, 0.0075, 1, 0.15);
        if (i % 2 === 0) tendril(points.at(-1)!, a, 0.25 + 0.4 * g.density, 0.007, 3);
      }
      for (let i = 0; i < Math.ceil(appendages / bellCount); i++) {
        const a = (i / Math.ceil(appendages / bellCount)) * TAU + k;
        tendril(
          center.clone().add(v(Math.cos(a) * radius * 0.32, 0, Math.sin(a) * radius * 0.32)),
          a,
          0.6 + g.elongation * 0.45 + r() * 0.3,
          0.013 + g.density * 0.008,
        );
      }
    }
    line(axis, 0.022, 3, 0.5);
    for (let i = 0; i < segments; i++)
      chamber(
        spine(0.1 + (i / segments) * 0.8),
        0.045 + 0.045 * g.width,
        0.12,
        g.asymmetry * Math.sin(i * 2.399) * 0.5,
        2,
      );
  } else if (g.family === "Carapacea") {
    // Arthropod-like segmentation: overlapping plates and deliberately paired walking limbs.
    line(axis, 0.028, 1, 0.2, 0.25);
    for (let i = 0; i < segments; i++) {
      const t = (i + 0.5) / segments,
        center = spine(t),
        plate = 0.13 + g.width * 0.12 + Math.sin(t * Math.PI) * 0.08;
      chamber(center, plate, Math.max(0.1, g.elongation * 1.35 / segments), Math.PI / 2, i % 3 === 0 ? 2 : 0);
      if (i % (variant === 2 ? 1 : 2) === 0)
        for (const side of [-1, 1]) {
          const hip = center.clone().add(v(side * plate * 0.7, -0.015, 0));
          const knee = hip.clone().add(v(side * (0.17 + g.width * 0.12), -0.1, 0.05 * Math.sin(i * 2.3)));
          const foot = knee.clone().add(v(side * (0.08 + g.density * 0.16), -0.16, -0.05));
          line([hip, knee, foot], 0.012, 1, 0.5, 0.14);
        }
    }
    for (const side of [-1, 1]) tendril(spine(1), side * 0.42, 0.3 + g.complexity * 0.24, 0.008, 3);
  } else if (g.family === "Siphonophora") {
    // A float-led colony: the buoyant crown and its dependent zooids are separate organs.
    const floatCenter = spine(0.82);
    chamber(floatCenter, 0.27 + g.width * 0.16, 0.45 + g.elongation * 0.2, 0, 0);
    for (let i = 0; i < Math.max(3, Math.round(segments * 0.55)); i++) {
      const t = i / Math.max(1, segments - 1), center = spine(0.18 + t * 0.58);
      chamber(center, 0.07 + (i % 3) * 0.018, 0.16 + g.width * 0.1, (i % 2 ? 1 : -1) * 0.48, i % 3 === 0 ? 2 : 0);
      tendril(center, i * 2.399, 0.3 + g.elongation * 0.45 + (i % 2) * 0.2, 0.007, 3);
    }
    line([floatCenter, spine(0.15)], 0.024, 1, 0.25);
  } else if (g.family === "Helicozoa") {
    const center = spine(0.5);
    const width = 0.58 + g.width * 0.22;
    add(growingShell(center, width, [0.07, 0.95, 0.48][variant]! * g.elongation, 1.65 + variant * 0.42, 42 + segments * 2, variant));
    const opening = center.clone().add(v(0, -width, 0));
    const head = opening.clone().add(v(width * 0.58, -0.14, 0.1));
    add(sweep([opening.clone().add(v(-width * 0.75, -0.17)), opening, head], 0.13, 0.38, 0.06, 20, 0.95), 2);
    for (const side of [-1, 1]) {
      const base = head.clone().add(v(-0.02, 0, side * 0.065));
      const reach = 0.28 + g.elongation * 0.15;
      limb([base, base.clone().add(v(reach * 0.44, 0.12, side * 0.10)), base.clone().add(v(reach, 0.22 + side * 0.045, side * 0.18))], 0.036, v(side * 0.7, 0, -1));
    }
  } else if (g.family === "Echinida") {
    // Radial arms have joints and a central feeding disc, not a generic sphere-and-tentacle cluster.
    const center = spine(0.52), arms = 4 + Math.min(4, Math.floor(segments / 5)) + (variant === 1 ? 1 : 0);
    chamber(center, 0.16 + g.width * 0.1, 0.18, 0, 2);
    for (let i = 0; i < arms; i++) {
      const a = (i / arms) * TAU + g.phase;
      const joint = center.clone().add(v(Math.cos(a) * 0.32, Math.sin(a * 2) * 0.06, Math.sin(a) * 0.32));
      const tip = center.clone().add(v(Math.cos(a) * (0.62 + g.width * 0.28), Math.cos(a * 3) * 0.1, Math.sin(a) * (0.62 + g.width * 0.28)));
      line([center, joint, tip], 0.038, 0, 0.18, 0.15);
      for (let k = 0; k < 3; k++) tendril(joint, a + (k - 1) * 0.35, 0.12 + g.density * 0.12, 0.005, 3);
    }
  } else if (g.family === "Vermis") {
    // Annulated body rings, parapodia, and a leading sensory crown create a crawling, burrowing anatomy.
    for (let i = 0; i < segments; i++) {
      const t = (i + 0.5) / segments, center = spine(t), radius = 0.08 + g.width * 0.08;
      chamber(center, radius, Math.max(0.1, g.elongation * 1.8 / segments), Math.sin(t * TAU) * 0.18, i % 4 === 0 ? 2 : 0);
      if (i % 2 === 0) for (const side of [-1, 1]) tendril(center, side * Math.PI * 0.5, 0.12 + g.density * 0.17, 0.006, 3);
    }
    line(axis, 0.025, 1, 0.3, 0.2);
    for (let i = 0; i < 4; i++) tendril(spine(1), i * TAU / 4, 0.25 + g.complexity * 0.15, 0.007, 3);
  } else if (g.family === "Cephalid") {
    const crown = spine(0.48);
    const mantleRadius = 0.24 + g.width * 0.15;
    const height = [0.88, 1.18, 0.62][variant]! * (0.72 + g.elongation * 0.25);
    const mantlePoint = (t: number) => crown.clone().lerp(spine(1), t * 0.42).add(v(0.11 * Math.sin(t * Math.PI) * g.asymmetry, t * height, -0.13 * t));
    add(sweep(Array.from({ length: 19 }, (_, j) => mantlePoint(j / 18)), mantleRadius, 0.98, 0.035, 36));
    const collar = new THREE.SphereGeometry(1, 32, 20);
    collar.scale(mantleRadius * 0.88, 0.185, mantleRadius * 0.78)
      .translate(crown.x, crown.y - 0.065, crown.z);
    add(collar);
    for (const side of [-1, 1]) {
      const fin = (t: number, u: number) => mantlePoint(0.16 + 0.80 * t).add(v(
        side * (mantleRadius * (0.76 - 0.71 * t) + u * [0.44, 0.25, 0.58][variant]! * Math.sin(t * Math.PI) ** 1.5),
        u * (0.21 * t + 0.025 * Math.sin(t * 27)) * Math.sin(t * Math.PI),
        -0.06 + u * 0.13 * Math.sin(t * Math.PI + side),
      ));
      add(finSheet(fin), 0);
      line(Array.from({ length: 30 }, (_, i) => fin(i / 29, 1)), 0.012, 1, 0.68);
      for (let j = 1; j <= segments; j++) {
        const t = j / (segments + 1);
        line([fin(t, 0), fin(t, 0.45), fin(t, 0.95)], 0.0045, 1, 0.85);
      }
      const eye = crown.clone().add(v(side * mantleRadius * 0.58, -0.035, mantleRadius * 0.7));
      const socket = new THREE.SphereGeometry(0.069, 24, 16);
      socket.scale(1, 0.78, 0.44).translate(eye.x, eye.y, eye.z);
      add(socket, 2);
      line([eye.clone().add(v(-0.045, 0.01, 0.034)), eye.clone().add(v(0, -0.015, 0.038)), eye.clone().add(v(0.045, 0.01, 0.034))], 0.0105, 1, 0.08);
    }
    const arms = Math.min(12, Math.max(6, Math.round(appendages * 0.63)));
    for (let i = 0; i < arms; i++) {
      const a = i / arms * TAU + g.phase * 0.3;
      const direction = v(Math.cos(a), 0, Math.sin(a));
      const base = crown.clone().addScaledVector(direction, mantleRadius * 0.59).add(v(0, -0.12));
      const reach = (0.56 + r() * 0.32 + g.elongation * 0.18) * (i % 4 === 0 ? 1.37 : 1);
      const points = Array.from({ length: 18 }, (_, j) => {
        const t = j / 17;
        return base.clone().addScaledVector(direction, reach * (0.70 * t + 0.20 * Math.sin(t * Math.PI)))
          .add(v(0.12 * Math.sin(t * 4.7) * t, -reach * (0.96 * t - 0.29 * t ** 4), 0));
      });
      limb(points, (0.049 + mantleRadius * 0.07) * (i % 4 === 0 ? 1.15 : 1), v(-direction.z, 0, direction.x));
    }
  } else {
    // A developmental grammar: repeat chamber -> conduit -> paired feeding organ.
    // Its count, attachment angle and axis vary independently, rather than fusing spheres.
    line(axis, 0.035 + g.density * 0.015, 1, 0.35, 0.13);
    const radial = g.family === "Anomalia" && variant === 1;
    for (let i = 0; i < segments; i++) {
      const t = (i + 0.5) / segments,
        a = i * (variant === 1 ? 2.399963 : variant === 2 ? Math.PI : 0.45) + g.phase;
      const offset = variant === 1 ? 0.16 + g.width * 0.16 : variant === 2 ? 0.2 : 0.02;
      const center = radial
        ? v(Math.cos(a) * (0.25 + t * 0.45), Math.sin(a) * (0.25 + t * 0.45), Math.sin(t * TAU) * 0.16)
        : spine(t).add(v(Math.cos(a) * offset, 0, Math.sin(a) * offset));
      const radius = (0.07 + g.width * 0.085) * (0.55 + 0.45 * Math.sin(t * Math.PI));
      const height = Math.max(0.12, (1.9 * g.elongation) / segments) * 1.05;
      chamber(center, radius, height, Math.sin(a) * g.asymmetry * 0.7, i % 3 === 0 ? 2 : 0);
      if (offset > 0.05 || radial) line([spine(t), center], 0.012, 1, 0.2);
      if (g.family === "Anomalia" || i % 2 === 0) {
        for (const side of [-1, 1]) {
          const start = center.clone().add(v(side * radius * 0.7, 0, 0));
          const end = start.clone().add(v(side * (0.18 + g.density * 0.28), 0.12 * Math.cos(a), Math.sin(a) * 0.15));
          line(
            [
              start,
              start
                .clone()
                .lerp(end, 0.5)
                .add(v(0, 0.08, 0)),
              end,
            ],
            0.013,
            1,
            0.85,
            0.18,
          );
          tendril(end, a, 0.15 + g.complexity * 0.2, 0.006, 3);
        }
      }
    }
    for (let i = 0; i < appendages; i++) {
      const a = (i / appendages) * TAU;
      tendril(spine(0), a, 0.35 + r() * 0.6, 0.01, 3);
    }
    if (g.family === "Anomalia" && variant === 2) {
      const coil = Array.from({ length: 80 }, (_, i) => {
        const t = i / 79,
          a = t * TAU * 3;
        return spine(t).add(v(Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3));
      });
      line(coil, 0.025, 0, 0.2, 0.2);
    }
  }
  buckets.forEach((geometries, role) => {
    if (!geometries.length) {
      if (role !== 3 || !limbs.children.length) materials[role]!.dispose();
      return;
    }
    const geometry = mergeGeometries(geometries, false)!;
    geometries.forEach((geo) => geo.dispose());
    geometry.computeBoundingSphere();
    const mesh = new THREE.Mesh(geometry, materials[role]);
    mesh.userData.anatomicalRole = role;
    // Shader deformation extends outside the static bound by less than .25 units.
    geometry.boundingSphere!.radius += 0.3;
    group.add(mesh);
  });
  if (limbs.children.length) group.add(limbs);
  group.userData.surfaceUniforms = time;
  group.userData.archetype = familyAnatomyNames(g.family)[variant];
  group.userData.chambers = segments;
  group.userData.appendages = appendages;
  group.userData.motionRate = g.motionRate ?? 0.65 + g.complexity;
  return group;
}
