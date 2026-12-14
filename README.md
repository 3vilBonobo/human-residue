# Human Residue

*A biology of the intangible.*

Existence leaves evidence.

Human Residue is a participatory computational artwork exploring identity, embodiment, human presence and speculative artificial biology. Through gesture, resonance, language and instinct, fragments of human presence are translated into an unfamiliar form of life.

## Public paths

00 — **Prologue** · Existence leaves evidence. Select **Leave a trace**.

01 — **Choose a dimension** · Select the 2D or 3D path.

02 — **Gesture, Resonance, Thought, Instinct** · Both paths collect the same four traces.

03 — **Manifestation** · The 2D path renders a procedural illustration; the 3D path presents the interactive specimen viewer.

04 — **Preservation** · Download the creature artwork or archival plate as PNG.

## Anatomy and lineage

The twelve shared families are Radiolaria, Amorphia, Tentacularia, Mycelia, Colonialia, Anomalia, Carapacea, Siphonophora, Helicozoa, Echinida, Vermis and Cephalid. Species names and descriptions are fictional; descriptions follow the rendered family, surface, colour and movement. They do not infer psychological characteristics.

Both paths translate the same participant traces into a synthetic genome and draw family identities from separate pools. The 2D path offers 52 families, including 40 protozoa-inspired additions with cilia, flagella, contractile stalks, creeping lobes and other forms of movement. The 3D path offers 42 families, including 30 additions with articulated limbs, open valves, suspended chambers, folded fins and other body plans. This is an artistic translation, rather than a scientific interpretation of the participant.

The active 3D factory is `src/public/living.ts`, shared by the public experience and 3D laboratory. It uses space colonization for vascular networks, repeated chamber-and-conduit growth rules, tapered sweeps, open pleated membranes, plates, radial arms and ribbed cages. The public 3D viewer pairs anatomy-specific resting motion with short touch responses such as withdrawal, sealing, contraction and filament strikes. Seed and trace variation change proportions, surfaces and motion within each family.

For visual review during development, open `/qa/living-review.html` for 24 specimens and `/qa/input-influence.html` for seven controlled input/motion comparisons. These QA pages are separate from the public build.

## Privacy

Audio signals and other inputs are processed locally in browser memory without recording or transmission. Microphone access is optional; audio tracks stop when leaving Resonance. Inputs are cleared when starting again or closing the page. No camera access is requested. Only requested artwork downloads are saved. Raleway is loaded from Google Fonts; normal requests to the website host still occur when loading application assets.

## Development

Vue 3, TypeScript, Vite and Three.js. Use the existing project dependencies.

```sh
npm run dev
npm test
npm run build
```

The default entry point is `index.html` / `src/public/Experience.vue`. `src/public/specimen.ts` provides the public specimen descriptions. `src/engine/genome.ts` defines the shared genome and exposes the family pools from `src/engine/lineages.ts`. `src/engine/render.ts` renders the public 2D path and the separate morphology laboratory.

The default build includes the public experience and the laboratories at `lab.html` and `lab-3d.html` in `dist`. To build either lab separately, run `vite build --mode laboratory` for `dist-lab` or `vite build --mode 3d-lab` for `dist-3d-lab`.

## Mobile interaction checks

Microphone capture starts Web Audio from the activation tap. Permission and audio setup have a 15-second timeout; late streams are stopped if the participant leaves the step. Interrupted input releases the microphone and offers an explicit retry. Switching away stops capture. The resonance alternatives remain available without microphone access.

PNG exports prepare a Blob-backed preview with a download link and, when file sharing is supported, a separate **Save or share** button. This second tap preserves the user activation needed by native sharing. The preview also supports the device's touch-and-hold save menu. Fullscreen includes the viewer controls and falls back to an expanded in-page viewer when the native API is unavailable or rejected.

Run `npx vitest run src/public/microphone.test.ts` for microphone lifecycle regression checks. Browser viewport simulation verifies layout, not mobile hardware: verify permission allow/deny, spoken and quiet input, interruption/retry after app switching or locking, drawing and holding, both PNG saves, share cancellation, and fullscreen exit on physical iPhone Safari and Android Chrome before claiming device compatibility.

## GitHub Pages

The public site is hosted at https://3vilbonobo.github.io/human-residue/.

In the repository's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The `Deploy to GitHub Pages` workflow runs on pushes to `master` and can also be started manually from the Actions tab. It installs locked dependencies, builds the public experience (including TypeScript checks), and deploys only `dist`.

Vite's relative asset base (`base: "./"`) supports the `/human-residue/` project path. GitHub Pages must serve the compiled build; the repository's root `index.html` is a development entry that loads TypeScript source directly. Build output does not need to be committed.

To check the production build locally, run `npm run build`, then `npm run preview`, and open the local URL printed by Vite. After deployment, check that **Leave a trace** opens the dimension choice and that both paths reach their result.

The About composition contains the curatorial statement and a separate factual privacy explanation. The public interface follows the prologue typography: light system display headings, italic Raleway accents and sans-serif body text. Reduced-motion preferences limit procedural movement and camera auto-rotation.
