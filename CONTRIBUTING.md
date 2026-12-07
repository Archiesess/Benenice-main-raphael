# Contributing to Benenice

**Status: Draft working conventions.** These can be used locally now. Team ownership, the shared remote, default branch, merge policy, and reviewer assignments remain open decisions.

## Start a task

1. Read [README](README.md), [agent instructions](AGENTS.md), and the relevant window in the [frontend guide](FRONTEND_DEVELOPER_GUIDE.md).
2. Start the local server using README's instructions; open `/` or the root page under development listed in [the repository map](docs/STRUCTURE.md). Set up the [required skills](docs/SKILL_SETUP.md) before AI-assisted UI work.
3. Identify the exact screen, files, acceptance checks, and integration dependencies. Check for existing edits; coordinate before editing shared files or taking over the in-progress login.
4. Keep each change focused. Do not mix a screen implementation with a framework migration, folder restructure, unrelated formatting, or backend work.

## Version-control workflow

This checkout is a Git repository. Inspect its current branch and working tree before editing; do not assume the branch or remote from an old handoff. Prefer cloning the team's agreed remote over creating a second, unrelated history.

Once inside the agreed Git checkout, inspect the working tree and branch before editing:

```sh
git status --short
git branch --show-current
```

Create a task branch from the team's agreed base. Suggested names are `frontend/home`, `frontend/menu`, `fix/cart-quantity`, or `docs/frontend-setup`. Example, after selecting and updating the correct base branch:

```sh
git switch -c frontend/home
```

Do not reset another contributor's changes or force-push shared history. Review `git diff` and stage named files rather than automatically including every local file. Keep credentials, generated skill installations, and machine-specific settings out of commits. Commit lockfiles when dependency tooling is intentionally introduced.

Suggested commit messages describe a single outcome, such as `feat: add menu category filtering`, `fix: preserve cart keyboard focus`, or `docs: explain local preview setup`. A strict commit-message tool is not required.

## Verify and hand off

Use the [frontend guide's acceptance and verification checks](FRONTEND_DEVELOPER_GUIDE.md). For UI work, include the Figma node or identify the screen as a draft adaptation; check relevant desktop/mobile sizes, keyboard use, pending/error/empty states, and the browser console. Use synthetic data in screenshots.

For documentation/setup work, check referenced files, command accuracy, and any setup helper behavior. There is no configured lint/build toolchain. Optional browser QA scripts are listed in [the repository map](docs/STRUCTURE.md#verification); list the actual checks performed rather than claiming a generic test pass.

Before requesting review, summarize:

- What the user can now do and why the change was needed.
- The affected window and changed files; shared styles/interfaces that changed.
- Figma reference, screenshots/viewports for UI work, and deliberate deviations.
- Checks run and results, including unavailable browsers/tools.
- Demo versus integrated behavior, unresolved decisions, and remaining dependencies.
- Skill pins used for AI-assisted UI work and any version drift.

Use the same information in the PR description or a local handoff note. This checkout currently has no PR template file. A draft ownership table is not an assignment; identify a reviewer when the team has agreed one. This guide does not configure branch protection or authorize merging/publishing.

## Working with AI agents

Give the agent one defined task and relevant file paths. Point it at `AGENTS.md` and the relevant frontend-guide section; ask it to preserve Figma and stay within the frontend boundary. Review the diff and understand the code before committing it. Each developer should be able to explain their contribution, state flow, and checks during the individual defense.

Record product or design decisions in the frontend guide's decision table, including who agreed and affected windows. Do not replace an unresolved decision with an agent assumption. Update startup instructions when the actual runnable structure changes.
