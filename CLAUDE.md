# Recipe: from an Instagram brand to three finished posts

You are running a phased content recipe. The goal: three finished Instagram posts
(media + copy) for one brand, made so that someone else can repeat the run and get
comparable results.

## How to run

Start command (Claude Code, run in this folder):

    claude "Read CLAUDE.md and run the recipe from the first unfinished phase."

Phases live in `prompts/`. Run them in order. Before each phase, check whether its
output files already exist. If they do, skip the phase and say so. If a phase's
output is partial, redo only that phase. This is how a run resumes after an
interruption.

| Phase | Prompt | Reads | Writes |
|---|---|---|---|
| 00 Brief | prompts/00-brief.md | user answers, links, uploads | inputs/brief.json |
| 01 Analysis | prompts/01-analysis.md | brief.json, inputs/references/, web | phases/01-analysis/analysis.md, sources.md, inputs/assets/ (+ cutouts) |
| 02 Plan | prompts/02-plan.md | analysis.md, sources.md | phases/02-plan/plan.json, plan.md |
| 03 Create | prompts/03-create.md | plan.json, inputs/assets/ | brand.css → `npm run build` → phases/03-create/**, output/post-N/* |
| 04 Review | prompts/04-review.md | output/, plan.json, sources.md | phases/04-review/review.md (+ fixes) |
| 05 Delivery | prompts/05-delivery.md | everything | README.md, docs/instructions.pdf, ZIP |

Phase 02 ends with a human checkpoint: show the plan and wait for approval or edits
before creating anything. In unattended runs, write the plan, note "auto-approved"
in plan.md, and continue.

## Hard rules (apply in every phase)

1. **No invented facts.** Every product property, number, rating or claim in a post
   must trace to a line in `phases/01-analysis/sources.md` tagged `[VERIFIED]` with a
   URL and the date it was read. Anything else is `[ASSUMPTION]` and may not appear
   as a fact in a post.
2. **No prices on media.** Prices and discounts change daily. Point to the shop
   ("link u opisu profila") instead. If a price is essential, put it only in the caption with
   the date it was checked.
3. **Health claims only in EU-authorised wording** (Regulation (EU) 432/2012), copied
   from the official EUR-Lex text in the post language, with its conditions of use
   (e.g. creatine: 3 g per day, adults doing high-intensity exercise). No "builds muscle", "burns fat",
   "boosts testosterone" style claims.
4. **Logo and packaging are never generated or redrawn by AI.** Use only the files in
   `inputs/assets/` (official product photos and the wordmark SVG taken from the
   brand's own website). Image models may only make backgrounds and atmosphere.
5. **No real people's statements, no fake reviews or testimonials.** Do not depict
   real influencers. People are optional; if used, they must be AI-generated
   anonymous models kept consistent across frames.
6. **Brand spirit stays recognisable**: colours, tone and type follow `analysis.md`.
7. **Language of posts:** Croatian (hr-HR). Working notes may be English.
8. **Log every generation** (model, prompt, settings, time) to
   `phases/03-create/generation-log.json`.
9. **Never write secrets** into any file. Keys come from `.env` only.

## Tools

- Claude (this agent): briefing, analysis, plan, copy, templates, review. A browser
  tool for Instagram and the shop.
- Node 20+, Python 3 + Pillow, ffmpeg, Playwright with Chromium. Scripts
  (all read `plan.json` / `brief.json`, all skip or overwrite safely):

| npm script | file | does |
|---|---|---|
| `cutout` | scripts/cutout-all.mjs → cutout.py | packshot background removal from `inputs/assets/cutouts.json` |
| `slides` | scripts/build-slides.mjs | plan.json → HTML per slide / reel (templates by `type`) |
| `render` | scripts/render.mjs | HTML → PNG |
| `reel` | scripts/render-reel.mjs | animated HTML → MP4 + cover |
| `captions` | scripts/write-captions.mjs | plan.json → output/post-N/caption.md |
| `pdf` | scripts/pdf.mjs | docs/instructions.html → PDF |
| `gen:images`, `gen:video` | scripts/gen-media.mjs | optional Grok Imagine (needs `XAI_API_KEY`) |
| `build` / `all` | — | slides+render+reel+captions / gen:images+build+pdf |

- Grok Imagine is optional. If `XAI_API_KEY` is not set, the scripts skip it and the
  templates use CSS backgrounds; do not stop.
