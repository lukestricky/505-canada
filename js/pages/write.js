import * as api from '../api.js';
import { html, mount, $, pageHero } from '../lib/dom.js';
import { renderMd } from '../lib/md.js';
import { busy } from '../lib/ui.js';

export const title = 'Write a post';

export default async function (root, ctx) {
  const { user, member, profile } = ctx.state;
  if (!user) return mount(root, html`${pageHero('News', 'Write a post')}<div class="wrap block"><div class="note">Please <a class="lnk" href="#login">sign in</a> to write a post.</div></div>`);
  if (!member) return mount(root, html`${pageHero('News', 'Write a post')}<div class="wrap block"><div class="note">Writing news posts is for paid-up members. <a class="lnk" href="#membership">See membership options</a>.</div></div>`);
  mount(root, html`${pageHero('News', 'Write a post')}
  <div class="wrap block"><form id="wf" class="two" novalidate>
    <div class="card pad">
      <div class="field"><label for="w-title">Title</label><input id="w-title" name="title" required maxlength="140"></div>
      <div class="field"><label for="w-cover">Cover image (optional)</label><input id="w-cover" name="cover" type="file" accept="image/*"><div class="hint">Resized to 1600px before upload.</div></div>
      <div class="field"><label for="w-body">Body (Markdown)</label><textarea id="w-body" name="body" required style="min-height:320px" placeholder="## Day one&#10;Write your report here. **Bold**, lists and links are supported."></textarea></div>
      <div class="err-msg" id="w-err" role="alert"></div>
      <div class="row end mt2"><a class="btn line" href="#news">Cancel</a><button class="btn dark" type="submit">Publish</button></div>
    </div>
    <div class="card pad"><h3>Preview</h3><div class="md preview mt2" id="w-prev" aria-live="polite"><span class="muted">Your post preview appears here.</span></div></div>
  </form></div>`);
  const body = $('#w-body', root), prev = $('#w-prev', root);
  body.addEventListener('input', () => { prev.innerHTML = body.value.trim() ? renderMd(body.value) : '<span class="muted">Your post preview appears here.</span>'; });
  $('#wf', root).addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, err = $('#w-err', root);
    if (!f.elements.title.value.trim() || !f.elements.body.value.trim()) return (err.textContent = 'Title and body are required.');
    err.textContent = '';
    try {
      const p = await busy(e.submitter, () => api.createPost({ title: f.elements.title.value.trim(), body: f.elements.body.value, coverFile: f.elements.cover.files[0], authorName: profile?.full_name || 'Member' }));
      ctx.toast('Post published'); ctx.go('post/' + encodeURIComponent(p.slug));
    } catch (x) { err.textContent = x.message; }
  });
}
