import * as api from '../api.js';
import { html, mount, $, pageHero, waves, today } from '../lib/dom.js';
import { busy } from '../lib/ui.js';

export const title = 'Sign in';

const G = html`<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.900-6.100A24 24 0 0 0 0 24c0 3.900.9 7.500 2.600 10.800l7.900-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>`;

export default async function (root, ctx, _p, name) {
  const signup = name === 'signup';
  if (ctx.state.user) return mount(root, html`${pageHero('Welcome back', 'Signed in')}<div class="wrap block"><div class="note">You are signed in. <a class="lnk" href="#account">Go to your account</a>.</div></div>`);
  mount(root, html`<div class="hero page"><div class="wrap" style="padding-bottom:140px"><div class="eyebrow">${signup ? 'Join 505 Canada' : 'Welcome back'}</div><h1>${signup ? 'Create account' : 'Sign in'}</h1></div>${waves}</div>
  <div class="wrap"><div class="card pad login">
    <button class="btn line block-b" id="g" type="button">${G} Continue with Google</button>
    <div class="divider">or use email</div>
    <form id="lf" novalidate>
      ${signup ? html`<div class="field"><label for="l-name">Full name</label><input id="l-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="l-bd">Birth date</label><input id="l-bd" name="birth" type="date" max="${today()}" required><div class="hint">Private. Only you and association admins can see it.</div></div>` : ''}
      <div class="field"><label for="l-em">Email</label><input id="l-em" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="l-pw">Password</label><input id="l-pw" name="password" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" minlength="${signup ? 8 : 1}" required>${signup ? html`<div class="hint">At least 8 characters.</div>` : ''}</div>
      <button class="btn block-b" type="submit">${signup ? 'Create account' : 'Sign in'}</button>
      <div class="err-msg" id="l-err" role="alert"></div><div id="l-ok" class="note" role="status" hidden></div>
      ${signup ? '' : html`<p style="text-align:center;margin-top:12px"><button class="btn line sm" id="forgot" type="button">Forgot password</button></p>`}
    </form>
    <p class="meta" style="text-align:center;margin-top:20px">${signup ? html`Already have an account? <a class="lnk" href="#login">Sign in</a>` : html`New to 505 Canada? <a class="lnk" href="#signup">Create an account</a>`}</p>
  </div></div>`);
  const err = $('#l-err', root), ok = $('#l-ok', root), f = $('#lf', root);
  $('#g', root).addEventListener('click', async e => { try { await busy(e.currentTarget, () => api.signInWithGoogle()); } catch (x) { err.textContent = x.message; } });
  $('#forgot', root)?.addEventListener('click', async () => {
    err.textContent = '';
    if (!f.elements.email.value.trim()) return (err.textContent = 'Enter your email above, then press Forgot password.');
    try { await api.resetPassword(f.elements.email.value.trim()); ok.hidden = false; ok.textContent = 'If that email has an account, a reset link is on its way.'; } catch (x) { err.textContent = x.message; }
  });
  f.addEventListener('submit', async e => {
    e.preventDefault(); err.textContent = ''; ok.hidden = true;
    const v = Object.fromEntries(new FormData(f));
    if (!v.email.trim() || !v.password) return (err.textContent = 'Email and password are required.');
    if (signup && (!v.name.trim() || !v.birth)) return (err.textContent = 'Full name and birth date are required.');
    if (signup && v.password.length < 8) return (err.textContent = 'Password must be at least 8 characters.');
    try {
      if (signup) {
        const r = await busy(e.submitter, () => api.signUp(v.email.trim(), v.password, v.name.trim(), v.birth));
        if (r.needsConfirm) { ok.hidden = false; ok.textContent = 'Account created. Check your email for a confirmation link, then sign in.'; f.reset(); return; }
      } else await busy(e.submitter, () => api.signInWithEmail(v.email.trim(), v.password));
      await ctx.reloadAuth(); ctx.go('account');
    } catch (x) { err.textContent = x.message; }
  });
}
