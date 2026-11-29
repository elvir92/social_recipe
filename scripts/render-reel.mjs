// Deterministic reel renderer: pauses every CSS animation on the page, seeks it to
// each frame time, screenshots, then encodes the frames with ffmpeg.
// Usage: node scripts/render-reel.mjs                 -> every reel in plan.json
//        node scripts/render-reel.mjs <reel.html> <out.mp4> [--seconds 12] [--fps 30] [--cover 9.5]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './render.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? Number(args[i + 1]) : def;
};

async function renderReel(input, output, seconds, fps, coverAt) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'));
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.resolve(input)).href);
  await page.evaluate(() => document.fonts.ready);

  const seek = (ms) => page.evaluate((t) => {
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = t; }
  }, ms);

  const total = Math.round(seconds * fps);
  const t0 = Date.now();
  for (let i = 0; i < total; i++) {
    await seek((i / fps) * 1000);
    await page.screenshot({ path: path.join(tmp, `f${String(i).padStart(5, '0')}.png`) });
    if (i % fps === 0) process.stdout.write(`\rframe ${i}/${total}`);
  }
  const coverTime = coverAt ?? seconds * 0.8;
  await seek(coverTime * 1000);
  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
  await page.screenshot({ path: path.join(path.dirname(path.resolve(output)), 'cover.png') });
  await browser.close();
  console.log(`\ncaptured ${total} frames in ${((Date.now() - t0) / 1000).toFixed(1)} s`);

  execFileSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(tmp, 'f%05d.png'),
    '-f', 'lavfi', '-t', String(seconds), '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-shortest', '-movflags', '+faststart', path.resolve(output),
  ], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`✓ ${output}`);
}

if (args[0] && !args[0].startsWith('--')) {
  const [input, output] = args;
  if (!output) { console.error('Usage: node scripts/render-reel.mjs <reel.html> <out.mp4> [--seconds N] [--fps N]'); process.exit(1); }
  await renderReel(input, output, opt('seconds', 12), opt('fps', 30), opt('cover', null));
} else {
  const plan = JSON.parse(fs.readFileSync(path.join(root, 'phases/02-plan/plan.json'), 'utf8'));
  for (const post of plan.filter((p) => p.format === 'reel')) {
    const seconds = post.seconds || 12;
    await renderReel(
      path.join(root, `phases/03-create/post-${post.id}/reel.html`),
      path.join(root, `output/post-${post.id}/reel.mp4`),
      seconds, opt('fps', 30), opt('cover', seconds - 0.5),
    );
  }
}
