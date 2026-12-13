import * as api from '../api.js';
import { html, mount, pageHero, empty, money, fmtDate, today } from '../lib/dom.js';

export const title = 'Membership';

export default async function (root, ctx) {
  const { user, profile } = ctx.state;
  const [tiers, mine] = await Promise.all([api.listTiers(), user ? api.myMemberships() : []]);
  const active = mine.find(m => m.paid_until >= today());
  const payUrl = t => `${t.stripe_payment_link}${t.stripe_payment_link.includes('?') ? '&' : '?'}client_reference_id=${encodeURIComponent(user.id)}&prefilled_email=${encodeURIComponent(user.email || '')}`;
  const action = t => !t.stripe_payment_link ? html`<button class="btn line" type="button" disabled>Online payment coming soon</button>`
    : !user ? html`<a class="btn dark" href="#login">Sign in to join</a>`
    : html`<a class="btn dark" href="${payUrl(t)}" target="_blank" rel="noopener">Pay with Stripe</a>`;
  mount(root, html`${pageHero('Join the class', 'Membership')}
  <div class="wrap block">
    ${user ? html`<div class="note" style="margin-bottom:32px">${active ? html`<b>You are a paid-up member</b> (${active.tier}, season ${active.season}), valid until ${fmtDate(active.paid_until)}.` : html`<b>You have a free account.</b> Choose a membership below to unlock member features.`}</div>` : ''}
    ${tiers.length ? html`<div class="tiers">${tiers.map(t => html`<div class="card tier hov"><h3>${t.name}</h3><div class="amt">${money(t.price_cents)}<small> CAD</small></div><p class="meta" style="flex:1">${t.description || ''}</p><div class="mt2">${action(t)}</div></div>`)}</div>` : empty('Membership options will be posted soon.')}
    <div class="who mt">
      <div class="card pad"><h3>Free account</h3><ul class="perk free"><li>Claim your boats in the registry</li><li>Upload measurement certificates</li><li>Add boat photos</li><li>Post classified listings</li></ul></div>
      <div class="card pad"><h3>Paid-up members</h3><ul class="perk"><li>Everything in a free account</li><li>Write news posts and regatta reports</li><li>See fleet member lists</li><li>Support the class</li></ul></div>
    </div>
    ${user ? '' : html`<p class="meta mt">Need an account first? <a class="lnk" href="#signup">Create one</a> or <a class="lnk" href="#login">sign in</a>.</p>`}
    ${mine.length ? html`<div class="card mt"><div class="pad" style="padding-bottom:0"><h3>Your payments</h3></div><div class="scroll"><table class="tbl"><thead><tr><th>Season</th><th>Tier</th><th>Paid until</th></tr></thead><tbody>${mine.map(m => html`<tr><td>${m.season}</td><td>${m.tier}</td><td>${fmtDate(m.paid_until)}</td></tr>`)}</tbody></table></div></div>` : ''}
  </div>`);
}
