// The layout of each page. Words marked c.text(...) and lists marked c.slot(...) come from Sanity.
import { wedge, WEDGE, arrow } from './content.js';

const outline = (cls) => `<svg class="outline ${cls}" viewBox="-2 -2 104 104" aria-hidden="true" data-draw><path pathLength="1" d="${WEDGE}"/></svg>`;
const hero = (c, { photo, alt, title, key, vt, focus = '', right = false }) => `<section class="hero hero-inner${right ? ' hero-right' : ''}">${c.img(photo, alt, { sizes: '100vw', cls: `hero-photo ${vt ? '' : 'settle'} ${focus}`, eager: true, vt })}<div class="hero-shade"></div>
<div class="wrap hero-text"><h1 data-lines>${c.lines(...title)}</h1>${c.text(key, { cls: 'hero-sub' })}</div><span class="kerb"></span></section>`;
const field = (id, label, input) => `<div class="field"><label for="${id}">${label}</label>${input}<span class="err">${{ name: 'Please add your name', message: 'Tell us what you need', email: 'That email doesn’t look right', phone: 'That number looks too short' }[id] || ''}</span></div>`;
const form = (c, { subject, options, button = 'Send message', bike = false }) => `<form class="form" ${c.S.formEmail ? `action="https://formsubmit.co/${c.S.formEmail}" method="POST"` : `data-off="This form isn’t switched on yet. Please ring ${c.S.telShow} for now."`} data-form>
<input type="hidden" name="_subject" value="${subject}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_next" value="${c.S.url}thanks.html"><input type="text" name="_honey" class="honey" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="form-row">${field('name', 'Name', '<input id="name" name="name" autocomplete="name" required>')}${field('phone', 'Phone', '<input id="phone" name="phone" type="tel" autocomplete="tel">')}</div>
${field('email', 'Email', '<input id="email" name="email" type="email" autocomplete="email" required>').replace('That email doesn’t look right', 'Please check your email address')}
${field('service', 'What’s it about?', `<select id="service" name="service">${options.map((o) => `<option>${o}</option>`).join('')}</select>`)}
${bike ? field('bike', 'Your bike, if it matters', '<input id="bike" name="bike" placeholder="Make, model and year">') : ''}
${field('message', bike ? 'What are you after?' : 'Message', `<textarea id="message-text" name="message" rows="5" required data-about></textarea>`).replace('for="message"', 'for="message-text"')}
<button class="btn btn-blue" type="submit" data-submit><span>${button}</span></button></form>`;
const visit = (c) => `<section class="visit sec" id="visit"><div class="wrap visit-grid"><div><h2 data-rise>Find us and opening hours</h2>
${c.slot('hours', { tag: 'dl', cls: 'hours' })}${c.slot('changes')}${c.text('settings.hoursNote', { cls: 'note' })}
<h3>Getting here</h3>${c.text('settings.directions')}${c.text('settings.parking')}
<div class="btns"><a class="btn btn-blue" href="${c.S.maps}" target="_blank" rel="noopener"><span>Get directions</span></a><a class="btn btn-line" href="tel:${c.S.tel}"><span>Ring ${c.S.telShow}</span></a>${c.page.slug === 'contact' ? '' : c.go('contact', 'Send a message')}</div></div>
<div class="map" data-map="${c.S.mapEmbed}" data-map-title="Map showing Trev's on Route du Passeur, Vale, Guernsey"></div></div></section>`;

