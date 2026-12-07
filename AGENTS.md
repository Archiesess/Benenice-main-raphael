# Benenice repository instructions

This repository is being prepared for frontend-first development. Follow the current user request and applicable tool/platform instructions. This file supplies project conventions; it does not grant access or override permissions.

## Read before editing

- `README.md`: current repository state, local startup, and broader product proposal.
- `FRONTEND_DEVELOPER_GUIDE.md`: draft screen tasks, Figma nodes, acceptance checks, and unresolved scope decisions.
- `CONTRIBUTING.md`: task boundaries, review, and handoff workflow.
- `docs/SKILL_SETUP.md`: pinned skill setup and verification.
- `rubric.md`: assessment requirements.

Keep existing changes and unfinished work. Inspect relevant files before editing. The HTML entry page is root `index.html`; login, sign-up and the three admin HTML pages also live at root. See `docs/STRUCTURE.md` for paths and retained asset/backend folders. The previously inspected `benenice-stock-menu.html` preview was removed; do not restore it.

## Stack and boundaries

- Use semantic HTML, CSS, and vanilla JavaScript (ES6+). PHP 8.x is the documented backend stack; its architecture remains proposed.
- There is no Node application, package manager setup, build pipeline or configured linter. Optional browser QA scripts use a separately installed Playwright runtime; see `docs/STRUCTURE.md`. Do not invent commands such as `npm run dev` or report checks that do not exist.
- Do not introduce a framework, change the shared directory structure/routes, or implement backend authentication, persistence, payments, or business rules as a side effect of frontend work.
- Use explicit synthetic fixtures when services are missing. Do not invent endpoints, real credentials, customer data, stock counts, fees, or successful transactions.
- Record unresolved choices and continue independent work. Do not make account/payment/ownership decisions from Figma examples.

## Design and skills

- For Figma work, use **Impeccable** as the visual lead and **Modern Web Guidance** for applicable browser implementation patterns before writing UI code. Read the selected skills' actual instructions.
- Do not activate Impeccable and Taste Skill in the same generation/edit stage. Reserve Taste Skill for separately requested no-Figma concepts; having a skill installed is not an instruction to use it.
- Preserve Benenice's Figma layout, purple/lavender palette, cream wordmark, and mascot artwork. Project design requirements take precedence over conflicting visual defaults. Document deliberate adaptations and supported checker exceptions.
- The inspected phone Figma page is empty; responsive designs are adaptations. If Figma cannot be accessed, use existing evidence, state the limitation, and do not claim exact fidelity.
- Setup pins live in `tools/skills-lock.json`. Do not silently update skills or run upstream install scripts. The optional setup helper copies pinned skill folders without configuring hooks.
- For agents that do not automatically read `AGENTS.md`, the developer should attach this file explicitly. Verify skill discovery in the actual agent before UI generation.

## Commands and verification

Run commands from the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. The homepage loads at `/`; the five other page URLs are listed in `docs/STRUCTURE.md`. On Windows, use `py -3` instead of `python3` when needed. This server serves static files only; it does not run PHP. See README for the PHP alternative.

```sh
python3 tools/skills.py check
```

The skill check is an installation fingerprint check, not a UI audit. For a documentation-only task, verify links, paths, and commands; do not run visual skills merely to edit prose. For UI changes, exercise the affected flow, relevant empty/error/pending states, keyboard behavior, and responsive sizes from the frontend guide. Use focused tests when warranted by nontrivial logic; do not add a toolchain just to test a minor edit.

Report changed files, what was verified, any Figma deviations, unverified behavior, and remaining integrations. A fixture-only interface can be frontend-ready; it cannot be described as integrated. Do not push, merge, publish, change repository settings, or assign teammates without the task's authorization.
