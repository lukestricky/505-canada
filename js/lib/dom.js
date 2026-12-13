// Safe HTML templating: every interpolated value is escaped unless it is a Safe fragment.
export class Safe { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = s => new Safe(String(s));
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const part = v => v instanceof Safe ? v.s : Array.isArray(v) ? v.map(part).join('') : (v === null || v === undefined || v === false) ? '' : esc(v);
export const html = (strs, ...vals) => new Safe(strs.reduce((o, s, i) => o + s + (i < vals.length ? part(vals[i]) : ''), ''));
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const mount = (el, safe) => { el.innerHTML = safe.s; return el; };

export const ROOT = new URL('../../', import.meta.url).href;
export const asset = p => ROOT + p;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthName = i => MONTHS[i];
const parseDate = d => { const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number); return new Date(y, m - 1, dd); };
export const fmtDate = (d, opts = { month: 'short', day: 'numeric', year: 'numeric' }) => d ? new Intl.DateTimeFormat('en-CA', opts).format(String(d).length > 10 ? new Date(d) : parseDate(d)) : '';
export const money = cents => cents == null ? 'Price on request' : new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(cents / 100);
export const initials = n => (n || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
export const today = () => new Date().toISOString().slice(0, 10);
export const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
export { parseDate };

export function eventDateText(e) {
  if (!e.starts_on) return e.date_label || '';
  const a = parseDate(e.starts_on);
  const f = (d, withMonth) => new Intl.DateTimeFormat('en-CA', withMonth ? { month: 'short', day: 'numeric' } : { day: 'numeric' }).format(d);
  if (!e.ends_on || e.ends_on === e.starts_on) return `${f(a, true)}, ${a.getFullYear()}`;
  const b = parseDate(e.ends_on);
  return `${f(a, true)}–${f(b, a.getMonth() !== b.getMonth())}, ${b.getFullYear()}`;
}

export const loading = (msg = 'Loading') => html`<div class="loading" role="status"><span class="spinner"></span>${msg}</div>`;
export const empty = msg => html`<div class="empty">${msg}</div>`;
export const errBox = e => html`<div class="notice err" role="alert"><h2>Something went wrong</h2><p>${e?.message || String(e)}</p></div>`;

const WAVES = '<path d="M0 90 C240 40 480 140 720 90 S1200 40 1440 90 V170 H0Z" fill="#1B3A57" opacity=".55"/><path d="M0 110 C300 70 520 150 800 105 S1250 70 1440 115 V170 H0Z" fill="#14C4C9" opacity=".35"/><path d="M0 130 C260 100 520 160 780 125 S1220 100 1440 135 V170 H0Z" fill="#0A7F86" opacity=".5"/><path d="M0 148 C300 128 600 168 900 146 S1260 130 1440 150 V170 H0Z" fill="#F5F7FA"/>';
export const waves = raw(`<svg class="waves" viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true">${WAVES}</svg>`);
export const pageHero = (eyebrow, title, extra = '') => html`<div class="hero page"><div class="wrap">${eyebrow ? html`<div class="eyebrow">${eyebrow}</div>` : ''}<h1>${title}</h1>${extra}</div>${waves}</div>`;
export const photoBox = (url, alt = '', cls = '') => url ? html`<div class="photo has ${cls}"><img src="${url}" alt="${alt}" loading="lazy"></div>` : html`<div class="photo ${cls}"><span>No photo</span></div>`;
