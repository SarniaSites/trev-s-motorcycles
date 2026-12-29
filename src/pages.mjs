// The layout of each page. Words marked c.text(...) and lists marked c.slot(...) come from Sanity.
import { wedge, WEDGE, arrow, DRIVES } from './content.js';

const outline = (cls) => `<svg class="outline ${cls}" viewBox="-2 -2 104 104" aria-hidden="true" data-draw><path pathLength="1" d="${WEDGE}"/></svg>`;
const label = (t) => `<p class="label">${wedge()}${t}</p>`;
const hero = (c, { photo, alt, title, key, vt, cls = '', sub }) => `<section class="hero hero-inner ${cls}">${c.img(photo, alt, { sizes: '100vw', cls: `hero-photo${vt ? '' : ' settle'}`, eager: true, vt, tall: true })}
<div class="wrap hero-text"><h1 data-lines>${c.lines(...title)}</h1>${sub || c.text(key, { cls: 'hero-sub' })}</div></section>`;
/** A full-width photo with words on it */
const band = (c, { photo, alt, vt, cls = '' }, words) => `<section class="band ${cls}">${c.img(photo, alt, { sizes: '100vw', cls: 'band-photo', vt, tall: true })}<div class="wrap band-text">${words}</div></section>`;
const railNav = (n, more = '') => `<div class="rail-nav"><button type="button" data-rail-prev="${n}" aria-label="Back">${arrow(true)}</button><button type="button" data-rail-next="${n}" aria-label="More">${arrow()}</button>${more}</div>`;
const field = (id, label, input) => `<div class="field"><label for="${id}">${label}</label>${input}<span class="err">${{ name: 'Please add your name', message: 'Tell us what you need', email: 'Please check your email address', phone: 'That number looks too short' }[id] || ''}</span></div>`;
const form = (c, { subject, options, button = 'Send message', bike = false }) => `<form class="form" ${c.S.formEmail ? `action="https://formsubmit.co/${c.S.formEmail}" method="POST"` : `data-off="This form isn’t switched on yet. Please ring ${c.S.telShow} for now."`} data-form>
<input type="hidden" name="_subject" value="${subject}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_next" value="${c.S.url}thanks.html"><input type="text" name="_honey" class="honey" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="form-row">${field('name', 'Name', '<input id="name" name="name" autocomplete="name" required>')}${field('phone', 'Phone', '<input id="phone" name="phone" type="tel" autocomplete="tel">')}</div>
${field('email', 'Email', '<input id="email" name="email" type="email" autocomplete="email" required>')}
${field('service', 'What’s it about?', `<select id="service" name="service">${options.map((o) => `<option>${o}</option>`).join('')}</select>`)}
${bike ? field('bike', 'Your bike, if it matters', '<input id="bike" name="bike" placeholder="Make, model and year">') : ''}
${field('message', bike ? 'What are you after?' : 'Message', `<textarea id="message-text" name="message" rows="5" required data-about></textarea>`).replace('for="message"', 'for="message-text"')}
<button class="btn btn-ink" type="submit" data-submit><span>${button}</span></button></form>`;
const visit = (c) => `<section class="visit sec" id="visit"><div class="wrap visit-grid"><div>${label('Find us')}<h2 data-rise>Route du Passeur, Vale</h2>
${c.slot('hours', { tag: 'dl', cls: 'hours' })}${c.slot('changes')}${c.text('settings.hoursNote', { cls: 'note' })}
<div class="btns"><a class="btn btn-ink" href="${c.S.maps}" target="_blank" rel="noopener"><span>Get directions</span>${arrow()}</a>${c.page.slug === 'contact' ? `<a class="btn btn-line" href="tel:${c.S.tel}"><span>Ring ${c.S.telShow}</span></a>` : `<a class="btn btn-line" href="${c.to('contact')}"><span>Contact us</span></a>`}</div></div>
<div class="map" data-map="${c.S.mapEmbed}" data-map-title="Map showing Trev's on Route du Passeur, Vale, Guernsey"></div>
<div class="getting"><div><h3>Getting here</h3>${c.text('settings.directions')}</div><div><h3>Parking</h3>${c.text('settings.parking')}</div></div></div></section>`;
const reviews = (c) => `<section class="sec paper"><div class="wrap sec-head"><h2 data-rise>What customers say</h2><a class="go" href="${c.S.review}" target="_blank" rel="noopener">Leave a review ${arrow()}</a></div>${c.slot('reviews', { cls: 'reviews' })}</section>`;

