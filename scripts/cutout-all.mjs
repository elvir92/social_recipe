// Runs scripts/cutout.py for every packshot listed in inputs/assets/cutouts.json.
// Skips outputs that already exist unless --force is passed (resumable).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jobs = JSON.parse(fs.readFileSync(path.join(root, 'inputs/assets/cutouts.json'), 'utf8'));
const force = process.argv.includes('--force');
for (const j of jobs) {
  if (!force && fs.existsSync(path.join(root, j.out))) { console.log(`skip ${j.out}`); continue; }
  const args = ['-I', path.join(root, 'scripts/cutout.py'), path.join(root, j.in), path.join(root, j.out), String(j.tolerance ?? 18)];
  if (j.hull) args.push('--hull');
  if (j.erode) args.push(`--erode=${j.erode}`);
  execFileSync('python3', args, { stdio: 'inherit' });
}
