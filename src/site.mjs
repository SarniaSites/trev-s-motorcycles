// Makes every page, so the header, footer and SEO tags can never drift apart.
//   npm run build          uses data/content.json
//   npm run build:live     fetches the latest from Sanity first (use this one on Cloudflare Pages)
//   FORM_EMAIL=someone@example.com npm run build     switches the forms on and sends them to that address
import fs from 'node:fs';
import path from 'node:path';
import { arrow, SLOTS, textAt, liveUrl, WEDGE, wedge, CATEGORIES, photoUrl, esc } from './content.js';

export const S = {
  url: 'https://sarniasites.github.io/trev-s-motorcycles/', // change to https://trevs.co.uk/ when it goes live, then npm run build
  name: "Trev's", area: 'Guernsey', type: ['GasStation', 'Store'],
  tel: '+441481246463', telShow: '01481 246463', email: 'contact@trevs.co.uk', facebook: 'https://www.facebook.com/trevsmotorcycles',
  address: { streetAddress: 'Route du Passeur', addressLocality: 'Vale', addressRegion: 'Guernsey', postalCode: 'GY3 5JP', addressCountry: 'GG' },
  geo: { latitude: 49.497274, longitude: -2.520247 },
  maps: 'https://www.google.com/maps/dir/?api=1&destination=49.497274,-2.520247',
  mapEmbed: 'https://maps.google.com/maps?q=49.497274,-2.520247&z=16&output=embed',
  review: 'https://www.google.com/search?q=Trevs+Motors#lrd=0x480d72a96b5f7035:0xc22a94ce6cb0bc27,3',
  formEmail: process.env.FORM_EMAIL || '', // where the forms go. Left empty, a form asks people to ring instead
  fonts: ['assets/fonts/hubot-sans.woff2', 'assets/fonts/numbers.woff2'],
};
if (process.argv.includes('--fetch')) {
  const r = await fetch(liveUrl());
  if (!r.ok) throw new Error(`Sanity answered ${r.status}`);
  fs.writeFileSync('data/content.json', JSON.stringify((await r.json()).result, null, 1));
}
export const C = JSON.parse(fs.readFileSync('data/content.json', 'utf8'));
const V = Date.now().toString(36);

// ---- helpers every page gets ---------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '', tall = false } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    const tag = `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt ? ` style="view-transition-name:pic-${vt}"` : ''} ${eager ? `fetchpriority="high"${cls.includes('hero-photo') ? ' onload="this.classList.add(\'on\')"' : ''}` : 'loading="lazy"'} decoding="async">`;
    // full-screen photos have a portrait crop, so a phone gets a sharp one that fills the height
    return tall && fs.existsSync(`images/${name}-tall.webp`) ? `<picture><source media="(max-width: 767px)" srcset="${r}images/${name}-tall.webp">${tag}</picture>` : tag;
  };
  const lines = (...l) => l.map((t, i) => `<span class="ln"><span style="--i:${i}">${t}</span></span>`).join(' ');
  /** a piece of the page that Sanity fills in */
  const slot = (key, { tag = 'div', cls = '', attrs = '', ...opts } = {}) => `<${tag} class="${cls}" data-slot="${key}"${Object.entries(opts).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')} ${attrs}>${SLOTS[key](C, { r, build: true, ...opts })}</${tag}>`;
  /** a line of text that Sanity fills in */
  const text = (key, { tag = 'p', cls = '', attrs = '' } = {}) => `<${tag}${cls ? ` class="${cls}"` : ''} data-t="${key}" ${attrs}>${esc(textAt(C, key))}</${tag}>`;
  const go = (slug, label, cls = '') => `<a class="go ${cls}" href="${to(slug)}">${label} ${arrow()}</a>`;
  return { r, to, size, img, lines, slot, text, go, S, C, page: p };
};
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}
const { pages, extra } = await import('./pages.mjs');