// ---- home ------------------------------------------------------------------------------------------
const tile = (c, { slug, title, key, photo, alt, vt, cls }) => `<a class="tile ${cls}" href="${c.to(slug)}" data-rise>${c.img(photo, alt, { sizes: '(min-width: 1024px) 50vw, 100vw', vt })}<span class="tile-text"><b>${title}</b>${c.text(key, { tag: 'span', cls: 'tile-sub' })}</span><span class="tile-go">${arrow()}</span></a>`;
const home = (c) => `<section class="hero hero-home">${c.img('stock/ride', 'Motorcyclist riding along an open road at dusk with the headlight on', { sizes: '(min-width: 1024px) 126vw, 100vw', cls: 'hero-photo settle', eager: true, tall: true })}
<div class="wrap hero-text"><h1 data-lines>${c.lines('Fuel and', 'motorcycle gear')}</h1><p class="hero-place">${wedge()}Vale, Guernsey</p>${c.text('home.intro', { cls: 'hero-sub' })}
<div class="btns"><a class="btn btn-amber" href="${c.to('fuel')}"><span>See our fuel</span>${arrow()}</a><a class="btn btn-ghost" href="${c.to('gear')}"><span>See the bike gear</span></a></div></div></section>

<section class="sec sec-stock"><div class="wrap sec-head"><h2 data-rise>On offer and in the shop</h2>${railNav('stock', `<a class="btn btn-ink btn-small" href="${c.to('gear')}"><span>All bike gear</span></a>`)}</div>
${c.slot('featured', { cls: 'rail rail-stock', attrs: 'data-rail="stock"' })}<div class="wrap only-phone"><a class="btn btn-ink btn-wide" href="${c.to('gear')}"><span>All bike gear</span>${arrow()}</a></div></section>

<section class="sec sec-tiles"><div class="wrap"><h2 data-rise>What we do</h2><div class="tiles" data-stagger>
${tile(c, { slug: 'fuel', title: 'Fuel', key: 'fuel.intro', photo: 'stock/nozzle', alt: 'Gloved hands holding a fuel nozzle', vt: 'fuel', cls: 'tile-big' })}
${tile(c, { slug: 'gear', title: 'Bike gear', key: 'gear.intro', photo: 'stock/visor', alt: 'Rider in a black helmet with an amber visor', vt: 'gear', cls: 'tile-wide' })}
${tile(c, { slug: 'coal-and-groceries', title: 'Coal and groceries', key: 'shop.intro', photo: 'shop/veg-board', alt: 'Local veg stand and blackboard outside Trev’s', cls: 'tile-small' })}
${tile(c, { slug: 'special-orders', title: 'Special orders', key: 'orders.intro', photo: 'stock/ducati', alt: 'Red sports bike parked at night with its lights on', vt: 'orders', cls: 'tile-small' })}</div></div></section>

<section class="fuelband">${c.img('stock/filling', 'A hand filling up a dark car at the pump', { sizes: '100vw', cls: 'fuelband-photo', tall: true })}<div class="wrap fuelband-in"><div class="fuelband-text">${label('Attended fuel')}<h2 data-rise>We’ll fill it up for you</h2>${c.text('home.fuel')}
<div class="btns"><a class="btn btn-amber" href="${c.to('fuel')}"><span>Find your fuel</span>${arrow()}</a></div></div>${c.slot('fuels', { tag: 'ul', cls: 'board', look: 'board', attrs: 'data-fill' })}</div></section>

<section class="sec toe"><div class="wrap"><div class="toe-head"><h2 data-rise>Kitted out from top to toe</h2>${c.text('home.gear')}</div>${c.slot('toe', { cls: 'toe-grid' })}</div></section>

${band(c, { photo: 'stock/stove', alt: 'Log burner alight in a stone fireplace with logs stacked beside it', vt: 'shop', cls: 'band-stove' }, `<h2 data-rise>Coal, logs and the papers</h2>${c.text('home.shop')}<div class="btns"><a class="btn btn-white" href="${c.to('coal-and-groceries')}"><span>Coal and groceries</span>${arrow()}</a></div>`)}

<section class="sec"><div class="wrap half half-flip"><div class="half-photo" data-wipe>${c.img('shop/simpson-boxes', 'Simpson helmet boxes stacked to the ceiling in the shop', { sizes: '(min-width: 1024px) 44vw, 100vw' })}</div>
<div class="half-text">${label('Special orders')}<h2 data-rise>We can order it in</h2>${c.text('home.orders')}${c.slot('suppliers', { tag: 'ul', cls: 'suppliers' })}${c.go('special-orders', 'Ask for something')}</div></div></section>

${reviews(c)}

<section class="sec"><div class="wrap half"><div class="about-photos"><div class="half-photo" data-wipe="left">${c.img('shop/trev-waving', 'Trev waving from the window of a pale blue classic car on the forecourt', { sizes: '(min-width: 1024px) 44vw, 100vw', vt: 'about' })}</div><figure class="album">${c.img('shop/album', 'Old colour photo of a young man in a red jacket on a BMW motorcycle', { sizes: '240px' })}</figure></div>
<div class="half-text">${label('About Trev’s')}<h2 data-rise>Here since 1980</h2>${c.text('home.about')}${c.go('about', 'More about Trev’s')}</div></div></section>
${visit(c)}`;

