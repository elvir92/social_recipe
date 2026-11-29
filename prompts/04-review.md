# Phase 04 — Review and refine

**Input:** `output/`, `phases/02-plan/plan.json`, `phases/01-analysis/sources.md`,
`analysis.md`.
**Does:** checks every file against a checklist, fixes problems, re-renders.
**Output:** `phases/04-review/review.md` and corrected files in `output/`.

## Prompt

Open every PNG and at least 6 frames of each MP4 (start, every 2 s, end); extract
frames with `ffmpeg -ss <t> -i reel.mp4 -frames:v 1 frame.png`. For each post, fill
this checklist with pass/fail and a one-line note:

| # | Check |
|---|---|
| 1 | Every fact on media and in caption appears in sources.md as [VERIFIED] |
| 2 | No prices, no invented ratings, no fake quotes/reviews |
| 3 | Health claims use EU wording + condition of use |
| 4 | Logo and packaging are the official files, not distorted, not cropped |
| 5 | Colours/type match the brand tokens; looks like it belongs on the profile grid |
| 6 | Text readable on a phone (≥ 34 px at 1080 wide), inside IG safe zones (top 250 px / bottom 340 px free on reels) |
| 7 | Croatian spelling and grammar correct; tone matches analysis |
| 8 | Goal is supported by a clear hook and CTA |
| 9 | Files: right size, right order, video plays, H.264/yuv420p |

Fix every fail (edit HTML/plan → re-render), then re-check. In review.md record:
the checklist, what you changed and why, and **at least one place where you
overruled or improved an AI suggestion** (what it proposed, what you changed, why).
