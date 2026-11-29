// Writes output/post-N/caption.md from plan.json (caption text is never retyped by hand).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plan = JSON.parse(fs.readFileSync(path.join(root, 'phases/02-plan/plan.json'), 'utf8'));
for (const p of plan) {
  const dir = path.join(root, 'output', `post-${p.id}`);
  const files = fs.readdirSync(dir).filter((f) => /\.(png|mp4)$/.test(f)).sort();
  const md = `# Post ${p.id} — ${p.title}

- **Format:** ${p.format} (${p.size})
- **Goal:** ${p.goal} — metric: ${p.metric}
- **Concept:** ${p.concept}
- **Why it fits:** ${p.why_it_fits}
- **Files (posting order):** ${files.map((f) => `\`${f}\``).join(', ')}${p.audio ? `\n- **Audio:** ${p.audio}` : ''}

## Caption (hr-HR)

${p.caption}

${p.hashtags.join(' ')}
`;
  fs.writeFileSync(path.join(dir, 'caption.md'), md);
  console.log(`✓ output/post-${p.id}/caption.md`);
}