// ---- bike gear -------------------------------------------------------------------------------------
const gear = (c) => `${hero(c, { photo: 'stock/visor', alt: 'Rider in a black helmet with an amber visor', title: ['Bike gear'], key: 'gear.intro', vt: 'gear', cls: 'at-visor' })}
<section class="sec shop-floor"><div class="wrap">${c.slot('filters', { cls: 'filters', attrs: 'role="group" aria-label="Choose what to show" data-filters' })}<p class="count" data-count aria-live="polite">${c.C.products.length} items. If there’s no price on something, ask in the shop or give us a ring.</p>
${c.slot('grid', { cls: 'grid', attrs: 'data-grid' })}</div></section>
${band(c, { photo: 'stock/garage', alt: 'Black motorcycle in a dark garage', cls: 'band-garage' }, `<h2 data-rise>If you’re new to riding</h2>${c.text('gear.newRiders')}<div class="btns"><a class="btn btn-white" href="${c.to('contact')}"><span>Hours and how to find us</span>${arrow()}</a></div>`)}
<section class="sec"><div class="wrap half"><div class="half-photo" data-wipe>${c.img('shop/alpinestars-boxes', 'Tall stacks of Alpinestars boot boxes by the shop door', { sizes: '(min-width: 1024px) 44vw, 100vw' })}</div>
<div class="half-text">${label('Sizes')}<h2 data-rise>Bigger sizes</h2>${c.text('gear.sizes')}${c.go('special-orders', 'Order your size')}</div></div></section>`;

