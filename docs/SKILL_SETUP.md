# Reproducible frontend skill setup

**Status: Draft baseline, recorded November 28, 2026.** This reproduces the skill sources used by Hanzel without choosing team product policies or modifying anyone's existing agent settings.

All frontend contributors using AI should have Impeccable, Taste Skill, and Modern Web Guidance available. Select one visual lead per task; follow [AGENTS.md](../AGENTS.md) and the [frontend guide](../FRONTEND_DEVELOPER_GUIDE.md). Installing all three does not mean activating both visual skills together.

## Pinned baseline

The machine-readable source of truth is [tools/skills-lock.json](../tools/skills-lock.json). Each entry records an immutable upstream commit, the source folder, and a SHA-256 fingerprint of `SKILL.md`. The three entrypoints were compared with Hanzel's installed files and matched their pinned upstream sources.

| Skill | Skill version / guidance identifier | Source commit |
| --- | --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable/tree/2fc5e1459efbbf06d92c7306517c286bf12490cf/.agents/skills/impeccable) | 4.11.1; separate engine pin 0.1.31 | `2fc5e1459efbbf06d92c7306517c286bf12490cf` |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill) | 2.5.1; installed name `design-taste-frontend` | `952435f63acece7d2fcb4b4d3c1786c1c43603e0` |
| [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance/tree/64a6d708f5a43f2cd3fde5d4d7db3905ba1bdf65/skills/modern-web-guidance) | `2026_11_10-47b4c80e` | `64a6d708f5a43f2cd3fde5d4d7db3905ba1bdf65` |

These pins reproduce skill instructions and the copied support files. They do not freeze model outputs, external guidance services, browser versions, or dependencies that upstream scripts download when later executed. Modern Web Guidance's pinned instructions currently invoke an npm CLI using `@latest`; record the actual CLI version and retrieved guide IDs when using it. Do not describe the runtime toolchain or guidance content as fully locked by this manifest.

## Prerequisites

- **Python 3.8+** and **Git** for the optional setup/check helper. The helper uses the Python standard library only.
- Network access to GitHub during installation. Checking already installed fingerprints works offline.
- A coding agent that can load the installed skill folders. Verify discovery in the agent rather than assuming it from folder existence.
- For later skill execution: Taste Skill documents **Node 22+** and Chrome/Edge/Chromium; Modern Web Guidance uses Node/npm and network access. Impeccable uses a platform engine that may download on first execution. Read each installed `SKILL.md` before running its tools.

Python/Git and skill runtimes are developer tools, not new application dependencies. They are not required just to open the static preview if you use the documented PHP server instead.

## Install project-local copies

From the repository root, inspect `tools/skills.py` and the manifest, then run:

```sh
python3 tools/skills.py install
python3 tools/skills.py check
```

On Windows, use `py -3 tools/skills.py install` and `py -3 tools/skills.py check` if `python3` is unavailable.

The helper fetches each exact commit into a temporary checkout, verifies its entrypoint, then copies the complete skill folder into `.agents/skills/<name>/`. It does not execute upstream skill code, configure hooks, change global settings, or replace an existing installation. Project-generated skill copies are ignored by Git; commit the manifest and helper instead. The project's own Git initialization is not required for setup because temporary source checkouts are separate.

If an existing installation differs, setup reports a failure and leaves it unchanged. Inspect the difference and deliberately move it aside or choose another destination before retrying. A matching entrypoint is left as-is; this does not prove that its other helper files were never modified. A new empty destination gives a fresh copy of the pinned source.

To install only one skill:

```sh
python3 tools/skills.py install --skill impeccable
```

To check Hanzel-style global installations on macOS/Linux without changing them:

```sh
python3 tools/skills.py check --skills-dir ~/.agents/skills
```

Use `--skills-dir` with the actual folder on another system/agent. It is explicit opt-in for a different destination, not a reason to copy Hanzel's absolute paths. Keep a single active copy of each skill per agent where possible; resolve duplicate installations before generating UI.

## Agent discovery and hooks

Project `.agents/skills` is the default for this helper. If the chosen agent uses a different skills directory, install to its documented location with `--skills-dir` and verify the three skill identifiers in its skill inventory. Reload the agent if its own instructions require that. Ask it to identify the loaded `SKILL.md` path and version before work.

Hook configuration is intentionally separate: it depends on the agent and local machine, can run commands, and is not needed to copy the skill sources. Existing `.gemini/settings.json` and `.impeccable/config.local.json` are local settings, not portable team setup. This helper does not copy their paths or grant hook consent to other contributors. Configure any desired hook using the agent/upstream instructions on that developer's machine.

Check the installed skill's own dependencies when first running a command. `MATCH` from this helper is not a browser audit, proof that an engine downloaded, or proof that the agent can discover a skill. Report missing runtime dependencies without claiming a quality check passed.

## Updating the baseline

Do not use an unpinned upstream installer or `latest` source checkout to silently replace the team baseline. Review upstream changes, identify the new exact commit/source path, compare the skill and helper behavior, update fingerprints and relevant version fields, install into a fresh directory, and verify it. Submit the manifest/documentation change separately from unrelated UI changes.

Do not regenerate fingerprints merely to make an unexplained local modification pass. Changes to the shared baseline should be visible to other frontend contributors; acceptance of a new team-wide version remains a review decision.
