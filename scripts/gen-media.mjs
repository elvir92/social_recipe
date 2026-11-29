// Optional Grok Imagine (xAI) step.
//   node scripts/gen-media.mjs images  -> background images for posts with background_prompt
//   node scripts/gen-media.mjs video   -> image-to-video from the reel's cover.png
// Requires XAI_API_KEY in .env and the optional deps ai@7 + @ai-sdk/xai@5 (npm install). Skips files that already exist (resumable).
// Every call is appended to phases/03-create/generation-log.json.
// Image models must never draw the product or the logo (see CLAUDE.md rule 4).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
try { (await import('dotenv')).config({ path: path.join(root, '.env') }); } catch {}

const mode = process.argv[2];
if (!process.env.XAI_API_KEY) {
  console.log('XAI_API_KEY not set: skipping Grok Imagine. Recipe continues with CSS backgrounds.');
  process.exit(0);
}

const { xai } = await import('@ai-sdk/xai');
const ai = await import('ai');
const logPath = path.join(root, 'phases/03-create/generation-log.json');
const log = fs.existsSync(logPath) ? JSON.parse(fs.readFileSync(logPath, 'utf8')) : [];
const save = () => fs.writeFileSync(logPath, JSON.stringify(log, null, 2));
const plan = JSON.parse(fs.readFileSync(path.join(root, 'phases/02-plan/plan.json'), 'utf8'));

if (mode === 'images') {
  const model = process.env.XAI_IMAGE_MODEL || 'grok-imagine-image-2.0';
  for (const post of plan) {
    if (!post.background_prompt) continue;
    const out = path.join(root, `phases/03-create/post-${post.id}/assets/background.png`);
    if (fs.existsSync(out)) { console.log(`skip ${out}`); continue; }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const prompt = `${post.background_prompt}. No text, no logos, no product packaging, no people's faces.`;
    const t0 = Date.now();
    const { image } = await ai.generateImage({ model: xai.image(model), prompt, aspectRatio: post.aspect || '4:5' });
    fs.writeFileSync(out, Buffer.from(image.base64, 'base64'));
    log.push({ tool: 'xai', model, kind: 'image', post: post.id, prompt, file: path.relative(root, out), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString() });
    save();
    console.log(`✓ ${out}`);
  }
} else if (mode === 'video') {
  const model = process.env.XAI_VIDEO_MODEL || 'grok-imagine-video-1.5';
  const reel = plan.find((p) => p.format === 'reel');
  if (!reel) { console.log('No reel in plan.json: nothing to animate.'); process.exit(0); }
  const src = path.join(root, `output/post-${reel.id}/cover.png`);
  const out = path.join(root, `output/post-${reel.id}/reel-grok.mp4`);
  if (fs.existsSync(out)) { console.log(`skip ${out}`); process.exit(0); }
  const prompt = 'Subtle slow push-in camera move, soft light flicker, keep all text and the product label perfectly still and unchanged.';
  const t0 = Date.now();
  const result = await ai.experimental_generateVideo({
    model: xai.video(model),
    prompt: { image: fs.readFileSync(src), text: prompt },
    aspectRatio: '9:16', duration: 6,
  });
  fs.writeFileSync(out, Buffer.from(result.video.uint8Array));
  log.push({ tool: 'xai', model, kind: 'image-to-video', prompt, source: path.relative(root, src), file: path.relative(root, out), seconds: (Date.now() - t0) / 1000, at: new Date().toISOString() });
  save();
  console.log(`✓ ${out} (check the label frame by frame in Phase 04)`);
} else {
  console.log('Usage: node scripts/gen-media.mjs images|video');
}
