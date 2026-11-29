# Phase 01 — Brand analysis

**Input:** `inputs/brief.json`, `inputs/references/`, the brand's website.
**Does:** studies the Instagram profile and collects verified product facts and
official assets.
**Output:** `phases/01-analysis/analysis.md`, `phases/01-analysis/sources.md`,
files in `inputs/assets/` and `inputs/references/instagram/`.

## Prompt

Analyse the brand in `inputs/brief.json`.

### A. Instagram (visual + tone)
1. Open the profile URL in a browser tool. Instagram shows logged-out visitors the
   profile header and roughly the last 12–24 posts. Close the sign-up popup, scroll
   the grid, and save screenshots to `inputs/references/instagram/ig-NN-*.jpg`.
   Also read the post `alt` texts (date, format) with a page script.
2. If you cannot open Instagram, ask the user for 9–12 screenshots and say so in
   sources.md under "Not accessible".
3. Describe: content mix (reel/photo/carousel share), recurring themes and
   campaigns, how products and people are shown, text-overlay style, colours (sample
   hex values from the screenshots), typography feel, tone of voice, emoji use,
   language. Every observation should name the screenshot it comes from.

### B. Facts (website)
For each product in the brief, open the product page and record only what the page
states: name, sizes, flavours, serving and dose, protein/active content, quality
claims, rating and review count, and the exact EU health-claim wording if present.
Note contradictions on the page instead of choosing one silently.

### C. Assets
Collect official assets from the website, never from third parties:
- the logo/wordmark SVG from the site header (copy the `<svg>` outerHTML into
  `inputs/assets/<brand>-wordmark.svg`);
- one clean packshot per product or variant you plan to show (find the URLs in the
  product page's image gallery; open each image alone, viewport = image size,
  screenshot → `inputs/assets/<product>.jpg`).
- list every packshot in `inputs/assets/cutouts.json` and run `npm run cutout`
  (`scripts/cutout.py`: removes the white studio background without touching product
  pixels; use `"hull": true` when the white label touches the outline, e.g. jars and
  pouches). Open each `*-cutout.png` on a dark background and check the label is intact.

### D. Write the files
`sources.md` — three sections:
- **Verified** — `[VERIFIED] fact — URL — date read`
- **Assumptions** — `[ASSUMPTION] statement — why`
- **Not accessible** — what you could not open and why

`analysis.md` — sections: Profile snapshot · Visual identity (with a `brand tokens`
block: colours, fonts, radius) · Tone of voice · Content pillars · How products and
people appear · What works (with examples) · Opportunities for our three posts ·
Risks / do-nots.

Keep analysis.md under ~900 words. End by listing the 3–5 facts per product that are
safe to use in posts.