// ---- home ------------------------------------------------------------------------------------------
const home = (c) => `<section class="hero hero-home">${c.img('shop/jackets', 'Motorcycle jackets, helmets and gloves inside Trev’s shop', { sizes: '100vw', cls: 'hero-photo settle', eager: true })}<div class="hero-shade"></div>
<div class="wrap hero-text"><h1 data-lines>${c.lines('Motorcycle gear,', 'fuel and a pint', 'of milk')}</h1><p class="hero-place">${wedge()}Route du Passeur, Vale</p>${c.text('home.intro', { cls: 'hero-sub' })}
<div class="btns"><a class="btn btn-yellow" href="${c.to('gear')}"><span>See the bike gear</span></a><a class="btn btn-glass" href="#visit"><span>Opening hours</span></a></div></div><span class="kerb"></span></section>

<section class="sec sec-stock"><div class="wrap sec-head"><h2 data-rise>On offer and in the shop</h2><div class="rail-nav"><button type="button" data-rail-prev="stock" aria-label="Back">${arrow(true)}</button><button type="button" data-rail-next="stock" aria-label="More">${arrow()}</button>${c.go('gear', 'All bike gear')}</div></div>
${c.slot('featured', { cls: 'rail rail-stock', attrs: 'data-rail="stock"' })}<div class="wrap only-phone"><a class="btn btn-blue btn-wide" href="${c.to('gear')}"><span>All bike gear</span></a></div></section>

<section class="toe sec"><div class="wrap"><div class="toe-head"><h2 data-rise>Kitted out from top to toe</h2>${c.text('home.gear')}</div>${c.slot('toe', { cls: 'toe-grid' })}</div></section>

<section class="split split-flip split-fuel"><a class="split-photo cut-left" href="${c.to('fuel')}" tabindex="-1" aria-hidden="true">${c.img('shop/morini', 'Red Moto Morini parked by the Rubis pumps at Trev’s', { vt: 'fuel' })}</a>
<div class="split-text"><h2 data-rise>We’ll fill it up for you</h2>${c.text('home.fuel')}${c.slot('fuels', { tag: 'ul', cls: 'fuels fuels-short' })}${c.go('fuel', 'Fuel and how it works')}</div></section>

<section class="yellow"><div class="split"><a class="split-photo cut-right" href="${c.to('coal-and-groceries')}" tabindex="-1" aria-hidden="true">${c.img('shop/veg-board', 'Local veg stand and blackboard outside Trev’s, with sweetcorn, beans, chillies and tomatoes', { vt: 'shop' })}</a>
<div class="split-text"><h2 data-rise>Coal, veg and the papers</h2>${c.text('home.shop')}${c.go('coal-and-groceries', 'Coal and groceries')}</div></div></section>

<section class="sec orders-home"><div class="wrap orders-grid"><a class="orders-photo cut-left" href="${c.to('special-orders')}" tabindex="-1" aria-hidden="true">${c.img('shop/simpson-boxes', 'Simpson helmet boxes stacked to the ceiling in the shop', { sizes: '(min-width: 1024px) 34vw, 100vw', vt: 'orders' })}</a>
<div><h2 data-rise>We can order it in</h2>${c.text('home.orders', { cls: 'lead' })}${c.slot('suppliers', { tag: 'ul', cls: 'suppliers' })}${c.go('special-orders', 'Ask for a special order')}</div></div></section>

<section class="sec mist"><div class="wrap sec-head"><h2 data-rise>Reviews</h2><a class="go" href="${c.S.review}" target="_blank" rel="noopener">Leave a review ${wedge()}</a></div>${c.slot('reviews', { cls: 'wrap reviews' })}</section>

<section class="split split-about"><a class="split-photo cut-right" href="${c.to('about')}" tabindex="-1" aria-hidden="true">${c.img('shop/trev-waving', 'Trev waving from the window of a pale blue classic car on the forecourt', { vt: 'about' })}</a>
<div class="split-text"><h2 data-rise>Going since 1980</h2>${c.text('home.about')}${c.go('about', 'About Trev’s')}</div></section>
${visit(c)}`;

// ---- bike gear -------------------------------------------------------------------------------------
const gear = (c) => `${hero(c, { photo: 'shop/boots', alt: 'Stand of motorcycle boots with jackets and riding jeans behind it in the shop', title: ['Helmets, clothing', 'and bike gear'], key: 'gear.intro' })}
<section class="sec shop-floor"><div class="wrap">${c.slot('filters', { cls: 'filters', attrs: 'role="group" aria-label="Choose what to show" data-filters' })}<p class="count" data-count aria-live="polite">${c.C.products.length} items. If there’s no price on something, ask in the shop or give us a ring.</p>
${c.slot('grid', { cls: 'grid', attrs: 'data-grid' })}</div></section>
<section class="split split-blue"><a class="split-photo cut-right" href="${c.to('special-orders')}" tabindex="-1" aria-hidden="true">${c.img('shop/alpinestars-boxes', 'Tall stacks of Alpinestars boot boxes by the shop door')}</a>
<div class="split-text"><h2 data-rise>Bigger sizes</h2>${c.text('gear.sizes')}${c.go('special-orders', 'Order your size')}</div></section>
<section class="split split-flip split-new"><div class="split-photo cut-left">${c.img('shop/oil-stand', 'Tru-Tension and Syntol stands with bike covers and gloves around them')}</div>
<div class="split-text"><h2 data-rise>If you’re new to riding</h2>${c.text('gear.newRiders')}${c.go('contact', 'Hours and how to find us')}</div></section>`;

