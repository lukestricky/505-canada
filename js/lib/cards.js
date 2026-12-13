import { html, fmtDate, money, photoBox } from './dom.js';

export const newsCard = p => html`<a class="card" href="#post/${encodeURIComponent(p.slug)}">${photoBox(p.cover_url, '')}<div class="pad"><div class="meta">${fmtDate(p.published_at)} &middot; ${p.author_name || 'Association'}</div><h3>${p.title}</h3><p>${p.excerpt}</p><span class="meta" style="color:var(--teal-d);font-weight:700;display:inline-block;margin-top:12px">Read more &rarr;</span></div></a>`;

export const classCard = c => html`<a class="card" href="#listing/${c.id}">${photoBox(c.cover_url, '')}<div class="pad"><span class="tag">#${c.boat?.sail_number}</span><h3>${c.title}</h3><div class="price">${money(c.price_cents)}</div><div class="meta" style="margin-top:4px">${[c.boat?.builder, c.boat?.year_built, c.location].filter(Boolean).join(' · ')}</div></div></a>`;

export const REGIONS = { ca: 'Canada', na: 'North America', world: 'World' };
