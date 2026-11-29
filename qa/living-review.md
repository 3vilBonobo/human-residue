# Living anatomy review — 29 November 2026

## Implemented experiment

Replace the public smooth-field factory with six structural vocabularies and 18 body plans. Use a reproducible genome, arc-length gesture landmarks and direct anatomical parameters. Individual entropy chooses lineage and body plan internally; impression choices do not select a lineage. Recent anatomy keys reduce consecutive repetition without retaining participant inputs.

Algorithms and references:

- Space colonization, including nearest-branch attraction, consumed attractors, a growth budget and load-based conduit radii: [Runions, Lane and Prusinkiewicz, 2007](https://algorithmicbotany.org/papers/colonization.egwnp2007.html).
- Repeated chamber/conduit/appendage modules are a small developmental grammar informed by [The Algorithmic Beauty of Plants](https://algorithmicbotany.org/papers/abop/abop.pdf). This is not a general L-system interpreter.
- Motion uses analytic traveling phase waves with shared deformation for attached anatomy, inspired by [central pattern generators](https://www.sciencedirect.com/science/article/pii/S0893608008000804). It is not a neural controller, coupled-oscillator simulation or a physical model of swimming.
- [Karl Sims's evolved creatures](https://www.karlsims.com/evolved-virtual-creatures.html) informed the distinction between anatomical variation and body-specific behavior. Evolutionary physics and [Gray–Scott reaction–diffusion](https://www.karlsims.com/rd.html) were researched but are not implemented here. Surface striae are analytic patterns.

## Rendered checks

- PASS: `npm test` — 25 tests covering connected bounded growth, geometry response in all six families, reproducibility, seed separation and recent-anatomy avoidance. `npm run build` passed with a large JavaScript chunk warning. Additional routing and interface edits were present in the shared workspace; the browser observations below describe the flows exercised during this review.

- PASS: 24 seeded individuals, four per lineage, rendered using the shared public factory. All images were inspected as a contact sheet. Soft-body silhouettes were revised after the first inspection to separate them from the medusa lineage.
- PASS: seven paired render comparisons, with geometry and finish seeds fixed, changed drawing path, gesture reach, voice spectrum, thought structure, held tension, contact finish or contraction phase. All seven pairs produced different rendered images. The gesture/path, reach, thought and tension pairs showed clear structural differences. Contact changes finish rather than silhouette. The phase comparison keeps the camera fixed and shows deformation of the anatomy.
- PASS: public flow at `http://localhost:5173/`, including a pointer-drawn gesture, sound alternative, text entry, four instinct encounters, manifestation and prepared PNG preview. No error-level console messages were observed on the exercised public and review pages.
- PASS: pause yielded identical JPEG capture checksums over two observations; resuming changed the rendered capture. This complements the fixed-camera phase comparison, which separates tissue deformation from orbit movement.
- PASS: keyboard alternative for held contact; focus moved to new encounter headings; choice names and pressed states were exposed in the accessibility tree.
- PASS: desktop viewport 1265 × 712 and simulated 390 × 844 mobile viewport. Mobile document width and scroll width both measured 375 CSS pixels (scrollbar excluded); no horizontal overflow in instinct or manifestation. Mobile organism controls wrapped within the viewer. Temporary viewport override was reset.
- UNVERIFIED: actual mobile hardware, live microphone behavior, reduced-motion OS setting, long-duration exhibition performance and subjective audience response.

## Limits and next scope

The current work is a structural reset, not a catalog of 100 independently designed species. Three motion fields are shared across the six lineages. A larger catalog should add distinct topology, organ arrangements, attachment systems and behavior controllers, then verify silhouettes in a neutral material and movement with the camera stationary. Species descriptions should derive from those actual traits. Renaming or recoloring these 18 body plans would not satisfy that expansion.
