/* Presentation-only cart extension. No checkout, payment requests or persistence. */
(() => {
  'use strict';
  const icon = paths => `<svg aria-hidden="true" viewBox="0 0 24 24">${paths}</svg>`;
  const pickupIcon = icon('<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>');
  const deliveryIcon = icon('<path d="M3 5h11v12H3zM14 9h4l3 4v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>');
  const walletIcon = icon('<path d="M4 6h15v14H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12v2"/><path d="M15 11h6v5h-6z"/>');
  const cardIcon = icon('<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 15h4"/>');
  const arrowIcon = icon('<path d="M5 12h14m-5-5 5 5-5 5"/>');
  const calendarIcon = icon('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>');

  // Shared key between Admin Calendar window and this Customer Cart
  const PICKUP_STORAGE_KEY = 'benenice_pickup_dates';

  // Uses local browser date (matches Admin calendar) instead of UTC
  function getLocalTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getAvailablePickupDates() {
    try {
      const raw = localStorage.getItem(PICKUP_STORAGE_KEY);
      if (raw === null) return [];
      const saved = JSON.parse(raw);
      const today = getLocalTodayISO();
      return Array.isArray(saved) ? [...new Set(saved)].filter((d) => d > today).sort() : [];
    } catch (_) {
      return [];
    }
  }

  function formatPickupDate(isoStr) {
    const [y, m, d] = isoStr.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    return dateObj.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  window.BeneniceCartPreview = Object.freeze({
    // menu/menu_popup_script.js calls mount and provides the asset() resolver rooted at menu/.
    // Therefore ../homepage/... below is relative to menu/, not to this cart/ directory.
    // cart is the in-memory demo model; this presentation has no payment/order endpoint.
    mount({ host, dialog, cart, asset, money }) {
      host.innerHTML = `
        <div class="bn-checkout-layout">
          <section class="bn-order-box" aria-labelledby="bn-order-title">
            <div class="bn-box-heading"><h2 id="bn-order-title">Your bites</h2><span class="bn-order-count"></span></div>
            <fieldset class="bn-fulfillment"><legend>How would you like them?</legend>
              <div class="bn-fulfillment-options">
                <label class="bn-choice"><input type="radio" name="bn-fulfillment" value="pickup" checked><span>${pickupIcon}Pick-up</span></label>
                <label class="bn-choice"><input type="radio" name="bn-fulfillment" value="delivery"><span>${deliveryIcon}Delivery</span></label>
              </div>
            </fieldset>

            <fieldset class="bn-pickup-dates">
              <legend>${calendarIcon} Available pick-up days</legend>
              <div class="bn-pickup-date-options" role="radiogroup"></div>
            </fieldset>

            <p class="bn-fulfillment-note" aria-live="polite">Pick up at PUP Lagoon. This is a demo selection.</p>
            <div class="bn-cart-items"></div>
            <div class="bn-cart-empty"><h3>A little empty in here.</h3><p>Your next nice bite is waiting on the menu.</p><button type="button" class="bn-cart-browse">Browse the menu ${arrowIcon}</button></div>
            <div class="bn-cart-summary" hidden><p>Demo subtotal<strong class="bn-cart-total"></strong></p><span>Sample prices only. Delivery fees are not calculated.</span></div>
          </section>
          <section class="bn-payment-box" aria-labelledby="bn-payment-title">
            <h2 id="bn-payment-title">Payment</h2>
            <p class="bn-payment-intro">Choose a method to try the preview.</p>
            <fieldset class="bn-payment-methods"><legend class="bn-sr-only">Payment method for the demo</legend>
              <label class="bn-choice"><input type="radio" name="bn-payment" value="gcash"><span>${walletIcon}<span><strong>GCash</strong><small>E-wallet</small></span></span></label>
              <label class="bn-choice"><input type="radio" name="bn-payment" value="card"><span>${cardIcon}<span><strong>Debit / credit card</strong><small>Card payment</small></span></span></label>
            </fieldset>
            <p class="bn-payment-help" id="bn-payment-help" aria-live="polite">Add a bite to your cart to try this preview.</p>
            <button type="button" class="bn-success-preview" aria-haspopup="dialog" aria-controls="bn-payment-success" aria-describedby="bn-payment-help" disabled>Preview payment success ${arrowIcon}</button>
            <p class="bn-payment-disclaimer">Design preview only. No payment details, charges or real orders.</p>
          </section>
        </div>`;

      // This success dialog is a design preview only; opening it confirms no transaction.
      // A future checkout integration must use the agreed server-confirmed payment result.
      const success = document.createElement('dialog');
      success.id = 'bn-payment-success';
      success.className = 'bn-success';
      success.setAttribute('aria-labelledby', 'bn-success-title');
      success.setAttribute('aria-describedby', 'bn-success-note');
      success.setAttribute('closedby', 'closerequest');
      success.innerHTML = `
        <form method="dialog" class="bn-success-close"><button type="submit" aria-label="Close payment preview" autofocus>${icon('<path d="m6 6 12 12M18 6 6 18"/>')}</button></form>
        <div class="bn-success-art" aria-hidden="true">
          <span class="bn-success-check">${icon('<path d="m6 12 4 4 8-9"/>')}</span>
          <img class="bn-success-star bn-success-star-one" src="${asset('../homepage/assets/images/sparkle-purple.webp')}" alt="" width="160" height="160">
          <img class="bn-success-star bn-success-star-two" src="${asset('../homepage/assets/images/sparkle.webp')}" alt="" width="160" height="160">
          <img class="bn-success-star bn-success-star-three" src="${asset('../homepage/assets/images/sparkle-purple.webp')}" alt="" width="160" height="160">
        </div>
        <h1 id="bn-success-title">Payment successful!</h1>
        <p class="bn-success-handwritten">A little preview of a nice ending.</p>
        <p id="bn-success-note">Design preview only. No payment was made and no order was placed. Your demo cart is still here.</p>
        <form method="dialog" class="bn-success-actions"><button type="submit" class="bn-success-home" value="home">Back to Home ${arrowIcon}</button></form>`;
      dialog.append(success);

      const preview = host.querySelector('.bn-success-preview');
      const paymentHelp = host.querySelector('.bn-payment-help');
      const pickupBox = host.querySelector('.bn-pickup-dates');
      const pickupOptionsEl = host.querySelector('.bn-pickup-date-options');
      const fulfillmentNote = host.querySelector('.bn-fulfillment-note');

      const isDelivery = () => host.querySelector('[name="bn-fulfillment"]:checked')?.value === 'delivery';
      const selectedPickupDate = () => host.querySelector('[name="bn-pickup-date"]:checked')?.value || null;
      const selectedMethod = () => host.querySelector('[name="bn-payment"]:checked');

      function renderPickupDates() {
        const previousSelection = selectedPickupDate();
        const dates = getAvailablePickupDates();

        if (dates.length === 0) {
          pickupOptionsEl.innerHTML = `<p class="bn-no-pickup">No pick-up dates open right now.</p>`;
          return;
        }

        pickupOptionsEl.innerHTML = dates.map((iso, index) => {
          const isChecked = previousSelection ? previousSelection === iso : index === 0;
          return `
            <label class="bn-choice bn-date-choice">
              <input type="radio" name="bn-pickup-date" value="${iso}" ${isChecked ? 'checked' : ''}>
              <span>${formatPickupDate(iso)}</span>
            </label>`;
        }).join('');
      }
      function getAvailablePickupDates() {
  try {
    const raw = localStorage.getItem(PICKUP_STORAGE_KEY);
    if (raw === null) return []; // Default: all dates disabled until admin opens them
    const saved = JSON.parse(raw);
    const today = new Date().toISOString().slice(0, 10);
    return Array.isArray(saved) ? saved.filter((d) => d >= today).sort() : [];
  } catch (_) {
    return [];
  }
}

    function update() {
        renderPickupDates(); // Re-filters expired dates whenever cart opens/updates

        const count = cart.count();
        const delivery = isDelivery();
        const pickupDate = selectedPickupDate();

        pickupBox.hidden = delivery;
        host.querySelector('.bn-order-count').textContent = `${count} ${count === 1 ? 'item' : 'items'}`;

        if (delivery) {
          fulfillmentNote.textContent = 'On-campus delivery. Location and fees will be confirmed during real checkout.';
        } else if (pickupDate) {
          fulfillmentNote.textContent = `Pick up at PUP Lagoon on ${formatPickupDate(pickupDate)}. This is a demo selection.`;
        } else {
          fulfillmentNote.textContent = 'Pick up at PUP Lagoon. Please wait for open pick-up dates.';
        }

        const missingPickupDate = !delivery && !pickupDate;
        preview.disabled = count === 0 || !selectedMethod() || missingPickupDate;

        if (count === 0) {
          paymentHelp.textContent = 'Add a bite to your cart to try this preview.';
        } else if (missingPickupDate) {
          paymentHelp.textContent = 'No pick-up dates are currently available.';
        } else if (!selectedMethod()) {
          paymentHelp.textContent = 'Choose a payment method to continue the preview.';
        } else {
          paymentHelp.textContent = `Demo subtotal ${money(cart.total())}. Ready to preview.`;
        }
      }

      // Live sync if admin updates dates in another tab/window
      const handleStorageSync = (e) => {
        if (e.key === PICKUP_STORAGE_KEY) {
          renderPickupDates();
          update();
        }
      };
      window.addEventListener('storage', handleStorageSync);

      host.querySelector('.bn-payment-methods').addEventListener('change', update);
      host.querySelector('.bn-fulfillment').addEventListener('change', update);
      pickupOptionsEl.addEventListener('change', update);

      preview.addEventListener('click', () => {
        if (!preview.disabled && !success.open) success.showModal();
      });

      success.addEventListener('close', () => {
        const goHome = success.returnValue === 'home';
        success.returnValue = '';
        if (goHome) { dialog.close(); document.querySelector('#home')?.scrollIntoView({ behavior: 'instant' }); }
      });

      dialog.addEventListener('close', () => { if (success.open) success.close(); });

      renderPickupDates();
      update();
      return Object.freeze({ update });
    }
  });
})();