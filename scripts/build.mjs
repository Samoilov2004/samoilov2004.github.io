import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { portfolio as p } from '../data/portfolio.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (name, cls = '') => {
  const brand = name.startsWith('brand:');
  const path = brand ? `brands/${name.slice(6)}` : `icons/${name}`;
  return readFileSync(`${root}assets/${path}.svg`, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '').replace(/<title>[\s\S]*?<\/title>/g, '').trim()
    .replace('<svg', `<svg aria-hidden="true" focusable="false" class="icon ${brand ? 'brand-icon' : ''} ${cls}"${brand ? ' fill="currentColor"' : ''}`);
};
const external = href => /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
const name = `${p.name.first} ${p.name.last}`;
const socialTitle = `${name} — ${p.social.role}`;
const brand = (href, volcano = false) => `<a class="brand" href="${href}" aria-label="${esc(p.siteName)} — home">${volcano ? '<img class="brand-mark" src="images/apple-touch-icon-avachinsky-v1.png" width="28" height="28" alt="">' : icon('code-xml')}<span>${esc(p.siteName)}</span></a>`;
const contact = (c, cls = '', prefix = '', iconOnly = false) => {
  if (c.addresses || c.links) {
    const kind = c.addresses ? 'emails' : 'profiles';
    const label = c.addresses ? 'Email addresses' : 'More profiles';
    const id = `${iconOnly ? 'footer' : 'hero'}-${kind}`;
    const options = c.addresses
      ? c.addresses.map(a => `<div class="email-row"><a class="email-option" href="mailto:${esc(a.address)}"><abbr class="email-audience" title="${esc(a.audience)}">${esc(a.shortAudience ?? a.audience)}</abbr><span class="email-address">${esc(a.address)}</span></a><button class="email-copy" type="button" data-email="${esc(a.address)}" aria-label="Copy ${esc(a.address)}" hidden>${icon('copy', 'copy-symbol')}${icon('check', 'copied-symbol')}</button></div>`).join('')
      : c.links.map(link => `<a class="profile-option" href="${esc(link.href)}"${external(link.href)} aria-label="${esc(link.label)} (opens in a new tab)" title="Opens in a new tab">${icon(link.icon, 'profile-mark')}<span>${esc(link.label)}</span></a>`).join('');
    return `<details class="contact-menu ${c.addresses ? 'contact-email' : 'contact-profiles'}${iconOnly ? ' footer-email' : ''}">
      <summary class="${cls}" aria-controls="${id}"${iconOnly || c.links ? ` aria-label="${label}"` : ''}${iconOnly ? ` title="${label}"` : ''}>${c.icon ? icon(c.icon) : ''}${iconOnly ? '' : `<span>${esc(c.label)}</span>${icon('nav-arrow-down', 'menu-caret')}`}</summary>
      <div class="contact-options ${c.addresses ? 'email-options' : 'profile-options'}" id="${id}" role="group" aria-label="${label}">${options}${c.addresses ? '<p class="email-copy-status" role="status" aria-live="polite" aria-atomic="true" hidden></p>' : ''}</div>
    </details>`;
  }
  return `<a class="${cls}" href="${/^https?:|^mailto:/.test(c.href) ? esc(c.href) : prefix + esc(c.href)}"${external(c.href)}${iconOnly ? ` aria-label="${esc(c.label)}" title="${esc(c.label)}"` : ''}>${icon(c.icon)}${iconOnly ? '' : `<span>${esc(c.label)}</span>`}</a>`;
};
const eyebrow = text => `<p class="eyebrow">${text}</p>`;
const heading = (label, title, id = '') => `<div class="section-heading">${eyebrow(label)}<h2${id ? ` id="${id}"` : ''}>${title}</h2></div>`;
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
const footer = (prefix = '') => `<footer class="site-footer shell" id="contact">
  ${brand(prefix ? '../index.html' : '#about')}
  <div class="footer-right"><nav aria-label="Contact links">${p.contacts.filter(c => c.footer !== false).map(c => contact(c, 'footer-link', prefix, true)).join('')}</nav><p>© ${new Date().getUTCFullYear()} ${esc(name)}</p></div>
</footer>`;

