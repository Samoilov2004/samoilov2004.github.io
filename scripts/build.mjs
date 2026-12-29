import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { portfolio as p } from '../data/portfolio.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (name, cls = '') => {
  const brand = name.startsWith('brand:');
  const path = brand ? `brands/${name.slice(6)}` : `icons/${name}`;
  return readFileSync(`${root}assets/${path}.svg`, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '').replace(/<title>[\s\S]*?<\/title>/g, '').replace(/(<svg\s+)class="[^"]*"\s*/, '$1').trim()
    .replace('<svg', `<svg aria-hidden="true" focusable="false" class="icon ${brand ? 'brand-icon' : ''} ${cls}"${brand ? ' fill="currentColor"' : ''}`);
};
const external = href => /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
const name = `${p.name.first} ${p.name.last}`;
const socialTitle = `${name} — ${p.social.role}`;
const brand = label => `<a class="brand" href="#about" aria-label="${esc(label)}, back to top"><img class="brand-mark" src="images/apple-touch-icon-avachinsky-v1.png" width="28" height="28" alt=""><span>${esc(label)}</span></a>`;
const { github, telegram, email } = p.contacts;
const contactLink = (c, cls, iconOnly = false) => `<a class="${cls}" href="${esc(c.href)}"${external(c.href)}${iconOnly ? ` aria-label="${esc(c.label)}" title="${esc(c.label)}"` : ''}>${icon(c.icon)}${iconOnly ? '' : `<span>${esc(c.label)}</span>`}</a>`;
const emailMenu = (footer = false) => {
  const id = footer ? 'footer-emails' : 'hero-contact';
  const label = footer ? esc(email.label + ' addresses') : 'Contact';
  return `<details class="contact-menu contact-email${footer ? ' footer-email' : ''}">
    <summary class="${footer ? 'footer-link' : 'button'}" aria-controls="${id}"${footer ? ` aria-label="${label}" title="${label}"` : ''}>${icon(email.icon)}${footer ? '' : `<span>${label}</span>${icon('nav-arrow-down', 'menu-caret')}`}</summary>
    <div class="contact-options email-options" id="${id}" role="group" aria-label="${label}">
      ${footer ? '' : contactLink(telegram, 'telegram-option')}
      ${email.addresses.map(a => `<div class="email-row">
        <a class="email-option" href="mailto:${esc(a.address)}"><abbr class="email-audience" title="${esc(a.audience)}">${esc(a.shortAudience ?? a.audience)}</abbr><span class="email-address">${esc(a.address)}</span></a>
        <button class="email-copy" type="button" data-email="${esc(a.address)}" aria-label="Copy ${esc(a.address)}" hidden>${icon('copy', 'copy-symbol')}${icon('check', 'copied-symbol')}</button>
      </div>`).join('')}
      <p class="email-copy-status" role="status" aria-live="polite" aria-atomic="true" hidden></p>
    </div>
  </details>`;
};
const head = (title, prefix = '', description = p.introduction) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${esc(description)}"><meta name="theme-color" content="#151617">
<link rel="canonical" href="${esc(p.siteUrl)}">
<meta property="og:type" content="website"><meta property="og:url" content="${esc(p.siteUrl)}">
<meta property="og:site_name" content="${esc(p.siteName)}"><meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(socialTitle)}"><meta property="og:description" content="${esc(p.social.description)}">
<meta property="og:image" content="${esc(new URL(p.social.image, p.siteUrl).href)}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="${p.social.width}"><meta property="og:image:height" content="${p.social.height}">
<meta property="og:image:alt" content="${esc(p.social.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(socialTitle)}">
<meta name="twitter:description" content="${esc(p.social.description)}"><meta name="twitter:image" content="${esc(new URL(p.social.image, p.siteUrl).href)}">
<meta name="twitter:image:alt" content="${esc(p.social.imageAlt)}">
${p.noindex ? '<meta name="robots" content="noindex, nofollow">' : ''}
<title>${esc(title)}</title>
<link rel="icon" href="${prefix}favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" href="${prefix}images/favicon-avachinsky-v1-16.png" type="image/png" sizes="16x16">
<link rel="icon" href="${prefix}images/favicon-avachinsky-v1-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${prefix}images/apple-touch-icon-avachinsky-v1.png" sizes="180x180">
<link rel="preload" href="${prefix}assets/fonts/inter-regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="${prefix}css/site.css"><script src="${prefix}js/site.js" defer></script>
</head><body><a class="skip-link" href="#main">Skip to content</a>`;
const footer = `<footer class="site-footer" id="contact"><div class="footer-inner shell">
  ${brand(`© ${new Date().getUTCFullYear()} ${name}`)}
  <nav class="profiles" aria-label="More profiles">${p.profiles.map(link => `<a href="${esc(link.href)}"${external(link.href)}>${esc(link.label)}</a>`).join('')}</nav>
  <nav class="footer-right" aria-label="Contact links">${contactLink(github, 'footer-link', true)}${contactLink(telegram, 'footer-link', true)}${emailMenu(true)}</nav>
