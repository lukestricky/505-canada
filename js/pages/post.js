import * as api from '../api.js';
import { html, raw, mount, pageHero, empty, fmtDate } from '../lib/dom.js';
import { renderMd } from '../lib/md.js';

export const title = 'News';

export default async function (root, ctx, slug) {
  const p = await api.getPost(slug);
  if (!p) return mount(root, html`${pageHero('News', 'Post not found')}<div class="wrap block">${empty('That post does not exist.')}<p style="text-align:center"><a class="btn dark" href="#news">Back to news</a></p></div>`);
  document.title = `${p.title} | 505 Canada`;
  mount(root, html`${pageHero('News', p.title)}
  <div class="wrap block"><div class="article">
    <a class="crumb" href="#news">&larr; Back to news</a>
    <div class="meta" style="margin-bottom:24px">By ${p.author_name || 'Association'} &middot; ${fmtDate(p.published_at)}${p.source_url ? html` &middot; <a class="lnk" href="${p.source_url}" rel="noopener noreferrer">Original post</a>` : ''}</div>
    ${p.cover_url ? html`<div class="photo has" style="border-radius:12px;margin-bottom:32px;overflow:hidden"><img src="${p.cover_url}" alt=""></div>` : ''}
    <div class="md">${raw(renderMd(p.body_md))}</div>
  </div></div>`);
}
