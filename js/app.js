import * as api from './api.js';
import { html, mount, $, $$, asset, errBox, loading } from './lib/dom.js';
import { toast, confirmDialog } from './lib/ui.js';

const ROUTES = {
  home: ['home', 'home'], schedule: ['schedule', 'schedule'], news: ['news', 'news'], post: ['post', 'news'], write: ['write', 'news'],
  classifieds: ['classifieds', 'classifieds'], listing: ['listing', 'classifieds'], sell: ['sell', 'classifieds'],
  registry: ['registry', 'registry'], boat: ['boat', 'registry'], fleets: ['fleets', 'fleets'], fleet: ['fleet', 'fleets'],
  resources: ['resources', 'resources'], membership: ['membership', 'membership'], account: ['account', 'account'],
  login: ['login', 'login'], signup: ['login', 'login'], admin: ['admin', 'account']
};
const NAV = [['schedule', 'Schedule'], ['news', 'News'], ['registry', 'Registry'], ['classifieds', 'Classifieds'], ['fleets', 'Fleets'], ['resources', 'Resources'], ['membership', 'Membership']];

export const state = { user: null, profile: null, member: false, admin: false };
const ctx = {
  state, toast, confirm: confirmDialog,
  go: h => { location.hash = h; },
  async reloadAuth() { await loadAuth(); renderNav(); }
};

async function loadAuth() {
  const s = await api.getSession();
  state.user = s?.user ? { id: s.user.id, email: s.user.email } : null;
  state.profile = null; state.member = false; state.admin = false;
  if (!state.user) return;
  try {
    state.profile = await api.getProfile(state.user.id);
    state.admin = !!state.profile?.is_admin;
    state.member = state.admin || await api.isMember(state.user.id);
  } catch (e) { toast('Could not load your profile: ' + e.message, 'err'); }
}

function renderShell() {
  mount($('#nav'), html`<div class="wrap">
    <a class="brand" href="#home"><img src="${asset('assets/505-logo-white.png')}" alt="505 Class"><span class="word">Canada</span></a>
    <button class="burger" id="burger" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">&#9776;</button>
    <nav class="menu" id="menu" aria-label="Main"></nav></div>`);
  mount($('#footer'), html`<div class="wrap"><div class="cols">
    <div><div class="brand" style="margin-bottom:12px"><img src="${asset('assets/505-logo-white.png')}" alt="505 Class"><span class="word">Canadian 505 Association</span></div><p>Canadian International 505 Association.</p></div>
    <div><h4>Racing</h4><a href="#schedule">Schedule</a><a href="#news">News</a><a href="#fleets">Fleets</a></div>
    <div><h4>Community</h4><a href="#registry">Boat registry</a><a href="#classifieds">Classifieds</a><a href="#resources">Resources</a><a href="#membership">Membership</a></div>
    <div><h4>Account</h4><a href="#login">Sign in</a><a href="#account">My account</a></div>
  </div><div class="bottom"><span>&copy; ${new Date().getFullYear()} Canadian International 505 Association</span></div></div>`);
  $('#burger').addEventListener('click', () => { const o = $('#menu').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', o); });
}

let activeNav = '';
function renderNav() {
  mount($('#menu'), html`${NAV.map(([k, l]) => html`<a href="#${k}" data-nav="${k}">${l}</a>`)}
    ${state.admin ? html`<a href="#admin" data-nav="admin">Admin</a>` : ''}
    ${state.user ? html`<a href="#account" class="signin" data-nav="account">${(state.profile?.full_name || 'Account').split(' ')[0]}</a>` : html`<a href="#login" class="signin" data-nav="login">Sign in</a>`}`);
  markNav();
}
function markNav() { $$('#menu a').forEach(a => { const on = a.dataset.nav === activeNav; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

let token = 0;
async function route() {
  const [name = 'home', ...rest] = (location.hash.slice(1) || 'home').split('/');
  const param = rest.length ? decodeURIComponent(rest.join('/')) : undefined;
  const [mod, nav] = ROUTES[name] || ROUTES.home;
  const t = ++token, main = $('#main');
  activeNav = nav; markNav();
  $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  if (!api.isConfigured && !['resources', 'schedule', 'home'].includes(name)) {
    document.title = '505 Canada';
    return mount(main, html`<div class="wrap block"><div class="notice" role="alert"><h2>Site not connected to Supabase yet</h2><p>The site owner needs to paste the Supabase project URL and anon key into <code>js/config.js</code>. Resources pages still work.</p></div><p class="mt"><a class="btn dark" href="#resources">Browse resources</a></p></div>`);
  }
  const root = document.createElement('div');
  main.replaceChildren(root);
  mount(root, html`<div class="wrap block">${loading()}</div>`);
  try {
    const m = await import(`./pages/${mod}.js`);
    if (t !== token) return;
    await m.default(root, ctx, param, name);
    if (m.title && t === token) document.title = `${m.title} | 505 Canada`;
  } catch (e) {
    if (t !== token) return;
    console.warn(e);
    mount(root, html`<div class="wrap block">${errBox(e)}</div>`);
  }
}

async function init() {
  renderShell();
  const oauthReturn = /[?&]code=/.test(location.search);
  if (api.isConfigured) await loadAuth();
  renderNav();
  if (oauthReturn && state.user) { history.replaceState(null, '', location.pathname); location.hash = 'account'; }
  addEventListener('hashchange', route);
  await route();
  api.onAuthChange((ev, s) => {
    if (ev === 'INITIAL_SESSION') return;
    setTimeout(async () => {
      const prev = state.user?.id;
      if (ev === 'PASSWORD_RECOVERY') { await loadAuth(); renderNav(); history.replaceState(null, '', location.pathname); location.hash = 'account'; return route(); }
      if ((s?.user?.id ?? null) === (prev ?? null) && ev !== 'USER_UPDATED') return;
      await loadAuth(); renderNav();
      if (/^#?(login|signup)?$/.test(location.hash) && state.user) location.hash = 'account'; else route();
    });
  });
}
init();
