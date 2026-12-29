// Site interactions. Small on purpose: nothing runs on every scroll frame except the header check.
import './cms.js';
import './gear.js';
import { DRIVES } from '../content.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header and the phone's bottom bar */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 420); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; (open ? $('[data-menu-close]') : opener)?.focus({ preventScroll: true }); };
if (menu) {
  menu.inert = true; opener?.addEventListener('click', () => setMenu(true)); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });
  addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; });
}

/* things that appear once as you reach them */
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
$$('[data-stagger]').forEach((p) => [...p.children].forEach((x, i) => x.style.setProperty('--i', i)));
$$('[data-lines],[data-rise],[data-draw],[data-wipe],[data-fill]').forEach((el) => io.observe(el));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); addEventListener('content', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  rail.addEventListener('dragstart', (e) => e.preventDefault());
});

/* top to toe: pick a word, the picture changes */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-toe]'); if (!b) return;
  const root = b.closest('.toe-grid');
  $$('[data-toe]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $$('[data-toe-panel]', root).forEach((p) => {
    const on = p.dataset.toePanel === b.dataset.toe, was = p.classList.contains('is-on');
    p.classList.toggle('was-on', was && !on); if (was && on) return;
    if (on) { p.classList.remove('was-on'); void p.offsetWidth; }
    p.classList.toggle('is-on', on); p.toggleAttribute('aria-hidden', !on); if (!on) p.setAttribute('aria-hidden', 'true'); p.tabIndex = on ? 0 : -1;
  });
});
if (matchMedia('(hover: hover)').matches) document.addEventListener('pointerover', (e) => { const b = e.target.closest?.('[data-toe][aria-pressed=false]'); if (b) { clearTimeout(b._t); b._t = setTimeout(() => b.matches(':hover') && b.click(), 90); } });

/* fuel page: tap what you drive and the right fuel fills up */
$$('[data-picker]').forEach((root) => {
  let drive = null; const say = $('[data-say]', root);
  const show = () => {
    if (!drive) return; const names = [];
    $$('[data-tank]', root).forEach((t) => { const on = drive[2].includes(t.dataset.tank); t.classList.toggle('is-full', on); t.classList.toggle('is-dim', !on); if (on) names.push($('.fuel-name', t).textContent); });
    $$('[data-drive]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.drive === drive[0])));
    say.textContent = names.length > 1 ? `${drive[1]}: ${names.join(' or ')}. Ask us at the pump if you’re not sure which.` : names.length ? `${drive[1]}: ${names[0]}. Tell us how much and we’ll fill it up.` : 'Ask us at the pump and we’ll sort it.';
  };
  const pick = (k) => { drive = DRIVES.find((d) => d[0] === k); show(); };
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-drive]'); if (b) pick(b.dataset.drive); });
  addEventListener('content', () => requestAnimationFrame(show));
  new IntersectionObserver((es, o) => { if (es.some((x) => x.isIntersecting)) { o.disconnect(); setTimeout(() => drive || pick('bike'), 350); } }, { threshold: .35 }).observe($('.tanks', root));
});

/* map loads when it is nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const about = new URLSearchParams(location.search).get('about'), box = $('[data-about]', form);
  if (about && box) { box.value = `I’d like to ask about: ${about}\n\n`; const s = $('select', form); if (s) s.value = 'Bike gear'; }
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => {
    const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
    if (form.dataset.off) { e.preventDefault(); if (!$('.form-note', form)) { const n = document.createElement('p'); n.className = 'form-note'; n.setAttribute('role', 'status'); n.textContent = form.dataset.off; form.append(n); } return; }
    const b = $('[data-submit]', form); if (b) { b.disabled = true; b.firstElementChild.textContent = 'Sending'; }
  });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