// ---- header, footer, head ------------------------------------------------------------------------
const logo = fs.readFileSync('images/brand/logo.svg', 'utf8').replace(/^<svg[^>]*>/, '<svg viewBox="0 0 352 76" role="img" aria-label="Trev\'s">').replace('fill="#1841A9"', 'fill="currentColor"').trim();
const ICON = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12"/></svg>',
};
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const nav = pages.filter((p) => p.nav);
const here = (p, q) => (p === q ? ' aria-current="page"' : '');
const header = (c) => `<header class="site-header" data-header>${c.slot('notice', { cls: 'notice' })}
<div class="wrap bar"><a class="logo" href="${c.to('')}" aria-label="Trev's, home">${logo}</a>
<nav class="top-nav" aria-label="Main">${nav.map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('')}</nav>
<a class="head-icon head-fb" href="${S.facebook}" target="_blank" rel="noopener" aria-label="Trev's on Facebook">${ICON.fb}</a>
<a class="btn btn-blue head-call" href="tel:${S.tel}"><span>${S.telShow}</span></a>
<a class="head-icon head-phone" href="tel:${S.tel}" aria-label="Ring ${S.telShow}">${ICON.phone}</a>
<button class="menu-btn" type="button" data-menu-open aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10h22M3 18h22"/></svg><span class="sr">Menu</span></button></div></header>
<div class="menu" id="menu" data-menu><div class="menu-top"><a class="logo" href="${c.to('')}" aria-label="Trev's, home">${logo}</a><button class="menu-btn" type="button" data-menu-close><svg viewBox="0 0 28 28" aria-hidden="true"><path d="m6 6 16 16M22 6 6 22"/></svg><span class="sr">Close</span></button></div>
<nav aria-label="Menu"><a href="${c.to('')}"${c.page.slug === '' ? ' aria-current="page"' : ''}>Home</a>${nav.map((q) => `<a href="${c.to(q.slug)}"${here(c.page, q)}>${q.nav}</a>`).join('')}</nav>
<div class="menu-foot"><a href="tel:${S.tel}">${S.telShow}</a><a href="${S.facebook}" target="_blank" rel="noopener">Facebook</a></div></div>`;
const footer = (c) => `${c.page.noindex ? '' : `<div class="actionbar" data-actionbar><a class="ab-call" href="tel:${S.tel}">Ring us</a><a class="ab-dir" href="${S.maps}" target="_blank" rel="noopener">Directions</a></div>`}
<footer class="foot"><div class="wrap">
${c.page.slug === 'contact' || c.page.noindex ? '' : `<div class="foot-cta"><svg class="foot-wedge" viewBox="-2 -2 104 104" aria-hidden="true" data-draw><path pathLength="1" d="${WEDGE}"/></svg><h2>Route du Passeur,<br>Vale</h2>${c.slot('today', { tag: 'p', cls: 'foot-today' })}<div class="btns"><a class="btn btn-blue" href="tel:${S.tel}"><span>Ring ${S.telShow}</span></a><a class="btn btn-ghost" href="${S.maps}" target="_blank" rel="noopener"><span>Get directions</span></a></div></div>`}
<div class="foot-grid"><div><a class="logo" href="${c.to('')}" aria-label="Trev's, home">${logo}</a><p>Attended fuel, motorcycle gear and a corner shop in the Vale, Guernsey.</p></div>
<nav aria-label="Footer"><h3>Pages</h3>${nav.map((q) => `<a href="${c.to(q.slug)}">${q.nav}</a>`).join('')}</nav>
<div><h3>Opening hours</h3>${c.slot('hours', { tag: 'dl', cls: 'foot-hours' })}</div>
<div><h3>Get in touch</h3><a href="tel:${S.tel}">${S.telShow}</a><a href="mailto:${S.email}">${S.email}</a><a href="${S.facebook}" target="_blank" rel="noopener">Facebook</a><p>Route du Passeur, Vale<br>Guernsey GY3 5JP</p></div></div>
<div class="foot-end"><p>&copy; <span data-year>${new Date().getFullYear()}</span> Trev's</p>${credit}</div></div></footer>
<dialog class="sheet" data-sheet aria-labelledby="sheet-title"><button type="button" class="sheet-close" data-sheet-close aria-label="Close"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="m7 7 14 14M21 7 7 21"/></svg></button><div data-sheet-body></div></dialog>`;

