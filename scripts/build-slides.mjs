// Builds HTML for every post in phases/02-plan/plan.json.
//   carousel / single image -> phases/03-create/post-N/slide-NN.html (one per slide)
//   reel                    -> phases/03-create/post-N/reel.html (CSS timeline)
// Everything brand- or post-specific comes from plan.json, inputs/brief.json and
// phases/03-create/brand.css. Templates are chosen by slide `type`:
//   slides: cover · myth · product · hero        reel frames: hook · card · end
// To support a new layout, add a template below and use its type in the plan.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const plan = readJson('phases/02-plan/plan.json');
const brief = readJson('inputs/brief.json');

const LABELS = {
  'hr-HR': { myth: 'MIT', truth: 'ISTINA', swipe: 'Povuci →' },
  'en': { myth: 'MYTH', truth: 'TRUTH', swipe: 'Swipe →' },
};
const L = LABELS[brief.language] || LABELS.en;
const handle = brief.handle || '@' + (brief.instagram || '').replace(/\/+$/, '').split('/').pop();
const logoSvg = fs.readFileSync(path.join(root, brief.logo_file), 'utf8')
  .replace(/fill="#000(000)?"/gi, 'fill="currentColor"');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// keep a trailing emoji/word on the same line as the word before it
const nb = (s) => esc(s).replace(/ (\S+)$/u, '&nbsp;$1');
const asset = (p) => {
  if (!p) throw new Error('slide is missing "asset"');
  if (!fs.existsSync(path.join(root, p))) throw new Error(`asset not found: ${p}`);
  return `../../../${p}`;
};
const logo = (cls, style) => logoSvg.replace('<svg ', `<svg class="logo ${cls}" style="${style}" `);
const highlight = (text, part) => {
  const t = esc(text);
  return part ? t.replace(esc(part), `<span style="color:var(--gb-orange)">${esc(part)}</span>`) : t;
};

const page = (body, { bodyClass = '', css = '' } = {}) => `<!doctype html>
<html lang="${(brief.language || 'en').slice(0, 2)}"><head><meta charset="utf-8">
<link rel="stylesheet" href="../brand.css">
<style>${css}</style></head>
<body class="${bodyClass}">
${body}
</body></html>
`;

