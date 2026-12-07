# Benenice frontend developer and AI agent guide

**Status: DRAFT — subject to team review and possible changes.**  
**Prepared:** November 28, 2026  
**Audience:** Hanzel Gueverra, John Dominic San Agustin, and AI agents assisting frontend development.  
**Scope:** Customer and admin presentation, browser interactions, responsive behavior, accessibility, and frontend integration readiness.

This is a working task guide, not a final product specification. Screen assignments below remain proposals for coordination. The checkout now includes a homepage, menu/cart popups, authentication interfaces and three admin pages. See [the current repository map](docs/STRUCTURE.md) for actual routes, files and integration limits. Confirm ownership before editing another contributor's work.

## 1. Read these sources first

- [Project README](README.md): product scope, stack, guest checkout, fulfillment, payment policy, and proposed architecture.
- [Project rubric](rubric.md): responsive design, interactivity, semantic code, local execution, branding, navigation, documentation, and individual contribution requirements.
- [WEB-DEV Figma design](https://www.figma.com/design/DQMDU9uuMC0f2csGnMMECc/WEB-DEV?node-id=0-1): visual reference for Benenice.
- Historical stock/menu preview: `benenice-stock-menu.html` was inspected for the initial draft but is no longer present in this checkout. Do not depend on it as a runnable page or restore it without a task requesting that work.

The inspected Figma file has a populated **PC/LAPTOP** page and an empty **PHONE (Samsung A56)** page. Mobile layouts must therefore be thoughtful adaptations of the desktop design, documented for review rather than described as exact mobile Figma matches. The file also contains two embedded code instances; their runtime behavior has not been verified. Do not assume those instances are production source code.

Use the Figma layout and Benenice branding for appearance. Use the README as the provisional product-policy baseline, while recording differences with this brief for team resolution. New explicit team decisions should update this draft. Do not silently resolve conflicts by adding backend features or deleting requested screens.

### Scope decisions that need to remain visible

| Issue | Evidence | Frontend instruction for this draft |
| --- | --- | --- |
| Customer accounts | Figma and this brief include login and customer access; README excludes a customer account ecosystem in phase 1. | Keep login/access UI tasks. Treat customer sign-in, registration, and password recovery as integration-pending. Guest ordering must remain usable without login. |
| Payment methods | Figma shows cards, GCash, PayPal, and cash on delivery; README specifies prepaid wallets/cards and explicitly excludes COD. | Build the payment UI around the confirmed supported methods. Do not enable COD or promise PayPal support without a new team decision. |
| Access layout | Figma contains both MAIN and MAIN 2. | Choose one variant together before building the shared access screen; do not ship two conflicting entry flows. |
| Missing screens | Contact, checkout detail entry, and reference tracking have no dedicated inspected design frames. Reports and Settings appear only as admin navigation labels. | Contact and the ordering subviews below are draft adaptations using the existing design system. Reports and Settings are outside this assignment. Do not create an About page solely because it appears in navigation. |
| Sample values | Figma has placeholder imagery, sample totals, counters, and inconsistent order/menu data. The existing preview uses sample stock and a sample delivery fee. | Use clearly identified development fixtures. Confirm real categories, fees, quantities, prices, and business contact information; do not turn sample values into business rules. |

## 2. Stack and frontend boundaries

Use **HTML5, CSS3, and vanilla JavaScript (ES6+)**. The documented application backend is **PHP 8.x**; the database, web server, MVC arrangement, and payment gateway are proposed in the README. No frontend framework or package build configuration was found in the inspected repository. Do not introduce React, Next.js, Vue, Tailwind, a router, or a build pipeline as part of these tasks without team agreement.

The previously inspected `benenice-stock-menu.html` was a self-contained concept with inline CSS/JavaScript, embedded images, local sample availability, filtering, cart controls, fulfillment selection, and a review dialog. It is no longer present; the current frontend implementation and root HTML entry pages are listed in [docs/STRUCTURE.md](docs/STRUCTURE.md). Its former behavior was not evidence of a live stock service, persistent orders, or payment processing. Do not carry forward its sample fees, delivery wording, or visual deviations as business requirements.

### Frontend developers own

- Semantic page structure; shared styles, assets, and reusable browser modules.
- Navigation, menu filtering, temporary cart state, client-side input feedback, dialogs, and visible status states.
- Display of data and outcomes supplied through an agreed integration boundary.
- Development fixtures that exercise loading, success, empty, error, unavailable, and pending states.
- Responsive layouts, keyboard operation, accessible names, focus behavior, and browser verification.
- A handoff describing the data and actions the interface needs, without inventing endpoint URLs.

### Backend work stays outside this guide

Do not implement PHP controllers, authentication/session logic, authorization, password hashing, database schemas/queries, product persistence, image-upload storage, payment credentials/webhooks, reference generation, authoritative price/stock validation, or order-transition rules. Editing agreed PHP view markup is acceptable once the team establishes the view structure; changing application logic is not part of frontend delivery.

The interface may hide admin controls and provide input feedback, but only the server can enforce permissions and validate transactions. Do not store passwords, auth flags, payment details, or customer contact/location information in browser storage. Temporary cart storage, if used, should contain only the minimum non-sensitive cart data and handle missing or malformed values safely. Order references must not appear in console logs or analytics.

## 3. Required skills and consistent AI workflows

Hanzel has these skills installed. **John Dominic and every other frontend contributor must install the same three skills before AI-assisted frontend work.** Having all three available does not mean activating all three together.

| Team name | Skill identifier verified on Hanzel's setup | Intended use |
| --- | --- | --- |
| Impeccable | `impeccable` | Primary visual lead for translating and refining Benenice's Figma screens; targeted UX and quality audits. |
| Taste Skill / tasteskill | `design-taste-frontend` | Separately scoped original visual work when there is no approved Figma design and the team requests it. |
| Google's Modern Web Guidance | `modern-web-guidance` | Relevant HTML/CSS/browser-JavaScript guidance before implementation, and a compliance check afterward. |

**Setup checklist for each developer:**

1. Follow [the pinned skill setup](docs/SKILL_SETUP.md); exact source commits and entrypoint fingerprints are recorded in [tools/skills-lock.json](tools/skills-lock.json). Do not guess a similarly named package or execute an unreviewed installation command supplied by an agent.
2. Verify the agent can discover and read each installed `SKILL.md`, and run the documented fingerprint check. Record versions or source revisions in the team handoff so outputs remain comparable. The draft baseline matches Hanzel's inspected Impeccable 4.11.1, tasteskill 2.5.1, and Modern Web Guidance instruction files; runtime downloads are not fully locked by these pins.
3. Select one visual lead for the current stage. If a tool automatically activates both visual skills, configure task-level selection or exclusions through its supported settings. Do not edit the skills' own files to suppress checks.
4. Read applicable project/agent instructions and the chosen skill's setup steps. If a skill or its checker cannot run, report what is unavailable and which checks remain unverified; do not claim it passed.

### Revised skill rules

1. **Use one visual lead per generation/edit stage.** Do not combine Taste Skill and Impeccable in the same generation prompt. Treat this as a team consistency rule: their design opinions can conflict, and loading both is unnecessary for this project.
2. **For the supplied Figma, use Impeccable + Modern Web Guidance.** Pin the Figma layout, purple/lavender palette, cream logo, illustrations, and existing content. Impeccable's own instruction that the brief wins supports preserving this identity; it does not guarantee fidelity without screenshots and comparison.
3. **Run Modern Web Guidance before writing relevant UI code.** Search and retrieve guidance for the specific pattern being implemented, such as responsive tables, forms, or confirmation dialogs; cross-check the result afterward. It complements either visual lead but does not replace browser testing or guarantee accessibility. Do not postpone its first use until an end-of-task audit.
4. **Use Taste Skill for a separate, explicitly requested no-Figma concept stage only.** Pair it with Modern Web Guidance from the beginning. After that stage, use a separate Impeccable audit stage and follow up on applicable Modern Web Guidance findings. An audit should identify defects and preserve agreed branding, not silently redesign the result.
5. **Project instructions override conflicting skill defaults.** The installed Taste Skill bans violet/lavender and prescribes marketing-page layouts, photographs, and motion. Those defaults conflict with Benenice's approved visual direction and task-focused admin screens. Do not use them to recolor Benenice, replace the mascot artwork, stretch admin pages into marketing sections, or invent business details. Record applicable exceptions and limitations using the skill's supported process; never bypass a checker or report a fabricated pass.
6. **Invoke commands supported by the installed tool.** An instruction such as `impeccable audit <target>` may be exposed as a slash command in one agent and a skill request in another. Do not assume `/impeccable audit` or `/modern-web-guidance` is universally available. Follow the installed instructions; Modern Web Guidance uses focused search/retrieve steps rather than a generic visual audit.

These are workflow guardrails, not a claim that either visual skill is unsafe. This documentation task reviews their instructions; it does not run a UI generation or browser audit.

## 4. Shared design foundation and team coordination

Use the root page filenames/routes in [docs/STRUCTURE.md](docs/STRUCTURE.md). The user approved this HTML-page migration on November 30, 2026; assets and backend remain in their existing folders. Coordinate any further route, asset or data-interface changes.

Preserve Figma's purple navigation and admin shell, lavender active states, cream/yellow Benenice wordmark, mascot illustrations, white/light content surfaces, food cards, and straightforward controls. Inspect actual Figma text styles and spacing rather than guessing fonts from a screenshot. Decorative wordmarks can be image/vector assets; functional labels must remain readable text.

Extend the existing `shared/styles/foundation.css` for reusable colors, typography, controls, focus, statuses, switches and tables; `auth.css` and `admin.css` own their page composition. Reuse it across screens. Scope screen-specific selectors to prevent one person's CSS from changing another person's page. Keep JavaScript modular; page modules should safely initialize only when their page elements exist.

Use local approved assets and record their source/license where needed. Preserve logos and mascot proportions; optimize images, reserve their display dimensions, and provide useful alt text or empty alt text for decoration. Figma's gray image boxes are unfinished assets, not the final product photography requirement. Do not replace missing business facts with invented reviews, opening hours, addresses, or phone numbers.

### Proposed ownership by window

| Window / work package | Proposed primary owner | Reviewer | Dependencies |
| --- | --- | --- | --- |
| Shared customer shell and tokens | Hanzel | John Dominic | Agreement on design tokens and navigation |
| Home | Hanzel | John Dominic | Shared customer shell and approved imagery |
| Login — already in progress | Existing owner; confirm before editing | Other frontend developer | Existing login work and agreed account scope |
| Choosing access | Hanzel | John Dominic | MAIN vs MAIN 2 decision; login destination |
| Menu | Hanzel | John Dominic | Shared catalog/cart interface |
| Contact | Hanzel | John Dominic | Verified business information |
| Ordering: cart and fulfillment | Hanzel | John Dominic | Menu's cart state |
| Ordering: checkout, outcome, and tracking UI | John Dominic | Hanzel | Cart handoff and agreed integration responses |
| Admin shell and menu management | John Dominic | Hanzel | Shared tokens and catalog fixtures |
| Admin order management | John Dominic | Hanzel | Agreed order/status data contract |

Balance assignments after checking existing work. Keep one primary editor per screen/shared file at a time; communicate shared-token or interface changes before merging them. Do not overwrite another developer's unfinished work. Use task-sized commits/PRs once version control is established, and keep contribution notes for the individual defense.

## 5. Customer windows

### C1 — Home

**Figma reference:** HOME, node `154:89`.

**Tasks:**

- Build the Benenice header and footer, welcome hero with mascot artwork, **Explore Our Menu** action, benefit strip, and **Our Menu** preview shown in Figma.
- Preserve the visual hierarchy and brand composition. Use confirmed featured items; do not invent popularity rankings or duplicate filler sections.
- Link the main action and item/category previews to the menu destination. Mark the active navigation item and provide a usable narrow-screen menu.
- Reflow the hero, benefit strip, and food preview for small screens without shrinking the desktop canvas into unreadable text.

**Acceptance:** The menu can be reached from the hero and navigation; the hero artwork is not distorted; content and footer remain usable at the agreed viewport sizes; all visible actions have an implemented destination or an honest unavailable state.

### C2 — Login (in progress)

**Figma reference:** LOGIN, node `10:39`; the embedded Login Page is a separate code instance.

**Tasks:**

- Inspect and continue the existing owner's work. Match Figma's illustrated brand panel and login form with email, password, **Log In**, password recovery, and account-creation entry points.
- Use visible labels, suitable input/autofill attributes, an accessible password-visibility control if included, inline feedback, and a pending submit state. Never log credentials or retain them in browser storage.
- Provide mock invalid-input, rejected-sign-in, network-failure, and pending states. Connect only through an agreed authentication interface when available.
- Keep admin sign-in and customer account UI clearly distinguished. Do not use a client-side role selector or hardcoded credentials as real authorization.
- Until account scope is resolved, label unsupported recovery/registration actions as unavailable or present an explanatory state. Do not create a customer account backend or block guest checkout.

**Acceptance:** The form works with keyboard input, errors are associated with fields, repeat submission is controlled, and demo mode never presents a local mock as a secure authenticated session.

### C3 — Choosing access

**Figma references:** MAIN `11:117` and MAIN 2 `69:300` — select one variant.

**Tasks:**

- Implement the three choices: **Free Browse**, **Customer Login**, and **Admin Login**, with Figma's labels, icons, and short descriptions.
- Send Free Browse to the public menu without a login requirement. Send Admin Login to its sign-in destination. Keep Customer Login aligned with the scope decision recorded above.
- Make the clickable choices semantic links or buttons with visible keyboard focus. Stack them on small screens while preserving a clear reading order.
- Share the customer header/footer instead of copying unrelated shell styles into this screen.

**Acceptance:** Each choice produces its intended navigation or explicit integration-pending explanation; guest ordering remains reachable without credentials; only one access-screen variant is exposed in the main flow.

### C4 — Menu

**Figma reference:** MENU, node `12:437`; detached sidebar and navbar groups are supporting references.

**Tasks:**

- Build the menu shell, search field, category navigation, featured/banner area, **Popular Dishes**, **View All**, food cards, prices, and **Add to Cart** controls.
- Use Figma's dishes as development fixtures where useful: Chicken Poppers, Pork Sisig, Carbonara, and Pastil. The depicted prices are sample content, not authoritative pricing.
- Implement combined category/search filtering, active category feedback, a way to reset filters, an empty-results state, and loading/error/retry states for the future data source.
- Show availability text and prevent adding unavailable items. Enforce only supplied quantity limits; do not invent inventory counts or treat mock availability as real time.
- Update the shared cart and its visible count without losing keyboard focus. Keep cart logic separate from card markup so the ordering window reads the same state.
- Adapt the desktop sidebar into a usable narrow-screen category control. Get final categories from the agreed catalog; Figma's category labels and sample dish types are not fully consistent.

**Acceptance:** Search and category filters work together; empty results can be reset; unavailable items cannot be added; repeated additions update the same cart item; long names, missing images, and narrow layouts remain usable.

### C5 — Contact

**Design status:** Required by this brief; the inspected Figma has Contact navigation but no dedicated Contact screen. Its layout is a draft extension of the shared customer design.

**Tasks:**

- Build a simple contact window using shared typography, header/footer, spacing, and controls. Request verified business contact details, social URLs, and service information from the team.
- Explain the documented fulfillment area: pickup at **PUP Lagoon** and on-campus delivery. Separate fulfillment information from a business address; do not invent one.
- Use functional call/email/social links only when their destinations are supplied. Show a neutral unavailable state for missing information in development.
- Prefer an informational contact page for this draft. A contact form, message submission service, map embed, or inquiry-storage feature is not included unless separately scoped.

**Acceptance:** Navigation reaches Contact and returns to the menu/home; displayed business details are verified; no button claims to send an inquiry without an actual agreed integration.

### C6 — Ordering system

**Figma references:** CART `12:505`, delivery/pick-up `21:688`, quantity `21:793`, payment-selection group `61:236`, and PAYMENT SUCCESS `67:257`.

Implement this as connected subviews within one ordering work package. Exact filenames and whether a subview is a page, panel, or dialog should follow the team's agreed structure.

#### C6a — Cart and fulfillment

- Show the order summary, item imagery/name, quantity steppers, remove action, line totals, and subtotal/fees/total. Explain an empty cart and provide **Browse Menu** navigation.
- Share state with Menu; keep quantity changes valid, removal predictable, and totals consistently formatted in Philippine pesos (currency code `PHP`). Browser totals are estimates until confirmed by the server.
- Implement **Pick-up** and **Delivery** selection. Use PUP Lagoon as the documented pickup point and on-campus delivery wording. Do not copy the preview's “delivered to your door” wording or fixed sample fee into the final flow.
- Retain the Figma **Customize** control only if supported options are agreed. Otherwise omit it for the draft or explain its unavailable state; do not invent modifiers/pricing rules.
- Allow review and return-to-menu without losing cart items. Recover safely from invalid saved cart data; keep personal details out of local storage.

#### C6b — Customer details, payment choice, and review

- Add the currently undesigned detail-entry view using shared components: full name, active contact number, order type, and campus delivery location only when delivery is selected.
- Provide field instructions and browser validation feedback without pretending this replaces server validation. Retain non-sensitive input during recoverable errors; do not persist private customer fields in browser storage.
- Present an itemized review and only agreed prepaid payment choices. Collect no card number, CVV, wallet password, or OTP in this frontend. The server-provided hosted checkout destination handles payment entry.
- Keep order submission pending while awaiting the integration result, prevent accidental repeated clicks, and display price/availability changes for review before proceeding. Failed requests must not erase the cart or imply a successful charge.
- Frontend developers implement the rendering and handoff only. They do not create a gateway session or infer payment success from a redirect/query parameter.

#### C6c — Outcome and reference tracking

- Adapt the Figma success design to the actual confirmed state. Show **Payment Successful** only when the agreed server response confirms it; distinguish pending payment, failed/expired payment, and unknown status.
- Display the server-issued reference, itemized confirmation, fulfillment instructions, and navigation to home/menu or tracking. Never generate a production reference in JavaScript.
- Add a reference-entry/status view as a draft README-aligned ordering subview. Render supplied progress, not a timer that pretends an order has advanced.
- Handle empty/invalid reference input, not found, loading, service error, and supplied fulfillment states. Public tracking must not expose full contact numbers or exact delivery locations.
- Clear cart state only at the agreed successful submission milestone; do not clear it merely because the success view mounted or a payment button was clicked. Confirm the milestone during integration so pending payment can recover safely.

**Acceptance for C6:** A guest can browse → add items → review cart → select fulfillment → enter required details → review → reach the payment handoff/outcome UI. The full demo can run with explicit fixtures; a real purchase, reference, payment status, and live tracking require backend integration. Errors preserve a recoverable state, totals update correctly, and success is never fabricated.

## 6. Admin windows

Use Figma's shared purple admin header, user area, collapsible sidebar, and content layout. Provide a usable compact sidebar on smaller screens. Reports and Settings must not become misleading dead links; omit them from this release's navigation or visibly identify them as unavailable.

### A1 — Menu management

**Figma references:** ADMIN PANEL `73:399`, supporting admin sidebars `122:382` / `122:383`, and the group named EDIT ORDER `122:227`, which visually contains **Menu Details**.

**Tasks:**

- Build the menu-management heading, summary counters, search, category/status filters, and table with name, category, price, availability, and actions.
- Populate counters from the displayed fixture/data set. Do not copy Figma's inconsistent sample counts as constants.
- Implement **Add Menu**, **Edit**, **Delete**, and availability controls as frontend flows. Use a shared create/edit form for image selection/preview, name, description, category, price, and availability. The form layout is a draft extension because complete forms are not present in the inspected design.
- Provide client-side feedback for required fields, valid prices, and agreed image constraints. Image preview is local UI only; upload validation and file storage belong to the backend.
- Reproduce the menu-details dialog/panel, and use an explicit confirmation for deletion that names the item. Confirm dialogs must support keyboard dismissal, focus containment while open, and focus restoration.
- Provide pending, saved, failed-save, failed-delete, and failed-availability-update states. In integrated mode, wait for confirmation or roll back optimistic changes on failure; do not show durable success from local mutation alone.
- Support category selection from the agreed data source. A standalone category-management window is outside this assignment even though the README describes a broader module.

**Acceptance:** Filtering and counters agree with the same data; create/edit/detail/delete/availability flows can be exercised using fixtures; failures preserve entered values or restore the prior state; long table content works on small screens. Only the integration layer can persist changes.

### A2 — Order management

**Figma references:** ORDERS `122:405` and ORDER DETAILS `124:707`.

**Tasks:**

- Build order counters, search by reference/customer, status/payment-method filters, **Refresh**, and the table containing reference, customer, items, total, status, order date, and **View**.
- Implement the order-details view with reference/date, customer information, ordered items, quantities/prices, total, payment state, and pickup/delivery information. Staff-only detail fields must never leak into the public tracking view.
- Keep payment status distinct from fulfillment status. Derive badge labels and available actions from agreed backend data; Figma's Pending/Completed/Cancelled examples do not define the complete lifecycle.
- Render supplied states such as pending payment, confirmed, preparing, ready for pickup/out for delivery, completed, cancelled, or rejected as agreed with the team. Do not hardcode transitions or allow unpaid orders to be marked completed merely because Figma shows that button.
- Display **Mark as Completed**, **Cancel Order**, or other agreed actions only when permitted by the integration response. Confirm consequential actions, show pending feedback, and refresh the affected row/detail/counters after a confirmed result.
- Implement an honest manual refresh first. Loading, no orders, no filter matches, service failure, stale/conflicting update, and permission/session-expiry states must be visible and recoverable. Do not claim live updates until an agreed refresh mechanism exists.
- Present timestamps consistently using the team's agreed timezone (provisionally Asia/Manila). Never fill missing order data using Figma's example customer records.

**Acceptance:** Search/filters/reset/refresh and details work together; status is conveyed through text as well as color; failed updates do not appear successful; empty lists are usable; admin data and actions remain integration-pending until connected to protected server functionality.

## 7. Integration handoff without backend implementation

Use a small replaceable frontend data boundary so each screen can render fixtures now and real data later. Label demo mode visibly where an action could otherwise be mistaken for real authentication, persistence, payment, or order placement. Use synthetic customer data in fixtures and screenshots.

| UI needs | Information/actions to agree with the backend team |
| --- | --- |
| Catalog | Stable item/category IDs, names, descriptions, prices/currency, images, availability, and any supplied quantity limits. |
| Cart review | Submitted item IDs/quantities and fulfillment choice; returned accepted items, authoritative totals/fees, and actionable validation errors. |
| Sign-in | Form submission contract, field/global errors, pending/expired-session behavior, and safe destination after success. |
| Checkout | Minimum customer/fulfillment fields, submission outcome, reference, hosted checkout destination, and recovery behavior for uncertain results. |
| Tracking | Reference lookup result, safe public summary, payment/fulfillment states, and allowed refresh behavior. |
| Admin menu | List/detail data, accepted field/image constraints, save/delete/availability outcomes, and permission errors. |
| Admin orders | List/detail data, filters if server-backed, counts, payment/fulfillment states, allowed actions, and stale-update responses. |

This is a list of frontend dependencies, not an API specification. Do not invent `/api/...` routes, response schemas, database columns, or a payment provider. Record unresolved dependencies in the handoff; use a replaceable fixture for the affected UI and continue independent frontend work.

## 8. Responsive, accessibility, and verification requirements

- Build fluid layouts using Grid/Flexbox and content-driven breakpoints. Do not reproduce Figma by positioning the whole desktop screen at fixed pixel coordinates.
- Check representative widths of **320, 390, 768, 1024, and 1440 CSS pixels**, plus a 200% zoom check. Document the viewport for visual comparisons. Phone layout is an adaptation because the Figma phone page is empty.
- Keep page-level horizontal overflow absent. If an admin table requires horizontal scrolling, contain it in a labeled usable region and keep row actions reachable; alternatively use a reviewed compact presentation that preserves labels and relationships.
- Use landmarks, logical headings, visible labels, native links/buttons/inputs, table headers, and meaningful page titles. Provide a skip link, visible focus, comfortably sized touch controls, and sufficient contrast. Do not convey availability, validation, or order status through color alone.
- Keyboard-test navigation, search, quantity controls, forms, dialogs, and admin actions. Manage focus after dynamic updates; announce important cart/status changes without excessive announcements.
- Respect reduced motion and preserve functionality without animation. Reserve image space to reduce layout shifts; do not hide essential content behind an entrance effect.
- Treat rendered external data as text by default. Avoid inserting untrusted names, descriptions, customer fields, or errors directly into HTML strings. Keep secrets and private customer data out of source, fixtures, browser storage, logs, and screenshots.
- Verify the actual target browsers available to the team; provisionally cover current Chrome/Edge and Firefox plus mobile Safari where available. Follow retrieved Modern Web Guidance compatibility/fallback advice and report any untested browser.

### Minimum checks for every window

1. Open it through the agreed local HTTP server, not just a `file://` URL when modules, fetch, or PHP views are involved. Record the actual startup steps after the structure exists. Do not imply PHP is served by a static server.
2. Check the matching Figma frame side by side at a comparable viewport. Record any deliberate deviation and why; do not silently normalize away Benenice's identity.
3. Exercise the happy path and relevant empty, error, unavailable, and pending states. Check navigation/back behavior and cross-window state sharing.
4. Test keyboard navigation, dialogs, input labels/errors, small screens, zoom, long content, missing images, and browser console errors.
5. For nontrivial cart/filter/state logic, add focused tests or reproducible checks for real failure cases. Example: quantity changes/removal, combined filters, invalid saved cart, totals, and failed status updates. Do not add tests that only repeat markup or require an unnecessary toolchain.
6. Record screenshot evidence and actual checks performed. An automated audit supports manual verification; it does not replace looking at the page. Report unavailable tooling and untested integrations explicitly.

## 9. Work sequence and AI task template

Start with shared tokens/shell and the access decision. Build Home, Menu, Contact, and the existing Login continuation within their agreed boundaries. Complete cart/checkout and both admin flows using fixtures, then connect agreed frontend interfaces and perform a cross-window review. Login uncertainty must not block guest ordering UI.

Give an agent one window or a clearly scoped shared component per task. Agree shared interfaces before concurrent work; do not have separate agents rewrite shared styles, navigation, or cart state independently.

```text
Implement [window/subview] for Benenice.
Read FRONTEND_DEVELOPER_GUIDE.md, README.md, rubric.md, applicable agent
instructions, and the existing files before editing. This guide is a draft.

Owner/reviewer: [names]. Existing files: [actual paths].
Figma frame: [URL/node], or explicitly state that the view has no Figma frame.
Goal and acceptance checks: [copy the relevant task requirements].

Visual lead: Impeccable for Figma work. Preserve the supplied Benenice layout,
palette, logo, illustrations, and agreed tokens. Do not activate Taste Skill
in this stage. Read and follow Modern Web Guidance for applicable UI patterns
before implementation, then verify compliance afterward.

Use HTML/CSS/vanilla JavaScript and the established view structure. Stay within
frontend scope. Use explicit synthetic fixtures through a replaceable data
boundary when integration is missing. Do not implement backend logic, invent
API routes/business policies, or claim real authentication/payment success.

Edit only [agreed files]. Coordinate shared-file changes. Preserve unfinished
work. Record unresolved design/scope questions and continue independent work.
Verify responsive/keyboard behavior, relevant states, and the Figma comparison.
Report changed files, checks and evidence, limitations, and integration needs.
```

For a separately approved no-Figma concept, replace the visual-lead instruction with Taste Skill for that stage, retain Modern Web Guidance before coding, and schedule a separate Impeccable audit. The existing Figma-led Home is not automatically a no-Figma landing-page task.

## 10. Definition of frontend completion and review record

A window is **frontend-ready** when its scoped UI and browser interactions work, shared styles/state are consistent, relevant fixture states are reviewable, checks are recorded, and remaining integrations are named. It is **integrated** only after it works with the agreed service responses. Do not describe fixture-only functionality as production-complete.

Each handoff should include:

- Owner, reviewer, window, and actual changed file paths.
- Figma node or documented draft adaptation; screenshots and viewport sizes.
- What works locally, which fixtures were used, and which integrations remain.
- Skill identifiers/versions used, the selected visual lead, relevant guidance, and checker results or limitations.
- Actual browser/manual/test checks, known defects, and next dependencies.
- A short explanation of the code/state flow the developer can defend individually, matching the rubric's contribution and Q&A requirements.

Update this draft when ownership, account scope, payment methods, categories, assets, routes, contracts, or designs change. Keep a brief decision record rather than letting agents infer policy from old mockups.

| Date | Change / decision | Agreed by | Affected windows |
| --- | --- | --- | --- |
| 2026-11-28 | Initial frontend-only draft based on README, rubric, existing preview, and inspected Figma. Ownership and unresolved scope choices await team review. | Draft only | All |
| 2026-11-28 | Added local startup instructions, repository agent guidance, draft contribution workflow, and pinned skill setup matching the inspected installations. | Requested by Hanzel; team-wide conventions remain draft | Development workflow |

| 2026-12-03 | User requested rotating hero food photos and clickable menu access. Existing local food assets cycle through a clearly marked configuration in `homepage/hero_food_script.js`; swipe navigation, desktop hover/focus arrows, reduced motion and no-JS/error fallbacks stay frontend-only. Play/Pause was removed at the user’s request. | Requested by Hanzel | Homepage hero |
| 2026-12-03 | User clarified that hero pictures must be transparent food cutouts from the six improved `_alternate` assets, and should automatically slide. Derived optimized WebP assets preserve original files; timing/source configuration stays at the top of `homepage/hero_food_script.js`. No backend changes. | Requested by Hanzel | Homepage hero |
| 2026-12-03 | Established the client-sheet brand baseline, exact colors sampled from original artwork, approved neutral/darker shades, and local Blue Winter/Poppins files with source/license records. User instructed proceeding with Blue Winter despite unverified explicit web embedding. See [brand standards](docs/BRAND_STANDARDS.md); active pages have not been restyled. | Approved by Hanzel | Shared branding; future customer/admin rollout |
| 2026-12-03 | Implemented the approved client branding across all seven root pages and customer popups: local Blue Winter/Poppins, yellow/pink/lavender tokens, dark text on lavender, and darker chart marks. Fonts/cache references and visual regression expectations updated; backend and business rules remain unchanged. See [brand review](shared/BRAND_REVIEW.md). | Authorized by Hanzel | Customer/admin frontend styling |
