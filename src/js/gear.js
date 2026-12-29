// Bike gear page: filters, and the panel that opens for one item. Both have their own link, so they can be shared.
import { productSheet, CATEGORIES, photoUrl, esc } from '../content.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const grid = $('[data-grid]'), sheet = $('[data-sheet]'), root = document.documentElement.dataset.root || './';
let c = null, show = '', openSlug = '';
const link = (k, v) => { const u = new URL(location.href); v ? u.searchParams.set(k, v) : u.searchParams.delete(k); return u; };

function filter() {
  let n = 0;
  $$('[data-item]', grid).forEach((card) => { const on = !show || card.dataset.cat === show; card.hidden = !on; n += on; });
  $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === show)));
  const p = $('[data-count]'); if (p) p.textContent = `${n} ${n === 1 ? 'item' : 'items'}${show ? ` under ${CATEGORIES[show].toLowerCase()}. There’s more in the shop, so ask if you can’t see it.` : '. If there’s no price on something, ask in the shop or give us a ring.'}`;
}
function open(slug, push) {
  const p = c?.products.find((x) => x.slug === slug); if (!p || !sheet) return;
  openSlug = slug; $('[data-sheet-body]', sheet).innerHTML = productSheet(p, { r: root, phone: c.settings.phone });
  if (!sheet.open) { sheet.showModal(); document.documentElement.style.overflow = 'hidden'; } sheet.scrollTop = 0;
  if (push) history.pushState({ item: slug }, '', link('item', slug));
}
const shut = () => { if (sheet?.open) sheet.close(); };
if (grid) {
  const q = new URLSearchParams(location.search); show = CATEGORIES[q.get('show')] ? q.get('show') : ''; filter();
  document.addEventListener('click', (e) => {
    const f = e.target.closest('[data-filter]');
    if (f) { show = f.dataset.filter; filter(); history.replaceState(null, '', link('show', show)); f.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); return; }
    const card = e.target.closest('[data-item]');
    if (card && c && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); open(card.dataset.item, true); }
  });
  let first = q.get('item');
  addEventListener('content', (e) => { c = e.detail; filter(); if (first) { open(first); first = ''; } else if (sheet.open && openSlug) open(openSlug); });
  addEventListener('popstate', () => { const s = new URLSearchParams(location.search).get('item'); s ? open(s) : shut(); });
}
if (sheet) {
  sheet.addEventListener('close', () => { document.documentElement.style.overflow = ''; openSlug = ''; if (new URLSearchParams(location.search).has('item')) history.replaceState(null, '', link('item', '')); });
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet || e.target.closest('[data-sheet-close]')) return shut();
    const t = e.target.closest('[data-thumb]'), p = c?.products.find((x) => x.slug === openSlug);
    if (t && p) { const ph = p.photos[+t.dataset.thumb], cut = Math.abs(ph.w / ph.h - 1) < 0.16; $('[data-sheet-main]', sheet).innerHTML = `<img class="${cut ? 'is-cutout' : 'is-photo'}" src="${esc(photoUrl(ph, 1000))}" width="${ph.w}" height="${ph.h}" alt="${esc(ph.alt || p.title)}">`; $$('[data-thumb]', sheet).forEach((b) => b.setAttribute('aria-current', String(b === t))); }
    const s = e.target.closest('[data-share]');
    if (s) { const u = link('item', openSlug); u.searchParams.delete('show'); u.searchParams.delete('editor'); navigator.clipboard?.writeText(u.href).then(() => { s.textContent = 'Copied'; }).catch(() => { s.textContent = u.href; }); }
  });
}
