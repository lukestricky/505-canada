import * as api from '../api.js';
import { html, mount, $, $$, pageHero, empty, money, fmtDate } from '../lib/dom.js';

export const title = 'Listing';

export default async function (root, ctx, id) {
  const c = await api.getClassified(id);
  if (!c) return mount(root, html`${pageHero('Listing', 'Listing not found')}<div class="wrap block">${empty('That listing does not exist or is no longer public.')}<p style="text-align:center"><a class="btn dark" href="#classifieds">Back to classifieds</a></p></div>`);
  document.title = `${c.title} | 505 Canada`;
  const { user, admin } = ctx.state;
  const canManage = user && (c.seller_id === user.id || admin);
  const b = c.boat || {};
  const statusBadge = { sold: ['b-off', 'Sold'], withdrawn: ['b-off', 'Withdrawn'] }[c.status];
  mount(root, html`${pageHero('Listing', c.title)}
  <div class="wrap block">
    <a class="crumb" href="#classifieds">&larr; Back to classifieds</a>
    <div class="two">
      <div>
        ${c.photos.length ? html`<div class="gal-scroll" tabindex="0" role="region" aria-label="Photo gallery">${c.photos.map((p, i) => html`<div class="photo has"><img src="${p.url}" alt="${p.caption || `${c.title}, photo ${i + 1}`}" ${i ? 'loading="lazy"' : ''}>${p.caption ? html`<div class="cap">${p.caption}</div>` : ''}</div>`)}</div>` : html`<div class="photo" style="border-radius:var(--r)"><span>No photos</span></div>`}
        <div class="card pad mt"><h3>Description</h3><p style="margin-top:8px;white-space:pre-line">${c.description || 'No description provided.'}</p></div>
      </div>
      <div>
        <div class="card pad">
          ${statusBadge ? html`<span class="badge ${statusBadge[0]}" style="margin-bottom:8px">${statusBadge[1]}</span>` : ''}
          <div class="price">${money(c.price_cents)}</div>
          <dl class="kv mt2"><dt>Sail #</dt><dd><a class="lnk" href="#boat/${encodeURIComponent(b.sail_number)}">${b.sail_number}</a></dd>
            ${b.name ? html`<dt>Name</dt><dd>${b.name}</dd>` : ''}${b.builder ? html`<dt>Builder</dt><dd>${b.builder}</dd>` : ''}${b.year_built ? html`<dt>Year</dt><dd>${b.year_built}</dd>` : ''}${b.hull_colour ? html`<dt>Hull</dt><dd>${b.hull_colour}</dd>` : ''}
            <dt>Location</dt><dd>${c.location || '—'}</dd><dt>Posted</dt><dd>${fmtDate(c.created_at)}</dd></dl>
          <p class="mt2"><a class="btn line sm" href="#boat/${encodeURIComponent(b.sail_number)}">View boat in registry</a></p>
        </div>
        <div class="card pad mt"><h3>Contact seller</h3><p class="meta" style="margin:4px 0 16px">Contact directly. No on-site messaging.</p>
          <dl class="kv"><dt>Name</dt><dd>${c.seller?.full_name || '—'}</dd>
            <dt>Email</dt><dd>${c.contact_email ? html`<a class="lnk" href="mailto:${c.contact_email}">${c.contact_email}</a>` : '—'}</dd>
            <dt>Phone</dt><dd>${c.contact_phone ? html`<a class="lnk" href="tel:${c.contact_phone.replace(/[^+\d]/g, '')}">${c.contact_phone}</a>` : '—'}</dd></dl></div>
        ${canManage ? html`<div class="card pad mt"><h3>Manage listing</h3><div class="card-actions mt2">
          ${c.status === 'active' ? html`<button class="btn dark sm" data-st="sold" type="button">Mark sold</button><button class="btn line sm" data-st="withdrawn" type="button">Withdraw</button>` : html`<button class="btn dark sm" data-st="active" type="button">Reactivate</button>`}</div></div>` : ''}
      </div>
    </div>
  </div>`);
  $$('[data-st]', root).forEach(btn => btn.addEventListener('click', async () => {
    const st = btn.dataset.st;
    if (st !== 'active' && !await ctx.confirm(st === 'sold' ? 'Mark as sold' : 'Withdraw listing', 'The listing will no longer appear in the public classifieds.', 'Confirm')) return;
    try { await api.updateClassified(c.id, { status: st }); ctx.toast('Listing updated'); await (await import('./listing.js')).default(root, ctx, id); } catch (e) { ctx.toast(e.message, 'err'); }
  }));
}
