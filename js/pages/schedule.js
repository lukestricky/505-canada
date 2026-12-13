import * as api from '../api.js';
import { html, mount, $, pageHero, empty, eventDateText, parseDate, monthName, today } from '../lib/dom.js';
import { SCHEDULE_CSV_URL, SCHEDULE_EDIT_URL } from '../config.js';
import { REGIONS } from '../lib/cards.js';

export const title = 'Schedule';

const isPast = (e, t) => !!e.starts_on && (e.ends_on || e.starts_on) < t;

export default async function (root, ctx) {
  const admin = ctx.state.admin;
  const t = today();
  let events, showPast = false;
  try { events = await api.listEvents(); }
  catch (e) {
    console.warn(e);
    return mount(root, html`${pageHero('Season calendar', 'Schedule')}<div class="wrap block" style="max-width:860px"><div class="notice err" role="alert"><h2>Could not load the schedule</h2><p>${e.message} Try again shortly, or open the <a href="${SCHEDULE_EDIT_URL || SCHEDULE_CSV_URL}" rel="noopener noreferrer" target="_blank">schedule sheet</a> directly.</p></div></div>`);
  }

  const card = e => html`<div class="ev ${isPast(e, t) ? 'dim' : ''}"><div class="card hov pad" style="padding:var(--s4) var(--s5)">
    <div class="d">${e.date_label && e.starts_on ? `${e.date_label} ${parseDate(e.starts_on).getFullYear()}` : eventDateText(e)}</div>
    <h3>${e.url ? html`<a href="${e.url}" rel="noopener noreferrer" target="_blank">${e.title}</a>` : e.title}</h3>
    ${(e.venue || e.area) ? html`<div class="loc">${[e.venue, e.area].filter(Boolean).join(' · ')}</div>` : ''}
    <div class="row"><span class="tag ${e.region}">${REGIONS[e.region] || e.region}</span>${e.tentative ? html`<span class="badge b-warn">Tentative</span>` : ''}</div>
    ${e.note ? html`<div class="ev-note">${e.note}</div>` : ''}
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
      ${admin ? html`<div class="admin"><span>The schedule is read from a Google Sheet. Changes appear here within about 5 minutes.</span>${SCHEDULE_EDIT_URL ? html`<a class="btn sm dark" href="${SCHEDULE_EDIT_URL}" rel="noopener noreferrer" target="_blank">Edit in Google Sheets</a>` : ''}</div>` : ''}
      ${past.length ? html`<button class="btn line sm show-past" id="past" type="button" aria-pressed="${showPast}">${showPast ? 'Hide' : 'Show'} past events (${past.length})</button>` : ''}
      ${list.length ? [...groups].map(([m, evs]) => html`<div class="month">${m}</div><div class="tl">${evs.map(card)}</div>`) : empty('No upcoming events are listed yet.')}
    </div>`);
    $('#past', root)?.addEventListener('click', () => { showPast = !showPast; draw(); });
  }
  draw();
}
