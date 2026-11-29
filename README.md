# GymBeam Hrvatska — from an Instagram brand to three finished posts

A repeatable, phased AI recipe plus the three posts it produced.

**Brand:** GymBeam Hrvatska — https://www.instagram.com/gymbeamhr/ · **Instructions & review:** [`docs/instructions.pdf`](docs/instructions.pdf)

### Post 1 — carousel (7 slides) · goal: saves
![Post 1 carousel](docs/preview/post-1-carousel.jpg)

### Post 2 — single image · goal: purchase interest &nbsp;&nbsp;|&nbsp;&nbsp; Post 3 — reel (12 s) · goal: comments
<p>
<img src="docs/preview/post-2-image.jpg" width="400" alt="Post 2: Just Whey product hero">
&nbsp;&nbsp;
<img src="docs/preview/post-3-reel.gif" width="281" alt="Post 3: reel preview">
</p>

Full-resolution media and captions: `output/post-1`, `output/post-2`, `output/post-3`
(each with `caption.md`: format, goal, rationale, caption, hashtags).

## Run it again

Requirements: Node 20+, Python 3 with Pillow, ffmpeg, Claude Code (or any agent
environment that can read files, browse and run shell commands).

```bash
npm install                       # Playwright (+ optional Grok Imagine SDK)
npx playwright install chromium   # or set CHROME_PATH to an installed Chrome
cp .env.example .env              # optional: XAI_API_KEY for Grok Imagine
claude "Read CLAUDE.md and run the recipe from the first unfinished phase."
```

Rebuild all media from the current plan without the agent:

```bash
npm run cutout   # packshot cut-outs from inputs/assets/cutouts.json
npm run build    # plan.json → HTML → PNG + MP4 + captions
npm run all      # optional Grok backgrounds + build + PDF
```

For another brand: delete `inputs/brief.json`, the files in `phases/` and `output/`,
and run the agent command. Copy changes go into `plan.json`; layouts are templates in
`scripts/build-slides.mjs` chosen by each slide's `type`.

## Layout

```
CLAUDE.md              rules, phase table, scripts (the agent's entry point)
prompts/00–05          one prompt per phase: input → what it does → output
inputs/                brief.json, official assets + cutouts.json, Instagram references
phases/01-analysis     analysis.md, sources.md (verified / assumptions / not accessible)
phases/02-plan         plan.json (all copy, slide types, assets), plan.md (rationale + human edits)
phases/03-create       brand.css, generated HTML per post, generation-log.json
phases/04-review       review.md (checklist, fixes, refinements)
scripts/               build-slides, render, render-reel, cutout(-all), write-captions, pdf, gen-media (Grok)
output/                finished posts
docs/                  instructions.html/.pdf, planning-notes.md, previews
transcripts/           session transcript notes
```

## Notice

GymBeam's name, logo, packaging photos and the Instagram screenshots in
`inputs/references/` belong to their owners. They are used here only for a
non-commercial demonstration. The posts were not published.
