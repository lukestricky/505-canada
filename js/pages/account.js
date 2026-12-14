import * as api from '../api.js';
import { html, mount, $, $$, pageHero, initials, fmtDate, today } from '../lib/dom.js';
import { busy } from '../lib/ui.js';

export const title = 'My account';

export default async function account(root, ctx) {
  const { user, profile, member, admin } = ctx.state;
  if (!user || !profile) return mount(root, html`${pageHero('Account', 'My account')}<div class="wrap block"><div class="note">Please <a class="lnk" href="#login">sign in</a> to see your account.</div></div>`);
  const [fleets, boats, mine] = await Promise.all([api.listFleets(), api.myBoats(), api.myMemberships()]);
  const active = mine.find(m => m.paid_until >= today());
  mount(root, html`${pageHero('Signed in', 'My account')}
  <div class="wrap block">
    ${profile.birth_date ? '' : html`<div class="admin" role="alert"><span>Please add your birth date to complete your profile.</span></div>`}
    <div class="grid g2" style="align-items:start">
      <div class="stack">
        <form class="card pad" id="pf" novalidate>
          <div style="display:flex;gap:16px;align-items:center;margin-bottom:24px"><div class="avatar">${initials(profile.full_name)}</div><div><h3 style="margin:0">${profile.full_name || 'Unnamed'}</h3><div class="meta">${user.email}</div></div></div>
          <div class="field"><label for="a-name">Full name</label><input id="a-name" name="full_name" value="${profile.full_name || ''}" required></div>
          <div class="field"><label for="a-bd">Birth date</label><input id="a-bd" name="birth_date" type="date" max="${today()}" value="${profile.birth_date || ''}"><div class="hint">Private. Only you and association admins can see it.</div></div>
          <div class="field"><label for="a-fleet">Home fleet</label><select id="a-fleet" name="home_fleet_id"><option value="">No fleet</option>${fleets.map(f => html`<option value="${f.id}" ${profile.home_fleet_id == f.id ? 'selected' : ''}>${f.name}</option>`)}</select></div>
          <button class="btn dark" type="submit">Save profile</button><div class="err-msg" id="a-err" role="alert"></div>
        </form>
        <div class="card pad"><h3>Membership</h3>
          <dl class="kv mt2"><dt>Status</dt><dd>${member ? html`<span class="badge b-ok">${admin && !active ? 'Admin' : 'Paid-up member'}</span>` : html`<span class="badge b-off">Free account</span>`}</dd>
            ${active ? html`<dt>Tier</dt><dd>${active.tier}</dd><dt>Valid until</dt><dd>${fmtDate(active.paid_until)}</dd>` : ''}</dl>
          <p class="mt2"><a class="btn line sm" href="#membership">${active ? 'Renew or change' : 'See membership options'}</a> ${admin ? html`<a class="btn line sm" href="#admin">Admin</a>` : ''}</p></div>
        <form class="card pad" id="pwf"><h3>Change password</h3><div class="field mt2"><label for="a-pw">New password</label><input id="a-pw" name="pw" type="password" minlength="8" autocomplete="new-password"></div><button class="btn line sm" type="submit">Update password</button><div class="err-msg" id="pw-err" role="alert"></div></form>
        <button class="btn line" id="out" type="button">Sign out</button>
      </div>
      <div class="card pad"><h3>My boats</h3>
        <div id="boats" class="mt2">${boats.length ? boats.map(b => html`<div class="sail" style="flex-wrap:wrap;gap:8px"><span>#${b.sail_number}${b.name ? ' ' + b.name : ''}</span><span class="row"><a class="btn line sm" href="#boat/${encodeURIComponent(b.sail_number)}">Photos &amp; certificate</a><button data-un="${b.id}" type="button">Remove</button></span></div>`) : html`<p class="meta">You have not claimed any boats yet.</p>`}</div>
        <form class="addrow" id="cf"><input name="sail" placeholder="Add sail number" aria-label="Sail number" required autocomplete="off"><button class="btn dark" type="submit">Claim boat</button></form>
        <div class="hint">If the number is in the registry you become a co-owner. If not, it is created for you.</div><div class="err-msg" id="c-err" role="alert"></div>
      </div>
    </div>
  </div>`);
  const reload = () => account(root, ctx);
  $('#pf', root).addEventListener('submit', async e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target)), err = $('#a-err', root);
    if (!v.full_name.trim()) return (err.textContent = 'Name is required.');
    err.textContent = '';
    try { await busy(e.submitter, () => api.updateProfile(user.id, { full_name: v.full_name.trim(), birth_date: v.birth_date, home_fleet_id: v.home_fleet_id || null })); await ctx.reloadAuth(); ctx.toast('Profile saved'); await reload(); }
    catch (x) { err.textContent = x.message; }
  });
  $('#pwf', root).addEventListener('submit', async e => {
    e.preventDefault();
    const pw = e.target.elements.pw.value, err = $('#pw-err', root);
    if (pw.length < 8) return (err.textContent = 'Password must be at least 8 characters.');
    err.textContent = '';
    try { await busy(e.submitter, () => api.updatePassword(pw)); e.target.elements.pw.value = ''; ctx.toast('Password updated'); } catch (x) { err.textContent = x.message; }
  });
  $('#cf', root).addEventListener('submit', async e => {
    e.preventDefault();
    const sail = e.target.elements.sail.value.trim(), err = $('#c-err', root);
    if (!api.normSail(sail)) return (err.textContent = 'Enter a sail number.');
    err.textContent = '';
    try { const r = await busy(e.submitter, () => api.claimOrCreateBoat(sail)); ctx.toast(r.created ? 'Boat added and claimed' : 'Boat claimed'); await reload(); }
    catch (x) { err.textContent = x.message; }
  });
  $$('[data-un]', root).forEach(b => b.addEventListener('click', async () => {
    if (!await ctx.confirm('Remove boat', 'Remove yourself as an owner of this boat?', 'Remove', true)) return;
    try { await api.unclaimBoat(+b.dataset.un); await reload(); } catch (x) { ctx.toast(x.message, 'err'); }
  }));
  $('#out', root).addEventListener('click', async () => { try { await api.signOut(); await ctx.reloadAuth(); ctx.go('home'); } catch (x) { ctx.toast(x.message, 'err'); } });
}
