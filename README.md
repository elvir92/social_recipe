# GymBeam Hrvatska — from an Instagram brand to three finished posts

A repeatable, phased AI recipe plus the three posts it produced.

- **Brand:** GymBeam Hrvatska — https://www.instagram.com/gymbeamhr/
- **Posts:** `output/post-1` (carousel, 7 slides), `output/post-2` (single image),
  `output/post-3` (reel, 12 s). Each folder has the media and `caption.md`.
- **Instructions and review:** `docs/instructions.pdf`

## Run it again

Requirements: Node 20+, ffmpeg, Python 3 with Pillow, Claude Code (or any agent
environment that can read files, browse and run shell commands).

```bash
npm install                  # Playwright (uses its own Chromium or CHROME_PATH)
npx playwright install chromium   # skip if CHROME_PATH points to Chrome
cp .env.example .env         # optional: XAI_API_KEY for Grok Imagine
claude "Read CLAUDE.md and run the recipe from the first unfinished phase."
```

To start fresh for another brand, delete `inputs/brief.json`, `phases/*/` outputs and
`output/`, then run the same command. To only rebuild media from the current plan:

```bash
python3 scripts/cutout.py inputs/assets/<packshot>.jpg inputs/assets/<name>-cutout.png 26 --hull --erode=5
node scripts/build-slides.mjs && npm run build && node scripts/write-captions.mjs
```

## Layout

```
CLAUDE.md              rules + phase table (the agent's entry point)
prompts/00–05          one prompt per phase: input → what it does → output
inputs/                brief.json, official assets, Instagram screenshots
phases/01-analysis     analysis.md, sources.md (verified / assumptions / not accessible)
phases/02-plan         plan.json (all copy), plan.md (rationale + human edits)
phases/03-create       brand.css, HTML sources per post, generation-log.json
phases/04-review       review.md (checklist, fixes, refinements)
scripts/               build-slides, render (PNG), render-reel (MP4), cutout, captions, gen-media (Grok)
output/                finished posts
docs/                  instructions.html / .pdf, planning-notes.md
transcripts/           session export
```
