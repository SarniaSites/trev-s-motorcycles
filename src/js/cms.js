// Fetches the latest content from Sanity on every visit and swaps it in, so an edit shows without a rebuild.
import { liveUrl, SLOTS, textAt } from '../content.js';
const root = document.documentElement.dataset.root || './';
export let content = null;

const same = document.createElement('template');
export function draw(c) {
  if (!c?.settings) return;
  content = c;
  document.querySelectorAll('[data-t]').forEach((el) => { const v = textAt(c, el.dataset.t); if (el.textContent !== (v || '')) el.textContent = v || ''; });
  document.querySelectorAll('[data-slot]').forEach((el) => {
    const { slot, t, ...opts } = el.dataset; let html;
    try { html = SLOTS[slot](c, { r: root, ...opts }); } catch (e) { console.warn('Could not draw', slot, e); return; }
    same.innerHTML = html;
    if (same.innerHTML !== el.innerHTML) el.innerHTML = html;
  });
  const n = document.querySelector('.notice');
  document.documentElement.style.setProperty('--notice-h', `${n?.offsetHeight || 0}px`);
  dispatchEvent(new CustomEvent('content', { detail: c }));
}

// Inside the visual editor the page is drawn from his unpublished drafts instead (see editor.js)
const inEditor = window !== window.parent && (new URLSearchParams(location.search).has('editor') || (() => { try { return sessionStorage.getItem('editor') === '1'; } catch { return false; } })());
if (inEditor) { try { sessionStorage.setItem('editor', '1'); } catch {} import('./editor.js').then((m) => m.start(draw)); }
const get = (u) => fetch(u).then((r) => { if (!r.ok) throw r.status; return r.json(); });
get(liveUrl()).then((j) => j.result).catch(() => get(`${root}data/content.json`)).then((c) => { if (!content) draw(c); }).catch(() => {});
