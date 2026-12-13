import * as api from '../api.js';
import { html, mount, $, pageHero, empty, loading } from '../lib/dom.js';
import { classCard } from '../lib/cards.js';

export const title = 'Classifieds';

export default async function (root, ctx) {
  mount(root, html`${pageHero('Boats, sails & gear', 'Classifieds')}
  <div class="wrap block">
    <div class="sec-h"><div class="meta">Buyers and sellers contact each other directly. There is no on-site messaging.</div><a class="btn" href="${ctx.state.user ? '#sell' : '#login'}">Post a listing</a></div>
    <form class="filters" id="ff" role="search" aria-label="Filter listings">
      <div class="field"><label for="f-min">Min price ($)</label><input id="f-min" name="minPrice" type="number" min="0" step="100" inputmode="numeric"></div>
      <div class="field"><label for="f-max">Max price ($)</label><input id="f-max" name="maxPrice" type="number" min="0" step="100" inputmode="numeric"></div>
      <div class="field"><label for="f-loc">Region / location</label><input id="f-loc" name="location" placeholder="e.g. Ontario"></div>
      <div class="field"><label for="f-b">Builder</label><input id="f-b" name="builder" placeholder="e.g. Rondar"></div>
      <div class="row"><button class="btn dark" type="submit">Filter</button><button class="btn line" type="reset" id="reset">Reset</button></div>
    </form>
    <div id="grid" aria-live="polite"></div>
  </div>`);
  const grid = $('#grid', root), form = $('#ff', root);
  async function load() {
    const v = Object.fromEntries(new FormData(form));
    mount(grid, loading());
    const filters = { minPrice: +v.minPrice || 0, maxPrice: +v.maxPrice || 0, location: v.location.trim(), builder: v.builder.trim() };
    const rows = await api.listClassifieds({ filters });
    mount(grid, rows.length ? html`<div class="grid g3">${rows.map(classCard)}</div>` : empty('No listings match. Try widening your filters.'));
  }
  form.addEventListener('submit', e => { e.preventDefault(); load().catch(x => ctx.toast(x.message, 'err')); });
  form.addEventListener('reset', () => setTimeout(() => load().catch(x => ctx.toast(x.message, 'err'))));
  await load();
}
