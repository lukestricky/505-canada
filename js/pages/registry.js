import * as api from '../api.js';
import { html, mount, $, pageHero, empty, loading, debounce } from '../lib/dom.js';

export const title = 'Boat registry';

export default async function (root, ctx) {
  const [recent, all] = await Promise.all([api.recentPhotos(8), api.listBoats()]);
  mount(root, html`${pageHero('Boat registry', 'Find a 505')}
  <div class="wrap block">
    <form class="search-big" id="rf" role="search"><div style="flex:1"><label class="sr-only" for="r-q">Sail number</label><input id="r-q" type="search" placeholder="Search by sail number, e.g. 9412" autocomplete="off" inputmode="text"></div><button class="btn dark" type="submit">Search</button></form>
    <div id="res" aria-live="polite"></div>
    <p class="meta mt2">Own a 505 that is not listed? ${ctx.state.user ? html`Add it from <a class="lnk" href="#account">your account</a>.` : html`<a class="lnk" href="#login">Sign in</a> to add it.`}</p>
  </div>`);
  const out = $('#res', root), q = $('#r-q', root);
  const boatList = rows => html`<ul class="sail-list">${rows.map(b => html`<li><a href="#boat/${encodeURIComponent(b.sail_number)}"><span>#${b.sail_number}${b.name ? ' ' + b.name : ''}</span><span class="m">${[b.builder, b.year_built].filter(Boolean).join(' · ')}</span></a></li>`)}</ul>`;
  const showRecent = () => mount(out, html`${recent.length ? html`<div class="sec-h"><h2>Recent photos</h2></div><div class="photo-grid">${recent.map(p => html`<a href="#boat/${encodeURIComponent(p.sail_number)}"><div class="photo has"><img src="${p.url}" alt="Boat ${p.sail_number}" loading="lazy"></div><span class="lbl">#${p.sail_number}</span></a>`)}</div>` : ''}<div class="sec-h" style="margin-top:var(--s6,48px)"><h2>All boats (${all.length})</h2></div>${all.length ? boatList(all) : empty('No boats registered yet.')}`);
  let seq = 0;
  async function search() {
    const term = q.value.trim(), n = ++seq;
    if (!term) return showRecent();
    mount(out, loading('Searching'));
    try {
      const rows = await api.searchBoats(term);
      if (n !== seq) return;
      mount(out, rows.length ? boatList(rows) : empty(`No boats found starting with "${term}".`));
    } catch (e) { if (n === seq) mount(out, empty(e.message)); }
  }
  q.addEventListener('input', debounce(search, 250));
  $('#rf', root).addEventListener('submit', e => { e.preventDefault(); search(); });
  showRecent();
}
