# Benenice cart panels and success preview

Open the [homepage](http://127.0.0.1:8000/), choose **Our menu**, add a dish, then open **Demo cart**. The order and payment panels live inside the existing popup. This component has no standalone customer route or backend.

The supplied CART and PAYMENT SUCCESS screenshot is the visual reference. Separate order/payment boxes, pickup/delivery choices, a purple check with original sparkle artwork, and Back to Home follow that reference. Cream/lavender gradients, outlined capsule actions, and the homepage's Mochiy/Playpen fonts carry forward the client's pubmat theme. Desktop places the panels side by side; narrow screens stack them. These are deliberate adaptations, not claims of a new Figma inspection or exact mobile fidelity.

## Files and dependencies

- `cart_preview_script.js` mounts the panels and the named native success dialog; its `update()` synchronizes the preview with existing cart state.
- `cart.css` styles the panels, native radio choices and success dialog, including forced-colors and narrow layouts.
- `qa/verify.cjs` checks cart/preview interactions using an existing Playwright installation.
- `qa/preview.html` and `qa/cart_preview_fixture_script.js` form an explicit synthetic visual fixture using the actual components and homepage styles directly. `?state=payment` scrolls to the payment panel; `?state=success` opens the success preview. It never charges, submits or seeds production data.
- `qa/1440x900.png`, `qa/390x844.png`, `qa/payment/390x844.png`, and `qa/success/` record the inspected desktop/mobile states.

`index.html` loads this stylesheet after menu styles, and this script after `menu/cart_state_script.js` but before `menu/menu_popup_script.js`. The existing state module remains the single source for quantities and subtotals. The presentation inherits palette, fonts and sparkle artwork from `homepage/`. No framework, package, image asset or endpoint was added.

## Preview behavior and integration boundary

Orders retain the `_closeup` thumbnails, quantity controls, removal, item count and demo subtotal. Removing the last item exposes Browse the menu and disables the success preview. Pick-up defaults to PUP Lagoon; Delivery changes the supporting note to on-campus delivery. No customer details are collected and no fees are invented or calculated.

GCash and debit/credit cards are selectable **demo choices**. PayPal and cash on delivery from the draft screenshot are omitted because the repository's provisional policy supports prepaid wallets/cards and excludes COD. The user has requested the panel design, without deciding provider integration. Customize is omitted because modifiers and prices are not agreed.

**Preview payment success** becomes available after choosing a method with a nonempty cart. It opens the requested visual outcome with a prominent explanation that no payment or order occurred. Close and Escape return to the cart; Back to Home closes both dialogs and returns to the homepage. All retain the demo cart. Nothing infers a successful payment from a click, URL or redirect, and nothing clears the cart. Reload resets the existing in-memory demo and these selections.

The cart header capsule reads **Back to menu** and returns to menu browsing without clearing the cart or demo selections. In menu view it reads **Demo cart** with the quantity badge again. Homepage **Our menu** and **Explore our menu** always reopen the menu, regardless of the last popup view; homepage **Cart** opens the cart. See the [December 2 navigation fix and QA record](../menu/README.md#interaction-and-fixtures).

Real customer details, validated fulfillment locations, authoritative prices/fees, hosted payment handoff, server-confirmed outcomes and order references remain integration work. The success component must be wired to confirmed server state before it can represent an actual transaction.

## Verification

From the repository root, with an existing Playwright install and Chrome available:

```sh
BENENICE_PLAYWRIGHT_MODULE=/path/to/playwright-core BENENICE_BROWSER_PATH=/path/to/chrome node cart/qa/verify.cjs
```

Chrome checks cover 320, 390, 768, 1024 and 1440px, stacked/side-by-side panels, native radio keyboard behavior, quantity/subtotal sync, empty recovery, nested modal focus/Escape/close, return Home with cart retained, reload reset, 200% text, forced colors, and no transaction requests or script exceptions. A simulated missing-`closedBy` check exercises the outer fallback without letting nested preview events close the cart. Visual captures include the mobile payment panel after scrolling and the success dialog at both sizes. These checks are not real payment or order tests. Safari, Firefox, physical devices and screen-reader speech remain unverified for this change.

Impeccable 4.11.1 guided the extension of the existing design. Modern Web Guidance used the pinned `2026_11_10-47b4c80e` instructions: `dialog` for native modal semantics, focus return, explicit dismissal and scroll containment; `brand-consistent-forms` for native `accent-color` radios with a visually-hidden-input fallback. Existing palette-gradient tokens were reused. The previously reported design-sidecar drift was not repaired as a side effect.
