// Local review pages only: not part of the regular build or public root.
// Export cover.html at exactly 1200 × 630 to the image path in portfolio.social.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { portfolio as p } from '../data/portfolio.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const name = `${p.name.first} ${p.name.last}`;
const fonts = `@font-face{font-family:Inter;src:url('/assets/fonts/inter-regular.ttf');font-weight:400}@font-face{font-family:Inter;src:url('/assets/fonts/inter-semibold.ttf');font-weight:600}@font-face{font-family:Inter;src:url('/assets/fonts/inter-bold.ttf');font-weight:700}`;
const base = `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">`;
const cover = `<!doctype html><html lang="en"><head>${base}<title>Social cover — ${esc(name)}</title><style>
${fonts}
*{box-sizing:border-box}body{margin:0;background:#151617;color:#eee;font-family:Inter,Arial,sans-serif}
.cover{position:relative;width:${p.social.width}px;height:${p.social.height}px;overflow:hidden;background:#151617}
.landscape{position:absolute;inset:0 0 0 auto;width:680px;height:100%;object-fit:cover;object-position:54% 50%}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,#151617 0%,#151617 39%,rgba(21,22,23,.95) 43%,rgba(21,22,23,.18) 72%,rgba(21,22,23,.08) 100%),linear-gradient(0deg,rgba(21,22,23,.7),transparent 35%)}
.content{position:relative;z-index:1;padding:55px 64px;height:100%;display:flex;flex-direction:column;align-items:flex-start}
.label{color:#c9bda5;font-size:15px;font-weight:600;letter-spacing:4px;text-transform:uppercase;margin:0 0 44px;display:flex;align-items:center;gap:13px}
.label svg{width:28px;height:28px;stroke:#c9bda5;fill:none;stroke-width:1.8}
h1{font-size:76px;line-height:1.08;letter-spacing:-2.4px;margin:0;font-weight:700}h1 span{display:block}
.role{font-size:27px;line-height:1.4;margin:20px 0 0;color:#d2cec6;letter-spacing:-.6px}
.specialties{margin:25px 0 0;padding-left:15px;border-left:2px solid #c9bda5;font-size:18px;line-height:1.5;color:#b8b8b5}
.domain{margin:auto 0 0;font-size:18px;letter-spacing:.2px;color:#b9b9b5}
.photo-credit{position:absolute;bottom:55px;right:38px;margin:0;text-align:right;color:#d9d6ce;font-size:13px;line-height:1.6;letter-spacing:.15px}.photo-credit span{display:block;color:#aaa9a6;font-size:11px}
</style></head><body><main class="cover">
<img class="landscape" src="/${esc(p.hero.image)}" alt="${esc(p.hero.alt)}"><div class="shade"></div>
<div class="content"><p class="label"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-16-2 20"/></svg>Personal website</p>
<h1>${esc(p.name.first)}<span>${esc(p.name.last)}</span></h1><p class="role">${esc(p.social.role)}</p><p class="specialties">Recommender Systems · Trust &amp; Safety</p><p class="domain">${esc(p.siteName)}</p></div>
<p class="photo-credit">${esc(p.hero.title)} · ${esc(p.hero.location)}<span>Photo by ${esc(name)}</span></p>
</main></body></html>`;

const mockup = `<!doctype html><html lang="ru"><head>${base}<title>Макет превью Telegram</title><style>
${fonts}*{box-sizing:border-box}body{margin:0;background:#101719;color:#e8edf0;font-family:Inter,Arial,sans-serif;line-height:1.5}
main{max-width:640px;margin:0 auto;padding:42px 24px 36px}header{margin-bottom:24px}.eyebrow{color:#9fa9aa;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 6px}h1{font-size:23px;font-weight:600;margin:0;letter-spacing:-.4px}.bubble{padding:16px;border:1px solid #344247;border-radius:14px;background:#1b292f;box-shadow:0 16px 50px #0002}
.url{display:block;color:#82bee5;font-size:15px;overflow-wrap:anywhere;text-decoration:none;margin:0 0 14px}.preview{padding-left:12px;border-left:3px solid #82bee5}.site{color:#82bee5;font-size:13px;font-weight:600;margin:0 0 5px}.title{font-size:16px;font-weight:600;line-height:1.45;margin:0 0 5px}.description{font-size:14px;line-height:1.55;margin:0 0 12px;color:#dae1e5}img{display:block;width:100%;height:auto;aspect-ratio:1200/630;border-radius:6px}.note{font-size:12px;color:#9aa7ab;margin:22px 0 0;max-width:530px}.links{display:flex;gap:24px;margin:18px 0 0;font-size:12px}.links a{color:#c9bda5;text-decoration:none;border-bottom:1px solid #696457}a:focus-visible{outline:2px solid #c9bda5;outline-offset:4px}
@media(max-width:440px){main{padding:28px 16px}.bubble{padding:12px}.preview{padding-left:10px}.title{font-size:14px}.description{font-size:13px}.url{font-size:13px}h1{font-size:20px}}
</style></head><body><main><header><p class="eyebrow">Превью ссылки · вариант 01</p><h1>Так может выглядеть в Telegram</h1></header>
<div class="bubble"><a class="url" href="/">${esc(p.siteUrl)}</a><div class="preview"><p class="site">${esc(p.siteName)}</p><p class="title">${esc(name)} — ${esc(p.social.role)}</p><p class="description">${esc(p.social.description)}</p><img src="/${esc(p.social.image)}" width="${p.social.width}" height="${p.social.height}" alt="${esc(p.social.imageAlt)}"></div></div>
<p class="note">Макет для согласования. Это не отправленное сообщение: размер, порядок элементов и оформление превью зависят от клиента Telegram.</p><nav class="links"><a href="cover.html">Обложка в полном размере</a><a href="/">Открыть сайт и фото</a></nav></main></body></html>`;

mkdirSync(`${root}dist/_preview`, { recursive: true });
writeFileSync(`${root}dist/_preview/cover.html`, cover);
writeFileSync(`${root}dist/_preview/index.html`, mockup);
console.log('Local review: /_preview/ — cover source: /_preview/cover.html');
