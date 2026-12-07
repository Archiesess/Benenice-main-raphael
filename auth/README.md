# Authentication popups

On `/`, choose **Log in** in the navigation. The existing Sign In / Create an Account links switch to sign-up inside the same native dialog. Login and sign-up keep their supplied artwork, fields, typography, gradients and existing form behavior. Root `login.html` and `signin.html` remain the single markup sources and direct-page fallbacks; no iframe or copied form template is maintained.

## Files and links

- `auth_forms_script.js`: the two former inline controllers, wrapped in separate scopes and mounted against a supplied form root. Both standalone pages and the popup use this file. Existing validation, request payloads, cookie options and placeholder outcomes remain unchanged.
- `auth_popup_script.js`: fetches only the fixed same-origin HTML sources, imports their `.login-page` content without scripts, mounts the shared controller and switches panels. Relative asset/form links resolve against the original page URL. Failed loads offer Retry and the original full page.
- `auth_popup.css`: modal sizing, close control and scoped layout adaptations. The existing form appearance stays in `shared/styles/auth.css`; standalone authentication pages are not restyled.
- `qa/verify.cjs`: optional isolated browser checks using the existing Playwright setup. All PHP requests are fulfilled with synthetic fixtures, so tests send no email and create no accounts.

The homepage loads the shared auth stylesheet and popup stylesheet, then the form controller and popup controller as deferred scripts. The menu/cart dependency order is unchanged. On browsers without native modal support, or if popup JavaScript fails, the navigation Login link still leads to `login.html`.

## Completed frontend scope

- Native modal login and sign-up, switch links, visible close control, Escape, browser focus containment/return and internal scrolling. Initial panel focus stays on Close, rather than applying a focus rectangle to the static title; keyboard/input focus indicators remain visible.
- Existing sign-up email-code requests still target `/signin/LogIN/send_code.php` and `/signin/LogIN/verify_code.php`. No PHP file or endpoint is added or changed.
- Closing account access removes the form DOM, including passwords and unfinished fields. Switching between forms within an open dialog retains that open dialog's form state. Nothing is written to browser storage.
- A responsive navigation **Cart** button opens the existing cart directly, including its empty state. Its badge shows total quantity, not the number of distinct dishes. Add/increase/decrease/remove all update that same count.
- Account popups and cart access share the homepage without resetting the in-memory demo cart. On narrow screens, the primary navigation collapses while Login and Cart remain visible.

## Deliberately pending backend integration

- Session detection and a signed-in profile-avatar navigation state. The Login entry is the frontend default; validating the form does not mark a user authenticated.
- Actual login/logout, account creation, password recovery and profile/account persistence. Existing login/registration placeholder messages remain placeholders.
- A conditional **Login to pay** button, returning from successful authentication to checkout, and server-enforced checkout authorization. These depend on an agreed authenticated-session signal; no pretend login flag is introduced here.
- Real payment processing. The existing cart payment-success design preview remains explicitly a demo and is not relabeled as a real payment.

Backend handoff should agree on session/user-state contracts before adding conditional navigation or checkout gating. A successful email-code response is not itself a logged-in session. No endpoint names or authorization rules are invented by this frontend pass.

## Checks

Run `node auth/qa/verify.cjs` with `BENENICE_PLAYWRIGHT_MODULE`, `BENENICE_BROWSER_PATH` and optional `BENENICE_BASE_URL` as documented in `../docs/STRUCTURE.md`. `BENENICE_AUTH_CAPTURES` optionally saves synthetic screenshots.

Checks cover 320, 390, 768, 1024 and 1440px, both popup forms and sign-up details, native Escape/focus return, source-load error/retry, existing verification request contracts, cart badge synchronization, cart retention and password clearing. Existing homepage/menu/cart and standalone-auth suites remain relevant. PHP execution, real authentication/email/payment flows, physical devices, Safari and Firefox require separate integration/browser verification.

Initial Chrome verification passed the popup suite and the existing homepage, menu, cart and standalone-auth suites. Source comparisons confirm unchanged form markup and controller bodies after normalizing their DOM lookup scope; PHP file hashes are unchanged. Desktop/mobile navigation and popup states were inspected with synthetic test data. The compact header also retains its accessible Menu name and wraps when enlarged text needs extra space.

Modern Web Guidance `dialog` informed native modality and CSS scroll containment; no manual focus trap, root scrollbar lock or custom Escape handler is added. The account dialog deliberately uses `closedby="closerequest"` so a background click does not discard a form accidentally. The finite background drift is inherited from the existing authentication design.
