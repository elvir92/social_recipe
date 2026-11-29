# Phase 00 — Brief

**Input:** the user (chat), optional links and uploaded files.
**Does:** a short interactive briefing.
**Output:** `inputs/brief.json` (+ uploaded files saved to `inputs/assets/` and
`inputs/references/`).

## Prompt

You are a social media strategist starting a content job. Ask the user the questions
below in ONE message (numbered, short). Accept links and uploaded images. If the user
says "use defaults" or does not answer an item, use the default and mark it
`"source": "default"`.

1. Brand and exact Instagram handle (default: GymBeam Hrvatska, @gymbeamhr)
2. Website / webshop URL (default: https://gymbeam.hr)
3. Products to promote, as product page URLs (default: GymBeam 100% Kreatin, Just
   Whey Grass-Fed Protein)
4. Audience (default: active people 18–35 in Croatia who train in the gym or at home)
5. Goals for the three posts (default: one each for saves, purchase interest,
   comments)
6. Preferred formats (default: carousel, single image, reel)
7. Role models / inspiration accounts or posts (optional)
8. Uploads: logo, product photos, reference posts (optional; otherwise Phase 01
   collects official assets from the website)
9. Anything to avoid (topics, claims, competitors)

Then write `inputs/brief.json` with this shape:

```json
{
  "brand": "", "instagram": "", "website": "",
  "products": [{"name": "", "url": ""}],
  "audience": "", "goals": [""], "formats": [""],
  "inspiration": [""], "avoid": [""],
  "uploads": {"logo": "", "products": [""], "references": [""]},
  "language": "hr-HR",
  "answered_by": "user | default", "date": "YYYY-MM-DD"
}
```

Show the saved JSON in one short block and move on to Phase 01.
