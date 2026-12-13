import * as api from '../api.js';
import { html, mount, pageHero, empty } from '../lib/dom.js';

export const title = 'Fleet';

export default async function (root, ctx, slug) {
  const f = await api.getFleet(slug);
  if (!f) return mount(root, html`${pageHero('Fleet', 'Fleet not found')}<div class="wrap block">${empty('That fleet does not exist.')}<p style="text-align:center"><a class="btn dark" href="#fleets">All fleets</a></p></div>`);
  document.title = `${f.name} | 505 Canada`;
  const canSee = ctx.state.member || ctx.state.admin;
  const [boats, members] = await Promise.all([api.fleetBoats(f.id), canSee ? api.fleetMembers(f.id) : []]);
  mount(root, html`${pageHero('Fleet', f.name)}
  <div class="wrap block"><a class="crumb" href="#fleets">&larr; All fleets</a>
    <div class="two rev">
      <div class="card pad"><h3>About</h3><p style="margin:8px 0 16px">${f.description || 'No description yet.'}</p>
        <dl class="kv">${f.region ? html`<dt>Region</dt><dd>${f.region}</dd>` : ''}${f.captain_name ? html`<dt>Captain</dt><dd>${f.captain_name}</dd>` : ''}${f.contact_email ? html`<dt>Contact</dt><dd><a class="lnk" href="mailto:${f.contact_email}">${f.contact_email}</a></dd>` : ''}</dl></div>
      <div class="stack">
        <div class="card pad"><h3>Boats in this fleet</h3>${boats.length ? html`<ul class="sail-list mt2">${boats.map(b => html`<li><a href="#boat/${encodeURIComponent(b.sail_number)}"><span>#${b.sail_number}${b.name ? ' ' + b.name : ''}</span><span class="m">${b.builder || ''}</span></a></li>`)}</ul>` : empty('No boats linked to this fleet yet.')}</div>
        <div class="card"><div class="pad" style="padding-bottom:0"><h3>Members</h3></div>
          ${canSee ? (members.length ? html`<div class="scroll"><table class="tbl"><thead><tr><th>Name</th><th>Sail #</th><th>Status</th></tr></thead><tbody>${members.map(m => html`<tr><td>${m.full_name}</td><td>${(m.boats || []).join(', ') || '—'}</td><td>${m.is_member ? html`<span class="badge b-ok">Paid-up</span>` : html`<span class="badge b-off">Not a member</span>`}</td></tr>`)}</tbody></table></div>` : empty('No members listed for this fleet yet.'))
            : html`<div class="pad"><div class="note">Member list is visible to paid-up members. ${ctx.state.user ? html`<a class="lnk" href="#membership">See membership options</a>.` : html`<a class="lnk" href="#login">Sign in</a> or <a class="lnk" href="#membership">join</a>.`}</div></div>`}</div>
      </div>
    </div></div>`);
}