</div></footer>`;

const experience = e => `<li class="job">
  <a class="company-icon" href="${esc(e.url)}"${external(e.url)} aria-label="${esc(e.company)} homepage"><img src="${esc(e.logo)}" alt="" width="32" height="32"></a>
  <div class="item-heading">
    <h3>${esc(e.team)}</h3>
    <p class="period"><time datetime="${esc(e.startDate)}">${esc(e.start)}</time> – ${e.current ? esc(e.end) : `<time datetime="${esc(e.endDate)}">${esc(e.end)}</time>`}</p>
  </div>
  <p class="job-meta">${esc(e.company)} <span aria-hidden="true">·</span> ${esc(e.role)}</p>
  ${e.description ? `<p class="experience-description">${esc(e.description)}</p>` : ''}
</li>`;
const education = e => e.institutions.toReversed().map(i => `<li class="institution">
  <img src="${esc(i.logo)}" alt="" width="40" height="40">
  <div class="item-heading">
    <h3>${esc(i.name)}</h3>
    <p class="period">${esc(i.dates ?? e.dates)}</p>
  </div>
  <p class="program">${esc(i.degreeLabel ?? e.degree)} <span aria-hidden="true">·</span> ${esc(i.program)}</p>
</li>`).join('');

const home = `${head(`${name} — ${p.role}`)}
<header class="site-header"><div class="header-inner shell">${brand(p.siteName)}
  <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">${icon('menu', 'menu-open')}${icon('x', 'menu-close')}</button>
  <nav class="site-nav" id="main-nav" aria-label="Main navigation">${p.navigation.map(n => `<a href="#${n.id}">${n.label}</a>`).join('')}</nav>
</div></header>
<main class="shell" id="main">
  <section class="hero" id="about" aria-labelledby="hero-title">
    <div class="hero-copy"><h1 id="hero-title">${esc(name)}</h1>
      <p class="hero-role">${esc(p.role)}</p><p class="hero-description">${esc(p.introduction)}</p>
      <nav class="hero-links" aria-label="Profiles and contact">${contactLink(github, 'button button-primary')}${emailMenu()}</nav>
    </div>
    <figure class="hero-figure">
      <a class="photo-trigger" href="${esc(p.hero.image)}" aria-label="View full photo of ${esc(p.hero.title)}">
        <img class="hero-photo" src="${esc(p.hero.image)}" width="${p.hero.width}" height="${p.hero.height}" alt="${esc(p.hero.alt)}" fetchpriority="high">
      </a>
      <figcaption class="photo-caption"><span>${esc(p.hero.title)}, ${esc(p.hero.location)}</span><span class="photo-credit">${esc(p.hero.credit)}</span></figcaption>
    </figure>
  </section>
  <div class="background-section section-rule">
    <section class="experience" id="experience" aria-labelledby="experience-title"><h2 id="experience-title">Experience</h2><ol class="jobs">${p.experience.map(experience).join('')}</ol></section>
    <section class="education" id="education" aria-labelledby="education-title"><h2 id="education-title">Education</h2><ol class="education-list">${p.education.map(education).join('')}</ol></section>
  </div>
  <section class="tools-section section-rule" aria-labelledby="tools-title"><h2 id="tools-title">Tools <span>&amp;</span> technologies</h2>
    <div class="tool-groups">${p.toolGroups.map(group => `<div class="tool-group"><h3 id="tools-${esc(group.id)}">${esc(group.label)}</h3><ul class="tools-list" aria-labelledby="tools-${esc(group.id)}">${group.tools.map(t => `<li data-tool="${esc(t.name)}">${t.image ? `<img class="icon tool-image" src="${esc(t.image)}" width="18" height="18" alt="" aria-hidden="true">` : icon(t.icon)}<span>${esc(t.name)}</span></li>`).join('')}</ul></div>`).join('')}</div>
  </section>
</main>${footer}
<dialog class="photo-dialog" id="photo-viewer" aria-labelledby="photo-viewer-title" aria-describedby="photo-viewer-credit">
  <form method="dialog" class="photo-close-form"><button class="photo-close" aria-label="Close photo" autofocus>${icon('x')}</button></form>
  <figure class="photo-viewer-figure">
    <img class="photo-viewer-image" src="${esc(p.hero.image)}" width="${p.hero.width}" height="${p.hero.height}" alt="${esc(p.hero.alt)}" loading="lazy">
    <figcaption class="photo-viewer-caption"><div><h2 id="photo-viewer-title">${esc(p.hero.title)}</h2><p>${esc(p.hero.location)}</p></div><p id="photo-viewer-credit">Photo by ${esc(name)}</p></figcaption>
  </figure>
</dialog>
</body></html>`;

writeFileSync(`${root}index.html`, home.replace(/^[ \t]+$/gm, ''));
// Root remains compatible with branch-based Pages. dist/ excludes source files.
rmSync(`${root}dist`, { recursive: true, force: true });
mkdirSync(`${root}dist`);
for (const path of ['index.html', 'favicon.ico', '.nojekyll', 'css', 'js', 'assets', 'images']) {
  cpSync(`${root}${path}`, `${root}dist/${path}`, { recursive: true });
}
console.log('Built personal portfolio. Static output: dist/');
