import * as api from '../api.js';
import { html, mount, $, $$, pageHero, empty, money, fmtDate } from '../lib/dom.js';
import { dialog, busy } from '../lib/ui.js';

export const title = 'Boat';

export default async function boatPage(root, ctx, sailParam) {
  const sail = api.normSail(sailParam);
  const boat = await api.getBoat(sail);
  const { user, admin } = ctx.state;
  if (!boat) {
    return mount(root, html`${pageHero('Boat registry', `505 #${sail}`)}<div class="wrap block">${empty('This sail number is not in the registry yet.')}
      <p style="text-align:center">${user ? html`<button class="btn dark" id="add" type="button">Add #${sail} and claim it</button>` : html`<a class="btn dark" href="#login">Sign in to add it</a>`} <a class="btn line" href="#registry">Back to registry</a></p></div>`),
      $('#add', root)?.addEventListener('click', async e => {
        try { await busy(e.target, () => api.claimOrCreateBoat(sail)); ctx.toast('Boat added'); await boatPage(root, ctx, sail); } catch (x) { ctx.toast(x.message, 'err'); }
      });
  }
  document.title = `505 #${boat.sail_number} | 505 Canada`;
  const owned = !!user && boat.owners.some(o => o.id === user.id);
  const canEdit = owned || admin;
  const cert = boat.certificates[0];
  const reload = () => boatPage(root, ctx, sail);

  mount(root, html`${pageHero('Boat registry', `505 #${boat.sail_number}${boat.name ? ' — ' + boat.name : ''}`)}
  <div class="wrap block">
    <a class="crumb" href="#registry">&larr; Back to registry</a>
    <div class="two">
      <div class="stack">
        ${boat.photos.length ? html`<div class="gal-scroll ${boat.photos.length > 1 ? 'multi' : ''}" tabindex="0" role="region" aria-label="Photo gallery">${boat.photos.map((p, i) => html`<div class="photo has"><img src="${p.url}" alt="${p.caption || `Boat ${boat.sail_number}, photo ${i + 1}`}" ${i > 1 ? 'loading="lazy"' : ''}>${p.caption ? html`<div class="cap">${p.caption}</div>` : ''}${(user && (p.uploaded_by === user.id || admin)) ? html`<button class="btn sm danger" style="position:absolute;top:8px;right:8px;z-index:3" data-delphoto="${p.id}" type="button" aria-label="Delete photo">Delete</button>` : ''}</div>`)}</div>` : html`<div class="photo" style="border-radius:var(--r)"><span>No photos yet</span></div>`}
        ${canEdit ? html`<form class="card pad" id="pf"><h3>Add photos</h3><p class="meta mt2">Photos are resized to 1600px before upload.</p>
          <div class="field mt2"><label for="p-files">Photos</label><input id="p-files" name="files" type="file" accept="image/*" multiple required></div>
          <div class="field"><label for="p-cap">Caption (optional)</label><input id="p-cap" name="caption" maxlength="140"></div>
          <button class="btn dark" type="submit">Upload</button><div class="err-msg" id="p-err" role="alert"></div></form>` : ''}
        <div class="card pad"><h3>Measurement certificate</h3>
          ${cert ? html`<div class="cert"><div><b>Current certificate</b><div class="meta">${cert.issued_on ? 'Issued ' + fmtDate(cert.issued_on) : 'Issue date not recorded'}${cert.measurer ? ' · Measurer: ' + cert.measurer : ''}</div></div><a class="btn line sm" href="${cert.url}" target="_blank" rel="noopener noreferrer">Open certificate</a></div>`
            : html`<p class="meta mt2">No certificate on file.</p>`}
          ${boat.certificates.length > 1 ? html`<h4 class="mt2">History</h4>${boat.certificates.slice(1).map(c => html`<div class="cert"><span class="meta">${c.issued_on ? fmtDate(c.issued_on) : 'Undated'}${c.measurer ? ' · ' + c.measurer : ''}</span><a class="lnk" href="${c.url}" target="_blank" rel="noopener noreferrer">Open</a></div>`)}` : ''}
          ${canEdit ? html`<form id="cf" class="mt"><h4>Upload a certificate</h4>
            <div class="fgrid mt2"><div class="field full"><label for="c-file">File (PDF, JPG or PNG, up to 10 MB)</label><input id="c-file" name="file" type="file" accept="application/pdf,image/jpeg,image/png" required></div>
            <div class="field"><label for="c-date">Issued on</label><input id="c-date" name="issuedOn" type="date"></div>
            <div class="field"><label for="c-meas">Measurer</label><input id="c-meas" name="measurer"></div></div>
            <button class="btn dark" type="submit">Upload certificate</button><div class="err-msg" id="c-err" role="alert"></div></form>` : ''}
        </div>
      </div>
      <div class="stack">
        <div class="card pad"><h3>Details</h3>
          <dl class="kv mt2"><dt>Sail #</dt><dd>${boat.sail_number}</dd>${boat.name ? html`<dt>Name</dt><dd>${boat.name}</dd>` : ''}${boat.builder ? html`<dt>Builder</dt><dd>${boat.builder}</dd>` : ''}${boat.year_built ? html`<dt>Year</dt><dd>${boat.year_built}</dd>` : ''}${boat.hull_colour ? html`<dt>Hull</dt><dd>${boat.hull_colour}</dd>` : ''}</dl>
          ${boat.notes ? html`<p class="mt2" style="white-space:pre-line">${boat.notes}</p>` : ''}
          ${canEdit || admin ? html`<p class="mt2">${canEdit ? html`<button class="btn line sm" id="edit" type="button">Edit details</button>` : ''} ${admin ? html`<button class="btn sm danger" id="delboat" type="button">Delete boat</button>` : ''}</p>` : ''}</div>
        <div class="card pad"><h3>${boat.owners.length === 1 ? 'Owner' : 'Owners'}</h3>
          ${boat.owners.length ? html`<ul class="res-list mt2">${boat.owners.map(o => html`<li><b>${o.full_name || 'Member'}</b>${o.fleet ? html` &middot; <a class="lnk" href="#fleet/${encodeURIComponent(o.fleet.slug)}">${o.fleet.name}</a>` : ''}</li>`)}</ul>` : html`<p class="meta mt2">Nobody has claimed this boat yet.</p>`}
          ${user ? html`<p class="mt2">${owned ? html`<button class="btn line sm" id="unclaim" type="button">Remove me</button>` : html`<button class="btn dark sm" id="claim" type="button">I own this boat</button>`}</p>` : html`<p class="meta mt2"><a class="lnk" href="#login">Sign in</a> to claim this boat.</p>`}</div>
        ${boat.classified ? html`<a class="card pad" href="#listing/${boat.classified.id}"><span class="tag">For sale</span><h3>${boat.classified.title}</h3><div class="price">${money(boat.classified.price_cents)}</div></a>` : ''}
      </div>
    </div>
  </div>`);

  const run = (fn, msg) => async e => { try { await fn(e); ctx.toast(msg); await reload(); } catch (x) { ctx.toast(x.message, 'err'); } };
  $('#claim', root)?.addEventListener('click', run(e => busy(e.target, () => api.claimBoat(boat.id)), 'Boat claimed'));
  $('#unclaim', root)?.addEventListener('click', async e => {
    if (await ctx.confirm('Remove yourself', `Remove yourself as an owner of #${boat.sail_number}?`, 'Remove', true)) run(() => api.unclaimBoat(boat.id), 'Removed')(e);
  });
  $('#delboat', root)?.addEventListener('click', async e => {
    if (!await ctx.confirm('Delete boat', `Delete #${boat.sail_number} from the registry? Its owners, photos, certificates and any listing are removed too. This cannot be undone.`, 'Delete boat', true)) return;
    try { await busy(e.target, () => api.deleteBoat(boat)); ctx.toast('Boat deleted'); location.hash = '#registry'; } catch (x) { ctx.toast(x.message, 'err'); }
  });
  $$('[data-delphoto]', root).forEach(b => b.addEventListener('click', async e => {
    if (await ctx.confirm('Delete photo', 'Delete this photo from the registry?', 'Delete', true)) run(() => api.deleteBoatPhoto(boat.photos.find(p => p.id == b.dataset.delphoto)), 'Photo deleted')(e);
  }));
  $('#pf', root)?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, err = $('#p-err', root);
    err.textContent = '';
    try {
      await busy(e.submitter, async () => { for (const file of f.elements.files.files) await api.uploadBoatPhoto(boat.id, file, { caption: f.elements.caption.value.trim() }); });
      ctx.toast('Photos uploaded'); await reload();
    } catch (x) { err.textContent = x.message; }
  });
  $('#cf', root)?.addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, err = $('#c-err', root);
    err.textContent = '';
    try {
      await busy(e.submitter, () => api.uploadCertificate(boat.id, f.elements.file.files[0], { issuedOn: f.elements.issuedOn.value, measurer: f.elements.measurer.value.trim() }));
      ctx.toast('Certificate uploaded'); await reload();
    } catch (x) { err.textContent = x.message; }
  });
  $('#edit', root)?.addEventListener('click', async () => {
    const saved = await dialog(html`<h3>Edit boat details</h3><form id="bf" class="fgrid">
      <div class="field"><label for="b-name">Boat name</label><input id="b-name" name="name" value="${boat.name || ''}"></div>
      <div class="field"><label for="b-builder">Builder</label><input id="b-builder" name="builder" value="${boat.builder || ''}"></div>
      <div class="field"><label for="b-year">Year built</label><input id="b-year" name="year_built" type="number" min="1955" max="2100" value="${boat.year_built || ''}"></div>
      <div class="field"><label for="b-hull">Hull colour</label><input id="b-hull" name="hull_colour" value="${boat.hull_colour || ''}"></div>
      <div class="field full"><label for="b-notes">Notes</label><textarea id="b-notes" name="notes" style="min-height:90px">${boat.notes || ''}</textarea></div>
      <div class="full err-msg" id="b-err" role="alert"></div>
      <div class="full row end"><button class="btn line" type="button" data-cancel>Cancel</button><button class="btn dark" type="submit">Save</button></div></form>`, (d, close) => {
      d.querySelector('[data-cancel]').onclick = () => close(null);
      d.querySelector('#bf').onsubmit = async e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(e.target));
        try { close(await busy(e.submitter, () => api.updateBoat(boat.id, { ...v, year_built: v.year_built ? +v.year_built : null }))); } catch (x) { d.querySelector('#b-err').textContent = x.message; }
      };
    });
    if (saved) { ctx.toast('Boat updated'); await reload(); }
  });
}
