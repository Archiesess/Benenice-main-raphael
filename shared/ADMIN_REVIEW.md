# Admin design consistency review

Reviewed November 30, 2026. Visual authority: the existing Benenice homepage/shared design and the newly pulled admin implementation. This is a visual adaptation of the current pages, not a new Figma inspection or a claim of exact Figma fidelity.

The subsequent organization migration moved the six HTML pages to root and updated their URL attributes only. Scripts, styling and backend contents are unchanged by that migration; see [the repository map](../docs/STRUCTURE.md).

## Scope and files

- `styles/foundation.css`: extends the existing shared system with standalone inputs/selects, labeled semantic status badges, segmented controls, availability switches and table row/header styling. Legacy class aliases are confined to `.admin-page`; customer-facing component selectors retain their existing appearance.
- `styles/admin.css`: moves the admin composition out of its isolated theme and maps its legacy color/font tokens to the shared palette. It owns responsive layout, navigation, statistic panels, image upload presentation and native dialog composition.
- `../{MenuManagement,Order,Report}.html`: load foundation/admin styles directly, use local fonts and the original wordmark (subsequently relocated unchanged to `assets/images/benenice-wordmark.png`), and give existing horizontal table scrollers a keyboard focus target and accessible name. Pages, IDs, destinations, controls and action selectors stay in place.
- The legacy compatibility stylesheet was subsequently removed after confirming that all active admin pages load the shared styles directly. Its now-empty Order folder was removed as well.
- Existing homepage/auth/cart-fixture stylesheet references use the same foundation version. Their markup/scripts otherwise remain unchanged by this pass.
- `qa/admin-fixtures.json`, `qa/admin-verify.cjs`, and `qa/admin-screenshots/`: optional isolated browser checks and synthetic visual evidence; not application seed data.

The `--color-bg` radial purple gradient is changed to a warm yellow wash using the existing `--cream` and `--paper` tokens, as requested. Its fixed background attachment remains. Gradient interpolation uses the shared optional Oklab token with a fallback for older browsers. Muted purple navigation, cream/paper pill buttons, Mochiy page/dialog titles, Playpen supporting headings, Inter data/forms and tabular numerals align admin with the shared identity. White work surfaces retain the existing composition. Existing hover, pressed, focus, disabled and busy states receive clearer styling; no new controls or entrance animations were added.

## Behavior preservation

Menu Management and Orders inline scripts are unchanged byte-for-byte. Reports changes only its chart visual settings: font/color values now come from shared CSS tokens. A normalized source comparison confirms the report function bodies are identical after substituting those visual settings; report data, datasets, scales, calculations, callbacks, storage keys, listeners and CSV construction are unchanged. Static button counts match the pre-edit files across all three pages. Chart.js remains the incumbent 4.4.4 CDN dependency; no library or build setup was added.

The existing browser localStorage data services remain in use. No endpoint, backend, authentication, persistence policy, ordering rule or business data was added or altered. Notification/profile/Settings/logout placeholder actions retain their previous behavior. Existing dialog handlers and sidebar logic were retained; CSS adds scroll containment and removes the old root scroll lock to avoid a layout shift on opening dialogs. Browser support for backdrop scroll containment still varies.

## Verification

- Admin checks cover 320, 390, 768, 1024 and 1440px: all three pages fit without whole-page horizontal overflow, yellow gradient colors remain present, local logo loads, controls use shared fonts, input text stays at least 16px, and action targets are at least 48px. Wide data tables intentionally scroll inside their named keyboard-focusable regions. Sidebar open/Escape/focus-return behavior passes.
- Existing menu search/combined filters, availability changes, edit/save, add/delete, mobile modal dismissal and focus return pass using synthetic records. Existing order search/status filters, detail views, completion/cancellation and disabled actions pass.
- Existing reports show the expected synthetic revenue (₱530.00), three monthly rows, working year/mode selection, shared chart font and a valid CSV download. The expected values are fixtures, not live business figures.
- Empty menu/orders/reports, disabled export, synthetic delayed saving, blocked-storage error/recovery, forced-colors controls, reduced motion and enlarged root text are exercised. The pending/error test temporarily replaces the browser's data-write operation inside the isolated QA page; application code is unchanged.
- Existing homepage, menu-popup, cart and authentication browser suites pass after the foundation extension. These include keyboard/dialog behavior, responsive layouts, common error/empty states and their established synthetic-service checks.
- Desktop/mobile populated pages and modal states are visually inspected. Screenshots use visibly named QA records and a dummy phone number. The optional report test can fulfill the existing CDN URL with a temporary copy of Chart.js 4.4.4; no runtime asset is added to the repository.
- Contrast spot checks: pending label 6.23:1, completed label 6.46:1, cancelled label 6.21:1, table heading 5.82:1, field border 6.19:1 and primary button label 9.96:1 against their base surfaces.
- Source/whitespace checks preserve the original HTML CRLF endings. Skill entrypoint fingerprints match the pinned installations. No new independent reviewer was used for this pass.

Verified in local Chrome only. Firefox/Safari, real touch devices, screen-reader speech, browser-toolbar zoom and backend integration are unverified. Enlarged-text checks change the root font size. Existing charts keep their incumbent animation/interaction behavior; this pass does not claim device FPS or new motion validation. Existing project-wide documentation/skill-sidecar drift is outside this task.

## Frontend conflict scan

Before editing, the HTML/CSS/JavaScript scan found no unresolved merge markers or duplicate HTML IDs. Six logo references used `flat.png` where the asset is named `Flat.png`; those references now match the exact filename. Backend files were outside the scan and edit scope. The frontend matched the earlier clean snapshot, so the prior scoped admin integration was recovered from `cb3ad5f` and adapted to the new yellow-gradient requirement.

## Guidance

Impeccable 4.11.1 led the visual refinement; Taste Skill was not combined with it. Modern Web Guidance CLI 1.0.2 used the pinned `2026_11_10-47b4c80e` instructions without updating them.

- `css`: “Use cascade layers (`@layer`) to define explicit priority zones”. Shared patterns live in the existing component layer; scoped aliases let current renderers use them without event-code changes.
- `forms`: “Never disable focus outlines (`outline:none`) without providing a high-contrast alternative.” Native inputs/selects retain existing behavior and receive visible shared focus/validation styling.
- `dialog`: “DON'T set `display` on `dialog` unconditionally.” Closed dialogs remain closed; only `[open]` changes display, and CSS scroll containment is scoped to modal/backdrop surfaces.
- `form-factor-adaptation`: “Content that needs a two-dimensional layout to be understood, such as data tables, maps, and diagrams, may scroll horizontally inside its own container while the page doesn't.” Existing wide tables remain scrollable and keyboard reachable; controls keep usable targets at small widths.

For this restoration pass, `css` and `visual-effects` guidance was refreshed. The yellow wash uses the shared interpolation fallback: “Use `in oklab` or `in oklch` to explicitly specify the interpolation color space for gradients or `color-mix()`."
