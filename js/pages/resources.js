import { html, mount, $, pageHero, ROOT, loading, errBox } from '../lib/dom.js';
import { renderMd } from '../lib/md.js';

export const title = 'Resources';

export const TOPICS = [
  ['tuning', 'Boat tuning', 'Rig setup, rake, tension and trim.'],
  ['improve', 'Improve your sailing', 'Starts, boat handling, trapeze and crew work.'],
  ['tools', 'Tools', 'Checklists and calculators.'],
  ['suppliers', 'Suppliers', 'Sailmakers, hardware and builders.'],
  ['rules', 'Rules & measurement', 'Class rules and certification.']
];

export default async function (root, ctx, topic) {
  const cur = TOPICS.find(t => t[0] === topic);
  mount(root, html`${pageHero('Learn & tune', cur ? cur[1] : 'Resources')}
  <div class="wrap block"><div class="layout">
    <nav class="side" aria-label="Resources"><a href="#resources" class="${cur ? '' : 'on'}">Overview</a>${TOPICS.map(([k, l]) => html`<a href="#resources/${k}" class="${cur?.[0] === k ? 'on' : ''}" ${cur?.[0] === k ? 'aria-current="page"' : ''}>${l}</a>`)}</nav>
    <div class="card pad" id="body">${cur ? loading() : html`<h2>Resources</h2><div class="grid g2 mt">${TOPICS.map(([k, l, d]) => html`<a class="card hov" href="#resources/${k}" style="box-shadow:none;border:1px solid var(--line);padding:16px 20px"><b>${l}</b><div class="meta">${d}</div></a>`)}</div>`}</div>
  </div></div>`);
  if (!cur) return;
  try {
    const r = await fetch(`${ROOT}content/resources/${cur[0]}.md`);
    if (!r.ok) throw new Error('Could not load this page.');
    $('#body', root).innerHTML = `<div class="md">${renderMd(await r.text())}</div>`;
  } catch (e) { mount($('#body', root), errBox(e)); }
}