// ---- fuel ------------------------------------------------------------------------------------------
const seen = [['race-bike', 'A grey bike with a chequered helmet on the seat', 'Parked up outside'], ['army-truck', 'An old US Army truck next to the fuel pumps', 'An army truck at the pumps'], ['beetle', 'A red Volkswagen Beetle convertible', 'A red Beetle, roof down'], ['armoured-car', 'An armoured car with two people in it on the forecourt', 'An armoured car, why not'], ['trev-waving', 'Trev waving from the window of a pale blue classic car', 'Trev in something blue']];
const fuel = (c) => `${hero(c, { photo: 'stock/nozzle', alt: 'Gloved hands holding a fuel nozzle', title: ['Attended fuel'], key: 'fuel.intro', vt: 'fuel', cls: 'hero-tall at-nozzle' })}
<section class="sec picker" data-picker><div class="wrap"><div class="picker-head"><h2 data-rise>Find the right fuel</h2><div class="drives" role="group" aria-label="What are you filling?">${DRIVES.map(([k, name]) => `<button type="button" data-drive="${k}" aria-pressed="false">${name}</button>`).join('')}</div></div>
${c.slot('fuels', { tag: 'ul', cls: 'tanks', look: 'tanks' })}<p class="picker-say" data-say aria-live="polite">Not sure which one? Ask us at the pump.</p></div></section>

<section class="how"><div class="wrap how-grid"><div class="how-photo" data-wipe>${c.img('shop/morini', 'Red Moto Morini parked by the Rubis pumps at Trev’s', { sizes: '(min-width: 1024px) 46vw, 100vw' })}</div>
<div><h2 data-rise>How it works</h2>${c.slot('service', { tag: 'ol', cls: 'steps', attrs: 'data-fill' })}</div></div></section>

<section class="sec paper"><div class="wrap pay-grid"><div class="pay">${label('Paying')}<h2 data-rise>Cash, card or Rubis card</h2>${c.text('fuel.payment')}</div><div class="cans"><div><h3>Fuel cans</h3>${c.text('fuel.cans')}</div>${c.slot('product', { cls: 'cans-card', slug: 'fuel-cans' })}</div></div></section>

<section class="sec"><div class="wrap sec-head"><h2 data-rise>Seen on the forecourt</h2>${railNav('seen')}</div>
<div class="rail rail-seen" data-rail="seen">${seen.map(([f, alt, cap]) => `<figure class="shot">${c.img(`shop/${f}`, alt, { sizes: '(min-width: 1024px) 420px, 76vw' })}<figcaption>${cap}</figcaption></figure>`).join('')}</div></section>
${band(c, { photo: 'stock/visor', alt: 'Rider in a black helmet with an amber visor', cls: 'band-visor' }, `<h2 data-rise>There’s a bike shop inside</h2><p>Helmets, jackets, gloves and boots, and the coal, milk and papers too.</p><div class="btns"><a class="btn btn-white" href="${c.to('gear')}"><span>Bike gear</span>${arrow()}</a><a class="btn btn-ghost" href="${c.to('coal-and-groceries')}"><span>Coal and groceries</span></a></div>`)}`;

// ---- coal and groceries ----------------------------------------------------------------------------
const shop = (c) => `${hero(c, { photo: 'stock/stove', alt: 'Log burner alight in a stone fireplace with logs stacked beside it', title: ['Coal and groceries'], key: 'shop.intro', vt: 'shop', cls: 'at-stove' })}
<section class="sec"><div class="wrap"><div class="sec-intro"><h2 data-rise>Coal, logs and kindling</h2>${c.text('shop.fire')}</div>${c.slot('items', { tag: 'ul', cls: 'goods goods-four', group: 'fire' })}</div></section>
<section class="sec paper"><div class="wrap half"><div class="jim-photos"><div data-wipe>${c.img('shop/veg-stand', 'Watermelons, marrows, squash and bagged veg on the stand outside the shop', { sizes: '(min-width: 1024px) 26vw, 55vw' })}</div><div data-wipe>${c.img('shop/veg-winter', 'Carrots, parsnips, leeks and squash on the stand', { sizes: '(min-width: 1024px) 20vw, 40vw' })}</div></div>
<div class="half-text">${label('Grown in Guernsey')}<h2 data-rise>Farmer Jim’s fruit and veg</h2>${c.text('shop.veg')}</div></div></section>
<section class="sec"><div class="wrap"><h2 data-rise>Milk, eggs and everyday bits</h2><div class="goods-all">${c.slot('items', { tag: 'ul', cls: 'goods', group: 'fresh' })}${c.slot('items', { tag: 'ul', cls: 'goods', group: 'everyday' })}</div></div></section>
${band(c, { photo: 'stock/filling', alt: 'A hand filling up a dark car at the pump', cls: 'band-filling' }, `<h2 data-rise>Fill up while you’re here</h2><p>We’ll do that for you while you’re in the shop.</p><div class="btns"><a class="btn btn-white" href="${c.to('fuel')}"><span>Fuel at Trev’s</span>${arrow()}</a></div>`)}`;

