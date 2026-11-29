# Phase 03 — Create

**Input:** `phases/02-plan/plan.json`, `inputs/assets/`, brand tokens in analysis.md.
**Does:** builds every slide/frame as HTML, renders PNG/MP4, writes captions.
**Output:** `phases/03-create/` (HTML sources, brand.css, generation log) and
`output/post-1/`, `output/post-2/`, `output/post-3/` (finished media + caption.md).

## Prompt

1. **Brand stylesheet.** Write `phases/03-create/brand.css` from the brand tokens in
   analysis.md: CSS variables for colours, font stacks (only fonts installed on this
   machine; check with `fc-list`), radius, and the shared classes the templates use
   (`h1`, `h2`, `body`, `kicker`, `label`, `pill`, `packshot`, `logo`…). The logo is
   the wordmark SVG from `inputs/brief.json › logo_file`, recoloured by `fill` only.

2. **Optional backgrounds.** If `XAI_API_KEY` is set, run `npm run gen:images`
   (Grok Imagine; posts with `background_prompt` get
   `phases/03-create/post-N/assets/background.png`, which the `hero` template uses).
   It skips existing files and logs to `generation-log.json`. Without a key, the
   templates use CSS gradients. Never let an image model draw the product or logo.

3. **Build HTML from the plan:** `npm run slides` (`scripts/build-slides.mjs`).
   One HTML file per slide (`post-N/slide-NN.html`) and one `post-N/reel.html` per
   reel, all text taken verbatim from plan.json. It fails loudly on a missing asset
   or an unknown slide type.

4. **Render.**
   - `npm run render` → PNGs in `output/post-N/` (Playwright + Chromium).
   - `npm run reel` → `output/post-N/reel.mp4` (H.264, yuv420p, 30 fps, silent
     track) + `cover.png`, for every reel in the plan. Length comes from `seconds`.
   - Optional: `npm run gen:video` animates the reel cover with Grok Imagine
     image-to-video (log it; check every label frame in Phase 04).

5. **Captions.** `npm run captions` writes `output/post-N/caption.md` (format, goal,
   rationale, caption, hashtags, files in posting order) from plan.json.

6. Open a few rendered PNGs and reel frames yourself. Fix copy in plan.json or
   layout in the template/brand.css, then rebuild (`npm run build`). Steps 3–5 in
   one go: `npm run build`; everything incl. optional Grok and the PDF: `npm run all`.
