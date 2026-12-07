# Profile page

Open `/profile.html` through the repository's local server, or choose **My profile** in the homepage footer. The root HTML loads `shared/styles/foundation.css`, then `profile/profile.css` and `profile/profile_script.js`.

This is an initial frontend implementation in the existing Benenice design system, without a new Figma reference. Formal design QA is deferred at the user's request. The existing purple/cream palette, local fonts, pill controls and supplied full-body mascots carry into a quieter profile editor. Desktop uses a sticky overview beside the form; mobile turns that overview into a compact mascot banner. The shared design foundation is unchanged.

## Fields

The field names and order-preference values follow the current root `signin.html`:

| Field | Form name | Profile behavior |
| --- | --- | --- |
| Full name | `full_name` | Required |
| Email | `email` | Required; no email-change verification in this demo |
| Contact number | `contact_number` | Required; existing sign-up minimum of seven characters |
| Birthday | `birthday` | Required native date field |
| Address | `address` | Required; multiline editing |
| Order preference | `order_preference` | Optional; existing `Delivery` / `Pickup` values |
| Delivery / food notes | `notes` | Optional |
| Password | `password` | Optional new-password preview, minimum eight characters when entered |

The sign-up verification code is a temporary verification input, not profile information. It is not copied into the profile. The current password is never populated or displayed.

## Interaction and integration boundary

- Synthetic initial values are visibly labeled as a demo in the HTML. They do not represent an authenticated user.
- Editing enables Save/Discard and marks the form as changed. Validation happens on edited-field blur or submit; resolved errors clear on input. Submission focuses the first invalid field.
- Save updates the demo snapshot and overview for the current page only. Discard restores that last saved snapshot. Refresh returns to the synthetic initial values.
- Password visibility has an accessible toggle. After a demo save or discard, the password field is cleared. Passwords never enter the saved profile snapshot.
- `saveDemoProfile()` is the explicitly named adapter replacement point in `profile_script.js`. It currently makes no request. Its pending/error UI is prepared for a future asynchronous implementation, without invented endpoints or artificial network delays.
- No localStorage, sessionStorage, cookie, PHP, database, account session or payment logic is used or modified. The existing authentication and admin flows are unchanged.
- Without JavaScript, controls and Save/Discard remain disabled and an explanatory note is shown. The form uses POST semantics but does not submit from the current demo.

Backend work still needs an agreed authenticated profile loader/save contract, server validation/authorization, email re-verification and a separate secure password-change flow. Do not turn the current in-memory snapshot into browser storage for personal details or passwords.

## Initial checks and later QA

Keep this pass focused on build correctness and the basic edit/save/discard flow. A full design review, screen-reader review, cross-browser/device coverage, backend integration and final visual approval remain pending. No account or password update should be described as integrated.

Initial Chrome smoke checks passed for editing, demo save, discard to the last saved snapshot, password validation/visibility/clearing and reset on refresh. The isolated check observed no script errors, storage writes or server mutations. Local field-name/asset/link checks and JavaScript syntax checks passed; desktop/mobile development previews were inspected for basic rendering only. No formal design QA verdict is claimed.

Modern Web Guidance `forms` shaped native control semantics, autocomplete hints, error timing, keyboard focus and the password toggle. The disabled no-JavaScript preview is an intentional adaptation while there is no real profile endpoint.

The subsequent background treatment reuses authentication's existing smiling-food pattern at 10% purple opacity over the paper gradient. It drifts upward 36px over four seconds once, then rests. A paper veil softens it near the form; the white editor remains clear. Reduced motion shows the same static final pattern, forced colors hides the decorative layers, and browsers without CSS masks retain the gradient. The layers ignore pointer input. Modern Web Guidance `motion` informed the static default and opt-in motion query. No new image asset, JavaScript animation or dependency is introduced; formal motion/design QA remains deferred with the profile review.
