// Builds HTML slides from phases/02-plan/plan.json using brand.css and the official assets.
// Output: phases/03-create/post-N/slide-NN.html and phases/03-create/post-3/reel.html
// Text is taken verbatim from plan.json, so copy edits happen in the plan, not here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const plan = JSON.parse(fs.readFileSync(path.join(root, 'phases/02-plan/plan.json'), 'utf8'));
const logoSvg = fs.readFileSync(path.join(root, 'inputs/assets/gymbeam-wordmark.svg'), 'utf8')
  .replace(/fill="#000"/, 'fill="currentColor"');
const A = '../../../inputs/assets/';
const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const logo = (cls, style) => logoSvg.replace('<svg ', `<svg class="logo ${cls}" style="${style}" `);

const page = (body, { bodyClass = '', css = '' } = {}) => `<!doctype html>
<html lang="hr"><head><meta charset="utf-8">
<link rel="stylesheet" href="../brand.css">
<style>${css}</style></head>
<body class="${bodyClass}">
${body}
</body></html>
`;

function write(post, name, html) {
  const dir = path.join(root, 'phases/03-create', `post-${post}`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name), html);
  console.log(`✓ post-${post}/${name}`);
}

/* ---------- Post 1: carousel ---------- */
const p1 = plan.find((p) => p.id === 1);
const total = p1.slides.length;
const swipe = `<div style="position:absolute;right:var(--pad);bottom:52px;font-weight:800;font-size:30px;opacity:.6">Povuci →</div>`;

for (const s of p1.slides) {
  const n = String(s.n).padStart(2, '0');
  const pager = `<div class="pager">${s.n}/${total}</div>`;
  let html;
  if (s.type === 'cover') {
    const head = esc(s.headline).replace(/^(\d+ mitova)/, '<span style="color:var(--gb-orange)">$1</span>');
    html = page(`
<div style="position:absolute;width:820px;height:820px;border-radius:50%;background:var(--gb-orange);right:-260px;bottom:-300px;opacity:.95"></div>
<div style="position:absolute;width:820px;height:820px;border-radius:50%;border:3px solid rgba(255,255,255,.12);right:-150px;bottom:-200px"></div>
${logo('logo-white', 'left:var(--pad);top:88px')}
${pager}
<div style="position:absolute;left:var(--pad);top:250px;width:900px">
  <div class="kicker">${esc(s.kicker)}</div>
  <div class="h1" style="margin-top:44px;font-size:112px">${head}</div>
</div>
<img class="packshot" src="${A}creatine-pouch-cutout.png" style="height:600px;right:70px;bottom:120px;transform:rotate(9deg)">
<div class="pill pill-white" style="position:absolute;left:var(--pad);bottom:150px">${esc(s.sub)}</div>
<div class="handle" style="color:#fff">@gymbeamhr</div>`, { bodyClass: 'bg-ink' });
  } else if (s.type === 'myth') {
    html = page(`
${logo('logo-ink', 'left:var(--pad);top:88px')}
${pager}
<div style="position:absolute;left:var(--pad);right:var(--pad);top:210px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:44px">
  <div>
    <div class="label" style="background:var(--gb-ink);color:#fff">MIT #${s.num}</div>
    <div class="h2" style="margin-top:28px;color:#6f6b67;text-decoration:line-through;text-decoration-color:var(--gb-orange);text-decoration-thickness:6px">„${esc(s.myth)}”</div>
  </div>
  <div style="background:var(--gb-orange);color:#fff;border-radius:36px;padding:52px 60px 58px">
    <div class="label" style="background:#fff;color:var(--gb-orange)">ISTINA</div>
    <div class="body" style="margin-top:28px;font-weight:700">${esc(s.truth)}</div>
  </div>
  ${s.note ? `<div style="font-weight:800;font-size:40px;line-height:1.25">${esc(s.note)}</div>` : ''}
  ${s.legal ? `<div class="small" style="margin-top:-20px">${esc(s.legal)}</div>` : ''}
</div>
<div class="handle">@gymbeamhr</div>
${swipe}`, { bodyClass: 'bg-paper' });
  } else if (s.type === 'product') {
    html = page(`
<div style="position:absolute;width:640px;height:640px;border-radius:50%;background:var(--gb-paper);right:-190px;top:360px"></div>
${logo('logo-white', 'left:var(--pad);top:88px')}
${pager}
<div style="position:absolute;left:var(--pad);top:230px;width:480px">
  <div class="kicker">TVOJ IZBOR</div>
  <div class="h1" style="margin-top:36px;font-size:96px">${esc(s.headline)}</div>
  <ul style="list-style:none;margin-top:44px;display:flex;flex-direction:column;gap:22px">
    ${s.bullets.map((b) => `<li style="display:flex;gap:16px;font-weight:700;font-size:31px;line-height:1.25"><span style="color:var(--gb-orange);font-weight:900">✓</span><span>${esc(b)}</span></li>`).join('\n    ')}
  </ul>
</div>
<img class="packshot" src="${A}creatine-pouch-cutout.png" style="height:560px;right:40px;top:400px;transform:rotate(-6deg)">
<div style="position:absolute;left:var(--pad);bottom:210px;display:flex;gap:20px;align-items:center">
  <div class="pill pill-white" style="font-size:30px">${esc(s.rating)}</div>
</div>
<div class="pill" style="position:absolute;left:var(--pad);bottom:110px;background:var(--gb-orange);color:#fff;font-size:32px">${esc(s.cta)} →</div>
<div class="small" style="position:absolute;left:var(--pad);right:var(--pad);bottom:44px;font-size:20px;color:#fff;opacity:.6">${esc(s.legal)}</div>`, { bodyClass: 'bg-ink' });
  }
  write(1, `slide-${n}.html`, html);
}

