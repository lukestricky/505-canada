import * as api from '../api.js';
import { html, mount, $, pageHero, empty, fmtDate } from '../lib/dom.js';
import { busy } from '../lib/ui.js';

export const title = 'Admin';

export default async function admin(root, ctx) {
  if (!ctx.state.admin) return mount(root, html`${pageHero('Admin', 'Admin')}<div class="wrap block"><div class="note">This page is for association admins.</div></div>`);
  const [members, tiers] = await Promise.all([api.listAllMembers(), api.listTiers()]);
  mount(root, html`${pageHero('Admin', 'Administration')}
  <div class="wrap block stack">
    <div class="admin"><span>The schedule is edited in a Google Sheet.</span><a class="btn sm dark" href="#schedule">View schedule</a></div>
    <form class="card pad" id="pay"><h3>Record a manual payment</h3><p class="meta mt2">For cash or e-transfer payments. Sets the member paid until Dec 31 of the season.</p>
      <div class="fgrid mt2">
        <div class="field"><label for="m-user">Person</label><select id="m-user" name="userId" required><option value="">Select a person</option>${members.map(m => html`<option value="${m.id}">${m.full_name || m.id}</option>`)}</select></div>
        <div class="field"><label for="m-tier">Tier</label><select id="m-tier" name="tier" required>${tiers.map(t => html`<option value="${t.code}">${t.name}</option>`)}</select></div>
        <div class="field"><label for="m-season">Season</label><input id="m-season" name="season" type="number" min="2000" max="2100" value="${api.SEASON}" required></div>
      </div><button class="btn dark" type="submit">Record payment</button><div class="err-msg" id="m-err" role="alert"></div></form>
    <div class="card"><div class="pad" style="padding-bottom:0"><h3>Members (${members.length})</h3></div>
      ${members.length ? html`<div class="scroll"><table class="tbl compact"><thead><tr><th>Name</th><th>Fleet</th><th>Status</th><th>Paid until</th><th>Admin</th></tr></thead><tbody>${members.map(m => html`<tr><td>${m.full_name || '—'}</td><td>${m.fleet || '—'}</td><td>${m.active ? html`<span class="badge b-ok">Paid-up</span>` : html`<span class="badge b-off">Free account</span>`}</td><td>${m.paid_until ? fmtDate(m.paid_until) : '—'}</td><td>${m.is_admin ? html`<span class="badge b-ok">Admin</span> ` : ''}<button class="btn sm" type="button" data-admin="${m.id}" data-to="${m.is_admin ? 'off' : 'on'}"${m.id === ctx.state.user?.id ? ' disabled title="You cannot remove your own admin access"' : ''}>${m.is_admin ? 'Remove admin' : 'Make admin'}</button></td></tr>`)}</tbody></table></div>` : empty('No accounts yet.')}</div>
  </div>`);
  $('.wrap.block', root).addEventListener('click', async e => {
    const b = e.target.closest('[data-admin]');
    if (!b || b.disabled) return;
    const m = members.find(x => x.id === b.dataset.admin), grant = b.dataset.to === 'on', who = m?.full_name || 'this person';
    const msg = grant ? `Give ${who} admin access? Admins can edit all content and record payments.` : `Remove admin access from ${who}?`;
    if (!(await ctx.confirm(grant ? 'Make admin' : 'Remove admin', msg, grant ? 'Make admin' : 'Remove', !grant))) return;
    try { await busy(b, () => api.setAdmin(m.id, grant)); ctx.toast(grant ? 'Admin access granted' : 'Admin access removed'); await admin(root, ctx); }
    catch (x) { ctx.toast(x.message, 'err'); }
  });
  $('#pay', root).addEventListener('submit', async e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target)), err = $('#m-err', root);
    if (!v.userId) return (err.textContent = 'Select a person.');
    err.textContent = '';
    const t = tiers.find(x => x.code === v.tier);
    try { await busy(e.submitter, () => api.recordManualPayment({ userId: v.userId, tier: v.tier, season: +v.season, amountCents: t?.price_cents })); ctx.toast('Payment recorded'); await admin(root, ctx); }
    catch (x) { err.textContent = x.message; }
  });
}