/* ---------- slide templates (1080×1350) ---------- */
const SLIDES = {
  cover: (s, c) => page(`
<div style="position:absolute;width:820px;height:820px;border-radius:50%;background:var(--gb-orange);right:-260px;bottom:-300px;opacity:.95"></div>
<div style="position:absolute;width:820px;height:820px;border-radius:50%;border:3px solid rgba(255,255,255,.12);right:-150px;bottom:-200px"></div>
${logo('logo-white', 'left:var(--pad);top:88px')}
${c.pager}
<div style="position:absolute;left:var(--pad);top:250px;width:900px">
  ${s.kicker ? `<div class="kicker">${esc(s.kicker)}</div>` : ''}
  <div class="h1" style="margin-top:44px;font-size:112px">${highlight(s.headline, s.highlight)}</div>
</div>
<img class="packshot" src="${asset(s.asset)}" style="height:600px;right:70px;bottom:120px;transform:rotate(9deg)">
${s.sub ? `<div class="pill pill-white" style="position:absolute;left:var(--pad);bottom:150px">${esc(s.sub)}</div>` : ''}
<div class="handle" style="color:#fff">${esc(handle)}</div>`, { bodyClass: 'bg-ink' }),

  myth: (s, c) => page(`
${logo('logo-ink', 'left:var(--pad);top:88px')}
${c.pager}
<div style="position:absolute;left:var(--pad);right:var(--pad);top:210px;bottom:150px;display:flex;flex-direction:column;justify-content:center;gap:44px">
  <div>
    <div class="label" style="background:var(--gb-ink);color:#fff">${L.myth} #${s.num}</div>
    <div class="h2" style="margin-top:28px;color:#6f6b67;text-decoration:line-through;text-decoration-color:var(--gb-orange);text-decoration-thickness:6px">„${esc(s.myth)}”</div>
  </div>
  <div style="background:var(--gb-orange);color:#fff;border-radius:36px;padding:52px 60px 58px">
    <div class="label" style="background:#fff;color:var(--gb-orange)">${L.truth}</div>
    <div class="body" style="margin-top:28px;font-weight:700">${esc(s.truth)}</div>
  </div>
  ${s.note ? `<div style="font-weight:800;font-size:40px;line-height:1.25">${esc(s.note)}</div>` : ''}
  ${s.legal ? `<div class="small" style="margin-top:-20px">${esc(s.legal)}</div>` : ''}
</div>
<div class="handle">${esc(handle)}</div>
${c.last ? '' : `<div style="position:absolute;right:var(--pad);bottom:52px;font-weight:800;font-size:30px;opacity:.6">${L.swipe}</div>`}`, { bodyClass: 'bg-paper' }),

  product: (s, c) => page(`
<div style="position:absolute;width:640px;height:640px;border-radius:50%;background:var(--gb-paper);right:-190px;top:360px"></div>
${logo('logo-white', 'left:var(--pad);top:88px')}
${c.pager}
<div style="position:absolute;left:var(--pad);top:230px;width:480px">
  ${s.kicker ? `<div class="kicker">${esc(s.kicker)}</div>` : ''}
  <div class="h1" style="margin-top:36px;font-size:96px">${esc(s.headline)}</div>
  <ul style="list-style:none;margin-top:44px;display:flex;flex-direction:column;gap:22px">
    ${(s.bullets || []).map((b) => `<li style="display:flex;gap:16px;font-weight:700;font-size:31px;line-height:1.25"><span style="color:var(--gb-orange);font-weight:900">✓</span><span>${esc(b)}</span></li>`).join('\n    ')}
  </ul>
</div>
<img class="packshot" src="${asset(s.asset)}" style="height:560px;right:40px;top:400px;transform:rotate(-6deg)">
${s.rating ? `<div class="pill pill-white" style="position:absolute;left:var(--pad);bottom:210px;font-size:30px">${esc(s.rating)}</div>` : ''}
${s.cta ? `<div class="pill" style="position:absolute;left:var(--pad);bottom:110px;background:var(--gb-orange);color:#fff;font-size:32px">${esc(s.cta)} →</div>` : ''}
${s.legal ? `<div class="small" style="position:absolute;left:var(--pad);right:var(--pad);bottom:44px;font-size:20px;color:#fff;opacity:.6">${esc(s.legal)}</div>` : ''}`, { bodyClass: 'bg-ink' }),

  hero: (s, c) => {
    const bg = fs.existsSync(path.join(c.dir, 'assets/background.png'))
      ? 'background:url(assets/background.png) center/cover'
      : 'background:radial-gradient(900px 900px at 30% 70%, #F46A3E 0%, var(--gb-orange) 55%, #D9431B 100%)';
    return page(`
<div style="position:absolute;inset:0;${bg}"></div>
<div style="position:absolute;width:640px;height:640px;border-radius:50%;background:rgba(255,255,255,.16);left:-60px;bottom:40px"></div>
${logo('logo-white', 'left:var(--pad);top:88px')}
<div style="position:absolute;left:var(--pad);top:210px;right:var(--pad)">
  ${s.kicker ? `<div class="label" style="background:var(--gb-ink);color:#fff">${esc(s.kicker)}</div>` : ''}
  <div class="display" style="margin-top:28px;font-size:100px;color:#fff;text-shadow:0 6px 0 rgba(0,0,0,.12)">${esc(s.headline)}</div>
</div>
<img class="packshot" src="${asset(s.asset)}" style="height:640px;left:50px;top:570px;filter:drop-shadow(0 46px 46px rgba(80,20,0,.45))">
<div style="position:absolute;left:520px;right:var(--pad);top:590px;display:flex;flex-direction:column;gap:20px">
  ${(s.badges || []).map((b) => `<div style="background:#fff;color:var(--gb-ink);border-radius:24px;padding:24px 28px;font-weight:800;font-size:32px;line-height:1.2;box-shadow:0 14px 30px rgba(120,30,0,.18)">${esc(b)}</div>`).join('\n  ')}
</div>
<div style="position:absolute;left:var(--pad);right:var(--pad);bottom:58px;display:flex;justify-content:space-between;align-items:center">
  <div style="font-weight:800;font-size:25px;color:#fff;white-space:nowrap">${esc(s.rating || '')}</div>
  ${s.cta ? `<div class="pill pill-ink" style="font-size:26px;white-space:nowrap;padding:16px 26px">${esc(s.cta)} →</div>` : ''}
</div>`, { css: 'body{background:var(--gb-orange)}' });
  },
};

