# Phase 03 — Create

**Input:** `phases/02-plan/plan.json`, `inputs/assets/`, brand tokens in analysis.md.
**Does:** builds every slide/frame as HTML, renders PNG/MP4, writes captions.
**Output:** `phases/03-create/` (HTML sources, brand.css, generation log) and
`output/post-1/`, `output/post-2/`, `output/post-3/` (finished media + caption.md).

## Prompt

1. **Brand stylesheet.** Write `phases/03-create/brand.css` from the brand tokens in
   analysis.md: CSS variables for colours, font stacks (only fonts installed on this
   machine; check with `fc-list`), radius, and reusable classes (headline, tag,
   badge, logo, legal line). Use the wordmark SVG from `inputs/assets/` for the logo,
   recoloured with `fill` only.

2. **Optional backgrounds.** If `XAI_API_KEY` is set and a post has
   `background_prompt`, run `node scripts/gen-media.mjs images` (Grok Imagine). The
   script skips files that exist and logs to `generation-log.json`. If no key, use
   CSS gradients/shapes in brand colours. Never let an image model draw the product
   or logo.

3. **Slides.** For each post, write one HTML file per slide in
   `phases/03-create/post-N/slide-NN.html` (fixed size from plan.json, `<body>`
   exactly that size, linking `../brand.css`). Place the official packshot as an
   `<img>`; do not crop off the label. Text comes verbatim from plan.json.

4. **Reel.** Write `phases/03-create/post-3/reel.html`: one page, 1080×1920, all
   motion as CSS animations on a single timeline (`animation-play-state` is
   controlled by the renderer). Total length from plan.json.

5. **Render.**
   - `node scripts/render.mjs` → PNGs in `output/post-N/` (same names as the HTML).
   - `node scripts/render-reel.mjs phases/03-create/post-3/reel.html output/post-3/reel.mp4 --seconds 12 --fps 30`
     → MP4 (H.264, yuv420p) plus `cover.png`.
   - Optional: `node scripts/gen-media.mjs video` to animate a still with Grok
     Imagine image-to-video (log it; check every frame of the label in Phase 04).

6. **Captions.** Write `output/post-N/caption.md`: post number, format, goal, the
   caption, hashtags, and a list of the files in posting order.

7. Open a few rendered PNGs and one reel frame yourself before moving on. If text
   overflows or the product is covered, fix the HTML and re-render that file only.
