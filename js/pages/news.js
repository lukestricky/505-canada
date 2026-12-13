import * as api from '../api.js';
import { html, mount, $, pageHero, empty } from '../lib/dom.js';
import { newsCard } from '../lib/cards.js';

export const title = 'News';
const PAGE = 6;

export default async function (root, ctx) {
  const { user, member } = ctx.state;
  let page = 1;
  async function draw() {
    const { items, total } = await api.listPosts({ page, pageSize: PAGE });
    const pages = Math.max(1, Math.ceil(total / PAGE));
    mount(root, html`${pageHero('Posting board', 'News & regatta reports')}
    <div class="wrap block">
      <div class="sec-h"><div class="meta">${total} ${total === 1 ? 'post' : 'posts'}</div>
        ${member ? html`<a class="btn" href="#write">Write a post</a>` : user ? html`<span class="meta">Posting is for paid-up members. <a class="lnk" href="#membership">See membership</a></span>` : html`<span class="meta"><a class="lnk" href="#login">Sign in</a> as a member to write a post.</span>`}</div>
      ${items.length ? html`<div class="grid g2">${items.map(newsCard)}</div>` : empty('No posts yet.')}
      ${pages > 1 ? html`<nav class="pager" aria-label="Pagination"><button class="btn line sm" id="prev" ${page <= 1 ? 'disabled' : ''}>&larr; Newer</button><span class="meta">Page ${page} of ${pages}</span><button class="btn line sm" id="next" ${page >= pages ? 'disabled' : ''}>Older &rarr;</button></nav>` : ''}
    </div>`);
    $('#prev', root)?.addEventListener('click', () => { page--; draw().then(() => window.scrollTo(0, 0)); });
    $('#next', root)?.addEventListener('click', () => { page++; draw().then(() => window.scrollTo(0, 0)); });
  }
  await draw();
}
