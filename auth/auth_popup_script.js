/* Account popup shell. Root login.html/signin.html remain the authored form sources.
   All URLs resolve from this auth/ script folder, not a backend directory.
   Authentication state is intentionally not inferred from form validation or browser storage. */
(() => {
  'use strict';
  if (!('showModal' in HTMLDialogElement.prototype) || !window.BeneniceAuthForms) return;
  const base = new URL('.', document.currentScript.src);
  const pages = { login: new URL('../login.html', base), signup: new URL('../signin.html', base) };
  const dialog = document.createElement('dialog');
  dialog.id = 'benenice-auth';
  dialog.className = 'bn-auth';
  dialog.setAttribute('closedby', 'closerequest');
  dialog.setAttribute('aria-label', 'Benenice account access');
  dialog.innerHTML = `<div class="bn-auth-toolbar"><p class="bn-auth-loading" role="status"></p><form method="dialog"><button class="bn-auth-close" type="submit" aria-label="Close account popup" autofocus><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></form></div><div class="bn-auth-content"></div>`;
  document.body.append(dialog);
  const host = dialog.querySelector('.bn-auth-content');
  const loading = dialog.querySelector('.bn-auth-loading');
  const views = new Map();
  let sequence = 0;
  let pending;

  function setView(mode, view) {
    for (const [name, panel] of views) panel.hidden = name !== mode;
    const heading = view.querySelector('h1');
    dialog.setAttribute('aria-labelledby', heading.id);
    dialog.removeAttribute('aria-label');
    dialog.removeAttribute('aria-busy');
    loading.textContent = '';
    dialog.scrollTop = 0;
    dialog.querySelector('.bn-auth-close').focus({ preventScroll: true });
  }

  async function open(mode) {
    const request = ++sequence;
    pending?.abort();
    host.querySelector('.bn-auth-error')?.remove();
    for (const view of views.values()) view.hidden = true;
    dialog.removeAttribute('aria-labelledby');
    dialog.setAttribute('aria-label', mode === 'login' ? 'Log in to Benenice' : 'Create a Benenice account');
    if (!dialog.open) dialog.showModal();
    if (views.has(mode)) { setView(mode, views.get(mode)); return; }
    dialog.setAttribute('aria-busy', 'true');
    loading.textContent = mode === 'login' ? 'Opening login…' : 'Opening sign-up…';
    pending = new AbortController();
    try {
      const response = await fetch(pages[mode], { signal: pending.signal });
      if (!response.ok) throw new Error('Form page unavailable');
      const source = new DOMParser().parseFromString(await response.text(), 'text/html').querySelector('.login-page');
      if (!source || !source.querySelector('h1')) throw new Error('Form page incomplete');
      if (request !== sequence || !dialog.open) return;
      const view = document.createElement('section');
      view.className = 'auth-page';
      view.setAttribute('aria-label', mode === 'login' ? 'Login form' : 'Sign-up form');
      const content = document.importNode(source, true);
      content.querySelectorAll('script').forEach(node => node.remove());
      for (const node of content.querySelectorAll('[src], [href], [action]')) {
        for (const attribute of ['src', 'href', 'action']) {
          const value = node.getAttribute(attribute);
          if (value && !value.startsWith('#')) node.setAttribute(attribute, new URL(value, pages[mode]).href);
        }
      }
      view.append(content);
      host.append(view);
      views.set(mode, view);
      window.BeneniceAuthForms.mount(view);
      setView(mode, view);
    } catch (error) {
      if (error.name === 'AbortError' || request !== sequence || !dialog.open) return;
      loading.textContent = '';
      dialog.removeAttribute('aria-busy');
      const panel = document.createElement('div');
      panel.className = 'bn-auth-error';
      const title = document.createElement('h1');
      title.id = 'bn-auth-error-title';
      title.textContent = 'Could not open the form';
      const message = document.createElement('p');
      message.textContent = 'Try again, or open the full page instead.';
      const retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'ui-button ui-button--primary'; retry.textContent = 'Try again';
      retry.addEventListener('click', () => open(mode));
      const fallback = document.createElement('a');
      fallback.className = 'ui-button ui-button--secondary'; fallback.href = pages[mode].href; fallback.textContent = 'Open full page';
      panel.append(title, message, retry, fallback);
      host.append(panel);
      dialog.setAttribute('aria-labelledby', title.id);
      dialog.removeAttribute('aria-label');
      retry.focus();
    }
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const trigger = event.target.closest('[data-open-auth]');
    if (!trigger || !Object.hasOwn(pages, trigger.dataset.openAuth)) return;
    event.preventDefault();
    const mobileNav = document.querySelector('#site-menu');
    if ('popover' in HTMLElement.prototype && mobileNav?.matches(':popover-open')) mobileNav.hidePopover();
    mobileNav?.classList.remove('is-fallback-open');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    open(trigger.dataset.openAuth);
  });
  dialog.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const mode = Object.keys(pages).find(name => pages[name].href === link.href);
    if (!mode) return;
    event.preventDefault();
    open(mode);
  });
  dialog.addEventListener('close', () => {
    ++sequence;
    pending?.abort();
    host.replaceChildren();
    views.clear();
    loading.textContent = '';
    dialog.returnValue = '';
    dialog.removeAttribute('aria-busy');
    dialog.removeAttribute('aria-labelledby');
    dialog.setAttribute('aria-label', 'Benenice account access');
  });
  document.querySelectorAll('[data-open-auth]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
  });
})();