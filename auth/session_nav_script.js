/* Session-aware navbar controller for index.html.
   Checks GET login.php on load and swaps "Log in" for "My profile" + "Log out"
   when signed in, or reverts to "Log in" after logging out on the server. */
(() => {
  'use strict';

  function getAppRootUrl() {
    const scriptEl = document.currentScript || document.querySelector('script[src*="session_nav_script"]');
    if (scriptEl && scriptEl.src) {
      return new URL('../', scriptEl.src);
    }
    return new URL('./', window.location.href);
  }

  const appRoot = getAppRootUrl();
  const resolveAppUrl = relPath => new URL(relPath.replace(/^\/+/, ''), appRoot).href;
  const LOGIN_URL = resolveAppUrl('login.php');
  const PROFILE_URL = resolveAppUrl('profile.html');
  const HOME_URL = resolveAppUrl('index.html');

  const actionsContainer = document.querySelector('.header-actions');
  if (!actionsContainer) return;

  const loginLink = actionsContainer.querySelector('.header-login');
  const cartButton = actionsContainer.querySelector('.header-cart');

  let authSlot = actionsContainer.querySelector('[data-auth-slot]');
  if (!authSlot) {
    authSlot = document.createElement('span');
    authSlot.dataset.authSlot = 'true';
    authSlot.style.display = 'inline-flex';
    authSlot.style.alignItems = 'center';
    authSlot.style.gap = '0.5rem';
    if (loginLink) {
      loginLink.replaceWith(authSlot);
    } else if (cartButton) {
      actionsContainer.insertBefore(authSlot, cartButton);
    } else {
      actionsContainer.append(authSlot);
    }
  }

  function renderGuestState() {
    authSlot.replaceChildren();
    const link = document.createElement('a');
    link.className = 'header-login';
    link.href = 'login.html';
    link.dataset.openAuth = 'login';
    link.setAttribute('aria-haspopup', 'dialog');
    if (window.BeneniceAuthPopup?.id) {
      link.setAttribute('aria-controls', window.BeneniceAuthPopup.id);
    }
    link.textContent = 'Log in';
    authSlot.append(link);
  }

  async function handleLogout(btn) {
    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = 'Logging out...';

    try {
      const body = new URLSearchParams({ action: 'logout' });
      const res = await fetch(LOGIN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        credentials: 'include'
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data || !data.ok) {
        throw new Error((data && data.message) || 'Could not log out.');
      }

      renderGuestState();
      if (!window.location.pathname.endsWith('/index.html') && !window.location.pathname.endsWith('/')) {
        window.location.assign(HOME_URL);
      }
    } catch (_) {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  }

  function renderAuthenticatedState(user) {
    authSlot.replaceChildren();

    const profileLink = document.createElement('a');
    profileLink.className = 'header-login header-profile';
    profileLink.href = PROFILE_URL;
    profileLink.textContent = user && user.full_name ? `Profile · ${user.full_name.split(/\s+/)[0]}` : 'My profile';

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'header-login header-logout';
    logoutBtn.textContent = 'Log out';
    logoutBtn.addEventListener('click', () => handleLogout(logoutBtn));

    authSlot.append(profileLink, logoutBtn);
  }

  async function syncSessionNav() {
    try {
      const res = await fetch(LOGIN_URL, {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store'
      });
      if (!res.ok) {
        renderGuestState();
        return;
      }
      const data = await res.json();
      if (data && data.ok && data.logged_in) {
        renderAuthenticatedState(data.user || null);
      } else {
        renderGuestState();
      }
    } catch (_) {
      renderGuestState();
    }
  }

  syncSessionNav();
})();