const experience = e => `<li class="timeline-item${e.current ? ' is-current' : ''}">
  <div class="timeline-period" aria-label="${esc(e.start)} to ${esc(e.end)}">
    <div class="timeline-boundary boundary-end"><span class="boundary-label">${e.current ? esc(e.end) : `<time datetime="${esc(e.endDate)}">${esc(e.end)}</time>`}</span><span class="timeline-dot" aria-hidden="true"></span></div>
    <div class="timeline-boundary boundary-start"><time class="boundary-label" datetime="${esc(e.startDate)}">${esc(e.start)}</time><span class="timeline-dot" aria-hidden="true"></span></div>
  </div>
  <article class="experience-card"><span class="company-icon${e.monogram ? ' company-monogram' : ''}" aria-hidden="true">${e.icon ? icon(e.icon) : esc(e.monogram)}</span>
    <p class="company">${esc(e.company)}</p><h3>${esc(e.role)}</h3><p class="team">${esc(e.team)}</p>${e.description ? `
    <p class="experience-description">${esc(e.description)}</p>` : ''}
  </article>
</li>`;
const education = e => `<article class="education-card">
  <div class="degree-heading"><h3>${esc(e.degree)}</h3><p class="education-date">${esc(e.dates)}</p></div>
  <ol class="institutions${e.institutions.length > 1 ? ' institution-journey' : ''}">${e.institutions.map(i => `<li class="institution"><span class="institution-mark"><img src="${esc(i.logo)}" alt="" aria-hidden="true" width="36" height="36"></span><div class="institution-copy"><div class="institution-heading"><h4>${esc(i.name)}</h4>${i.dates ? `<p class="institution-date">${esc(i.dates)}</p>` : ''}</div>${i.program ? `<p class="program">${esc(i.program)}</p>` : ''}</div></li>`).join('')}</ol>
</article>`;

const home = `${head(`${name} — ${p.role}`)}
<header class="site-header"><div class="header-inner shell">${brand('#about', true)}
  <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open navigation">${icon('menu', 'menu-open')}${icon('x', 'menu-close')}</button>
  <nav class="site-nav" id="main-nav" aria-label="Main navigation">${p.navigation.map(n => `<a href="#${n.id}">${n.label}</a>`).join('')}</nav>
</div></header>
<main class="shell" id="main">
  <section class="hero" id="about" aria-labelledby="hero-title">
    <div class="hero-copy">${eyebrow("Hello, I'm")}<h1 id="hero-title">${esc(name)}</h1>
      <p class="hero-role">${esc(p.role)}</p><p class="hero-description">${esc(p.introduction)}</p>
      <nav class="hero-links" aria-label="Profiles and contact">${p.contacts.map((c, i) => contact(c, `button ${i === 0 ? 'button-primary' : ''}`)).join('')}</nav>
    </div>
    <figure class="hero-figure">
      <a class="photo-trigger" href="${esc(p.hero.image)}" aria-label="View full photo of ${esc(p.hero.title)}">
        <img class="hero-photo" src="${esc(p.hero.image)}" width="${p.hero.width}" height="${p.hero.height}" alt="${esc(p.hero.alt)}" fetchpriority="high">
      </a>
      <figcaption class="photo-caption"><div><span class="photo-title">${esc(p.hero.title)}</span><span class="photo-location">${esc(p.hero.location)}</span></div><span class="photo-credit">${icon('image')}${esc(p.hero.credit)}</span></figcaption>
    </figure>
  </section>
  <section class="tools-section section-rule" aria-labelledby="tools-title">${heading('Core stack', 'Tools & Technologies', 'tools-title')}
    <div class="tool-groups">${p.toolGroups.map(group => `<div class="tool-group"><h3 id="tools-${esc(group.id)}">${esc(group.label)}</h3><ul class="tools-list" aria-labelledby="tools-${esc(group.id)}">${group.tools.map(t => `<li>${t.image ? `<img class="icon tool-image" src="${esc(t.image)}" width="20" height="20" alt="" aria-hidden="true">` : icon(t.icon)}<span>${esc(t.name)}</span></li>`).join('')}</ul></div>`).join('')}</div>
  </section>
  <div class="background-section section-rule">
    <section class="experience" id="experience" aria-labelledby="experience-title">${heading('Career', 'Experience', 'experience-title')}<ol class="timeline">${p.experience.map(experience).join('')}</ol></section>
    <section class="education divided-column" id="education" aria-labelledby="education-title">${heading('Academic background', 'Education', 'education-title')}<div class="education-list">${p.education.map(education).join('')}</div></section>
  </div>
</main>${footer()}
<dialog class="photo-dialog" id="photo-viewer" aria-labelledby="photo-viewer-title" aria-describedby="photo-viewer-credit">
  <form method="dialog" class="photo-close-form"><button class="photo-close" aria-label="Close photo" autofocus>${icon('x')}</button></form>
  <figure class="photo-viewer-figure">
    <img class="photo-viewer-image" src="${esc(p.hero.image)}" width="${p.hero.width}" height="${p.hero.height}" alt="${esc(p.hero.alt)}" loading="lazy">
    <figcaption class="photo-viewer-caption"><div><h2 id="photo-viewer-title">${esc(p.hero.title)}</h2><p>${esc(p.hero.location)}</p></div><p id="photo-viewer-credit">${icon('image')}Photo by ${esc(name)}</p></figcaption>
  </figure>
</dialog>
</body></html>`;

writeFileSync(`${root}index.html`, home);
// Root remains compatible with branch-based Pages. dist/ excludes source files.
rmSync(`${root}dist`, { recursive: true, force: true });
mkdirSync(`${root}dist`);
for (const path of ['index.html', 'favicon.ico', '.nojekyll', 'css', 'js', 'assets', 'images']) {
  cpSync(`${root}${path}`, `${root}dist/${path}`, { recursive: true });
}
console.log('Built personal portfolio. Static output: dist/');
