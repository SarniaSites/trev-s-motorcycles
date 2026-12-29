// What Trev can edit. Labels are written for him, not for developers.
import { defineType, defineField, defineArrayMember } from 'sanity';
const CATS = [['Helmets', 'helmets'], ['Jackets', 'jackets'], ['Gloves', 'gloves'], ['Trousers and jeans', 'trousers'], ['Boots', 'boots'], ['Cleaning and lubes', 'cleaning'], ['Bike covers', 'covers'], ['Garage and tools', 'garage']].map(([title, value]) => ({ title, value }));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => ({ title: d, value: d }));
const text = (name, title, rows = 4, description) => defineField({ name, title, type: 'text', rows, description });
const time = (name, title, description) => defineField({ name, title, type: 'string', description, validation: (r) => r.regex(/^([01]?\d|2[0-3]):[0-5]\d$/, { name: 'a time like 08:00' }) });
const order = defineField({ name: 'order', title: 'Position', type: 'number', description: 'Lower numbers come first.' });
const pounds = (n) => (typeof n === 'number' ? `£${n.toLocaleString('en-GB')}` : 'Ask in the shop');

export const schemaTypes = [
  defineType({ name: 'product', title: 'Bike gear', type: 'document',
    groups: [{ name: 'main', title: 'The basics', default: true }, { name: 'more', title: 'More' }],
    fields: [
      defineField({ name: 'title', title: 'Name', type: 'string', group: 'main', validation: (r) => r.required() }),
      defineField({ name: 'category', title: 'Where it goes', type: 'string', group: 'main', options: { list: CATS }, validation: (r) => r.required() }),
      defineField({ name: 'photos', title: 'Photos', type: 'array', group: 'main', description: 'The first photo is the main one. Drag to reorder.', options: { layout: 'grid' }, of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'alt', title: 'What is in the photo', type: 'string', description: 'For blind visitors and Google. For example: Red HJC helmet' })] })] }),
      defineField({ name: 'price', title: 'Price (£)', type: 'number', group: 'main', description: 'Leave empty to show "Ask in the shop".', validation: (r) => r.min(0) }),
      defineField({ name: 'wasPrice', title: 'Was price (£)', type: 'number', group: 'main', description: 'Only if it is on offer. The yellow Offer label appears by itself.', validation: (r) => r.min(0) }),
      defineField({ name: 'offer', title: 'Anything free with it', type: 'string', group: 'main', description: 'For example: Free dark smoke visor' }),
      defineField({ name: 'summary', title: 'Description', type: 'text', rows: 4, group: 'main' }),
      defineField({ name: 'status', title: 'Stock', type: 'string', group: 'main', initialValue: 'in', options: { layout: 'radio', list: [{ title: 'In stock', value: 'in' }, { title: 'We can order it', value: 'order' }, { title: 'Sold out', value: 'sold' }] } }),
      defineField({ name: 'featured', title: 'Show on the home page', type: 'boolean', group: 'main', initialValue: false }),
      defineField({ name: 'sizes', title: 'Sizes in stock', type: 'array', group: 'more', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
      defineField({ name: 'slug', title: 'Web address', type: 'slug', group: 'main', description: 'Press Generate. Gives this item its own link you can share on Facebook.', options: { source: 'title', maxLength: 70 }, validation: (r) => r.required() }),
      { ...order, group: 'more' },
    ],
    orderings: [{ title: 'Position', name: 'pos', by: [{ field: 'order', direction: 'asc' }] }, { title: 'Newest', name: 'new', by: [{ field: '_createdAt', direction: 'desc' }] }],
    preview: { select: { title: 'title', price: 'price', status: 'status', featured: 'featured', media: 'photos.0' }, prepare: (x) => ({ title: x.title, media: x.media, subtitle: [pounds(x.price), x.status === 'sold' && 'Sold out', x.status === 'order' && 'To order', x.featured && 'On the home page'].filter(Boolean).join(' · ') }) } }),
  defineType({ name: 'shopItem', title: 'Coal, food and papers', type: 'document', fields: [
    defineField({ name: 'title', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'group', title: 'Where it goes', type: 'string', validation: (r) => r.required(), options: { layout: 'radio', list: [{ title: 'Fresh and local', value: 'fresh' }, { title: 'Coal, logs and kindling', value: 'fire' }, { title: 'Everyday bits', value: 'everyday' }] } }),
    text('text', 'Description', 3), defineField({ name: 'price', title: 'Price', type: 'string', description: 'Optional. For example: £4 each' }), defineField({ name: 'photo', title: 'Photo', type: 'image', options: { hotspot: true } }), order],
    preview: { select: { title: 'title', subtitle: 'price', media: 'photo' } } }),
  defineType({ name: 'fuel', title: 'Fuel', type: 'document', fields: [
    defineField({ name: 'title', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'price', title: 'Price per litre (pence)', type: 'number', description: 'Optional. Fill it in and it shows on the site, like the board outside. Leave empty to hide it.' }), text('text', 'Description', 3), order],
    preview: { select: { title: 'title', price: 'price' }, prepare: (x) => ({ title: x.title, subtitle: x.price ? `${x.price}p a litre` : 'No price showing' }) } }),
  defineType({ name: 'hoursChange', title: 'Different hours on a day', type: 'document', fields: [
    defineField({ name: 'date', title: 'Date', type: 'date', options: { dateFormat: 'dddd D MMMM YYYY' }, validation: (r) => r.required() }),
    defineField({ name: 'closed', title: 'Closed all day', type: 'boolean', initialValue: false }),
    ...[['open', 'Open from', 'For example 08:00'], ['close', 'Until', 'For example 09:30'], ['openAgain', 'Open again from'], ['closeAgain', 'Until']].map(([n, t, d]) => ({ ...time(n, t, d), hidden: ({ document }) => !!document?.closed })),
    defineField({ name: 'note', title: 'Note', type: 'string', description: 'Optional, and everyone can see it. For example: Christmas Day' })],
    orderings: [{ title: 'Date', name: 'date', by: [{ field: 'date', direction: 'desc' }] }],
    preview: { select: { date: 'date', closed: 'closed', open: 'open', close: 'close', a: 'openAgain', b: 'closeAgain' }, prepare: (x) => ({ title: x.date ? new Date(`${x.date}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Pick a date', subtitle: x.closed ? 'Closed' : [x.open && `${x.open} to ${x.close || '?'}`, x.a && `${x.a} to ${x.b || '?'}`].filter(Boolean).join(', ') }) } }),
  defineType({ name: 'review', title: 'Review', type: 'document', fields: [defineField({ name: 'name', title: 'Name', type: 'string', description: 'First name and an initial is plenty.' }), { ...text('quote', 'What they said', 6), validation: (r) => r.required() }, defineField({ name: 'featured', title: 'Show as the big one', type: 'boolean' }), order], preview: { select: { title: 'name', subtitle: 'quote' } } }),
  defineType({ name: 'faq', title: 'Question', type: 'document', fields: [defineField({ name: 'question', title: 'Question', type: 'string', validation: (r) => r.required() }), text('answer', 'Answer'), order], preview: { select: { title: 'question', subtitle: 'answer' } } }),
  defineType({ name: 'openingTimes', title: 'Opening times', type: 'object', fields: [
    defineField({ name: 'label', title: 'Days', type: 'string', description: 'What visitors see. For example: Monday to Friday' }),
    defineField({ name: 'days', title: 'Which days', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { list: DAYS } }),
    time('open', 'Open from', 'For example 08:00'), time('close', 'Until'), time('openAgain', 'Open again from', 'Only if you close for lunch'), time('closeAgain', 'Until')],
    preview: { select: { title: 'label', a: 'open', b: 'close', c: 'openAgain', d: 'closeAgain' }, prepare: (x) => ({ title: x.title, subtitle: x.a ? [`${x.a} to ${x.b}`, x.c && `${x.c} to ${x.d}`].filter(Boolean).join(', ') : 'Closed' }) } }),
  defineType({ name: 'siteSettings', title: 'Hours, notice and contact', type: 'document', fields: [
    defineField({ name: 'notice', title: 'Notice across the top of the site', type: 'string', description: 'One short line in a yellow bar on every page. Leave empty for no notice.' }),
    defineField({ name: 'noticeUntil', title: 'Take the notice down after', type: 'date', description: 'It disappears by itself the next day.', options: { dateFormat: 'dddd D MMMM YYYY' } }),
    defineField({ name: 'hours', title: 'Normal opening hours', type: 'array', of: [defineArrayMember({ type: 'openingTimes' })] }), text('hoursNote', 'Line under the hours', 2),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }), defineField({ name: 'email', title: 'Email', type: 'string' }), text('directions', 'How to find us'), text('parking', 'Parking', 3)], preview: { prepare: () => ({ title: 'Hours, notice and contact' }) } }),
  ...[
    ['homePage', 'Home page', [text('intro', 'Line under the headline', 3), text('gear', 'Top to toe section'), text('fuel', 'Fuel section'), text('shop', 'Coal, food and papers section'), text('orders', 'Special orders section'), text('about', 'About section')]],
    ['gearPage', 'Bike gear page', [text('intro', 'Line under the heading', 3), text('sizes', 'Bigger sizes'), text('newRiders', 'New riders')]],
    ['fuelPage', 'Fuel page', [text('intro', 'Line under the heading', 3), defineField({ name: 'service', title: 'How it works', type: 'array', of: [defineArrayMember({ type: 'text', rows: 2 })] }), text('payment', 'Ways to pay'), text('cans', 'Fuel cans')]],
    ['shopPage', 'Coal and groceries page', [text('intro', 'Line under the heading', 3), text('veg', 'Farmer Jim section'), text('fire', 'Coal and logs section')]],
    ['ordersPage', 'Special orders page', [text('intro', 'Line under the heading', 3), defineField({ name: 'suppliers', title: 'Who we order from', type: 'array', of: [defineArrayMember({ type: 'supplier' })] }), text('parts', 'Note about spare parts', 3)]],
    ['aboutPage', 'About page', [text('intro', 'Line under the heading', 3), defineField({ name: 'story', title: 'The story', type: 'array', description: 'One box per paragraph.', of: [defineArrayMember({ type: 'text', rows: 4 })] }), defineField({ name: 'album', title: 'Caption for the old photo', type: 'string' })]],
  ].map(([name, title, fields]) => defineType({ name, title, type: 'document', fields, preview: { prepare: () => ({ title }) } })),
  defineType({ name: 'supplier', title: 'Supplier', type: 'object', fields: [defineField({ name: 'name', title: 'Name', type: 'string' }), text('text', 'What we can order from them', 3)] }),
];
