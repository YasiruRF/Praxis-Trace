# Contributing to Praxis Trace

## Ground rules

1. Read [`docs/03-frame-contract.md`](docs/03-frame-contract.md) before writing code. If you need to change the contract, open an issue and get **both devs + reviewer** to agree first. Never change it silently in a PR.
2. Respect the stack rules in [`docs/02-architecture.md`](docs/02-architecture.md): vanilla HTML/CSS/JS, no frameworks, no bundlers, no runtime npm packages.
3. `parser.js` / `storage.js` / `samples.js` never touch the DOM. `ui.js` never parses.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | The only long-lived branch. **Protected:** no direct pushes, changes land only via approved PRs with green CI. Releases are tagged here (`v0.1.0`). |
| `feat/<area>-<short-desc>` | Your work, e.g. `feat/parser-hex-tokenizer`, `feat/ui-byte-grid` |
| `fix/<area>-<short-desc>` | Bug fixes |

```bash
git checkout main && git pull
git checkout -b feat/parser-hex-tokenizer
```

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): summary`

```
feat(parser): tokenize continuous hex streams
fix(ui): show "—" when average delta is null
test(storage): cover corrupted localStorage JSON
docs(readme): add sample log screenshots
```

Types: `feat`, `fix`, `test`, `docs`, `style`, `refactor`, `chore`. Scope = file area (`parser`, `storage`, `samples`, `ui`, `app`, `css`, `docs`).

Small commits, one idea each. A giant "did everything" commit scores 1–2 on the rubric.

**Pair work credit:** if you paired on a commit, add a trailer:

```
Co-authored-by: Name <email@example.com>
```

## Tests

| Folder | Who writes it | Purpose |
| --- | --- | --- |
| `tests/acceptance/` | Maintainer. **Locked.** | Checks the spec's required outcomes. This is how your work is evaluated. |
| `tests/unit/` | **You** | Tests for your own Part B decisions and helpers. Every decision needs at least one. |
| `tests/fixtures/` | You (Dev 2 mostly) | Sample frames for UI work. Shape only, values are yours to change. |

```bash
npm test                    # everything
npm run test:acceptance     # how far along you are
npm run test:unit           # your tests
```

The acceptance suite **will fail at the start**. That's your progress bar. If you think an acceptance test is wrong, open an issue. Don't change it: CI blocks any PR that touches it.

## Protected files

`tests/acceptance/`, `.github/`, `AGENTS.md`, `CLAUDE.md`, `package.json` and `docs/03-frame-contract.md` are owned by the maintainer (`.github/CODEOWNERS`). PRs that touch them need maintainer approval, and CI fails if the first five are changed.

## AI tools

You may use AI tools **as a tutor**, not as an author. Read [AGENTS.md](AGENTS.md). It's also the instruction file most AI tools load automatically. Disclose AI use in every PR.

## Pull requests

1. Run `npm test`. Your unit tests must pass. The acceptance count should go up, never down.
2. Open the app via `python3 -m http.server` and click through all 3 samples. There must be no console errors.
3. Open the PR into `main` and fill in **every** section of the template.
4. CI must be green (`guard`). The bot posts an overview of acceptance progress and changed files.
5. Get **one approval from the other dev** + **the maintainer**. Resolve all review comments.
6. Squash-merge is off. Keep your meaningful commit history.

## Releases

The maintainer tags `v0.1.0` on `main` after the Week 4 rubric review passes (18+/25) and the acceptance suite is fully green.
