# Planning notes

How the approach was chosen before building the recipe.

## 1. Reading the task
The evaluators score the **recipe** as much as the posts. Three deliverables:
1. Three finished posts (media + copy), labelled 1–3, with format, goal and rationale.
2. A repeatable recipe (prompts and/or code), split into phases, each saving its
   output so a run can resume.
3. A short PDF (1–2 pages): how to run, phases, decisions, checks, limitations, time,
   one human refinement of an AI suggestion, and an improvement proposal.

Traps to design around:
- logo, packaging and labels must stay accurate (image models invent label text);
- no invented properties, prices or quotes;
- verified facts must be separated from assumptions, with sources;
- the recipe must not depend on an unsubmitted conversation.

## 2. Approach
- **Brand:** GymBeam Hrvatska (@gymbeamhr). Recommended by the task, strong visual
  identity, own-brand products with detailed pages.
- **Layout in HTML/CSS, rendered with Playwright.** Real product photos and the
  official wordmark go in as files, AI writes the copy and the layout. Packaging stays
  accurate by construction, and brand colours live in CSS variables.
- **One goal and format per post:** educational carousel → saves; product hero →
  purchase interest; reel/story → comments.
- **Phases as files:** `CLAUDE.md` is the orchestrator; `prompts/00–05` hold one
  phase each; every phase writes to `phases/` or `output/` and the agent resumes
  from the first missing file.

## 3. Step-by-step build plan
0. Prep: screenshot 9–12 Instagram posts, collect logo and packshots, get an xAI key
   (optional).
1. Project setup: folder structure, `CLAUDE.md` rules (phases, resume logic, no
   invented facts, `[VERIFIED]` / `[ASSUMPTION]` tags, never AI-generate logo or
   packaging), Node + Playwright, `.env.example` without keys.
2. Phase 00 — interactive brief → `inputs/brief.json`.
3. Phase 01 — brand analysis → `analysis.md` + `sources.md` (verified / assumptions /
   not accessible).
4. Phase 02 — plan → `plan.json`; **stop and review the plan by hand** (this is where
   the "own refinement" comes from).
5. Phase 03 — HTML templates per slide, render PNGs and the reel, write captions.
6. Phase 04 — checklist review of every file and reel frame, fix and re-render.
7. Phase 05 — README, PDF, ZIP without `.env`.

## 4. Adding Grok
Grok Imagine (xAI) is used only where it adds something:
- background/lifestyle images and image-to-video for the reel (`scripts/gen-media.mjs`);
- never for the logo or packaging, and every generated reel frame is checked;
- every call is logged to `generation-log.json` (model, prompt, time) for
  repeatability.

Grok chat was not used for analysis: it has live access to X, but the source we need
is Instagram, which is closed to all AI tools when logged out.

If `XAI_API_KEY` is missing, the recipe falls back to CSS backgrounds and still
finishes. This demonstration run had no key, so Grok was not used.

## 5. Sharing the process
- The prompt files in the repo are the recipe. The start command is in the README:
  `claude "Read CLAUDE.md and run the recipe from the first unfinished phase."`
- Claude Code sessions are exported with `/export transcripts/session-NN.md`.
- A claude.ai share link can be added to the submission email; attached files are
  not part of a shared snapshot, so assets stay in the repo.
