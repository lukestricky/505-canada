import * as api from '../api.js';
import { html, mount, pageHero, empty, initials } from '../lib/dom.js';

export const title = 'Fleets';

export default async function (root) {
  const fleets = await api.listFleets();
  mount(root, html`${pageHero('Find your people', 'Fleets')}<div class="wrap block">${fleets.length ? html`<div class="grid g2">${fleets.map(f => html`<a class="card" href="#fleet/${encodeURIComponent(f.slug)}"><div class="pad" style="display:flex;gap:20px;align-items:center"><div class="avatar" style="border-radius:14px;flex:none">${initials(f.name)}</div><div><h3 style="margin:0">${f.name}</h3>${f.region ? html`<div class="meta">${f.region}</div>` : ''}<p style="margin-top:6px">${f.description || ''}</p></div></div></a>`)}</div>` : empty('No fleets listed yet.')}</div>`);
}
