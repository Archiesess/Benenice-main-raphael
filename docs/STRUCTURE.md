# Repository structure and page map

The user-approved November 30, 2026 migration puts the six HTML pages at the repository root. It changes file organization and URL references only. Application scripts, CSS appearance, backend files, storage keys and business behavior remained unchanged by that migration. A subsequent profile editing demo adds the seventh root page; see `profile/README.md`.

```text
finalproject/
├── index.html                 Homepage
├── login.html                 Login interface
├── signin.html                Sign-up interface
├── profile.html               Profile editing demo
├── MenuManagement.html        Admin menu management
├── Order.html                 Admin orders
├── Report.html                Admin reports
├── homepage/                  Homepage CSS, JS, assets, docs and QA
├── menu/                      Menu popup, catalog/demo state, assets and QA
├── cart/                      Cart/payment preview component and QA
├── profile/                   Profile CSS, script and integration notes
├── auth/                      Reusable account form/popup scripts, styles and QA
├── shared/
│   ├── assets/images/         Shared admin wordmark
│   ├── styles/                foundation.css, auth.css, admin.css
│   └── qa/                    Authentication, motion and admin checks
├── signin/
│   └── LogIN/
│       ├── send_code.php      Existing sign-up email-code endpoint
│       ├── verify_code.php    Existing code-verification endpoint
│       ├── PHPMailer-master/  Existing backend dependency; retained
│       └── …                  Retained authentication artwork/script
├── docs/
└── tools/
```

## Routes and navigation

Paths below are relative to the repository's served root. With the documented local server, prepend `http://127.0.0.1:8000`.

| Screen | Current URL | Former HTML location |
| --- | --- | --- |
| Home | `/` or `/index.html` | `homepage/index.html` |
| Login | `/login.html` | `signin/LogIN/login.html` |
| Sign-up | `/signin.html` | `signin/LogIN/signin.html` |
| My profile (demo) | `/profile.html` | New page; see `profile/README.md` |
| Menu Management | `/MenuManagement.html` | `signin/LogIN/Order/MenuManagement.html` |
| Orders | `/Order.html` | `signin/LogIN/Order/Order.html` |
| Reports | `/Report.html` | `signin/LogIN/Order/Report.html` |

The homepage menu controls open the existing popup; the customer cart and payment-success preview stay inside that flow. About and Contact remain homepage sections. The navigation Log in link opens the account popup; authentication links switch its panels. The two root authentication pages remain direct-link fallbacks and markup sources. The navigation Cart button opens the existing cart and displays total item quantity. The existing admin sidebar connects the three root admin pages. Existing placeholder links remain placeholders; no navigation controls or features were added.

Old nested HTML locations are removed, without redirect pages or duplicate entry files. Update bookmarks to the routes above. `/homepage/` is now a support folder, not the application entry page.

## Path and backend boundaries

- Homepage markup references `homepage/styles.css`, `homepage/homepage_script.js`, `homepage/assets/`, `menu/`, `cart/` and `shared/styles/` from root. Its image `srcset` candidates were rebased as well as ordinary links.
- Authentication markup references its retained artwork in `signin/LogIN/` and shared assets in `homepage/assets/`. The absolute email-code request URLs remain `/signin/LogIN/send_code.php` and `/signin/LogIN/verify_code.php`.
- Sign-up's existing `complete_registration.php` form destination was rebased to `signin/LogIN/complete_registration.php` to preserve its previous target. That PHP file was already absent; this migration does not implement registration or change the existing submit handler.
- Admin markup references `shared/styles/`, local fonts in `homepage/assets/` and the shared `shared/assets/images/benenice-wordmark.png` logo. The unused compatibility stylesheet and empty legacy Order folder have been removed; active pages load shared styles directly.
- CSS URLs continue resolving relative to their unchanged CSS files. Menu assets continue resolving relative to their unchanged script location. Script loading order remains the same.
- Every PHP file and PHPMailer file remains at its original path with identical contents. The active sign-up email-code endpoints stay in `signin/LogIN/`; the retired sibling `signin/send_code.php` is not used or restored. No endpoint, credentials, mail setup, session, account or payment behavior was changed.
- Browser localStorage is scoped to the origin, so opening the moved admin pages on the same scheme, host and port retains access to their existing keys. Customer cart state remains the existing in-memory demo state. No stored data is migrated or rewritten by restructuring.

