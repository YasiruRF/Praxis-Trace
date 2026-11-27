<!-- Fill in EVERY section. Write "N/A" if it doesn't apply, never leave it blank.
     Your reviewer reads this before the code. A vague PR description gets sent back. -->

## 1. Summary
<!-- 2–4 sentences: what this PR does, in plain language. -->

Closes #

## 2. Why
<!-- What problem or requirement does this solve? Link the AC in docs/04-requirements.md (e.g. "Module B, AC 3"). -->

## 3. Type & area
- Type: [ ] feat [ ] fix [ ] test [ ] docs [ ] style [ ] refactor [ ] chore
- Area: [ ] parser [ ] storage [ ] samples [ ] ui [ ] app [ ] html [ ] css [ ] docs

## 4. Changes, file by file
<!-- One row per file. Say WHAT changed and WHY, not just "updated". -->

| File | What changed | Why |
| --- | --- | --- |
| | | |

## 5. Design decisions
<!-- Decisions you made in this PR. Reference contract Part B question numbers (e.g. "Q2: invalid tokens are dropped because …").
     Include alternatives you considered and why you rejected them. -->

-

## 6. Contract impact
- [ ] No change to `docs/03-frame-contract.md`
- [ ] Contract changed. Approved contract-change issue: #

## 7. Tests
<!-- New/changed tests in tests/unit/ and what they cover. -->

- Acceptance suite before → after: `__ / __` → `__ / __` passing
- New unit tests:

## 8. How I verified it
<!-- Exact steps a reviewer can repeat. -->

- [ ] `npm test` run locally
- [ ] Ran via `python3 -m http.server`, loaded all 3 samples, **zero console errors**
- [ ] Tried messy input (empty, `AA 5`, extra whitespace, no timestamps)
- Other steps:

## 9. Screenshots / recordings (UI changes)
<!-- Before / after. -->

## 10. Risks & known gaps
<!-- What might break? What's not done yet? Any TODOs left in? -->

## 11. AI assistance
<!-- Required. Which tool(s), and what for (explanations, review, debugging…). Paste key prompts if they shaped the code. -->

- [ ] No AI used
- [ ] AI used for:

## 12. Checklist
- [ ] I did **not** modify `tests/acceptance/`, `.github/`, `AGENTS.md` or `package.json`
- [ ] No DOM calls in parser/storage/samples. No parsing in `ui.js`
- [ ] Commits follow `type(scope): summary` and each is one logical change
- [ ] Branch is up to date with `main`
