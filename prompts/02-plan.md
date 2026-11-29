# Phase 02 — Content plan

**Input:** `phases/01-analysis/analysis.md`, `sources.md`, `inputs/brief.json`.
**Does:** picks three posts with a goal, format and concept each, and writes all
on-media text and captions.
**Output:** `phases/02-plan/plan.json` (machine-readable) and `plan.md` (readable,
with rationale). Human checkpoint at the end.

## Prompt

Plan three Instagram posts. Use a different goal for each, taken from the brief
(defaults: saves, purchase interest, comments). Formats may repeat but the default
mix is carousel + single image + reel.

For each post decide:
- `goal` and the one metric it targets
- `format` and size (feed 1080×1350, story/reel 1080×1920)
- `concept` in one sentence, and `why_it_fits` (2–3 sentences tied to analysis.md)
- `slides` (or `frames`/`scenes` for a reel): for each, the exact Croatian on-media
  text, the visual, and the asset file used
- `caption` (Croatian, brand tone, ≤ 1,000 characters, a clear call to action) and
  `hashtags` (5–8)
- `facts_used`: list every fact with its sources.md line. A fact not in sources.md
  as [VERIFIED] is not allowed.
- `background_prompt` (optional, English) if an image model should make a background

Rules: follow CLAUDE.md hard rules. Prefer a hook in the first slide/second. Keep
on-media text short (≤ 12 words per block). Write natural Croatian (ijekavica,
Croatian vocabulary: "tjedan", "tisuća", "okus", "mjerica").

Write `plan.json` (array of 3 posts) and `plan.md` (a table + rationale).

**Checkpoint:** show plan.md and ask: "Approve, or tell me what to change?" Apply
edits to both files. Log any change you made to an AI suggestion in plan.md under
"Human edits".
