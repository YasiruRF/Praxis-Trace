# 05 · Assignments & Milestones

Each dev owns separate files, so you rarely conflict and each person's commits show clear credit.

## Developer 1: Data engine, parser & persistence

**Owns:** `js/parser.js`, `js/storage.js`, `js/samples.js`, `tests/unit/`

1. ASCII, Hex and Timestamped parsers returning contract-shaped frames.
2. Anomaly rules: length mismatch, timing spike, malformed hex, missing delimiter. Plus status derivation.
3. `computeSummary()` and `filterFrames()`.
4. `localStorage` profile CRUD with validation and safe handling of corrupted storage.
5. 3 realistic sample logs matching the Module A criteria.
6. Write unit tests (`tests/unit/`) for every Part B decision. Make `tests/acceptance/` pass. Don't edit it.

## Developer 2: Workspace UI, timeline & inspector

**Owns:** `index.html`, `css/*.css`, `js/ui.js`, `js/app.js`

1. Dark-mode workspace: top bar, config/input drawer, center timeline, right inspector.
2. Frame cards with status badges, Δ badges, flag tags and an active state.
3. Byte grid + 8-bit breakdown.
4. Wire search, status filter, file upload, sample picker, profile controls and live metrics.
5. Keyboard navigation.

**Until the parser works** (Weeks 1–2), build against `tests/fixtures/frames.js`, which holds hand-written contract-valid frames.

## Shared

- `docs/03-frame-contract.md`: both sign off in Week 1.
- `README.md`: both update in Week 4.

## 4-week sprint

| Week | Milestone | Dev 1 output | Dev 2 output | Review checkpoint |
| --- | --- | --- | --- | --- |
| **1** | Structure & data contract | Answer contract Part B with Dev 2, `samples.js` done, first parser tests | Answer contract Part B with Dev 1, state shape in `02-architecture.md`, HTML skeleton + CSS tokens/layout, timeline rendering from fixtures | Every Part B question answered with a reason. Contract signed. |
| **2** | Parser & static timeline | ASCII + Hex parsing, `computeSummary`, `filterFrames` | Real parser wired in via `app.js`, metrics strip, filter/search UI | Feed malformed input → no uncaught console errors. |
| **3** | Inspector & anomaly flags | Timestamped mode, all 4 flags, status rule | Byte grid, bit view, flag tags, selection states | Walk through Sample 2 & 3 end-to-end. |
| **4** | Profiles, polish, OSS prep | Storage CRUD + tests, edge-case hardening | Profile UI, file upload, keyboard nav, responsive pass | Acceptance suite 100% green + rubric 18+/25 → tag `v0.1.0`. |

## Definition of done (any task)

- [ ] Meets the AC in [04-requirements.md](04-requirements.md)
- [ ] Unit tests pass. The acceptance count is the same or higher
- [ ] No console errors on all 3 samples
- [ ] PR reviewed by the other dev + a Praxis reviewer
