// Everything Trev can edit in Sanity, and how each piece is drawn.
// Used three times: by the build (so the HTML is complete for Google), by cms.js (fetches the latest on every visit),
// and by the visual editor (redraws as he types). Change how something looks here and all three follow.

export const SANITY = { projectId: '1rp1zhdp', dataset: 'production', apiVersion: '2025-02-19' };

const PHOTO = `{_key, alt, hotspot, "url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height}`;
export const QUERY = `{
  "settings": *[_id == "siteSettings"][0]{_id, _type, notice, noticeUntil, hours[]{_key, label, days, open, close, openAgain, closeAgain}, hoursNote, phone, email, directions, parking},
  "changes": *[_type == "hoursChange" && defined(date)] | order(date desc)[0...40]{_id, _type, date, closed, open, close, openAgain, closeAgain, note},
  "home": *[_id == "homePage"][0]{_id, _type, intro, gear, fuel, shop, orders, about},
  "gear": *[_id == "gearPage"][0]{_id, _type, intro, sizes, newRiders},
  "fuel": *[_id == "fuelPage"][0]{_id, _type, intro, service, payment, cans},
  "shop": *[_id == "shopPage"][0]{_id, _type, intro, veg, fire},
  "orders": *[_id == "ordersPage"][0]{_id, _type, intro, suppliers[]{_key, name, text}, parts},
  "about": *[_id == "aboutPage"][0]{_id, _type, intro, story, album},
  "products": *[_type == "product" && defined(slug.current) && defined(title)] | order(coalesce(order, 999) asc, title asc){_id, _type, title, "slug": slug.current, category, price, wasPrice, offer, summary, sizes, status, featured, "photos": photos[defined(asset)]${PHOTO}},
  "items": *[_type == "shopItem" && defined(title)] | order(coalesce(order, 999) asc, title asc){_id, _type, title, group, text, price, "photo": photo${PHOTO}},
  "fuels": *[_type == "fuel" && defined(title)] | order(coalesce(order, 999) asc){_id, _type, title, price, text},
  "reviews": *[_type == "review" && defined(quote)] | order(coalesce(order, 999) asc){_id, _type, name, quote, featured},
  "faqs": *[_type == "faq" && defined(question)] | order(coalesce(order, 999) asc){_id, _type, question, answer}
}`;
export const liveUrl = () => `https://${SANITY.projectId}.apicdn.sanity.io/v${SANITY.apiVersion}/data/query/${SANITY.dataset}?perspective=published&query=${encodeURIComponent(QUERY)}`;

export const CATEGORIES = { helmets: 'Helmets', jackets: 'Jackets', gloves: 'Gloves', trousers: 'Trousers and jeans', boots: 'Boots', cleaning: 'Cleaning and lubes', covers: 'Bike covers', garage: 'Garage and tools' };
// "What are you filling?" on the fuel page: [key, button, which fuels]
export const DRIVES = [['bike', 'Motorbike', ['f-unleaded']], ['car', 'Petrol car', ['f-unleaded']], ['classic', 'Classic car', ['f-unleaded']], ['diesel', 'Diesel car or van', ['f-diesel', 'f-rd100']], ['boat', 'Diesel boat', ['f-marine']], ['plant', 'Tractor or digger', ['f-marine']]];
export const TOP_TO_TOE = ['helmets', 'jackets', 'gloves', 'trousers', 'boots'];

// ---- helpers -----------------------------------------------------------------------------------
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '’' }[c]));
export const money = (n) => (typeof n === 'number' ? '£' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) : '');
// In the visual editor this returns the "click to edit" attribute. Everywhere else it returns nothing.
const edit = (doc, path) => (globalThis.__edit && doc?._id ? ` data-sanity="${esc(globalThis.__edit(doc, path))}"` : '');
export const WEDGE = 'M35 0 100 2.5 50 100 0 98Z'; // the apostrophe from the TREV'S sign, on a 100 x 100 grid
export const wedge = (cls = '') => `<svg class="wedge ${cls}" viewBox="0 0 100 100" aria-hidden="true"><path d="${WEDGE}"/></svg>`;
export const arrow = (back) => `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="${back ? 'M20 12H5m7-7-7 7 7 7' : 'M4 12h15m-7-7 7 7-7 7'}"/></svg>`;
export const tick = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const plus = '<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const quoteMark = `<svg class="quote-mark" viewBox="0 0 200 100" aria-hidden="true"><path d="${WEDGE}"/><path transform="translate(92)" d="${WEDGE}"/></svg>`;

