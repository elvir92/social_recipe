// Renders docs/instructions.html to docs/instructions.pdf (A4).
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './render.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(root, 'docs/instructions.html')).href);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: path.join(root, 'docs/instructions.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('✓ docs/instructions.pdf');