const openHours = (C.settings?.hours || []).flatMap((h) => [[h.open, h.close], [h.openAgain, h.closeAgain]].filter(([a, b]) => a && b).map(([a, b]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: a, closes: b })));
const jsonld = (p) => {
  const id = S.url + '#business', out = [{ '@type': S.type, '@id': id, name: S.name, alternateName: "Trev's Motorcycles", url: S.url, image: S.url + 'images/og-image.jpg', logo: S.url + 'images/icon-512.png', telephone: S.tel, email: S.email, sameAs: [S.facebook], areaServed: S.area, foundingDate: '1980-12-13', address: { '@type': 'PostalAddress', ...S.address }, geo: { '@type': 'GeoCoordinates', ...S.geo }, openingHoursSpecification: openHours, paymentAccepted: 'Cash, credit card, debit card, Rubis loyalty card' }];
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug === 'gear') out.push({ '@type': 'ItemList', name: 'Motorcycle gear in stock', itemListElement: C.products.filter((x) => x.status !== 'sold').map((x, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: x.title, category: CATEGORIES[x.category], description: x.summary, image: photoUrl(x.photos?.[0], 1000), url: `${S.url}gear/?item=${x.slug}`, ...(typeof x.price === 'number' ? { offers: { '@type': 'Offer', price: x.price, priceCurrency: 'GBP', availability: 'https://schema.org/InStoreOnly', seller: { '@id': id } } } : {}) } })) });
  if (p.slug === 'contact') out.push({ '@type': 'FAQPage', mainEntity: C.faqs.map((q) => ({ '@type': 'Question', name: q.question, acceptedAnswer: { '@type': 'Answer', text: q.answer } })) });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: S.url }, { '@type': 'ListItem', position: 2, name: p.nav, item: S.url + p.slug + '/' }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out }).replace(/</g, '\\u003c');
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + 'images/og-image.jpg'; const [hw] = p.hero ? size(`images/${p.hero}.webp`) : [0], [hs] = p.hero ? size(`images/${p.hero}-sm.webp`) : [0];
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0C0C0E">
<script>document.documentElement.classList.add('js')</script>${p.slug === '404' ? `<script>(function(){var m=location.pathname.match(/^(.*?\\/studio)\\/./);if(m)location.replace(m[1]+'/?go='+encodeURIComponent(location.pathname+location.search+location.hash))})()</script>` : ''}${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="Trev's"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Trev's, motorcycle gear and fuel in the Vale, Guernsey"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.hero ? `${fs.existsSync(`images/${p.hero}-tall.webp`) ? `<link rel="preload" as="image" href="${c.r}images/${p.hero}-tall.webp" media="(max-width: 767px)" fetchpriority="high">` : ''}<link rel="preload" as="image" media="(min-width: 768px)" href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp ${hs}w, ${c.r}images/${p.hero}.webp ${hw}w" imagesizes="100vw" fetchpriority="high">` : ''}<link rel="preconnect" href="https://cdn.sanity.io">
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything ------------------------------------------------------------------------------
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-root="${c.r}"><head>${head(c)}</head>
<body class="page-${p.slug || 'home'}">${p.base ? '' : '<a class="skip" href="#main">Skip to content</a>'}${header(c)}<main id="main">${body}</main>${footer(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nDisallow: /studio/\nSitemap: ${S.url}sitemap.xml\n`);
// the old site's addresses, so links and Google results keep working on Cloudflare Pages
fs.writeFileSync('_redirects', '/products/ /gear/ 301\n/products /gear/ 301\n/services/ /fuel/ 301\n/services /fuel/ 301\n/contact-us/ /contact/ 301\n/contact-us /contact/ 301\n');
console.log(`${pages.length} pages + thanks + 404${S.formEmail ? '' : '. Forms are switched off (no FORM_EMAIL)'}`);
