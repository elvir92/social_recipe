// Renders every slide-*.html in phases/03-create/post-N/ to output/post-N/slide-*.png
// Usage: node scripts/render.mjs [post-1 post-2 ...]
// Slide size is read from the <body> element's CSS size.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const createDir = path.join(root, 'phases/03-create');
const only = process.argv.slice(2);

export async function launch() {
  const executablePath = process.env.CHROME_PATH || undefined;
  try {
    return await chromium.launch({ executablePath });
  } catch (e) {
    // Fallback to a system Chrome if Playwright's browser isn't installed.
    for (const p of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
      if (fs.existsSync(p)) return chromium.launch({ executablePath: p });
    }
    throw e;
  }
}

async function main() {
  const posts = fs.readdirSync(createDir)
    .filter((d) => /^post-\d+$/.test(d))
    .filter((d) => !only.length || only.includes(d))
    .sort();
  const browser = await launch();
  for (const post of posts) {
    const slides = fs.readdirSync(path.join(createDir, post))
      .filter((f) => /^slide-\d+\.html$/.test(f)).sort();
    if (!slides.length) continue;
    const outDir = path.join(root, 'output', post);
    fs.mkdirSync(outDir, { recursive: true });
    for (const slide of slides) {
      const page = await browser.newPage({ deviceScaleFactor: 1 });
      await page.goto(pathToFileURL(path.join(createDir, post, slide)).href);
      await page.evaluate(() => document.fonts.ready);
      const { w, h } = await page.evaluate(() => {
        const r = document.body.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height) };
      });
      await page.setViewportSize({ width: w, height: h });
      const out = path.join(outDir, slide.replace('.html', '.png'));
      await page.screenshot({ path: out, clip: { x: 0, y: 0, width: w, height: h } });
      console.log(`✓ ${post}/${path.basename(out)} (${w}×${h})`);
      await page.close();
    }
  }
  await browser.close();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
