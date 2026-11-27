# 06 · Evaluation Rubric

Score each area **1–5**. Total **25**. **18+ required** for the v0.1.0 release.

| # | Area | 5 = excellent | 1–2 = failing |
| --- | --- | --- | --- |
| 1 | **Code separation & architecture** | `parser.js` has zero `document.*`. `ui.js` has zero parsing logic. Small, clearly named, modular functions. | Parsing, DOM and `localStorage` tangled in event handlers. |
| 2 | **Edge-case resilience** | Handles empty input, odd hex (`AA 5`), extra whitespace, missing timestamps, invalid `localStorage` JSON. | Crashes or shows `NaN` / `undefined` on messy logs. |
| 3 | **Functional completeness** | All 3 modes, all flags, search/filter, inspector, file upload, profile CRUD work reliably. | Core features missing or broken across modes. |
| 4 | **UI clarity & craft** | Monospace-aligned bytes, clear hierarchy, responsive, no overlapping text, intuitive selection. | Cluttered, inconsistent spacing, poor contrast. |
| 5 | **Git hygiene & docs** | Meaningful commits, clean per-dev branches/PRs, clear README on what it is and how to run it. | One giant commit, undocumented code. |

## Reviewer quick checks

```bash
grep -n "document\.\|window\." js/parser.js js/storage.js js/samples.js   # expect nothing
npm test                                                                 # expect pass
git log --oneline --author="<dev>" | wc -l                               # expect many small commits
```

## Score sheet

| Area | Dev 1 | Dev 2 | Notes |
| --- | --- | --- | --- |
| 1 Architecture | | | |
| 2 Resilience | | | |
| 3 Completeness | | | |
| 4 UI craft | | | |
| 5 Git & docs | | | |
| **Total** | | | |