/* ---------- Post 2: single image hero ---------- */
const p2 = plan.find((p) => p.id === 2).slides[0];
const bgFile = path.join(root, 'phases/03-create/post-2/assets/background.png');
const bg = fs.existsSync(bgFile)
  ? `background:url(assets/background.png) center/cover`
  : `background:radial-gradient(900px 900px at 30% 70%, #F46A3E 0%, var(--gb-orange) 55%, #D9431B 100%)`;
write(2, 'slide-01.html', page(`
<div style="position:absolute;inset:0;${bg}"></div>
<div style="position:absolute;width:640px;height:640px;border-radius:50%;background:rgba(255,255,255,.16);left:-60px;bottom:40px"></div>
${logo('logo-white', 'left:var(--pad);top:88px')}
<div style="position:absolute;left:var(--pad);top:210px;right:var(--pad)">
  <div class="label" style="background:var(--gb-ink);color:#fff">${esc(p2.kicker)}</div>
  <div class="display" style="margin-top:28px;font-size:100px;color:#fff;text-shadow:0 6px 0 rgba(0,0,0,.12)">${esc(p2.headline)}</div>
</div>
<img class="packshot" src="${A}just-whey-cutout.png" style="height:640px;left:50px;top:570px;filter:drop-shadow(0 46px 46px rgba(80,20,0,.45))">
<div style="position:absolute;left:520px;right:var(--pad);top:590px;display:flex;flex-direction:column;gap:20px">
  ${p2.badges.map((b) => `<div style="background:#fff;color:var(--gb-ink);border-radius:24px;padding:24px 28px;font-weight:800;font-size:32px;line-height:1.2;box-shadow:0 14px 30px rgba(120,30,0,.18)">${esc(b)}</div>`).join('\n  ')}
</div>
<div style="position:absolute;left:var(--pad);right:var(--pad);bottom:58px;display:flex;justify-content:space-between;align-items:center">
  <div style="font-weight:800;font-size:25px;color:#fff;white-space:nowrap">${esc(p2.rating)}</div>
  <div class="pill pill-ink" style="font-size:26px;white-space:nowrap;padding:16px 26px">${esc(p2.cta)} →</div>
</div>`, { css: 'body{background:var(--gb-orange)}' }));