// ---- special orders --------------------------------------------------------------------------------
const orders = (c) => `${hero(c, { photo: 'stock/ducati', alt: 'Red sports bike parked at night with its lights on', title: ['Special orders'], key: 'orders.intro', vt: 'orders', cls: 'at-ducati' })}
<section class="sec"><div class="wrap"><h2 data-rise>Who we order from</h2>${c.slot('suppliers', { tag: 'ul', cls: 'suppliers suppliers-cards' })}</div></section>
<section class="sec paper" id="ask"><div class="wrap order-page"><div class="form-card"><h2>Ask us to order something</h2><p>Tell us as much as you can, including your size if it’s clothing. If it’s quicker, ring us on <a href="tel:${c.S.tel}">${c.S.telShow}</a>.</p>${form(c, { subject: 'New special order request (Trev’s website draft)', options: ['Helmet or clothing', 'Parts for my bike', 'Tools or garage kit', 'Something else'], button: 'Send request', bike: true })}</div>
<div class="order-side"><div class="half-photo" data-wipe>${c.img('shop/pallet', 'A wrapped pallet of stock that has just arrived on the forecourt', { sizes: '(min-width: 1024px) 34vw, 100vw' })}</div><h3>Spare parts</h3>${c.text('orders.parts')}${c.go('gear', 'See what’s already in the shop')}</div></div></section>`;

// ---- about -----------------------------------------------------------------------------------------
const about = (c) => `${hero(c, { photo: 'shop/trev-waving', alt: 'Trev waving from the window of a pale blue classic car on the forecourt', title: ['About Trev’s'], key: 'about.intro', vt: 'about', cls: 'at-trev' })}
<section class="sec"><div class="wrap half half-flip"><div class="about-photos"><div class="half-photo" data-wipe>${c.img('shop/trev-and-dog', 'Trev at the shop door with a dog lying on the floor in front of him', { sizes: '(min-width: 1024px) 40vw, 100vw' })}</div><figure class="album">${c.img('shop/album', 'Old colour photo of a young man in a red jacket on a BMW motorcycle', { sizes: '320px' })}${c.text('about.album', { tag: 'figcaption' })}</figure></div>
<div class="half-text"><h2 data-rise>Open since December 1980</h2>${c.slot('story', { cls: 'prose' })}${c.go('gear', 'See what’s in the shop')}</div></div></section>
${reviews(c)}${visit(c)}`;

// ---- contact ---------------------------------------------------------------------------------------
const contact = (c) => `${hero(c, { photo: 'shop/shopfront', alt: 'The front of Trev’s, with the blue sign, flowers and veg by the door', title: ['Hours and contact'], cls: 'at-sign', sub: c.slot('today', { tag: 'p', cls: 'hero-sub hero-today' }) })}${visit(c)}
<section class="sec paper" id="message"><div class="wrap contact-grid"><div class="form-card"><h2>Send us a message</h2><p>We’re often out on the pumps, so ringing <a href="tel:${c.S.tel}">${c.S.telShow}</a> is quickest. You can also email <a href="mailto:${c.S.email}">${c.S.email}</a>.</p>${form(c, { subject: 'New enquiry (Trev’s website draft)', options: ['Bike gear', 'Special order', 'Fuel', 'Coal, logs or groceries', 'Something else'] })}</div>
<div><h2 data-rise>Common questions</h2>${c.slot('faqs', { cls: 'faqs' })}</div></div></section>
${band(c, { photo: 'stock/ride', alt: 'Motorcyclist riding along an open road at dusk with the headlight on', cls: 'band-ride' }, `<h2 data-rise>See you on the forecourt</h2><p>Fuel, bike gear, coal and the papers, seven days a week.</p><div class="btns"><a class="btn btn-white" href="${c.to('fuel')}"><span>Fuel</span>${arrow()}</a><a class="btn btn-ghost" href="${c.to('gear')}"><span>Bike gear</span></a></div>`)}`;

