import { html, mount, $ } from './dom.js';

export function toast(msg, kind = '') {
  let box = $('.toasts');
  if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; box.append(t);
  setTimeout(() => t.remove(), kind === 'err' ? 6000 : 3500);
}

// Modal dialog: returns a promise resolved with the value passed to close(), or null on cancel.
export function dialog(contentSafe, setup) {
  return new Promise(resolve => {
    const prev = document.activeElement;
    const back = document.createElement('div'); back.className = 'dlg-back';
    const d = document.createElement('div'); d.className = 'dlg'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    mount(d, contentSafe); back.append(d); document.body.append(back);
    const close = v => { back.remove(); document.removeEventListener('keydown', onKey); prev?.focus?.(); resolve(v); };
    const onKey = e => {
      if (e.key === 'Escape') close(null);
      if (e.key === 'Tab') { const f = [...d.querySelectorAll('button,input,select,textarea,a[href]')].filter(x => !x.disabled); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    };
    document.addEventListener('keydown', onKey);
    back.addEventListener('mousedown', e => { if (e.target === back) close(null); });
    setup?.(d, close);
    (d.querySelector('[autofocus]') || d.querySelector('input,select,textarea,button'))?.focus();
  });
}

export const confirmDialog = (title, message, okLabel = 'Confirm', danger = false) => dialog(
  html`<h3>${title}</h3><p class="muted">${message}</p><div class="row"><button class="btn line" data-no type="button">Cancel</button><button class="btn ${danger ? 'danger' : 'dark'}" data-ok type="button" autofocus>${okLabel}</button></div>`,
  (d, close) => { d.querySelector('[data-no]').onclick = () => close(false); d.querySelector('[data-ok]').onclick = () => close(true); }
).then(v => !!v);

export async function busy(btn, fn) {
  btn.disabled = true;
  try { return await fn(); } finally { btn.disabled = false; }
}
