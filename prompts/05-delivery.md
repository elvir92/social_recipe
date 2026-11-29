# Phase 05 — Delivery

**Input:** everything in the project.
**Does:** packages the posts and documents the run.
**Output:** `docs/instructions.pdf`, updated `README.md`, `transcripts/`,
`gymbeam-recipe.zip`.

## Prompt

1. Make sure `output/post-1/`, `post-2/`, `post-3/` each contain the media in posting
   order and `caption.md`.
2. Write `docs/instructions.md` and render it to `docs/instructions.pdf` (1–2 pages):
   - how to run and configure (tools, models, settings, human actions)
   - phase overview: input → what it does → output
   - key decisions
   - how results were checked
   - limitations and what may vary on a re-run
   - time spent: active work vs. waiting for generation
   - one concrete example of a human refinement of an AI suggestion
   - a proposed improvement: learning from comments, approvals and post results —
     what data, what changes, how to prove the new version is better
3. Export this session's transcript (Claude Code: `/export transcripts/session-01.md`)
   and check the file is not empty.
4. Zip the project without `.env`, `node_modules/` or other secrets:
   `zip -r gymbeam-recipe.zip . -x ".env" "node_modules/*" "*.zip"`.
