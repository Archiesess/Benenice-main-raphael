/* Profile controller. Loaded by root profile.html via profile/profile_script.js.
   Loads and saves signed-in customer data through profile/profile.php and logs out via login.php. */
(() => {
  'use strict';
  const form = document.querySelector('#profile-form');
  if (!form) return;

  const fields = document.querySelector('#profile-fields');
  const saveButton = document.querySelector('#profile-save');
  const saveLabel = saveButton ? saveButton.querySelector('span') : null;
  const discardButton = document.querySelector('#profile-discard');
  const logoutButton = document.querySelector('#profile-logout');
  const editState = document.querySelector('#profile-edit-state');
  const feedback = document.querySelector('#profile-feedback');
  const password = document.querySelector('#profile-password');
  const passwordDetails = document.querySelector('#profile-password-details');
  const passwordToggle = document.querySelector('#profile-password-toggle');
  const controls = fields ? [...fields.querySelectorAll('input:not([type="radio"]), textarea')] : [];
  const profileNames = ['full_name', 'email', 'contact_number', 'birthday', 'address', 'order_preference', 'notes'];

  let saving = false;
  let dirty = false;
  let hasSaved = false;

  const getOrderPreference = () => {
    const checked = form.querySelector('input[name="order_preference"]:checked');
    return checked ? checked.value : 'Pickup';
  };

  const setOrderPreference = value => {
    const target = value === 'Delivery' ? 'Delivery' : 'Pickup';
    const radios = [...form.querySelectorAll('input[name="order_preference"]')];
    for (const radio of radios) {
      radio.checked = radio.value === target;
    }
  };

  const readProfile = () => {
    const data = {};
    for (const name of profileNames) {
      if (name === 'order_preference') {
        data[name] = getOrderPreference();
      } else {
        const el = form.elements.namedItem(name);
        data[name] = el && typeof el.value === 'string' ? el.value.trim() : '';
      }
    }
    return data;
  };

  let savedProfile = readProfile();

  async function parseJsonSafe(res) {
    const text = await res.text();
    try {
      return JSON.parse(text);
    } catch (_) {
      return { ok: false, message: text.trim() || 'Invalid JSON response from server.' };
    }
  }

  function showFeedback(message, kind = 'success') {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.dataset.kind = kind;
    feedback.hidden = !message;
  }

  function updateState() {
    const pwLen = password ? password.value.length : 0;
    const nextDirty = JSON.stringify(readProfile()) !== JSON.stringify(savedProfile) || pwLen > 0;
    const state = nextDirty ? 'dirty' : hasSaved ? 'saved' : 'clean';
    const message = nextDirty ? 'Unsaved changes' : hasSaved ? 'Profile up to date' : 'No unsaved changes';

    if (editState) {
      if (editState.textContent !== message) editState.textContent = message;
      editState.dataset.state = state;
    }

    dirty = nextDirty;
    if (saveButton) saveButton.disabled = saving || !dirty;
    if (discardButton) discardButton.disabled = saving || !dirty;
  }

  function errorFor(control) {
    const value = control.value.trim();
    if (control.required && !value) {
      return ({
        full_name: 'Enter your full name.',
        email: 'Enter your email address.',
        contact_number: 'Enter your contact number.',
        birthday: 'Enter your birthday.',
        address: 'Enter your address.'
      })[control.name] || 'Complete this field.';
    }
    if (control.name === 'email' && control.validity.typeMismatch) {
      return 'Enter a valid email address, such as you@example.com.';
    }
    if (control.name === 'contact_number' && value.length < 7) {
      return 'Enter a contact number with at least 7 characters.';
    }
    if (control.name === 'birthday' && control.validity.badInput) {
      return 'Enter a valid birthday.';
    }
    if (control.name === 'password' && control.value && control.value.length < 8) {
      return 'Use at least 8 characters for the new password.';
    }
    return '';
  }

  function showFieldError(control, message) {
    const error = control.id ? document.getElementById(control.id + '-error') : null;
    if (error) error.textContent = message;
    if (message) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
  }

  function resetPassword() {
    if (!password) return;
    password.value = '';
    password.type = 'password';
    if (passwordToggle) {
      passwordToggle.textContent = 'Show';
      passwordToggle.setAttribute('aria-pressed', 'false');
      passwordToggle.setAttribute('aria-label', 'Show password');
    }
  }

  function updateSummary() {
    const nameText = savedProfile.full_name || 'Customer';
    const initials = nameText
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(part => Array.from(part)[0])
      .join('')
      .toLocaleUpperCase() || 'BN';

    const displayName = document.querySelector('#profile-display-name');
    const displayEmail = document.querySelector('#profile-display-email');
    const initialsEl = document.querySelector('#profile-initials');

    if (displayName) displayName.textContent = nameText;
    if (displayEmail) displayEmail.textContent = savedProfile.email || '';
    if (initialsEl) initialsEl.textContent = initials;
  }

  function applyProfileData(profile) {
    for (const name of profileNames) {
      if (name === 'order_preference') {
        setOrderPreference(profile.order_preference);
      } else {
        const el = form.elements.namedItem(name);
        if (el) el.value = profile[name] ?? '';
      }
    }
    savedProfile = readProfile();
    updateSummary();
    updateState();
  }

  async function loadProfileFromServer() {
    if (fields) fields.disabled = true;
    try {
      const res = await fetch('profile/profile.php', {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store'
      });
      const data = await parseJsonSafe(res);

      if (res.status === 401) {
        showFeedback('You are not signed in. Redirecting to home...', 'error');
        setTimeout(() => {
          window.location.href = 'index.html';
        }, 1200);
        return;
      }

      if (!res.ok || !data || !data.ok || !data.profile) {
        showFeedback((data && data.message) || `Profile request failed (${res.status}).`, 'error');
        return;
      }

      applyProfileData(data.profile);
      if (fields) fields.disabled = false;
    } catch (_) {
      showFeedback('Could not reach profile/profile.php. Check that XAMPP Apache is running.', 'error');
    }
  }

  async function saveProfileToServer(draft) {
    const payload = {
      ...draft,
      password: password ? password.value : ''
    };
    const res = await fetch('profile/profile.php', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await parseJsonSafe(res);
    if (!res.ok || !data || !data.ok || !data.profile) {
      throw new Error((data && data.message) || 'Could not save profile.');
    }
    return data.profile;
  }

  if (logoutButton) {
    logoutButton.addEventListener('click', async () => {
      logoutButton.disabled = true;
      const originalText = logoutButton.textContent;
      logoutButton.textContent = 'Logging out...';

      try {
        const body = new URLSearchParams({ action: 'logout' });
        const res = await fetch('login.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
          credentials: 'include'
        });
        const data = await parseJsonSafe(res);
        if (!res.ok || !data || !data.ok) {
          throw new Error((data && data.message) || 'Could not log out.');
        }
        window.location.href = 'index.html';
      } catch (err) {
        logoutButton.disabled = false;
        logoutButton.textContent = originalText;
        showFeedback(err && err.message ? err.message : 'Could not log out.', 'error');
      }
    });
  }

  form.addEventListener('input', event => {
    const control = event.target;
    if (control.matches('input, textarea') && control.getAttribute('aria-invalid') === 'true' && !errorFor(control)) {
      showFieldError(control, '');
    }
    showFeedback('');
    updateState();
  });

  form.addEventListener('change', updateState);

  for (const control of controls) {
    control.addEventListener('blur', () => {
      const initial = control.name === 'password' ? '' : savedProfile[control.name];
      if (control.value.trim() !== initial) showFieldError(control, errorFor(control));
    });
  }

  if (passwordToggle && password) {
    passwordToggle.addEventListener('click', () => {
      const show = password.type === 'password';
      password.type = show ? 'text' : 'password';
      passwordToggle.textContent = show ? 'Hide' : 'Show';
      passwordToggle.setAttribute('aria-pressed', String(show));
      passwordToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  }

  const pwJumpLink = document.querySelector('a[href="#password-section"]');
  if (pwJumpLink && passwordDetails) {
    pwJumpLink.addEventListener('click', () => {
      passwordDetails.open = true;
    });
  }

  if (discardButton) {
    discardButton.addEventListener('click', () => {
      for (const [name, value] of Object.entries(savedProfile)) {
        if (name === 'order_preference') {
          setOrderPreference(value);
        } else {
          const el = form.elements.namedItem(name);
          if (el) el.value = value;
        }
      }
      resetPassword();
      if (passwordDetails) passwordDetails.open = false;
      controls.forEach(control => showFieldError(control, ''));
      showFeedback('Changes discarded. Your saved details are back.');
      updateState();
      const fullNameInput = document.querySelector('#profile-full-name');
      if (fullNameInput) fullNameInput.focus();
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (saving) return;

    let firstInvalid;
    for (const control of controls) {
      const message = errorFor(control);
      showFieldError(control, message);
      if (message && !firstInvalid) firstInvalid = control;
    }

    if (firstInvalid) {
      if (password && firstInvalid === password && passwordDetails) {
        passwordDetails.open = true;
      }
      showFeedback('Check the highlighted fields, then save again.', 'error');
      firstInvalid.focus();
      return;
    }

    if (!dirty) return;

    const draft = readProfile();
    const passwordChanged = Boolean(password && password.value.length > 0);
    const originalSaveText = saveLabel ? saveLabel.textContent : 'Save changes';

    saving = true;
    if (fields) fields.disabled = true;
    form.setAttribute('aria-busy', 'true');
    if (saveLabel) saveLabel.textContent = 'Saving…';
    updateState();

    try {
      const updatedProfile = await saveProfileToServer(draft);
      applyProfileData(updatedProfile);
      hasSaved = true;
      resetPassword();
      if (passwordDetails) passwordDetails.open = false;
      controls.forEach(control => showFieldError(control, ''));
      showFeedback(passwordChanged ? 'Profile and password updated in database.' : 'Profile saved to database.');
    } catch (err) {
      showFeedback(err && err.message ? err.message : 'Could not save changes to the server.', 'error');
    } finally {
      saving = false;
      if (fields) fields.disabled = false;
      form.removeAttribute('aria-busy');
      if (saveLabel) saveLabel.textContent = originalSaveText || 'Save changes';
      updateState();
      if (!dirty && feedback) feedback.focus();
    }
  });

  loadProfileFromServer();
})();