// ---- fuel ------------------------------------------------------------------------------------------
const seen = [['race-bike', 'A grey bike with a chequered helmet on the seat', 'Parked up outside'], ['army-truck', 'An old US Army truck next to the fuel pumps', 'An old army truck at the pumps'], ['beetle', 'A red Volkswagen Beetle convertible', 'A red Beetle with the roof down'], ['shopfront', 'The front of Trev’s, with the blue sign, flowers and veg by the door', 'The forecourt on a good day']];
const fuel = (c) => `${hero(c, { photo: 'shop/morini', alt: 'Red Moto Morini parked by the Rubis pumps at Trev’s', title: ['Attended fuel'], key: 'fuel.intro', vt: 'fuel' })}
<section class="sec"><div class="wrap fuel-grid"><div><h2 data-rise>What’s in the pumps</h2>${c.slot('fuels', { tag: 'ul', cls: 'fuels' })}</div>
<div class="service"><h2 data-rise>How it works</h2>${c.slot('service', { tag: 'ol', cls: 'steps' })}</div></div></section>
<section class="blue-band sec"><div class="wrap pay-grid"><div><h2 data-rise>Ways to pay</h2>${c.text('fuel.payment', { cls: 'lead' })}</div><div class="cans"><h3>Fuel cans</h3>${c.text('fuel.cans')}<a class="go" href="${c.to('gear')}?item=fuel-cans">See the fuel cans ${wedge()}</a></div></div></section>
<section class="sec"><div class="wrap sec-head"><h2 data-rise>Seen on the forecourt</h2><div class="rail-nav"><button type="button" data-rail-prev="seen" aria-label="Back">${arrow(true)}</button><button type="button" data-rail-next="seen" aria-label="More">${arrow()}</button></div></div>
<div class="rail rail-seen" data-rail="seen">${seen.map(([f, alt, cap]) => `<figure>${c.img(`shop/${f}`, alt, { sizes: '(min-width: 1024px) 520px, 80vw' })}<figcaption>${cap}</figcaption></figure>`).join('')}</div>
<div class="wrap after-rail"><p>While we fill up, there’s <a href="${c.to('coal-and-groceries')}">coal, milk and the papers</a> in the shop, and <a href="${c.to('gear')}">bike gear</a> behind that.</p></div></section>`;

// ---- coal and groceries ----------------------------------------------------------------------------
const shop = (c) => `${hero(c, { photo: 'shop/veg-board', alt: 'Local veg stand and blackboard outside Trev’s, with sweetcorn, beans, chillies and tomatoes', title: ['Coal, logs', 'and groceries'], key: 'shop.intro', vt: 'shop', focus: 'focus-top', right: true })}
<section class="yellow sec"><div class="wrap jim"><div class="jim-photos"><div class="cut-right">${c.img('shop/veg-stand', 'Watermelons, marrows, squash and bagged veg on the stand outside the shop', { sizes: '(min-width: 1024px) 30vw, 60vw' })}</div><div class="cut-left">${c.img('shop/veg-winter', 'Carrots, parsnips, leeks and squash on the stand', { sizes: '(min-width: 1024px) 20vw, 40vw' })}</div></div>
<div><h2 data-rise>Farmer Jim’s fruit and veg</h2>${c.text('shop.veg', { cls: 'lead' })}</div></div></section>
<section class="sec"><div class="wrap goods-grid"><div class="goods-side"><h2 data-rise>Coal, logs and kindling</h2>${c.text('shop.fire', { cls: 'lead' })}</div>${c.slot('items', { tag: 'ul', cls: 'goods', group: 'fire' })}</div></section>
<section class="sec mist"><div class="wrap"><h2 data-rise>Milk, eggs and everyday bits</h2><div class="goods-cols">${c.slot('items', { tag: 'ul', cls: 'goods', group: 'fresh' })}${c.slot('items', { tag: 'ul', cls: 'goods goods-many', group: 'everyday' })}</div>
<p class="after">Filling up as well? <a href="${c.to('fuel')}">We’ll do that for you</a> while you’re in the shop.</p></div></section>`;