/* ---------- Post 3: reel (12 s timeline, CSS animations only) ---------- */
const p3 = plan.find((p) => p.id === 3);
const [hook, ...rest] = p3.frames;
const end = rest.pop();
const reelLogo = (cls) => logo(cls, 'left:50%;top:270px;height:52px;transform:translateX(-50%)');
const nb = (t) => esc(t).replace(/ (\S+)$/u, '&nbsp;$1');
const anim = (from, to) => `animation: sceneIn .28s cubic-bezier(.2,.9,.3,1.2) ${from}s both, sceneOut .22s ease-in ${to - 0.22}s forwards;`;
const sceneBg = ['var(--gb-orange)', 'var(--gb-paper)', 'var(--gb-orange)', 'var(--gb-paper)'];
const scenes = rest.map((f, i) => {
  const light = sceneBg[i] !== 'var(--gb-orange)';
  return `<section class="scene" style="background:${sceneBg[i]};color:${light ? 'var(--gb-ink)' : '#fff'};${anim(f.from, f.to)}">
  ${reelLogo(light ? 'logo-ink' : 'logo-white')}
  <div class="emoji big">${f.emoji}</div>
  <div class="display flavour">${esc(f.flavour)}</div>
  <div class="line" style="background:${light ? 'var(--gb-orange)' : 'var(--gb-ink)'};color:#fff;animation:pop .3s ease-out ${f.from + 0.35}s both">${esc(f.line)}</div>
</section>`;
}).join('\n');

write(3, 'reel.html', page(`
<div style="position:absolute;inset:0;background:radial-gradient(1000px 1000px at 50% 40%, #2a1a14 0%, var(--gb-ink) 70%)"></div>
<section class="scene" style="${anim(hook.from, hook.to)}">
  ${reelLogo('logo-white')}
  <div class="hook" style="animation:pop .35s ease-out .15s both">${esc(hook.text)}</div>
  <div class="hook hook2" style="animation:pop .35s ease-out 1.3s both">${nb(hook.text2)}</div>
</section>
${scenes}
<section class="scene" style="animation: sceneIn .3s ease-out ${end.from}s both">
  ${reelLogo('logo-white')}
  <img src="${A}just-whey-cutout.png" class="endjar" style="animation:jar .5s cubic-bezier(.2,.9,.3,1.25) ${end.from + 0.1}s both">
  <div class="hook" style="margin-top:40px;animation:pop .35s ease-out ${end.from + 0.45}s both">${nb(end.text)}</div>
  <div class="endsub" style="animation:pop .35s ease-out ${end.from + 0.75}s both">${esc(end.sub)}</div>
</section>
`, {
  bodyClass: 'story',
  css: `
.scene{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:340px 90px 360px;text-align:center}
.hook{font-weight:900;font-size:92px;line-height:1.04;color:#fff;letter-spacing:-.02em}
.hook2{margin-top:50px;color:var(--gb-orange)}
.big{font-size:230px;line-height:1}
.flavour{font-size:150px;margin-top:40px}
.line{margin-top:56px;font-weight:800;font-size:50px;line-height:1.2;padding:26px 40px;border-radius:28px;max-width:860px}
.endjar{height:760px;filter:drop-shadow(0 40px 60px rgba(238,78,34,.45))}
.endsub{margin-top:26px;font-weight:800;font-size:44px;color:var(--gb-orange)}
@keyframes sceneIn{from{opacity:0;transform:translateX(120px) scale(.96)}to{opacity:1;transform:none}}
@keyframes sceneOut{from{opacity:1;transform:none}to{opacity:0;transform:translateX(-120px)}}
@keyframes pop{from{opacity:0;transform:translateY(40px) scale(.9)}to{opacity:1;transform:none}}
@keyframes jar{from{opacity:0;transform:translateY(160px) rotate(-8deg) scale(.8)}to{opacity:1;transform:none}}
`,
}));