/** Sanity image address at a given size. Crops round the hotspot when a height is given. */
export function photoUrl(p, w, h) {
  if (!p?.url) return '';
  const q = new URLSearchParams({ w: String(w), auto: 'format', q: '78' });
  if (h) { q.set('h', String(h)); q.set('fit', 'crop'); if (p.hotspot) { q.set('crop', 'focalpoint'); q.set('fp-x', p.hotspot.x.toFixed(3)); q.set('fp-y', p.hotspot.y.toFixed(3)); } }
  else q.set('fit', 'max');
  return `${p.url}?${q}`;
}
// A photo taken in the shop fills its frame. A cut-out on white (square) sits inside it.
const isCutout = (p) => !p?.w || !p?.h || Math.abs(p.w / p.h - 1) < 0.16;
const photoImg = (p, title, { w = 640, cls = '', eager = false, sizes = '(min-width: 1024px) 320px, 70vw' } = {}) => `<img class="${isCutout(p) ? 'is-cutout' : 'is-photo'} ${cls}" src="${esc(photoUrl(p, w))}" srcset="${esc(photoUrl(p, Math.round(w / 2)))} ${Math.round(w / 2)}w, ${esc(photoUrl(p, w))} ${w}w, ${esc(photoUrl(p, w * 2))} ${w * 2}w" sizes="${sizes}" width="${p.w || w}" height="${p.h || w}" alt="${esc(p.alt || title)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`;

// ---- opening hours -----------------------------------------------------------------------------
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
/** "08:00" to "8am", "14:30" to "2.30pm" */
export function clock(t) {
  const m = /^(\d{1,2})[:.](\d{2})/.exec(String(t || '').trim());
  if (!m) return t || '';
  const h = +m[1];
  return h === 12 && m[2] === '00' ? '12 noon' : `${h % 12 || 12}${m[2] === '00' ? '' : '.' + m[2]}${h < 12 ? 'am' : 'pm'}`;
}
export function times(x) {
  if (!x || x.closed || !x.open) return ['Closed'];
  const out = [`${clock(x.open)} to ${clock(x.close)}`];
  if (x.openAgain) out.push(`${clock(x.openAgain)} to ${clock(x.closeAgain)}`);
  return out;
}
/** The date in Guernsey, whatever clock the visitor's phone is on */
export function guernseyNow(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d).map((x) => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, day: p.weekday };
}
const niceDate = (iso) => { const d = new Date(iso + 'T12:00:00Z'); return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${d.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })}`; };
export const comingChanges = (c, now = guernseyNow()) => (c.changes || []).filter((x) => x.date >= now.iso).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8);
export function hoursOn(c, now) { return (c.changes || []).find((x) => x.date === now.iso) || (c.settings?.hours || []).find((h) => h.days?.includes(now.day)); }

// ---- product cards -----------------------------------------------------------------------------
const priceHTML = (p) => typeof p.price === 'number'
  ? `<span class="price">${money(p.price)}</span>${p.wasPrice > p.price ? ` <s class="was">${money(p.wasPrice)}</s>` : ''}`
  : '<span class="ask">Ask in the shop</span>';
export function productCard(p, { r = './', eager = false } = {}) {
  const ph = p.photos?.[0];
  return `<a class="card" href="${r}gear/?item=${encodeURIComponent(p.slug)}" data-item="${esc(p.slug)}" data-cat="${esc(p.category)}">