export const pages = [
  { slug: '', nav: '', title: "Trev's | Fuel and motorcycle gear in the Vale, Guernsey", desc: "Attended petrol station and bike shop on Route du Passeur in the Vale, Guernsey. Rubis fuel, helmets, clothing, coal and local veg, open seven days.", hero: 'stock/ride', body: home },
  { slug: 'fuel', nav: 'Fuel', title: "Attended petrol station in the Vale, Guernsey | Trev's", desc: "Pull up and we'll fill it for you. Ethanol free petrol, low sulphur diesel, RD100 renewable diesel and marine gas oil at Trev's in the Vale, Guernsey.", hero: 'stock/nozzle', service: 'Attended fuel', body: fuel },
  { slug: 'gear', nav: 'Bike gear', title: "Motorcycle helmets and clothing in Guernsey | Trev's", desc: "HJC, Simpson, Roof and Airoh helmets, Alpinestars and Oxford clothing, boots, gloves, covers and cleaners at Trev's in the Vale, Guernsey.", hero: 'stock/visor', body: gear },
  { slug: 'coal-and-groceries', nav: 'Coal and groceries', title: "Coal, logs and local veg in the Vale, Guernsey | Trev's", desc: "Coal, logs and kindling, Farmer Jim's Guernsey veg, local milk and eggs, newspapers and everyday bits at Trev's in the Vale, open seven days a week.", hero: 'stock/stove', body: shop },
  { slug: 'special-orders', nav: 'Special orders', title: "Motorcycle gear and parts to order in Guernsey | Trev's", desc: "Can't find it on the shelf? Trev's can order motorcycle clothing, parts and tools from Oxford Products, Bike-It and Hoco Parts for you to collect in the Vale.", hero: 'stock/ducati', service: 'Special orders', body: orders },
  { slug: 'about', nav: 'About', title: "About Trev's | Guernsey bike shop open since 1980", desc: "Trev's opened in December 1980 and is still run by the people who started it. A bike shop, petrol station and corner shop in the Vale, Guernsey.", hero: 'shop/trev-waving', body: about },
  { slug: 'contact', nav: 'Contact', title: "Opening hours and directions | Trev's, Vale, Guernsey", desc: "Opening hours, map and directions for Trev's on Route du Passeur in the Vale, Guernsey. Ring 01481 246463 or send us a message.", hero: 'shop/shopfront', body: contact },
];
const plain = (c, title, words, btns) => `<section class="plain">${outline('plain-outline')}<div class="wrap"><h1 data-lines>${c.lines(...title)}</h1><p>${words}</p><div class="btns">${btns}</div></div></section>`;
export const extra = [
  { file: 'thanks.html', slug: 'thanks', noindex: true, title: "Message sent | Trev's", desc: "Thanks, we've got your message.", body: (c) => plain(c, ['Thanks, we’ve', 'got your message'], `We’ll get back to you as soon as we can. If it’s urgent, ring <a href="tel:${c.S.tel}">${c.S.telShow}</a>.`, `<a class="btn btn-amber" href="${c.to('gear')}"><span>See the bike gear</span></a><a class="btn btn-ghost" href="${c.to('')}"><span>Home page</span></a>`) },
  { file: '404.html', slug: '404', noindex: true, base: true, title: "Page not found | Trev's", desc: "That page isn't here.", body: (c) => plain(c, ['That page', 'isn’t here'], `It may have moved when we changed the website. Try one of these, or ring <a href="tel:${c.S.tel}">${c.S.telShow}</a>.`, `<a class="btn btn-amber" href="${c.to('fuel')}"><span>Fuel</span></a><a class="btn btn-ghost" href="${c.to('gear')}"><span>Bike gear</span></a>`) },
];