// ---- special orders --------------------------------------------------------------------------------
const orders = (c) => `${hero(c, { photo: 'shop/simpson-boxes', alt: 'Simpson helmet boxes stacked to the ceiling in the shop', title: ['Special orders'], key: 'orders.intro', vt: 'orders', focus: 'focus-mid' })}
<section class="sec"><div class="wrap order-page"><div><h2 data-rise>Who we order from</h2>${c.slot('suppliers', { tag: 'ul', cls: 'suppliers suppliers-tall' })}<h3>Spare parts</h3>${c.text('orders.parts')}
<div class="order-photo cut-right">${c.img('shop/pallet', 'A wrapped pallet of stock that has just arrived on the forecourt', { sizes: '(min-width: 1024px) 34vw, 100vw' })}</div></div>
<div class="form-card" id="ask"><h2>Ask us to order something</h2><p>Tell us as much as you can, including your size if it’s clothing. If it’s quicker, ring us on <a href="tel:${c.S.tel}">${c.S.telShow}</a>.</p>${form(c, { subject: 'New special order request (Trev’s website draft)', options: ['Helmet or clothing', 'Parts for my bike', 'Tools or garage kit', 'Something else'], button: 'Send request', bike: true })}</div></div>
<div class="wrap"><p class="after">It might already be on the shelf. <a href="${c.to('gear')}">Have a look at the bike gear</a> first.</p></div></section>`;

// ---- about -----------------------------------------------------------------------------------------
const about = (c) => `${hero(c, { photo: 'shop/trev-waving', alt: 'Trev waving from the window of a pale blue classic car on the forecourt', title: ['About Trev’s'], key: 'about.intro', vt: 'about', focus: 'focus-face', right: true })}
<section class="sec"><div class="wrap about-grid"><div class="story"><h2 data-rise>Open since December 1980</h2>${c.slot('story', { cls: 'prose' })}${c.go('gear', 'See what’s in the shop')}</div>
<div class="about-photos"><div class="cut-left">${c.img('shop/trev-and-dog', 'Trev at the shop door with a dog lying on the floor in front of him', { sizes: '(min-width: 1024px) 36vw, 100vw' })}</div><figure class="album">${c.img('shop/album', 'Old colour photo of a young man in a red jacket on a BMW motorcycle', { sizes: '320px' })}${c.text('about.album', { tag: 'figcaption' })}</figure></div></div></section>
<section class="sec mist"><div class="wrap sec-head"><h2 data-rise>Reviews</h2><a class="go" href="${c.S.review}" target="_blank" rel="noopener">Leave a review ${wedge()}</a></div>${c.slot('reviews', { cls: 'wrap reviews' })}</section>${visit(c)}`;

// ---- contact ---------------------------------------------------------------------------------------
const contact = (c) => `<section class="hero hero-inner hero-right">${c.img('shop/shopfront', 'The front of Trev’s, with the blue sign, flowers and veg by the door', { sizes: '100vw', cls: 'hero-photo settle focus-sign', eager: true })}<div class="hero-shade"></div>
<div class="wrap hero-text"><h1 data-lines>${c.lines('Hours and', 'contact')}</h1>${c.slot('today', { tag: 'p', cls: 'hero-sub hero-today' })}</div><span class="kerb"></span></section>${visit(c)}
<section class="sec mist" id="message"><div class="wrap contact-grid"><div class="form-card"><h2>Send us a message</h2><p>We’re often out on the pumps, so ringing <a href="tel:${c.S.tel}">${c.S.telShow}</a> is quickest. You can also email <a href="mailto:${c.S.email}">${c.S.email}</a>.</p>${form(c, { subject: 'New enquiry (Trev’s website draft)', options: ['Bike gear', 'Special order', 'Fuel', 'Coal, logs or groceries', 'Something else'] })}</div>
<div><h2 data-rise>Common questions</h2>${c.slot('faqs', { cls: 'faqs' })}<div class="contact-photo cut-right">${c.img('shop/veg-board', 'The Trev’s Motorcycles board and local veg stand outside the shop', { sizes: '(min-width: 1024px) 34vw, 100vw' })}</div></div></div></section>`;