<span class="card-photo"${edit(p, 'photos')}>${ph ? photoImg(ph, p.title, { eager }) : wedge('card-blank')}${p.status === 'sold' ? '<span class="tag tag-dark">Sold out</span>' : p.status === 'order' ? '<span class="tag tag-dark">To order</span>' : p.wasPrice > p.price ? '<span class="tag">Offer</span>' : ''}</span>
<span class="card-body"><span class="card-title">${esc(p.title).replace(/\S+-\d\S*/g, '<span class="nb">$&</span>')}</span>${p.offer ? `<span class="card-offer">${esc(p.offer)}</span>` : ''}
<span class="card-foot"><span class="card-price"${edit(p, 'price')}>${priceHTML(p)}</span><span class="card-go">${arrow()}</span></span></span></a>`;
}
/** The panel that opens when you tap an item */
export function productSheet(p, { r = '../', phone = '' } = {}) {
  const ph = p.photos || [], label = p.status === 'sold' ? 'Sold out' : p.status === 'order' ? 'We can order it' : 'In stock';
  return `<div class="sheet-photos">${ph.length ? `<div class="sheet-main" data-sheet-main>${photoImg(ph[0], p.title, { w: 900, eager: true, sizes: '(min-width: 900px) 520px, 100vw' })}</div>
${ph.length > 1 ? `<div class="sheet-thumbs">${ph.map((x, i) => `<button type="button" data-thumb="${i}" aria-label="Photo ${i + 1}" ${i ? '' : 'aria-current="true"'}><img src="${esc(photoUrl(x, 160, 160))}" width="80" height="80" alt=""></button>`).join('')}</div>` : ''}` : `<div class="sheet-main">${wedge('card-blank')}</div>`}</div>
<div class="sheet-text"><p class="sheet-cat">${esc(CATEGORIES[p.category] || '')}</p><h2 id="sheet-title">${esc(p.title)}</h2>
<p class="sheet-price">${priceHTML(p)}</p>${p.offer ? `<p class="sheet-offer">${esc(p.offer)}</p>` : ''}
${p.summary ? `<p class="sheet-summary">${esc(p.summary)}</p>` : ''}
${p.sizes?.length ? `<p class="sheet-sizes"><b>${p.category === 'garage' ? 'Comes in' : 'Sizes in stock'}</b> ${p.sizes.map((s) => `<span>${esc(s)}</span>`).join('')}</p>` : ''}
<p class="sheet-stock" data-status="${esc(p.status || 'in')}">${tick}${label}</p>
<div class="sheet-actions"><a class="btn btn-amber" href="${r}contact/?about=${encodeURIComponent(p.title)}#message"><span>Ask about this</span></a><a class="btn btn-line" href="tel:${esc(String(phone).replace(/\s/g, ''))}"><span>Ring ${esc(phone)}</span></a></div>
<button type="button" class="sheet-share" data-share>Copy a link to this</button></div>`;
}

// ---- the pieces of the page Sanity fills in ------------------------------------------------------
// Each one: (content, options from the element's data attributes) => HTML
export const SLOTS = {
  notice: (c) => { const s = c.settings || {}; return s.notice && !(s.noticeUntil && s.noticeUntil < guernseyNow().iso) ? `<p>${wedge()}<span>${esc(s.notice)}</span></p>` : ''; },
  today: (c, o) => {
    if (o.build) return 'Open seven days a week';
    const now = guernseyNow(), h = hoursOn(c, now); if (!h) return 'Open seven days a week';
    const t = times(h); return t[0] === 'Closed' ? `Closed today${h.note ? `, ${esc(h.note)}` : ''}` : `Open today ${t.join(' and ')}`;
  },
  hours: (c, o) => {
    const now = o.build ? {} : guernseyNow(), ch = now.iso && (c.changes || []).find((x) => x.date === now.iso);
    return (c.settings?.hours || []).map((h, i) => {
      const today = h.days?.includes(now.day);
      return `<div class="hours-row${today ? ' is-today' : ''}"${edit(c.settings, `hours[_key=="${h._key}"]`)}><dt>${esc(h.label)}</dt><dd>${times(h).map((t) => `<span${today && ch ? ' class="is-off"' : ''}>${esc(t)}</span>`).join(' ')}</dd></div>`;
    }).join('');
  },
  changes: (c, o) => {
    const list = o.build ? [] : comingChanges(c);
    return list.length ? `<div class="changes"><h3>Different hours coming up</h3><ul>${list.map((x) => `<li${edit(x, 'date')}><b>${niceDate(x.date)}</b> <span>${times(x).map(esc).join(' and ')}</span>${x.note ? ` <em>${esc(x.note)}</em>` : ''}</li>`).join('')}</ul></div>` : '';
  },
  featured: (c, o) => { const f = c.products.filter((p) => p.featured && p.status !== 'sold'); return (f.length ? f : c.products).slice(0, 10).map((p, i) => productCard(p, { r: o.r, eager: i < 2 })).join(''); },
  grid: (c, o) => c.products.map((p, i) => productCard(p, { r: o.r, eager: i < 4 })).join(''),
  filters: (c) => `<button type="button" data-filter="" aria-pressed="true">Everything</button>${Object.entries(CATEGORIES).filter(([k]) => c.products.some((p) => p.category === k)).map(([k, v]) => `<button type="button" data-filter="${k}" aria-pressed="false">${v}</button>`).join('')}`,
  toe: (c, o) => {
    const rows = TOP_TO_TOE.map((k) => ({ k, list: c.products.filter((p) => p.category === k && p.photos?.length && p.status !== 'sold') })).filter((x) => x.list.length);
    return `<ul class="toe-list">${rows.map(({ k, list }, i) => `<li><button type="button" data-toe="${k}" aria-pressed="${!i}"><span>${CATEGORIES[k].replace(' and jeans', '')}</span></button></li>`).join('')}</ul>