/* ---------- reel (1080×1920, one CSS timeline) ---------- */
const anim = (from, to) => `animation: sceneIn .28s cubic-bezier(.2,.9,.3,1.2) ${from}s both${to ? `, sceneOut .22s ease-in ${to - 0.22}s forwards` : ''};`;
const reelLogo = (cls) => logo(cls, 'left:50%;top:270px;height:52px;transform:translateX(-50%)');
const CARD_BG = ['var(--gb-orange)', 'var(--gb-paper)'];
const FRAMES = {
  hook: (f) => `<section class="scene" style="${anim(f.from, f.to)}">
  ${reelLogo('logo-white')}
  <div class="hook" style="animation:pop .35s ease-out ${f.from + 0.15}s both">${esc(f.text)}</div>
  ${f.text2 ? `<div class="hook hook2" style="animation:pop .35s ease-out ${f.from + 1.3}s both">${nb(f.text2)}</div>` : ''}
</section>`,
  card: (f, i) => {
    const light = CARD_BG[i % 2] !== 'var(--gb-orange)';
    return `<section class="scene" style="background:${CARD_BG[i % 2]};color:${light ? 'var(--gb-ink)' : '#fff'};${anim(f.from, f.to)}">
  ${reelLogo(light ? 'logo-ink' : 'logo-white')}
  <div class="jarwrap">
    ${f.asset ? `<img class="cardjar" src="${asset(f.asset)}" style="animation:jar .45s cubic-bezier(.2,.9,.3,1.25) ${f.from + 0.05}s both">` : ''}
    ${f.emoji ? `<div class="badge emoji" style="animation:pop .3s ease-out ${f.from + 0.3}s both">${f.emoji}</div>` : ''}
  </div>
  <div class="display flavour">${esc(f.title)}</div>
  <div class="line" style="background:${light ? 'var(--gb-orange)' : 'var(--gb-ink)'};color:#fff;animation:pop .3s ease-out ${f.from + 0.35}s both">${esc(f.line)}</div>
</section>`;
  },
  end: (f) => `<section class="scene" style="${anim(f.from)}">
  ${reelLogo('logo-white')}
  ${f.asset ? `<img src="${asset(f.asset)}" class="endjar" style="animation:jar .5s cubic-bezier(.2,.9,.3,1.25) ${f.from + 0.1}s both">` : ''}
  <div class="hook" style="margin-top:40px;animation:pop .35s ease-out ${f.from + 0.45}s both">${nb(f.text)}</div>
  ${f.sub ? `<div class="endsub" style="animation:pop .35s ease-out ${f.from + 0.75}s both">${esc(f.sub)}</div>` : ''}
</section>`,
};
const REEL_CSS = `
.scene{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:340px 90px 360px;text-align:center}
.hook{font-weight:900;font-size:92px;line-height:1.04;color:#fff;letter-spacing:-.02em}
.hook2{margin-top:50px;color:var(--gb-orange)}
.jarwrap{position:relative}
.cardjar{height:560px;display:block;filter:drop-shadow(0 30px 40px rgba(0,0,0,.28))}
.badge{position:absolute;right:-70px;top:-10px;width:170px;height:170px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:96px;box-shadow:0 14px 30px rgba(0,0,0,.2)}
.flavour{font-size:128px;margin-top:34px}
.line{margin-top:36px;font-weight:800;font-size:48px;line-height:1.2;padding:24px 38px;border-radius:28px;max-width:880px}
.endjar{height:760px;filter:drop-shadow(0 40px 60px rgba(238,78,34,.45))}
.endsub{margin-top:26px;font-weight:800;font-size:44px;color:var(--gb-orange)}
@keyframes sceneIn{from{opacity:0;transform:translateX(120px) scale(.96)}to{opacity:1;transform:none}}
@keyframes sceneOut{from{opacity:1;transform:none}to{opacity:0;transform:translateX(-120px)}}
@keyframes pop{from{opacity:0;transform:translateY(40px) scale(.9)}to{opacity:1;transform:none}}
@keyframes jar{from{opacity:0;transform:translateY(160px) rotate(-8deg) scale(.8)}to{opacity:1;transform:none}}
`;

/* ---------- build ---------- */
for (const post of plan) {
  const dir = path.join(root, 'phases/03-create', `post-${post.id}`);
  fs.mkdirSync(dir, { recursive: true });
  const write = (name, html) => { fs.writeFileSync(path.join(dir, name), html); console.log(`✓ post-${post.id}/${name}`); };

  if (post.format === 'reel') {
    let cards = 0;
    const scenes = post.frames.map((f) => {
      const tpl = FRAMES[f.type];
      if (!tpl) throw new Error(`post ${post.id}: unknown frame type "${f.type}"`);
      return tpl(f, f.type === 'card' ? cards++ : 0);
    }).join('\n');
    write('reel.html', page(`
<div style="position:absolute;inset:0;background:radial-gradient(1000px 1000px at 50% 40%, #2a1a14 0%, var(--gb-ink) 70%)"></div>
${scenes}`, { bodyClass: 'story', css: REEL_CSS }));
    continue;
  }

  const total = post.slides.length;
  for (const s of post.slides) {
    const tpl = SLIDES[s.type];
    if (!tpl) throw new Error(`post ${post.id}: unknown slide type "${s.type}"`);
    const ctx = {
      dir,
      last: s.n === total,
      pager: total > 1 ? `<div class="pager">${s.n}/${total}</div>` : '',
    };
    write(`slide-${String(s.n).padStart(2, '0')}.html`, tpl(s, ctx));
  }
}
