/* QA only: actual components, synthetic catalog selections, no payment request. */
document.querySelector('[data-open-menu]').click();
document.querySelector('[data-item="poppers"] .bn-add').click();
document.querySelector('[data-item="sisig"] .bn-add').click();
document.querySelector('.bn-cart-toggle').click();
document.querySelector('[name="bn-payment"][value="gcash"]').click();
const previewState = new URLSearchParams(location.search).get('state');
if (previewState === 'success') document.querySelector('.bn-success-preview').click();
if (previewState === 'payment') document.querySelector('.bn-payment-box').scrollIntoView();
