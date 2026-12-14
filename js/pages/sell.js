import * as api from '../api.js';
import { html, mount, $, pageHero } from '../lib/dom.js';
import { busy } from '../lib/ui.js';

export const title = 'Post a listing';

export default async function (root, ctx) {
  const { user, profile } = ctx.state;
  if (!user) return mount(root, html`${pageHero('Classifieds', 'Post a listing')}<div class="wrap block"><div class="note">Please <a class="lnk" href="#login">sign in</a> to post a listing. A free account is enough.</div></div>`);
  const boats = await api.myBoats();
  mount(root, html`${pageHero('Classifieds', 'Post a listing')}
  <div class="wrap block" style="max-width:820px"><form class="card pad" id="sf" novalidate>
    <div class="fgrid">
      <div class="field full"><label for="s-boat">Boat</label><select id="s-boat" name="boat">${boats.map(b => html`<option value="${b.id}">#${b.sail_number}${b.name ? ' ' + b.name : ''}</option>`)}<option value="">Another sail number</option></select>
        <div class="hint">Photos you add here also appear on the boat's registry page. If the sail number is not in the registry yet, it is created and linked to you.</div></div>
      <div class="field" id="s-sail-wrap"><label for="s-sail">Sail number</label><input id="s-sail" name="sail" inputmode="text" autocomplete="off"></div>
      <div class="field" id="s-new1"><label for="s-builder">Builder (new boats)</label><input id="s-builder" name="builder"></div>
      <div class="field full"><label for="s-title">Listing title</label><input id="s-title" name="title" required maxlength="120" placeholder="e.g. Race-ready 505, two suits of sails"></div>
      <div class="field"><label for="s-price">Price (CAD)</label><input id="s-price" name="price" type="number" min="0" step="50" inputmode="numeric"></div>
      <div class="field"><label for="s-loc">Location</label><input id="s-loc" name="location" placeholder="City, province"></div>
      <div class="field full"><label for="s-desc">Description</label><textarea id="s-desc" name="description"></textarea></div>
      <div class="field"><label for="s-email">Contact email</label><input id="s-email" name="email" type="email" value="${user.email || ''}"></div>
      <div class="field"><label for="s-phone">Contact phone (optional)</label><input id="s-phone" name="phone" type="tel"></div>
      <div class="field full"><label for="s-photos">Photos</label><input id="s-photos" name="photos" type="file" accept="image/*" multiple><div class="hint">Resized to 1600px before upload.</div></div>
    </div>
    <p class="meta">Your name (${profile?.full_name || 'from your account'}) and the contact details above are shown publicly on the listing.</p>
    <div class="err-msg" id="s-err" role="alert"></div>
    <div class="row end mt2"><a class="btn line" href="#classifieds">Cancel</a><button class="btn dark" type="submit">Publish listing</button></div>
  </form></div>`);
  const sel = $('#s-boat', root);
  const sync = () => { const own = !!sel.value; $('#s-sail-wrap', root).hidden = own; $('#s-new1', root).hidden = own; };
  sel.addEventListener('change', sync); sync();
  $('#sf', root).addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, v = Object.fromEntries(new FormData(f)), err = $('#s-err', root);
    err.textContent = '';
    if (!v.title.trim()) return (err.textContent = 'Please enter a listing title.');
    if (!v.boat && !v.sail.trim()) return (err.textContent = 'Please enter a sail number.');
    if (!v.email.trim() && !v.phone.trim()) return (err.textContent = 'Add an email or phone number so buyers can reach you.');
    try {
      const c = await busy(e.submitter, async () => {
        const boatId = v.boat ? +v.boat : (await api.claimOrCreateBoat(v.sail, { builder: v.builder })).boat.id;
        const c = await api.createClassified({ boatId, title: v.title.trim(), priceCents: v.price === '' ? null : Math.round(+v.price * 100), location: v.location.trim(), description: v.description.trim(), contactEmail: v.email.trim(), contactPhone: v.phone.trim() });
        for (const file of f.elements.photos.files) await api.uploadBoatPhoto(boatId, file, { classifiedId: c.id });
        return c;
      });
      ctx.toast('Listing published'); ctx.go('listing/' + c.id);
    } catch (x) { err.textContent = x.message; }
  });
}
