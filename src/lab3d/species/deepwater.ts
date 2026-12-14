import * as THREE from "three/webgpu";
import { attribute, bumpMap, color, float, mix, mx_noise_float, positionLocal, positionWorld, smoothstep, uniform, uv, vec3 } from "three/tsl";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { attachArticulation } from "../../public/articulation";
import { measureGesture, type Trace } from "../../engine/traces";
import { tissueFromTrace } from "../../engine/tissue-trace";
import { random } from "../../engine/genome";
import { frontEye, rearEye, sculptHead } from "./deep-sea-head";
import { observeCanvas, rendererLabel, reactionCue, rhythmStep, studyResources, type StudyTarget, type StudyView } from "./study";

const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
const tau = Math.PI * 2;
export function mountDeepwater({ canvas, report, appearance, controls, params = new URLSearchParams(), growth, trace }: StudyTarget): StudyView {
  const original = params.has("original");
  const skinStudies = {
    cherry: {
      flesh: 0x4c1730, underside: 0x8e4a46, spots: 0xb24e37, cups: 0xcbaa89,
      mantle: 0x538f89, mantlePigment: 0x513045, attenuation: 0x9ed3c4,
      organ: 0xaf6950, photophore: 0xffb358, filament: 0x5be7d1,
    },
    glacial: {
      flesh: 0x4b6986, underside: 0x9abdb9, spots: 0x293f69, cups: 0xc5ddcb,
      mantle: 0x92c4d6, mantlePigment: 0x47778b, attenuation: 0xa2d5ef,
      organ: 0xc37d45, photophore: 0xffcd6e, filament: 0x80b9ff,
    },
  };
  const palette = {
    flesh: uniform(new THREE.Color()), underside: uniform(new THREE.Color()),
    spots: uniform(new THREE.Color()), cups: uniform(new THREE.Color()),
    mantle: uniform(new THREE.Color()), mantlePigment: uniform(new THREE.Color()),
    attenuation: uniform(new THREE.Color()), organ: uniform(new THREE.Color()),
    photophore: uniform(new THREE.Color()), filament: uniform(new THREE.Color()),
  };
  const clarity = uniform(0);
  const body = new THREE.Group();
  const arms: THREE.Mesh[] = [];

  // Keep pigment in rest coordinates as the tissue bends.
  const rest = attribute<"vec3">("tissueRest", "vec3");
  const angle = uniform(0);
  const stretch = uniform(1);
  const curve = uniform(0);
  const pigmentScale = uniform(16);
  const pigmentCluster = uniform(0.3);
  const pigmentOffset = uniform(0);
  const skinRoughness = uniform(0.34);
  const transmission = uniform(0.78);
  const along = rest.x.mul(angle.cos()).add(rest.y.mul(angle.sin()));
  const across = rest.y.mul(angle.cos()).sub(rest.x.mul(angle.sin()));
  const grain = vec3(along.div(stretch), across.add(along.mul(3.2).sin().mul(curve).mul(0.15)), rest.z);
  const clusters = mx_noise_float(rest.mul(5).add(pigmentOffset));
  const pigment = smoothstep(0.04, 0.61, mx_noise_float(grain.mul(pigmentScale).add(pigmentOffset))
    .add(clusters.mul(pigmentCluster)));
  const micro = mx_noise_float(rest.mul(124));
  const scatter = attribute<"float">("thinTissue", "float");
  // Rest-space pigment follows the arm through a bend. Broad countershading
  // gives way to chromatophore clusters and fine grain at closer distances.
  const dorsal = smoothstep(-0.49, 0.57, rest.y);
  const skinGrain = mx_noise_float(vec3(along.mul(27), across.mul(72), rest.z.mul(66)));
  const cells = mx_noise_float(grain.mul(pigmentScale.mul(3.9)).add(pigmentOffset));
  const chromatophores = smoothstep(0.19, 0.47, cells.add(clusters.mul(0.38)));
  const cupRecess = attribute<"float">("cupRecess", "float");
  const cupLip = attribute<"float">("cupLip", "float");
  const armFolds = mx_noise_float(vec3(uv().x.mul(21), uv().y.mul(tau).cos().mul(21), uv().y.mul(tau).sin().mul(21)));
  const crownTone = mix(palette.underside, palette.flesh, dorsal.mul(0.57).add(0.29));
  const crownPigment = mix(crownTone, palette.spots, chromatophores.mul(0.68));

  function colorExterior(material: THREE.MeshSSSNodeMaterial, region: "head" | "arm" | "mantle", matte = false) {
    const isArm = region === "arm";
    const fading = isArm ? smoothstep(0.28, 0.99, uv().x) : float(0);
    const pigmentMask = chromatophores.mul(float(0.76).sub(fading.mul(0.53)));
    const folds = isArm ? armFolds : skinGrain;
    const base = region === "mantle" ? mix(palette.underside, palette.mantlePigment, dorsal) :
      mix(crownTone, palette.underside, fading.mul(0.47));
    const skin = mix(base, palette.spots, pigmentMask).mul(folds.mul(0.13).add(0.94));
    material.colorNode = isArm
      ? mix(skin, palette.cups, cupLip.mul(0.65)).mul(cupRecess.mul(0.68).oneMinus())
      : skin;
    material.normalNode = bumpMap(folds.mul(0.73).add(micro.mul(0.27)), float(isArm ? 0.010 : 0.008));
    material.roughnessNode = skinRoughness.mul(0.35).add(matte ? 0.52 : 0.43)
      .add(chromatophores.mul(0.11)).add(folds.mul(0.12));
    material.thicknessColorNode = palette.underside.mul(scatter).mul(matte ? 0.42 : 0.8);
  }

  function tissue(base: number, spots: number, tint: number) {
    const material = new THREE.MeshSSSNodeMaterial({
      roughness: 0.43, clearcoat: 0.32, clearcoatRoughness: 0.24, side: THREE.DoubleSide,
    });
    material.colorNode = mix(color(base), color(spots), pigment.mul(0.83));
    material.roughnessNode = skinRoughness.add(0.12).add(pigment.mul(0.17)).add(micro.mul(0.07));
    material.thicknessColorNode = color(tint).mul(scatter);
    material.thicknessScaleNode = float(2.3);
    material.thicknessAttenuationNode = float(0.19);
    return material;
  }

  function opaqueSkin(region: "mantle" | "head" | "arm") {
    const material = new THREE.MeshSSSNodeMaterial({ side: THREE.DoubleSide, specularIntensity: 0.25 });
    colorExterior(material, region, true);
    material.thicknessScaleNode = float(1.0);
    material.thicknessAttenuationNode = float(0.12);
    return material;
  }

  function surface(geometry: THREE.BufferGeometry, material: THREE.Material, thin: (u: number) => number) {
    const position = geometry.getAttribute("position");
    const uv = geometry.getAttribute("uv");
    geometry.setAttribute("tissueRest", position.clone());
    geometry.setAttribute("thinTissue", new THREE.Float32BufferAttribute(
      Array.from({ length: position.count }, (_, i) => thin(uv.getX(i))), 1,
    ));
    const mesh = new THREE.Mesh(geometry, material);
    body.add(mesh);
    return mesh;
  }

  function sheet(rows: number, columns: number, sample: (u: number, w: number) => THREE.Vector3) {
    const vertices: number[] = [];
    const uv: number[] = [];
    const indices: number[] = [];
    for (let i = 0; i <= rows; i++) {
      for (let j = 0; j <= columns; j++) {
        vertices.push(...sample(i / rows, j / columns).toArray());
        uv.push(i / rows, j / columns);
        if (i === rows || j === columns) continue;
        const k = i * (columns + 1) + j;
        indices.push(k, k + columns + 1, k + 1, k + columns + 1, k + columns + 2, k + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  function tube(points: THREE.Vector3[], radius: number, tip = 0.05, steps = 80, sides = 18, pads = false, cupRows = 0) {
    const curve = new THREE.CatmullRomCurve3(points);
    const geometry = new THREE.TubeGeometry(curve, steps, radius, sides, false);
    const position = geometry.getAttribute("position");
    const offset = new THREE.Vector3();
    const undersideDirection = v(0, -0.55, 0.83);
    const recess = new Float32Array(position.count);
    const lips = new Float32Array(position.count);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const center = curve.getPointAt(t);
      const taper = (1 - (1 - tip) * t ** 0.82) * (1 + 0.075 * Math.sin(t * 28));
      const facing = Math.atan2(geometry.binormals[i]!.dot(undersideDirection), -geometry.normals[i]!.dot(undersideDirection));
      const cupReach = cupRows ? THREE.MathUtils.smoothstep(t, 0.18, 0.29) * (1 - THREE.MathUtils.smoothstep(t, 0.73, 0.86)) : 0;
      for (let j = 0; j <= sides; j++) {
        const index = i * (sides + 1) + j;
        const row = Math.sin(Math.PI * t) * (0.5 + 0.5 * Math.cos(t * tau * 15)) ** 3;
        const underside = Math.max(0, Math.cos(j / sides * tau - 0.8)) ** 18 +
          Math.max(0, Math.cos(j / sides * tau + 0.8)) ** 18;
        let pad = pads ? 1 + row * underside * 0.48 : 1;
        if (cupReach > 0) {
          const around = j / sides * tau - facing;
          const arc = Math.atan2(Math.sin(around), Math.cos(around));
          const lane = arc < 0 ? -1 : 1;
          const phase = t * cupRows + lane * 0.12;
          const distance = Math.hypot((phase - Math.round(phase)) / 0.37, (arc - lane * 0.47) / 0.39);
          const lip = Math.exp(-((distance - 0.77) ** 2) * 29);
          const bowl = 1 - THREE.MathUtils.smoothstep(distance, 0.20, 0.69);
          pad += (lip * 0.29 - bowl * 0.11) * cupReach;
          recess[index] = bowl * cupReach;
          lips[index] = lip * cupReach;
        }
        offset.fromBufferAttribute(position, index).sub(center).multiplyScalar(taper * pad).add(center);
        position.setXYZ(index, offset.x, offset.y, offset.z);
      }
    }
    geometry.computeVertexNormals();
    geometry.setAttribute("cupRecess", new THREE.BufferAttribute(recess, 1));
    geometry.setAttribute("cupLip", new THREE.BufferAttribute(lips, 1));
    return geometry;
  }

  function ellipsoid(center: THREE.Vector3, radii: THREE.Vector3, angle: number, material: THREE.Material) {
    const geometry = new THREE.SphereGeometry(1, 44, 28);
    geometry.scale(radii.x, radii.y, radii.z).rotateZ(angle).translate(center.x, center.y, center.z);
    return surface(geometry, material, () => 0.45);
  }

  const flesh = original ? tissue(0x734e4b, 0x330e20, 0xbd535d) : tissue(0x86686b, 0x362b48, 0xb58d95);
  const muscle = original ? tissue(0x845956, 0x371329, 0xda736b) : tissue(0xbf8880, 0x513553, 0xe5a08c);
  const limbSkin = original ? muscle : tissue(0x947371, 0x453951, 0xba8d87);
  if (!original) {
    colorExterior(limbSkin, "arm");
    colorExterior(flesh, "head");
    limbSkin.clearcoat = 0.12;
    limbSkin.specularIntensity = 0.34;
    flesh.clearcoat = 0.12;
    flesh.specularIntensity = 0.34;
  }
  const organ = original ? tissue(0x483a39, 0x683136, 0xa65748) : tissue(0x995957, 0x291937, 0xc77e55);
  if (!original) {
    organ.colorNode = mix(palette.organ, color(0x341e2b), pigment.mul(0.53));
    muscle.colorNode = mix(palette.organ, color(0x48212e), pigment.mul(0.68)).mul(0.82);
  }
  const fin = tissue(0x345059, 0x45323f, 0x7ab5ae);
  fin.thicknessScaleNode = float(1.05);
  const breathPhase = uniform(0);
  const finSpan = attribute<"float">("finSpan", "float");
  const foldLight = smoothstep(0.06, 0.78, mx_noise_float(rest.mul(vec3(4, 17, 8))).add(scatter.mul(0.32)));
  const veil = tissue(0x8b749c, 0x63445d, 0xe0c2d7);
  veil.colorNode = mix(mix(palette.mantlePigment, palette.mantle, foldLight), palette.attenuation,
    smoothstep(0.56, 1, finSpan).mul(0.76));
  veil.transmission = 0.6;
  veil.transmissionNode = transmission.mul(0.4).add(finSpan.mul(0.44)).sub(foldLight.mul(0.12)).clamp(0, 0.88);
  veil.thicknessNode = float(0.17).sub(finSpan.mul(0.14)).add(foldLight.mul(0.08));
  veil.ior = 1.18;
  veil.depthWrite = false;
  veil.thicknessScaleNode = float(1.6);
  const vein = tissue(0xb78d9b, 0x754459, 0x9ea5e0);
  vein.colorNode = mix(palette.mantle, palette.mantlePigment, pigment.mul(0.62)).mul(0.65);
  const finStroke = breathPhase.sub(rest.x.mul(2.4)).sub(rest.y.mul(0.75)).sin()
    .mul(0.14).add(breathPhase.mul(2).sub(rest.x.mul(2.9)).sin().mul(0.025))
    .mul(finSpan.pow(1.7));
  const finPosition = positionLocal.add(vec3(finStroke.mul(0.32), finStroke.mul(0.43), finStroke));
  veil.positionNode = vein.positionNode = finPosition;
  const membrane = new THREE.MeshSSSNodeMaterial({
    side: THREE.FrontSide, roughness: 0.27, transmission: 0.86, thickness: 0.12,
    ior: 1.14, clearcoat: 0.45, clearcoatRoughness: 0.17, depthWrite: false,
    attenuationColor: 0x9cd3c4, attenuationDistance: 1.2,
  });
  membrane.colorNode = mix(color(0xa6c9bf), color(0x493438), pigment.mul(float(0.88).sub(transmission.mul(0.48))));
  membrane.transmissionNode = transmission.sub(pigment.mul(0.22));
  membrane.thicknessNode = float(0.24).sub(scatter.mul(0.19));
  membrane.roughnessNode = skinRoughness.add(pigment.mul(0.13)).add(micro.mul(0.055));
  membrane.clearcoatNode = transmission.mul(0.42);
  if (!original) {
    const fibers = mx_noise_float(vec3(along.mul(5), across.mul(34), rest.z.mul(41)));
    const density = smoothstep(-0.07, 0.57, mx_noise_float(rest.mul(vec3(3.2, 6, 8)))
      .add(fibers.mul(0.12)).add(pigment.mul(0.36)));
    const tissueBand = smoothstep(-0.2, 0.68, rest.y).mul(0.51).add(density.mul(0.32));
    const baseTint = mix(palette.attenuation, palette.mantle, tissueBand);
    const mantleSpots = chromatophores.mul(tissueBand).mul(float(0.54).sub(clarity.mul(0.30)));
    membrane.colorNode = mix(baseTint, palette.mantlePigment, mantleSpots).mul(fibers.mul(0.14).add(0.94));
    membrane.transmissionNode = transmission.add(0.20).add(clarity.mul(0.08))
      .sub(density.mul(float(0.37).sub(clarity.mul(0.18)))).sub(mantleSpots.mul(0.22)).clamp(0.08, 0.97);
    membrane.thicknessNode = float(0.018).add(density.mul(0.19)).add(scatter.oneMinus().mul(0.07));
    membrane.roughnessNode = skinRoughness.mul(0.47).add(0.19).add(density.mul(0.22)).add(micro.mul(0.10));
    membrane.normalNode = bumpMap(fibers.mul(0.52).add(micro.mul(0.34)), float(0.013));
    membrane.clearcoat = 0;
    membrane.clearcoatNode = null;
    membrane.specularIntensity = 0.21;
    membrane.thicknessColorNode = palette.attenuation.mul(density.mul(0.78).oneMinus());
    membrane.thicknessScaleNode = float(1.7);
    membrane.thicknessAttenuationNode = float(0.19);
    membrane.attenuationColorNode = palette.attenuation;
    membrane.iridescenceNode = smoothstep(0.23, 0.67, fibers).mul(clarity.mul(0.13).add(0.06));
    membrane.iridescenceThicknessNode = mix(float(175), float(330), density);
  }

  // A slightly twisted, inflated mantle leaves room around the opaque organs.
  function mantle(u: number, angle: number) {
    const envelope = Math.sin(Math.PI * u) ** 0.53;
    const lobe = 1 + 0.095 * Math.sin(angle * 3 + u * 5) + 0.045 * Math.cos(angle * 5 - u * 9);
    const length = growth ? 2.12 + growth.reach * 1.07 : 2.46;
    return v(0.61 - length * (1 - u),
      0.08 + 0.34 * Math.sin(Math.PI * u) - 0.18 * u + Math.cos(angle) * envelope * lobe * (0.50 + u * 0.19),
      0.04 * Math.sin(u * 5) + Math.sin(angle) * envelope * lobe * 0.48);
  }
  const mantleSurface = surface(sheet(96, 80, (u, w) => mantle(u, -w * tau)), membrane, u => Math.sin(Math.PI * u));

  // Place the luminous organs just inside the mantle, where pigment can mask them.
  const lightPhase = uniform(0);
  const lightStrength = uniform(0);
  const lightWidth = uniform(0.45);
  const photophore = new THREE.MeshStandardNodeMaterial({ color: 0x254638, roughness: 0.42 });
  const travellingPulse = lightPhase.sub(positionWorld.x.mul(2.4))
    .add(positionWorld.y.mul(original ? 0 : 6)).sin().mul(0.5).add(0.5);
  photophore.emissiveNode = (original ? color(0xffb358) : palette.photophore).mul(
    lightStrength.mul(smoothstep(float(1).sub(lightWidth), 1, travellingPulse).mul(0.93).add(0.07)),
  );
  const lightOrgans = new THREE.Group();
  const photophoreShape = new THREE.SphereGeometry(1, 12, 8);
  const variation = random(growth?.seed ?? 41911);
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 13; i++) {
      const u = 0.19 + i * 0.051 + row * 0.014 + (original ? 0 : (variation() - 0.5) * 0.085);
      const around = 1.77 + row * 0.43 + 0.06 * Math.sin(i * 2.4) + (original ? 0 : (variation() - 0.5) * 0.51);
      const depth = original ? 0.04 : 0.055 + variation() * 0.22;
      const lamp = new THREE.Mesh(photophoreShape, photophore);
      lamp.position.copy(mantle(u, around).lerp(mantle(u, around + Math.PI), depth));
      const size = original ? 0.009 + 0.007 * Math.sin(Math.PI * u) + (i % 3) * 0.002 : 0.006 + variation() ** 2 * 0.022;
      lamp.scale.set(size * (original ? 1.2 : 1.8), size, size);
      lightOrgans.add(lamp);
    }
  }
  body.add(lightOrgans);

  // The sensory filaments carry a second, cooler signal. UVs keep the light
  // attached to the tissue during a curl, and gate it to the distal length.
  const filamentTissue = tissue(0x345059, 0x45323f, 0x7ab5ae);
  const lengthwise = uv().x;
  if (!original) {
    const tipTint = mix(palette.mantle, palette.mantlePigment, pigment.mul(0.81)).mul(0.5);
    filamentTissue.colorNode = mix(crownPigment, tipTint, smoothstep(0.15, 0.58, lengthwise));
  }
  const filamentPulse = lightPhase.sub(lengthwise.mul(10)).sin().mul(0.5).add(0.5);
  const beads = lengthwise.mul(285).sin().mul(0.5).add(0.5);
  filamentTissue.emissiveNode = (original ? color(0x599aff) : palette.filament).mul(
    lightStrength.mul(0.85)
      .mul(smoothstep(0.3, 0.75, lengthwise))
      .mul(smoothstep(0.64, 0.97, beads))
      .mul(smoothstep(float(1).sub(lightWidth), 1, filamentPulse)),
  );

  ellipsoid(v(-0.49, 0.18, 0), v(0.86, 0.24, 0.24), -0.07, organ);
  ellipsoid(v(-0.27, 0.22, 0.22), v(0.58, 0.095, 0.075), -0.16, muscle);
  const gill = tissue(0x976a62, 0x562b40, 0xc2685d);
  for (let i = 0; i < 13; i++) {
    const x = -1.05 + i * 0.07;
    const y = 0.18 + i * 0.014;
    surface(tube([v(x - 0.04, y + 0.10, 0.237), v(x, y, 0.28), v(x + 0.13, y - 0.09, 0.265)], 0.017, 0.16, 16, 8), gill, () => 0.7);
  }
  surface(tube([v(-1.26, 0.055, 0.24), v(-0.87, -0.045, 0.30), v(-0.54, -0.03, 0.33), v(-0.11, 0.055, 0.28), v(0.35, -0.06, 0.10)], 0.031, 0.55), gill, () => 0.5);

  const finSides = growth?.axis === "straight" ? [-1] : growth?.axis === "forked" ? [-1, 1, 1] : [-1, 1];
  for (const [finIndex, side] of finSides.entries()) {
    const blade = (u: number, w: number) => {
      const t = finIndex === 2 ? 0.51 + 0.44 * u : 0.14 + 0.72 * u;
      const base = mantle(t, side === 1 ? 0.43 : Math.PI + 0.52);
      const span = w * Math.sin(Math.PI * u) ** 1.15 * (growth ? 0.73 + growth.width * 1.03 : 1);
      const fold = original ? 1 + 0.16 * Math.sin(u * 24 + side) * w :
        1 + w * (0.19 * Math.sin(u * (side === 1 ? 23 : 17) + side) + 0.043 * Math.sin(u * 63));
      return base.add(v(-span * (0.13 + 0.29 * (1 - u)),
        side * span * (original ? (side === 1 ? 0.34 : 0.24) : (side === 1 ? 0.59 : 0.39)) * fold,
        span * (0.08 + 0.14 * Math.sin(u * 17 + side) + (original ? 0 : 0.17 * w * Math.cos(u * 26 + side))) -
          (finIndex === 2 ? 0.63 * span : 0)));
    };
    const foldSurface = sheet(62, 36, (u, w) => blade(w, u));
    const foldSpan = (geometry: THREE.BufferGeometry, start: number, span: number) => {
      const uv = geometry.getAttribute("uv");
      geometry.setAttribute("finSpan", new THREE.Float32BufferAttribute(
        Array.from({ length: uv.count }, (_, i) => start + uv.getX(i) * span), 1,
      ));
    };
    if (!original) foldSpan(foldSurface, 0, 1);
    surface(foldSurface, original ? fin : veil, edge => 0.35 + edge * 0.65);
    const ribs = original ? 10 : 24;
    for (let i = 0; i < ribs; i++) {
      const u = (i + 1) / (ribs + 1);
      const vessel = [blade(u, 0.06), blade(u + 0.02, 0.49), blade(u + 0.035, 0.88)];
      const rib = tube(vessel, original ? 0.007 : 0.003 + variation() * 0.002, 0.15, 16, 6);
      if (!original) foldSpan(rib, 0.06, 0.82);
      surface(rib, original ? muscle : vein, () => 0.7);
    }
  }

  const eye = new THREE.MeshPhysicalNodeMaterial({
    color: 0x101c19, roughness: 0.135, clearcoat: 1, clearcoatRoughness: 0.06,
  });
  const iris = new THREE.MeshPhysicalNodeMaterial({
    color: 0x907455, roughness: 0.32, metalness: 0.18, clearcoat: 0.6,
  });
  if (original) {
    ellipsoid(v(0.56, -0.08, 0), v(0.48, 0.325, 0.34), -0.34, flesh);
    ellipsoid(v(0.53, 0.075, 0.28), v(0.227, 0.207, 0.132), -0.39, flesh);
    ellipsoid(v(0.561, 0.083, 0.378), v(0.142, 0.13, 0.073), -0.37, iris);
    ellipsoid(v(0.583, 0.09, 0.431), v(0.119, 0.081, 0.038), -0.62, eye);
    ellipsoid(v(0.70, 0.005, -0.271), v(0.105, 0.11, 0.066), 0.12, eye);
  }

  // Embedded arms overlap with the continuous head and trail with different reaches.
  const paths = [
    [v(0.73, -0.02, 0.08), v(1.34, 0.21, 0.05), v(1.91, 0.43, -0.02), v(2.28, 0.21, 0.04), v(2.28, 0.06, 0.13)],
    [v(0.74, -0.14, 0.24), v(1.24, -0.11, 0.29), v(1.68, -0.4, 0.20), v(2.29, -0.43, 0.08), v(2.62, -0.31, 0.09)],
    [v(0.72, -0.24, 0.17), v(1.10, -0.52, 0.25), v(1.32, -0.86, 0.21), v(1.72, -1.02, 0.24), v(1.93, -0.91, 0.28)],
    [v(0.66, -0.24, -0.06), v(0.98, -0.48, -0.04), v(1.11, -0.73, -0.10), v(1.46, -0.77, -0.04)],
    [v(0.77, 0.02, -0.14), v(1.33, 0.06, -0.21), v(1.82, -0.06, -0.27), v(2.05, 0.05, -0.33)],
    [v(0.78, -0.14, -0.05), v(1.27, -0.29, -0.25), v(1.72, -0.23, -0.27), v(2.37, -0.11, -0.32)],
  ];
  const armRadii = original ? [0.105, 0.125, 0.112, 0.09, 0.072, 0.072] : [0.091, 0.120, 0.108, 0.080, 0.058, 0.075];
  if (growth) {
    const count = Math.round(3 + growth.parts * 0.53);
    while (paths.length < count) {
      const angle = paths.length * 2.399963;
      const side = Math.sin(angle);
      const rise = Math.cos(angle);
      paths.push([v(0.73, -0.11 + 0.12 * rise, 0.17 * side), v(1.09, -0.10 + 0.49 * rise, 0.27 * side),
        v(1.64, -0.13 + 0.79 * rise, 0.52 * side), v(2.21, -0.11 + 0.54 * rise, 0.59 * side)]);
      armRadii.push(0.055 + variation() * 0.022);
    }
    paths.length = armRadii.length = count;
    for (const [i, points] of paths.entries()) {
      for (const [j, point] of points.entries()) {
        const distal = j / (points.length - 1);
        point.x = 0.73 + (point.x - 0.73) * (0.61 + growth.reach * 0.87 + distal * growth.speed * 0.30);
        point.y *= 1 + distal * (growth.compact ? -0.43 : 0.20 + growth.width * 0.57);
        if (growth.axis === "forked") point.y += distal ** 2 * (i % 2 ? -0.54 : 0.56);
        if (growth.motif === "inverted") point.y += distal ** 2 * 0.67;
        if (growth.motif === "conjoined") point.z *= 1 + distal * 0.72;
      }
    }
    canvas.dataset.arms = String(count);
    canvas.dataset.sails = String(finSides.length);
  }
  if (!original) {
    surface(sculptHead(paths, armRadii), flesh, u => 0.24 + 0.27 * u);
    const cornea = new THREE.MeshPhysicalNodeMaterial({
      side: THREE.DoubleSide, roughness: 0.27, clearcoat: 0.29, clearcoatRoughness: 0.18, specularIntensity: 0.46,
    });
    const eyeRadius = uv().x;
    const eyeAngle = uv().y.mul(tau);
    const pupilDistance = vec3(eyeRadius.mul(eyeAngle.cos()).mul(0.85),
      eyeRadius.mul(eyeAngle.sin()).mul(2.1), 0).length();
    const irisGrain = mx_noise_float(vec3(eyeAngle.cos().mul(25), eyeAngle.sin().mul(25), eyeRadius.mul(5)));
    const irisTint = mix(color(0x4c4940), color(0xa58354), irisGrain.mul(0.38).add(0.48));
    cornea.colorNode = mix(mix(color(0x080d14), irisTint, smoothstep(0.48, 0.64, pupilDistance)),
      color(0x28272f), smoothstep(0.82, 1, eyeRadius));
    for (const socket of [frontEye, rearEye]) {
      const side = Math.sign(socket.center.z);
      surface(sheet(22, 64, (r, w) => {
        const a = w * tau;
        return socket.center.clone().add(v(
          r * Math.cos(a) * socket.radii.x * 0.88,
          r * Math.sin(a) * socket.radii.y * 0.86,
          side * (-0.065 + 0.059 * Math.sqrt(1 - r * r)),
        ));
      }), cornea, () => 0);
    }
  }
  for (const [i, points] of paths.entries()) {
    const cups = !original && i < 3;
    const sides = cups ? 36 : 18;
    const geometry = tube(points, armRadii[i]!, original ? 0.05 : [0.09, 0.036, 0.07, 0.045, 0.10, 0.06][i % 6]!,
      cups ? 162 : 96, sides, original, cups ? 13 + i * 2 : 0);
    const arm = surface(geometry, limbSkin, u => 0.23 + u * 0.64);
    attachArticulation(arm, sides, v(0.12, 0.05, i % 2 ? 1 : -1).normalize());
    arms.push(arm);
  }
  for (const [i, z] of [-0.15, 0.18].entries()) {
    const root = original ? v(0.8, -0.13, z) : v(0.69 + i * 0.05, -0.19 + i * 0.125, z * 0.83);
    const points = [root, v(1.31, -0.32 + i * 0.48, z), v(2.33, -0.65 + i * 1.1, z - 0.12), v(2.93, -0.78 + i * 1.5, z - 0.17)];
    const filament = surface(tube(points, 0.031, 0.05, 140), filamentTissue, () => 0.85);
    attachArticulation(filament, 18, v(0, 0, i ? -1 : 1));
    arms.push(filament);
  }
  if (!original) {
    const cilia = tissue(0x7d91b9, 0x555881, 0x9ca5e3);
    for (let i = 0; i < 5; i++) {
      const z = -0.26 + i * 0.12;
      const length = 0.58 + variation() * 0.8;
      const s = i % 2 ? 1 : -1;
      const points = [v(0.59, -0.19, z), v(0.93, -0.31, z + 0.04),
        v(1.13 + length * 0.37, -0.53 - length * 0.23, z + s * 0.19),
        v(1.18 + length * 0.53, -0.78 - length * 0.33, z + s * 0.29),
        v(1.54 + length * 0.54, -0.90 - length * 0.29, z + s * 0.12)];
      const thread = surface(tube(points, 0.008 + variation() * 0.005, 0.22, 56, 8), cilia, () => 0.77);
      attachArticulation(thread, 8, v(0.2, 0, s).normalize());
      arms.push(thread);
    }
  }

  // The opaque preset swaps only the exterior skin. The original membrane and
  // its transmission remain available intact, including after switching back.
  const matteSurfaces = original ? [] : [
    { meshes: [mantleSurface], clear: membrane, matte: opaqueSkin("mantle") },
    { meshes: body.children.filter((part): part is THREE.Mesh => part instanceof THREE.Mesh && part.material === flesh),
      clear: flesh, matte: opaqueSkin("head") },
    { meshes: arms.slice(0, paths.length), clear: limbSkin, matte: opaqueSkin("arm") },
  ];

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070e12);
  scene.add(body, new THREE.HemisphereLight(0xb5e0dc, 0x2d1923, 0.44));
  const key = new THREE.DirectionalLight(original ? 0xe4f2e8 : 0xf2e5df, original ? 2.1 : 2.55);
  key.position.set(-2.2, 3.2, 4.1);
  const rim = new THREE.DirectionalLight(original ? 0x96eddf : 0x9ebdff, original ? 1.72 : 2.6);
  rim.position.set(-1.5, 0.8, -3);
  const fill = new THREE.DirectionalLight(0xc78a85, 0.49);
  fill.position.set(1, -3, 3);
  scene.add(key, rim, fill);

  const renderer = new THREE.WebGPURenderer({
    canvas, antialias: true,
    forceWebGL: params.has("fallback"),
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 65);
  const orbit = new OrbitControls(camera, canvas);
  orbit.enablePan = false;
  orbit.enableDamping = true;
  const target = v(0.43, original ? -0.05 : 0.05, 0);
  function resetView() {
    const aspect = growth ? camera.aspect : Math.max(0.65, camera.aspect);
    const distance = Math.max(original ? 5.3 : 6.65, (growth ? 10.1 + growth.reach * 2 : 9.2) / aspect);
    orbit.target.copy(target);
    camera.position.copy(target).add(v(0.17, 0.31, distance));
    orbit.minDistance = distance * 0.58;
    orbit.maxDistance = distance * 1.8;
    orbit.update();
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const runtime = studyResources(scene, renderer, resetView, camera, orbit, canvas, appearance);
  const { signal } = runtime;
  const form = controls?.querySelector("form");
  const traceResult = controls?.querySelector("#trace-result");
  const gestures = {
    Sweep: [{x: 0.05, y: 0.49, t: 0}, {x: 0.40, y: 0.50, t: 350}, {x: 0.96, y: 0.52, t: 700}],
    Turn: [{x: 0.3, y: 0.15, t: 0}, {x: 0.62, y: 0.24, t: 150}, {x: 0.66, y: 0.53, t: 290}, {x: 0.43, y: 0.63, t: 510}, {x: 0.28, y: 0.85, t: 700}],
  };
  let pulseRate = 0;
  let breathRate = 0.75;
  const emissionButton = controls?.querySelector<HTMLButtonElement>("#emission");
  let emissionOn = true;
  if (!original) {
    const study = controls?.querySelector<HTMLSelectElement>("#skin-study");
    const skinControl = controls?.querySelector<HTMLElement>("#skin-control");
    if (skinControl) skinControl.hidden = false;
    const applyStudy = () => {
      const glacial = (study?.value ?? params.get("skin")) === "glacial";
      const values = glacial ? skinStudies.glacial : skinStudies.cherry;
      for (const key of Object.keys(palette) as (keyof typeof palette)[]) {
        palette[key].value.setHex(values[key]);
      }
      clarity.value = glacial ? 1 : 0;
    };
    if (study) study.value = params.get("skin") === "glacial" ? "glacial" : "cherry";
    study?.addEventListener("change", applyStudy, { signal });
    applyStudy();
  }
  function applyTrace() {
    const fields = form ? new FormData(form) : undefined;
    const clear = growth ? !growth.compact : fields?.get("instinct") === "Veil";
    for (const { meshes, clear: translucent, matte } of matteSurfaces) {
      for (const mesh of meshes) mesh.material = clear ? translucent : matte;
    }
    const sample: Trace = trace ?? {
      ...measureGesture(fields?.get("gesture") === "Turn" ? gestures.Turn : gestures.Sweep),
      resonance: fields?.get("resonance") === "Dense" ? [0.85, 0.79, 0.9] : [0.27, 0.26, 0.18],
      thought: String(fields?.get("thought") ?? ""),
      instinct: [0.5, 0.5, clear ? 0.9 : 0.15, clear ? 0.94 : 0.1],
    };
    const skin = tissueFromTrace(sample, growth?.seed ?? 41911);
    angle.value = skin.grainAngle;
    stretch.value = skin.grainStretch;
    curve.value = skin.grainCurve;
    pigmentScale.value = skin.pigmentScale;
    pigmentCluster.value = skin.pigmentCluster;
    pigmentOffset.value = skin.pigmentOffset;
    skinRoughness.value = skin.roughness;
    transmission.value = skin.transmission;
    lightStrength.value = skin.lightOrgans && emissionOn ? skin.glowStrength : 0;
    lightWidth.value = skin.pulseWidth;
    pulseRate = growth?.cadence ?? skin.pulseRate;
    breathRate = 0.54 + skin.grainCurve * 0.23 + pulseRate * 0.08;
    lightOrgans.visible = skin.lightOrgans && emissionOn;
    if (traceResult) traceResult.textContent = skin.lightOrgans
      ? emissionOn ? "Light organs present under the mantle." : "Internal light switched off for inspection."
      : "Light organs absent in this trace.";
  }
  form?.addEventListener("input", applyTrace, { signal });
  form?.addEventListener("submit", event => event.preventDefault(), { signal });
  applyTrace();
  emissionButton?.addEventListener("click", () => {
    emissionOn = !emissionOn;
    emissionButton.setAttribute("aria-pressed", String(emissionOn));
    applyTrace();
  }, { signal });
  const comparison = controls?.querySelector<HTMLAnchorElement>("#comparison");
  if (comparison) {
  if (original) {
    params.delete("original");
    comparison.textContent = "View the revised specimen";
  } else {
    params.set("original", "");
  }
  comparison.href = params.size ? `?${params}` : location.pathname;

  }
  const lightButton = controls?.querySelector<HTMLButtonElement>("#light");
  let inspect = false;
  lightButton?.addEventListener("click", () => {
    inspect = !inspect;
    lightButton.setAttribute("aria-pressed", String(inspect));
  }, { signal });
  controls?.querySelector("#reset")?.addEventListener("click", resetView, { signal });

  const ray = new THREE.Raycaster();
  const cursor = new THREE.Vector2();
  let active: THREE.Mesh | undefined;
  let origin = 0;
  let started = 0;
  function react(part: THREE.Mesh, position: number) {
    active?.userData.bend(0, 0, 0);
    active = part;
    origin = position;
    started = performance.now();
    canvas.dataset.reacting = "true";
  }
  canvas.addEventListener("keydown", event => {
    if (!runtime.interactive || reduced.matches || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    react(arms[event.key === "ArrowLeft" ? 0 : 2]!, 0.62);
  }, { signal });
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0 || reduced.matches || !runtime.interactive) return;
    const box = canvas.getBoundingClientRect();
    cursor.set(2 * (event.clientX - box.left) / box.width - 1, 1 - 2 * (event.clientY - box.top) / box.height);
    ray.setFromCamera(cursor, camera);
    const hit = ray.intersectObjects(body.children, false)[0];
    if (!(hit?.object instanceof THREE.Mesh) || !arms.includes(hit.object)) return;
    react(hit.object, hit.uv?.x ?? 0);
    // OrbitControls handles drags that begin in the surrounding water.
    event.stopImmediatePropagation();
  }, { capture: true, signal });

  const cue = reactionCue(arms.length, index => react(arms[index]!, 0.62));
  async function start() {
    if (!await runtime.start(() => observeCanvas(canvas, renderer, camera, resetView))) return;
    let previous = performance.now();
    let motionTime = 0;
    let lastPose = -Infinity;
    await renderer.setAnimationLoop(time => {
      orbit.update();
      const dt = Math.min(0.05, Math.max(0, (time - previous) / 1000));
      cue.update(dt, runtime.idleMotion && !active);
      previous = time;
      if (runtime.idleMotion) {
        const step = rhythmStep(dt, motionTime, appearance);
        lightPhase.value = (lightPhase.value + step * pulseRate * tau) % tau;
        motionTime += step * breathRate;
      } else if (reduced.matches) lightPhase.value = 1.2;
      breathPhase.value = reduced.matches && !runtime.idleMotion ? 0 : motionTime;
      const angle = reduced.matches ? 0.85 : time * 0.0007;
      key.position.set(inspect ? Math.sin(angle) * 3.5 : -2.2, 3.2, inspect ? Math.cos(angle) * 3.5 : 4.1);
      if (time - lastPose >= 22) {
        lastPose = time;
        const age = Math.max(0, (time - started) / 1000);
        if (active && (reduced.matches || age > 1.48)) {
          active.userData.bend(0, 0, 0);
          active = undefined;
          canvas.dataset.reacting = "false";
        }
        for (const [i, arm] of arms.entries()) {
          const filament = i >= paths.length;
          const lag = i * 0.21 + (filament ? 0.55 : 0);
          const drift = Math.sin(motionTime - lag) * (filament ? 0.17 : 0.065)
            + Math.sin(motionTime * 1.7 - lag * 1.6) * (filament ? 0.032 : 0.018);
          const idle = original || (reduced.matches && !runtime.idleMotion) ? 0 : drift;
          if (arm === active) arm.userData.bend(idle + 9.5 * age * Math.exp(-4.9 * age), origin, age);
          else if (!original) arm.userData.bend(idle, 0.37, 0.13);
        }
      }
      runtime.render(time);
    });
    if (!signal.aborted) report(rendererLabel(renderer));
  }

  void start().catch(error => {
    if (signal.aborted) return;
    report("The renderer could not start.");
    console.error(error);
  });
  return {
    ...runtime.view(() => orbit.dispose(), matteSurfaces.flatMap(({ clear, matte }) => [clear, matte])),
    promptReaction() { if (runtime.interactive && !reduced.matches) cue.prompt(); },
  };
}