export const pages = [
  { slug: '', nav: '', title: "Trev's | Motorcycle gear and fuel in the Vale, Guernsey", desc: "Bike shop and attended petrol station on Route du Passeur in the Vale, Guernsey. Helmets, clothing, Rubis fuel, coal and local veg, open seven days.", hero: 'shop/jackets', body: home },
  { slug: 'gear', nav: 'Bike gear', title: "Motorcycle helmets and clothing in Guernsey | Trev's", desc: "HJC, Simpson, Roof and Airoh helmets, Alpinestars and Oxford clothing, boots, gloves, covers and cleaners at Trev's in the Vale, Guernsey.", hero: 'shop/boots', body: gear },
  { slug: 'fuel', nav: 'Fuel', title: "Attended petrol station in the Vale, Guernsey | Trev's", desc: "Pull up and we'll fill it for you. Ethanol free petrol, low sulphur diesel, RD100 renewable diesel and marine gas oil at Trev's in the Vale, Guernsey.", hero: 'shop/morini', service: 'Attended fuel', body: fuel },
  { slug: 'coal-and-groceries', nav: 'Coal and groceries', title: "Coal, logs and local veg in the Vale, Guernsey | Trev's", desc: "Coal, logs and kindling, Farmer Jim's Guernsey veg, local milk and eggs, newspapers and everyday bits at Trev's in the Vale, open seven days a week.", hero: 'shop/veg-board', body: shop },
  { slug: 'special-orders', nav: 'Special orders', title: "Motorcycle gear and parts to order in Guernsey | Trev's", desc: "Can't find it on the shelf? Trev's can order motorcycle clothing, parts and tools from Oxford Products, Bike-It and Hoco Parts for you to collect in the Vale.", hero: 'shop/simpson-boxes', service: 'Special orders', body: orders },
  { slug: 'about', nav: 'About', title: "About Trev's | Guernsey bike shop open since 1980", desc: "Trev's opened in December 1980 and is still run by the people who started it. A bike shop, petrol station and corner shop in the Vale, Guernsey.", hero: 'shop/trev-waving', body: about },
  { slug: 'contact', nav: 'Contact', title: "Opening hours and directions | Trev's, Vale, Guernsey", desc: "Opening hours, map and directions for Trev's on Route du Passeur in the Vale, Guernsey. Ring 01481 246463 or send us a message.", hero: 'shop/shopfront', body: contact },
];
export const extra = [
  { file: 'thanks.html', slug: 'thanks', noindex: true, title: "Message sent | Trev's", desc: "Thanks, we've got your message.", body: (c) => `<section class="plain">${outline('plain-outline')}<div class="wrap"><h1 data-lines>${c.lines('Thanks, we’ve', 'got your message')}</h1><p>We’ll get back to you as soon as we can. If it’s urgent, ring <a href="tel:${c.S.tel}">${c.S.telShow}</a>.</p><div class="btns"><a class="btn btn-yellow" href="${c.to('gear')}"><span>See the bike gear</span></a><a class="btn btn-glass" href="${c.to('')}"><span>Home page</span></a></div></div></section>` },
  { file: '404.html', slug: '404', noindex: true, base: true, title: "Page not found | Trev's", desc: "That page isn't here.", body: (c) => `<section class="plain">${outline('plain-outline')}<div class="wrap"><h1 data-lines>${c.lines('That page', 'isn’t here')}</h1><p>It may have moved when we changed the website. Try one of these, or ring <a href="tel:${c.S.tel}">${c.S.telShow}</a>.</p><div class="btns"><a class="btn btn-yellow" href="${c.to('gear')}"><span>Bike gear</span></a><a class="btn btn-glass" href="${c.to('contact')}"><span>Hours and contact</span></a></div></div></section>` },
];
