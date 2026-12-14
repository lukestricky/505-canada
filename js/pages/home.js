import * as api from '../api.js';
import { html, mount, empty, waves, eventDateText, parseDate, today } from '../lib/dom.js';
import { newsCard, classCard, REGIONS } from '../lib/cards.js';

export const title = 'Home';

export default async function (root, ctx) {
  const [events, posts, cls] = await Promise.all([api.listEvents().catch(() => []), api.isConfigured ? api.listPosts({ page: 1, pageSize: 3 }) : { items: [] }, api.isConfigured ? api.listClassifieds({ limit: 3 }) : []]);
  const t = today();
  const next = events.find(e => e.starts_on && (e.ends_on || e.starts_on) >= t);
  const nd = next && parseDate(next.starts_on);
  mount(root, html`
  <div class="hero">
    <div class="hero-bg"></div>
    <div class="wrap">
      <div class="eyebrow">Canadian International 505 Association</div>
      <h1>Two sails. Two sailors. One very fast dinghy.</h1>
      <p class="lead">The home of 505 racing across Canada. Find regattas, buy and sell boats, look up any boat in the registry, connect with your fleet, and keep your membership in order.</p>
      <div class="cta"><a class="btn" href="#schedule">View the schedule</a><a class="btn ghost" href="#membership">Become a member</a></div>
    </div>${waves}
  </div>
  <div class="wrap">
    ${next ? html`<div class="card next pad">
      <div class="datebox"><small>${new Intl.DateTimeFormat('en-CA', { month: 'short' }).format(nd).toUpperCase()}</small><b>${nd.getDate()}</b></div>
      <div><span class="tag">Next event</span><h3>${next.title}</h3><div class="meta">${[next.venue, next.area, eventDateText(next), REGIONS[next.region]].filter(Boolean).join(' · ')}${next.tentative ? ' · Tentative' : ''}</div></div>
      <a class="btn dark" href="#schedule">Full schedule</a></div>`
    : html`<div class="card next pad"><div><span class="tag">Next event</span><h3>No upcoming events listed</h3><div class="meta">Check the schedule soon.</div></div><a class="btn dark" href="#schedule">Full schedule</a></div>`}

    <div class="block"><div class="sec-h"><h2>Latest news</h2><a class="more" href="#news">All news &rarr;</a></div>
      ${posts.items.length ? html`<div class="grid g3">${posts.items.map(newsCard)}</div>` : empty('No news posts yet.')}</div>
    <div class="block"><div class="sec-h"><h2>Latest classifieds</h2><a class="more" href="#classifieds">All listings &rarr;</a></div>
      ${cls.length ? html`<div class="grid g3">${cls.map(classCard)}</div>` : empty('No active listings right now.')}</div>
    <div class="block"><div class="join">
      <div><h2>Sail with the fleet. Join 505 Canada.</h2><p>Members write news posts and see fleet member lists. Free accounts can claim boats, upload certificates and photos, and post classifieds.</p></div>
      <a class="btn" href="#membership">See membership options</a></div></div>
  </div>`);
}
