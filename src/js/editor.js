// Runs only inside the visual editor (the Studio's "Edit on the page" screen). Never loaded for visitors.
// The Studio sends over his unpublished drafts, the page redraws as he types, and anything he hovers can be clicked to edit.
import { createClient } from '@sanity/client';
import { createQueryStore } from '@sanity/core-loader';
import { createDataAttribute } from '@sanity/core-loader/create-data-attribute';
import { enableVisualEditing } from '@sanity/visual-editing';
import { SANITY, QUERY } from '../content.js';

// Fields the code reads rather than prints. They must stay exactly as typed, with no hidden edit markers inside them.
const PLAIN = new Set(['slug', 'category', 'status', 'group', 'url', 'days', 'date', 'noticeUntil', 'open', 'close', 'openAgain', 'closeAgain', 'phone', 'email', 'alt', '_id', '_type', '_key']);
// The editor lives on Sanity. The older copy in /studio/ still works while it exists.
const HOSTED = 'https://trevs-motorcycles.sanity.studio', own = location.ancestorOrigins?.[0] === location.origin;
const studioUrl = own ? new URL(`${document.documentElement.dataset.root || './'}studio/`, location.href).pathname.replace(/\/$/, '') : HOSTED;

export function start(draw) {
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = `${document.documentElement.dataset.root || './'}assets/js/main.css`; document.head.append(css);
  const client = createClient({
    projectId: SANITY.projectId, dataset: SANITY.dataset, apiVersion: SANITY.apiVersion, useCdn: false, perspective: 'published',
    stega: { enabled: true, studioUrl, filter: (p) => { const path = p.sourcePath.filter((x) => typeof x === 'string'); return !path.some((x) => PLAIN.has(x)) && typeof p.value === 'string'; } },
  });
  globalThis.__edit = (doc, path) => createDataAttribute({ projectId: SANITY.projectId, dataset: SANITY.dataset, baseUrl: studioUrl, id: doc._id, type: doc._type, path }).toString();
  const { createFetcherStore, enableLiveMode } = createQueryStore({ client, ssr: false });
  createFetcherStore(QUERY, {}).subscribe((s) => { if (s.data) draw(s.data); });
  enableLiveMode({ client });
  enableVisualEditing({
    history: {
      subscribe: (navigate) => { const tell = () => navigate({ type: 'push', title: document.title, url: location.href }); tell(); addEventListener('popstate', tell); return () => removeEventListener('popstate', tell); },
      update: (u) => { if (u.type === 'push' || u.type === 'replace') location.assign(u.url); else if (u.type === 'pop') history.back(); },
    },
  });
}
