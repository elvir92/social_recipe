# Review — 2026-11-29

Every PNG was opened at full size; the reel was checked at 0.5, 2.5, 4, 5.7, 7.5,
9.2, 10.2 and 11.8 s (frames extracted with ffmpeg).

## Checklist

| # | Check | Post 1 carousel | Post 2 image | Post 3 reel |
|---|---|---|---|---|
| 1 | Every fact traces to sources.md [VERIFIED] | ✅ | ✅ | ✅ (flavour names only) |
| 2 | No prices, no invented ratings, no fake quotes | ✅ ratings are the page's own, dated in caption | ✅ | ✅ personalities are jokes, not claims |
| 3 | Health claims in EU wording + condition | ✅ slide 4 + caption, 3 g condition | n/a (no health claim) | n/a |
| 4 | Official logo and packaging, not distorted | ✅ wordmark SVG + packshot | ✅ | ✅ |
| 5 | Brand colours/type; fits the grid | ✅ | ✅ | ✅ |
| 6 | Readable on phone; safe zones | ✅ min. body 31 px (legal 20–26 px) | ✅ | ✅ logo at y 270, text centred, bottom 360 px free |
| 7 | Croatian spelling/tone | ✅ | ✅ | ✅ |
| 8 | Hook + CTA match goal | ✅ "Spremi 🔖" on cover | ✅ link CTA | ✅ "Napiši svoj okus 👇" |
| 9 | Files: size, order, codec | ✅ 7 × 1080×1350 | ✅ 1080×1350 | ✅ 1080×1920, 12 s, H.264, yuv420p, AAC (silent) |

## Problems found and fixed
1. **Myth slides:** a large empty gap sat between the "ISTINA" card and the note.
   Switched to a vertically centred flex column; thinned the strike-through so the
   myth is still readable.
2. **Product slide (1/7):** bullet text ran under the packshot circle. Narrowed the
   text column to 480 px and scaled the pouch down.
3. **Post 2:** the headline overlapped the jar, and the rating collided with the CTA.
   Headline set to 2 lines, jar moved down, footer text sized to fit on one line.
4. **Reel:** the white logo disappeared on the off-white flavour scenes. Each scene
   now carries its own logo in ink or white. Emoji kept on the same line as the last
   word with a non-breaking space.
5. **Packshot cut-outs:** a border flood fill ate the white label of the jar and pouch
   (white touches the outline). Added a convex-hull mode to `scripts/cutout.py` so
   the product pixels are never altered; a 5 px erosion trims the studio shadow.

6. **Second pass (repo review):** the reel showed one chocolate jar for four flavours;
   each flavour card now shows its own official 1 kg jar. Creatine claim wording
   corrected to the official EUR-Lex Croatian text (see plan.md, edit 4).

## Human refinements of AI suggestions
- **"22,5 g proteina" → "22 g+ proteina".** The AI picked the spec-field value; the
  same page's description promises "najmanje 22 g". On a public post the lower,
  explicitly promised value is the safe one.
- **Removed "Zašto ga ljudi stalno ponovno naručuju"** from the Post 2 caption: no
  source for repeat purchases. Replaced with "Što dobivaš:".
- **Dropped the "Bez dodanog šećera" badge** because the page contradicts itself on
  sugar.
- **Post 1 caption opener:** the draft called creatine "najistraženiji dodatak u
  teretani" (no source). Replaced with a joke hook that makes no claim.

## Known limitations
- Reel ships with a silent audio track; a trending sound is added in the Instagram
  app at publishing (human action).
- Packshots are 700 px web images upscaled slightly (pouch on slide 1 ≈ 600 px tall);
  sharp on a phone, soft if zoomed. Higher-resolution press packshots would fix it.
- The grey studio shadow leaves a faint 2–3 px edge at the pouch's bottom corners.
