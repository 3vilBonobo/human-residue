# Human Residue

*A biology of the intangible.*

Existence leaves evidence.

Human Residue is a participatory computational artwork exploring identity, embodiment, human presence and speculative artificial biology. Through gesture, resonance, language and instinct, fragments of human presence are translated into an unfamiliar form of life.

## The encounter

00 — **Prologue** · Existence leaves evidence. An experiment in alternative embodiment.

01 — **Gesture** · The anatomy of movement. Draw freely within the field.

02 — **Resonance** · The invisible frequency. Speak, hum, whisper or choose a resonance without a microphone.

03 — **Thought** · The architecture of language. Leave a word, a thought or a fragment of memory.

04 — **Instinct** · Before consciousness. Select forms, textures and chromatic environments.

05 — **Morphogenesis** · Becoming. A synthetic genome is interpreted as procedural anatomy.

06 — **Manifestation** · An alternative embodiment. Observe the organism, its species identity, anatomical characteristics and morphological lineage.

07 — **Preservation** · Evidence of existence. Download the creature artwork or archival plate as PNG. Animated export is unavailable in this edition.

## Anatomy and lineage

The six families are Radiolaria, Amorphia, Tentacularia, Mycelia, Colonialia and Anomalia. Species names and descriptions are fictional; descriptions follow the rendered family, surface, colour and movement. They do not infer psychological characteristics.

Gesture influences proportions, asymmetry and filament count. Live amplitude and frequency bands contribute to the synthetic genome. Text length informs chamber count; text structure contributes to the origin seed. Visual selections choose family, surface, breadth, density and palette. A random contribution makes each manifestation distinct. This is an artistic translation, rather than a scientific interpretation of the participant.

## Privacy

Audio signals and other inputs are processed locally in browser memory without recording or transmission. Microphone access is optional; audio tracks stop when leaving Resonance. Inputs are cleared when starting again or closing the page. No camera access is requested. Only requested artwork downloads are saved. No external font service is used. Normal requests to the website host still occur when loading application assets.

## Development

Vue 3, TypeScript, Vite and Three.js. Use the existing project dependencies.

```sh
npm run dev
npm test
npm run build
```

The default entry point is `index.html` / `src/public/Experience.vue`. `src/public/specimen.ts` provides the public specimen descriptions. `src/engine/genome.ts` defines the shared genome and six lineages. `src/engine/render.ts` supports the separate 2D morphology laboratory.

The laboratories remain separate development entries: `vite build --mode laboratory` produces `dist-lab`; `vite build --mode 3d-lab` produces `dist-3d-lab`. The default build produces the public experience in `dist`.

## GitHub Pages

The public site is hosted at https://3vilbonobo.github.io/human-residue/.

In the repository's **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. The `Deploy to GitHub Pages` workflow runs on pushes to `master` and can also be started manually from the Actions tab. It installs locked dependencies, builds the public experience (including TypeScript checks), and deploys only `dist`.

Vite's relative asset base (`base: "./"`) supports the `/human-residue/` project path. GitHub Pages must serve the compiled build; the repository's root `index.html` is a development entry that loads TypeScript source directly. Build output does not need to be committed.

To check the production build locally, run `npm run build`, then `npm run preview`, and open the local URL printed by Vite. After deployment, check the workflow's deployment URL and confirm that **Leave a trace** opens the gesture step.

The About composition contains the complete curatorial statement and a separate factual privacy explanation. The public interface uses system sans-serif and Georgia for local, editorial typography. Reduced-motion preferences disable procedural movement and camera auto-rotation; sound, text and gesture can all be skipped. The specimen viewer provides rotation buttons alongside pointer interaction.
