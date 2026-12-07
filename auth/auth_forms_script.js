/* Shared authentication form controllers for root login.html/signin.html and the popup.
   Resolves backend endpoints relative to the site root so /Benenice-main/ works properly. */
(() => {
  'use strict';
  const mounted = new WeakSet();

  function getAppRootUrl() {
    const scriptEl = document.currentScript || document.querySelector('script[src*="auth_forms_script"]');
    if (scriptEl && scriptEl.src) {
      return new URL('../', scriptEl.src);
    }
    return new URL('./', window.location.href);
  }

  const appRoot = getAppRootUrl();
  const resolveAppUrl = relPath => new URL(relPath.replace(/^\/+/, ''), appRoot).href;

  async function readJsonSafe(res) {
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (_) {
      return { ok: false, message: text.trim() || 'Invalid server response.' };
    }
  }

  function mountLogin(root) {
    const form = root.querySelector('#login-form');
    if (!form || mounted.has(form)) return;
    mounted.add(form);

    const byId = id => root.querySelector(`[id="${id}"]`);
    const loginForm = byId('login-form');
    const emailEl = byId('email');
    const passwordEl = byId('password');
    const emailErr = byId('email-error');
    const passwordErr = byId('password-error');
    const statusEl = byId('form-status');
    const toggleBtn = root.querySelector('.password-toggle');
    const submitBtn = loginForm.querySelector('button[type="submit"]');

    const LOGIN_URL = resolveAppUrl('login.php');

    if (toggleBtn && passwordEl) {
      toggleBtn.addEventListener('click', () => {
        const show = passwordEl.type === 'password';
        passwordEl.type = show ? 'text' : 'password';
        toggleBtn.setAttribute('aria-pressed', String(show));
        toggleBtn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      });
    }

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (emailErr) emailErr.textContent = '';
      if (passwordErr) passwordErr.textContent = '';
      if (statusEl) statusEl.textContent = '';

      const email = emailEl ? emailEl.value.trim() : '';
      const password = passwordEl ? passwordEl.value : '';

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (emailErr) emailErr.textContent = 'Please enter a valid email address.';
        emailEl?.focus();
        return;
      }
      if (!password) {
        if (passwordErr) passwordErr.textContent = 'Please enter your password.';
        passwordEl?.focus();
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (statusEl) statusEl.textContent = 'Signing in...';

      try {
        const body = new URLSearchParams({ email, password });
        const res = await fetch(LOGIN_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          credentials: 'include'
        });

        const data = await readJsonSafe(res);

        if (!res.ok || !data.ok) {
          const msg = data.message || 'Invalid email or password.';
          if (statusEl) statusEl.textContent = msg;
          if (passwordErr) passwordErr.textContent = msg;
          passwordEl?.focus();
          return;
        }

        if (statusEl) statusEl.textContent = data.message || 'Login successful! Redirecting...';
        const target = data.redirect ? resolveAppUrl(data.redirect) : resolveAppUrl('index.html');
        window.location.assign(target);
      } catch (_) {
        const msg = 'Could not reach XAMPP Apache. Make sure Apache is running.';
        if (statusEl) statusEl.textContent = msg;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  function mountSignup(root) {
    const form = root.querySelector('#step1Form');
    if (!form || mounted.has(form)) return;
    mounted.add(form);

    const byId = id => root.querySelector(`[id="${id}"]`);

    const SEND_CODE_URL = resolveAppUrl('signin/LogIN/send_code.php');
    const VERIFY_CODE_URL = resolveAppUrl('signin/LogIN/verify_code.php');
    const REGISTER_URL = resolveAppUrl('signin/LogIN/complete_registration.php');

    const step1Form = byId('step1Form');
    const step2Form = byId('step2Form');
    const sendCodeBtn = byId('sendCodeBtn');
    const verifyBtn = byId('verifyBtn');
    const finishBtn = byId('finishBtn');
    const changeEmailBtn = byId('changeEmailBtn');
    const backToStep1Btn = byId('backToStep1Btn');

    const emailInput = byId('emailInput');
    const codeInput = byId('codeInput');
    const confirmedEmail = byId('confirmedEmail');

    const emailErr = byId('emailErr');
    const codeErr = byId('codeErr');
    const statusMessage = byId('statusMessage');
    const subtitle = byId('signin-subtitle');
    const badge1 = byId('badge-step-1');
    const badge2 = byId('badge-step-2');

    const toggleRegPw = byId('toggleRegPw');
    const passwordInput = byId('passwordInput');

    function validEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    function goToStep1() {
      if (step2Form) step2Form.hidden = true;
      if (step1Form) step1Form.hidden = false;
      if (subtitle) subtitle.textContent = 'Step 1: Verify your email to get started';
      badge1?.classList.add('is-active');
      badge1?.classList.remove('is-done');
      badge2?.classList.remove('is-active');
    }

    function goToStep2(email) {
      if (step1Form) step1Form.hidden = true;
      if (step2Form) step2Form.hidden = false;
      if (confirmedEmail) confirmedEmail.textContent = email;
      if (subtitle) subtitle.textContent = 'Step 2: Enter your restaurant & profile details';
      badge1?.classList.remove('is-active');
      badge1?.classList.add('is-done');
      badge2?.classList.add('is-active');
      byId('fullNameInput')?.focus();
    }

    sendCodeBtn?.addEventListener('click', async () => {
      const email = emailInput ? emailInput.value.trim() : '';
      if (emailErr) emailErr.textContent = '';
      if (codeErr) codeErr.textContent = '';
      if (statusMessage) statusMessage.textContent = '';

      if (!validEmail(email)) {
        if (emailErr) emailErr.textContent = 'Please enter a valid email address first.';
        emailInput?.focus();
        return;
      }

      sendCodeBtn.disabled = true;
      const originalLabel = sendCodeBtn.textContent;
      sendCodeBtn.textContent = 'Sending...';

      try {
        const body = new URLSearchParams({ email });
        const res = await fetch(SEND_CODE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          credentials: 'include'
        });

        const data = await readJsonSafe(res);

        if (!res.ok || !data.ok) {
          if (emailErr) emailErr.textContent = data.message || 'Could not send verification code.';
        } else {
          if (statusMessage) statusMessage.textContent = data.message;
          codeInput?.focus();
        }
      } catch (_) {
        if (emailErr) emailErr.textContent = 'Could not reach XAMPP Apache. Make sure Apache is running.';
      } finally {
        sendCodeBtn.disabled = false;
        sendCodeBtn.textContent = originalLabel;
      }
    });

    step1Form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value.trim() : '';
      const code = codeInput ? codeInput.value.trim() : '';

      if (emailErr) emailErr.textContent = '';
      if (codeErr) codeErr.textContent = '';
      if (statusMessage) statusMessage.textContent = '';

      if (!validEmail(email)) {
        if (emailErr) emailErr.textContent = 'Please enter a valid email address.';
        emailInput?.focus();
        return;
      }

      if (!code) {
        if (codeErr) codeErr.textContent = 'Please enter the verification code.';
        codeInput?.focus();
        return;
      }

      if (verifyBtn) verifyBtn.disabled = true;

      try {
        const body = new URLSearchParams({ email, code });
        const res = await fetch(VERIFY_CODE_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          credentials: 'include'
        });

        const data = await readJsonSafe(res);

        if (!res.ok || !data.ok) {
          if (codeErr) codeErr.textContent = data.message || 'Invalid verification code.';
          codeInput?.focus();
          return;
        }

        if (statusMessage) statusMessage.textContent = data.message;
        goToStep2(email);
      } catch (_) {
        if (codeErr) codeErr.textContent = 'Could not reach verification endpoint.';
      } finally {
        if (verifyBtn) verifyBtn.disabled = false;
      }
    });

    changeEmailBtn?.addEventListener('click', () => {
      goToStep1();
      emailInput?.focus();
    });

    backToStep1Btn?.addEventListener('click', () => {
      goToStep1();
    });

    if (toggleRegPw && passwordInput) {
      toggleRegPw.addEventListener('click', () => {
        const show = passwordInput.type === 'password';
        passwordInput.type = show ? 'text' : 'password';
        toggleRegPw.setAttribute('aria-pressed', String(show));
        toggleRegPw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      });
    }

    step2Form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fullName = byId('fullNameInput')?.value.trim() || '';
      const address = byId('addressInput')?.value.trim() || '';
      const contactNumber = byId('contactInput')?.value.trim() || '';
      const birthday = byId('birthdayInput')?.value || '';
      const orderPreference = byId('diningPrefInput')?.value || 'Pickup';
      const deliveryNotes = byId('notesInput')?.value.trim() || '';
      const pw = passwordInput ? passwordInput.value : '';

      if (byId('fullNameErr')) byId('fullNameErr').textContent = '';
      if (byId('addressErr')) byId('addressErr').textContent = '';
      if (byId('contactErr')) byId('contactErr').textContent = '';
      if (byId('birthdayErr')) byId('birthdayErr').textContent = '';
      if (byId('passwordErr')) byId('passwordErr').textContent = '';
      if (statusMessage) statusMessage.textContent = '';

      let hasError = false;

      if (!fullName) {
        if (byId('fullNameErr')) byId('fullNameErr').textContent = 'Full name is required.';
        hasError = true;
      }
      if (!address) {
        if (byId('addressErr')) byId('addressErr').textContent = 'Address is required for delivery/orders.';
        hasError = true;
      }
      if (!contactNumber || contactNumber.length < 7) {
        if (byId('contactErr')) byId('contactErr').textContent = 'Enter a valid contact number.';
        hasError = true;
      }
      if (!birthday) {
        if (byId('birthdayErr')) byId('birthdayErr').textContent = 'Birthday is required.';
        hasError = true;
      }
      if (!pw || pw.length < 8) {
        if (byId('passwordErr')) byId('passwordErr').textContent = 'Password must be at least 8 characters.';
        hasError = true;
      }

      if (hasError) {
        if (statusMessage) statusMessage.textContent = 'Please complete all required fields in Step 2.';
        return;
      }

      if (finishBtn) finishBtn.disabled = true;
      if (statusMessage) statusMessage.textContent = 'Saving your profile...';

      try {
        const body = new URLSearchParams({
          full_name: fullName,
          address,
          contact_number: contactNumber,
          birthday,
          order_preference: orderPreference,
          delivery_notes: deliveryNotes,
          password: pw
        });

        const res = await fetch(REGISTER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          credentials: 'include'
        });

        const data = await readJsonSafe(res);

        if (!res.ok || !data.ok) {
          if (statusMessage) statusMessage.textContent = data.message || 'Could not save profile.';
          return;
        }

        if (statusMessage) statusMessage.textContent = data.message || 'Account created! Redirecting...';
        const target = data.redirect ? resolveAppUrl(data.redirect) : resolveAppUrl('index.html');
        window.location.assign(target);
      } catch (_) {
        if (statusMessage) statusMessage.textContent = 'Could not reach registration endpoint.';
      } finally {
        if (finishBtn) finishBtn.disabled = false;
      }
    });
  }

  function mount(root = document) {
    mountLogin(root);
    mountSignup(root);
  }

  window.BeneniceAuthForms = Object.freeze({ mount });
  mount();
})();