Shared asset consolidation and backend reorganization are separate future tasks. The retained nested asset folders are intentional in this first phase.

## JavaScript file roles

External frontend scripts use descriptive underscore-separated names. Their folders, loading order and behavior are unchanged by this filename cleanup.

| File | Responsibility |
| --- | --- |
| `homepage/homepage_script.js` | Homepage navigation and photo dialogs |
| `homepage/hero_food_script.js` | Rotating hero food; editable image/caption/timing configuration at the top |
| `profile/profile_script.js` | Profile editing/validation and in-memory demo save |
| `auth/auth_forms_script.js` | Shared standalone/popup login and sign-up form controllers |
| `auth/auth_popup_script.js` | Native account dialog and source-page loading/switching |
| `menu/menu_catalog_script.js` | Synthetic menu catalog |
| `menu/cart_state_script.js` | In-memory demo cart quantities and totals |
| `cart/cart_preview_script.js` | Cart panels and payment-success preview |
| `menu/menu_popup_script.js` | Menu dialog, filtering, dish cards and cart integration |
| `cart/qa/cart_preview_fixture_script.js` | Synthetic cart preview setup for `cart/qa/preview.html` |

Root `index.html` loads the homepage, catalog, cart-state, cart-preview and menu-popup scripts; `profile.html` loads the profile script. The cart fixture loads the menu/cart dependencies followed by its fixture script. Authentication controllers are shared through `auth/auth_forms_script.js`; admin controllers remain inline in their HTML pages; `signin/LogIN/script.js` is a retained legacy file that those pages do not load. The external Chart.js library keeps its vendor filename and CDN URL.

## Local startup

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. On Windows, use `py -3` if necessary. This serves static frontend files only and does not execute PHP.

To execute the existing PHP endpoints with an already-installed PHP 8.x runtime, use this alternative on an available port:

```sh
php -S 127.0.0.1:8000 -t .
```

Neither server creates missing backend integrations. The customer payment-success view is still a labeled design preview, and admin records still use the incumbent browser storage implementation.

## Verification

Existing optional browser checks remain at:

```sh
node homepage/qa/verify.cjs
node homepage/qa/hero_food.cjs
node menu/qa/verify.cjs
node cart/qa/verify.cjs
node shared/qa/verify.cjs
node shared/qa/motion.cjs
node shared/qa/admin-verify.cjs
node auth/qa/verify.cjs
```

These require an existing Playwright installation; no package/build pipeline was added. Set `BENENICE_PLAYWRIGHT_MODULE` to its module path and, if needed, `BENENICE_BROWSER_PATH` to the browser executable. The default server URL is `http://127.0.0.1:8000`; `BENENICE_PREVIEW_URL` overrides the homepage URL, and `BENENICE_BASE_URL` overrides the base for shared checks. Both now use root page URLs.

Authentication checks intercept PHP requests with synthetic responses; they send no real verification email. Admin checks use isolated browser storage and `shared/qa/admin-fixtures.json`, not the user's data. Reports retains its existing Chart.js CDN URL; optional `BENENICE_CHART_FIXTURE` can fulfill that URL from a local copy of the same version during QA.

For this migration, compare application-script and backend hashes against the pre-move files, check all page/asset links, and run the affected browser suites. PHP execution and real email delivery are separate integration checks.

### Migration verification record

Verified November 30, 2026:

- All six existing Chrome suites above pass with the new root URLs. Responsive checks cover 320, 390, 768, 1024 and 1440px; the motion suite uses its existing desktop/mobile cases.
- Parsed HTML and source comparisons confirm that all six moved pages preserve every non-URL attribute, inline script, control and content value. Only URL attributes differ.
- File hashes confirm unchanged PHP/PHPMailer files, application JavaScript and CSS. The six browser QA scripts differ only in their page URL strings.
- Local HTML links, image `srcset` candidates, fonts, scripts, styles and Markdown links resolve. The previously absent registration endpoint is explicitly retained as an integration gap above.
- Whitespace checks pass with the existing HTML CRLF endings preserved. No new visual design or Figma adaptation was introduced.

PHP execution, real email delivery, account/payment integration, Safari and Firefox were not tested as part of this organization migration. Existing backend and placeholder behavior remains unchanged.
