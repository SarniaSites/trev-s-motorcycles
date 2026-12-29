import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { schemaTypes } from './schema.js';

export const projectId = '1rp1zhdp', dataset = 'production';
// The website the editor shows. Change this when the site moves to trevs.co.uk, then publish the editor again.
const SITE = 'https://sarniasites.github.io/trev-s-motorcycles/';
const site = new URL(SITE).pathname;
const PAGES = [['homePage', 'Home page', ''], ['gearPage', 'Bike gear page', 'gear/'], ['fuelPage', 'Fuel page', 'fuel/'], ['shopPage', 'Coal and groceries page', 'coal-and-groceries/'], ['ordersPage', 'Special orders page', 'special-orders/'], ['aboutPage', 'About page', 'about/']];
const ONE_OFF = new Set(['siteSettings', ...PAGES.map((p) => p[0])]);
const at = (...l) => ({ locations: l.map(([title, path]) => ({ title, href: `${site}${path}` })) });
const single = (S, id, title) => S.listItem().id(id).title(title).child(S.document().schemaType(id).documentId(id).title(title));

export default defineConfig({
  name: 'default', title: "Trev's website", projectId, dataset, schema: { types: schemaTypes, templates: (t) => t.filter((x) => !ONE_OFF.has(x.schemaType)) },
  document: { actions: (a, { schemaType }) => (ONE_OFF.has(schemaType) ? a.filter(({ action }) => ['publish', 'discardChanges', 'restore'].includes(action)) : a), newDocumentOptions: (o) => o.filter((x) => !ONE_OFF.has(x.templateId)) },
  plugins: [
    structureTool({ name: 'content', title: 'Content', structure: (S) => S.list().id('root').title("Trev's website").items([
      single(S, 'siteSettings', 'Hours, notice and contact'),
      S.listItem().id('changes').title('Different hours on a day').child(S.documentTypeList('hoursChange').title('Different hours on a day').defaultOrdering([{ field: 'date', direction: 'desc' }])),
      S.divider(),
      S.listItem().id('gear').title('Bike gear').child(S.documentTypeList('product').title('Bike gear').defaultOrdering([{ field: 'order', direction: 'asc' }])),
      S.documentTypeListItem('shopItem').title('Coal, food and papers'), S.documentTypeListItem('fuel').title('Fuel and prices'),
      S.divider(),
      S.documentTypeListItem('review').title('Reviews'), S.documentTypeListItem('faq').title('Common questions'),
      S.listItem().id('pages').title('Words on each page').child(S.list().id('pages').title('Words on each page').items(PAGES.map(([id, title]) => single(S, id, title)))),
    ]) }),
    presentationTool({ name: 'edit', title: 'Edit on the page', previewUrl: { initial: `${SITE}?editor=1` }, allowOrigins: [new URL(SITE).origin], resolve: {
      mainDocuments: PAGES.map(([type, , path]) => ({ route: `${site}${path}`, filter: `_id == "${type}"` })),
      locations: {
        product: { select: { title: 'title', slug: 'slug.current', featured: 'featured' }, resolve: (d) => at([d?.title || 'Item', `gear/?item=${d?.slug || ''}`], ['Bike gear page', 'gear/'], ...(d?.featured ? [['Home page', '']] : [])) },
        shopItem: at(['Coal and groceries page', 'coal-and-groceries/']), fuel: at(['Fuel page', 'fuel/'], ['Home page', '']), hoursChange: at(['Contact page', 'contact/'], ['Home page', '']), review: at(['Home page', ''], ['About page', 'about/']), faq: at(['About page', 'about/'], ['Contact page', 'contact/']), siteSettings: at(['Contact page', 'contact/'], ['Home page', '']),
        ...Object.fromEntries(PAGES.map(([type, title, path]) => [type, at([title, path])])),
      } } }),
  ],
});