<div class="toe-stage">${rows.map(({ k, list }, i) => { const p = list.find((x) => !x.featured) || list[0]; return `<a class="toe-panel${i ? '' : ' is-on'}" data-toe-panel="${k}" href="${o.r}gear/?show=${k}" ${i ? 'tabindex="-1" aria-hidden="true"' : ''}><span class="toe-photo">${photoImg(p.photos[0], p.title, { w: 760, sizes: '(min-width: 1024px) 560px, 90vw' })}</span><span class="toe-cap"><b>${esc(p.title)}</b><span class="go">All ${CATEGORIES[k].toLowerCase()} ${arrow()}</span></span></a>`; }).join('')}</div>`;
  },
  // look "board" is the strip of four on the home page, "tanks" the cards that fill up on the fuel page
  fuels: (c, o) => c.fuels.map((f) => {
    const price = typeof f.price === 'number' ? `<span class="fuel-price">${f.price.toFixed(1)}<small>p a litre</small></span>` : '';
    const words = `<span class="fuel-name">${esc(f.title)}</span>${f.text ? `<span class="fuel-text">${esc(f.text)}</span>` : ''}${price}`;
    if (o.look !== 'tanks') return `<li class="fuel"${edit(f, 'price')}>${words}</li>`;
    const goes = DRIVES.filter((d) => d[2].includes(f._id)).map((d) => d[1]);
    return `<li class="tank" data-tank="${esc(f._id)}"${edit(f, 'price')}><span class="tank-fill" aria-hidden="true"></span><div class="tank-in">${words}${goes.length ? `<span class="tank-for">${goes.map((g) => `<i>${g}</i>`).join('')}</span>` : ''}</div></li>`;
  }).join(''),
  service: (c) => (c.fuel?.service || []).map((t, i) => `<li><span class="step-n">${i + 1}</span><p>${esc(t)}</p></li>`).join(''),
  items: (c, o) => c.items.filter((x) => x.group === o.group).map((x) => `<li class="good">${x.photo?.url ? `<span class="good-photo"${edit(x, 'photo')}><img src="${esc(photoUrl(x.photo, 320))}" width="160" height="160" alt="" loading="lazy" decoding="async"></span>` : `<span class="good-photo">${wedge('card-blank')}</span>`}<span><b>${esc(x.title)}</b>${x.text ? `<span class="good-text">${esc(x.text)}</span>` : ''}${x.price ? `<span class="good-price">${esc(x.price)}</span>` : ''}</span></li>`).join(''),
  // one product's photo and price, picked by its web address
  product: (c, o) => { const p = c.products.find((x) => x.slug === o.slug); return p ? productCard(p, { r: o.r }) : ''; },
  suppliers: (c) => (c.orders?.suppliers || []).map((s) => `<li><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join(''),
  story: (c) => (c.about?.story || []).map((t) => `<p>${esc(t)}</p>`).join(''),
  faqs: (c) => c.faqs.map((q) => `<details class="faq"><summary>${esc(q.question)}${plus}</summary><p>${esc(q.answer)}</p></details>`).join(''),
  reviews: (c, o) => {
    if (!c.reviews.length) return '';
    const big = c.reviews.find((x) => x.featured) || c.reviews[0], rest = c.reviews.filter((x) => x !== big).slice(0, 4);
    const card = (x, cls) => `<figure class="review ${cls}">${quoteMark}<blockquote>${esc(x.quote)}</blockquote>${x.name ? `<figcaption><i aria-hidden="true">${esc(x.name.trim()[0])}</i>${esc(x.name)}</figcaption>` : ''}</figure>`;
    return card(big, 'review-big') + rest.map((x, i) => card(x, ['', 'review-ink', '', ''][i])).join('');
  },
};
/** Plain text, by "page.field" */
export const textAt = (c, key) => String(key.split('.').reduce((o, k) => o?.[k], c) ?? '').replace(/'/g, '’');
