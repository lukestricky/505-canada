import * as api from '../api.js';
import { html, mount, $, $$, pageHero, empty, eventDateText, parseDate, monthName, today } from '../lib/dom.js';
import { dialog, busy } from '../lib/ui.js';
import { REGIONS } from '../lib/cards.js';

export const title = 'Schedule';

const isPast = (e, t) => !!e.starts_on && (e.ends_on || e.starts_on) < t;

export default async function (root, ctx) {
  const admin = ctx.state.admin;
  let events = await api.listEvents(), showPast = false;
  const t = today();

  const card = e => html`<div class="ev ${isPast(e, t) ? 'dim' : ''}"><div class="card hov pad" style="padding:var(--s4) var(--s5)">
    <div class="d">${eventDateText(e) || e.date_label}</div>
    <h3>${e.url ? html`<a href="${e.url}" rel="noopener noreferrer" target="_blank">${e.title}</a>` : e.title}</h3>
    ${(e.venue || e.area) ? html`<div class="loc">${[e.venue, e.area].filter(Boolean).join(' · ')}</div>` : ''}
    <div class="row"><span class="tag ${e.region}">${REGIONS[e.region] || e.region}</span>${e.fleet ? html`<span class="tag">${e.fleet.name}</span>` : ''}${e.tentative ? html`<span class="badge b-warn">Tentative</span>` : ''}</div>
    ${e.note ? html`<div class="ev-note">${e.note}</div>` : ''}
    ${admin ? html`<div class="card-actions actions"><button class="btn line sm" data-edit="${e.id}" type="button">Edit</button><button class="btn line sm" data-del="${e.id}" type="button">Delete</button></div>` : ''}
  </div></div>`;

  function draw() {
    const past = events.filter(e => isPast(e, t));
    const list = events.filter(e => showPast || !isPast(e, t));
    const groups = new Map();
    for (const e of list) {
      const k = e.starts_on ? `${monthName(parseDate(e.starts_on).getMonth())} ${parseDate(e.starts_on).getFullYear()}` : 'Dates to be announced';
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e);
    }
    mount(root, html`${pageHero('Season calendar', 'Schedule')}
    <div class="wrap block" style="max-width:860px">
      ${admin ? html`<div class="admin"><span>Admin mode: add, edit and delete events.</span><button class="btn sm dark" id="add" type="button">Add event</button></div>` : ''}
      ${past.length ? html`<button class="btn line sm show-past" id="past" type="button" aria-pressed="${showPast}">${showPast ? 'Hide' : 'Show'} past events (${past.length})</button>` : ''}
      ${list.length ? [...groups].map(([m, evs]) => html`<div class="month">${m}</div><div class="tl">${evs.map(card)}</div>`) : empty('No upcoming events are listed yet.')}
    </div>`);
    $('#past', root)?.addEventListener('click', () => { showPast = !showPast; draw(); });
    $('#add', root)?.addEventListener('click', () => edit({}));
    $$('[data-edit]', root).forEach(b => b.onclick = () => edit(events.find(e => e.id == b.dataset.edit)));
    $$('[data-del]', root).forEach(b => b.onclick = async () => {
      const e = events.find(x => x.id == b.dataset.del);
      if (!await ctx.confirm('Delete event', `Delete "${e.title}"? This cannot be undone.`, 'Delete', true)) return;
      try { await api.deleteEvent(e.id); events = events.filter(x => x.id !== e.id); draw(); ctx.toast('Event deleted'); } catch (err) { ctx.toast(err.message, 'err'); }
    });
  }

  async function edit(ev) {
    const fleets = await api.listFleets();
    const saved = await dialog(html`<h3>${ev.id ? 'Edit event' : 'Add event'}</h3>
      <form id="evf" class="fgrid" novalidate>
        <div class="field full"><label for="e-title">Title</label><input id="e-title" name="title" required value="${ev.title || ''}"></div>
        <div class="field"><label for="e-start">Starts</label><input id="e-start" name="starts_on" type="date" value="${ev.starts_on || ''}"></div>
        <div class="field"><label for="e-end">Ends (optional)</label><input id="e-end" name="ends_on" type="date" value="${ev.ends_on || ''}"></div>
        <div class="field full"><label for="e-label">Date label (if exact dates are not set)</label><input id="e-label" name="date_label" value="${ev.date_label || ''}"></div>
        <div class="field"><label for="e-venue">Venue</label><input id="e-venue" name="venue" value="${ev.venue || ''}"></div>
        <div class="field"><label for="e-area">Area</label><input id="e-area" name="area" value="${ev.area || ''}"></div>
        <div class="field"><label for="e-region">Region</label><select id="e-region" name="region">${Object.entries(REGIONS).map(([k, v]) => html`<option value="${k}" ${(ev.region || 'ca') === k ? 'selected' : ''}>${v}</option>`)}</select></div>
        <div class="field"><label for="e-fleet">Fleet</label><select id="e-fleet" name="fleet_id"><option value="">None</option>${fleets.map(f => html`<option value="${f.id}" ${ev.fleet_id == f.id ? 'selected' : ''}>${f.name}</option>`)}</select></div>
        <div class="field full"><label for="e-url">Link (optional)</label><input id="e-url" name="url" type="url" value="${ev.url || ''}"></div>
        <div class="field full"><label for="e-note">Note</label><input id="e-note" name="note" value="${ev.note || ''}"></div>
        <div class="field full"><label style="display:flex;gap:10px;align-items:center;font-weight:600"><input type="checkbox" name="tentative" style="width:auto" ${ev.tentative ? 'checked' : ''}> Tentative</label></div>
        <div class="full err-msg" id="e-err" role="alert"></div>
        <div class="full row end"><button class="btn line" type="button" data-cancel>Cancel</button><button class="btn dark" type="submit">Save</button></div>
      </form>`, (d, close) => {
      d.querySelector('[data-cancel]').onclick = () => close(null);
      d.querySelector('#evf').onsubmit = async e => {
        e.preventDefault();
        const f = new FormData(e.target), v = Object.fromEntries(f);
        if (!v.title.trim()) return (d.querySelector('#e-err').textContent = 'Title is required.');
        if (!v.starts_on && !v.date_label.trim()) return (d.querySelector('#e-err').textContent = 'Set a start date or a date label.');
        try { close(await busy(e.submitter, () => api.upsertEvent({ ...ev, ...v, fleet_id: v.fleet_id || null, tentative: !!f.get('tentative') }))); }
        catch (err) { d.querySelector('#e-err').textContent = err.message; }
      };
    });
    if (!saved) return;
    events = await api.listEvents();
    draw(); ctx.toast('Event saved');
  }
  draw();
}
