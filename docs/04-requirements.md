# 04 · Functional Requirements (MVP)

Each module lists **acceptance criteria (AC)**. A feature is done when every AC passes. The automatable ones are checked by `tests/acceptance/`. The rest are checked in review. Data shapes: [03-frame-contract.md](03-frame-contract.md).

## Module A: Log ingestion & samples · `app.js`, `ui.js`, `samples.js`

1. Input panel with a textarea for pasting raw logs.
2. Load a `.txt` / `.log` file via `FileReader`.
3. Mode selector: ASCII / Hex / Timestamped.
4. Sample picker with 3 built-in logs:
   - **Sample 1:** clean NMEA/CSV-style IMU stream (`$IMU,0.12,-0.04,9.81*4A`), ASCII mode, all frames `ok`.
   - **Sample 2:** hex packet stream framed by `AA 55` … `0D 0A`, with **one frame of the wrong length** and **one missing end delimiter**.
   - **Sample 3:** timestamped sensor stream with **one clear latency spike** (e.g. ~10 ms cadence, one ~120 ms gap).

**AC**
- [ ] Loading a sample fills the input, applies its config and parses immediately.
- [ ] Uploading a file replaces the input and re-parses. Non-text or empty files show a message instead of crashing.
- [ ] Sample 2 has a packet whose *only* problem is its length, plus a `MISSING_DELIMITER` frame. Sample 3 has exactly one `TIMING_SPIKE`.

## Module B: Parsing & rule engine · `parser.js`

1. Framing rules: newline, custom char, hex start/end sequence.
2. Optional expected length in bytes or fields.
3. Output normalized frame objects.
4. Anomaly detection: `LENGTH_MISMATCH`, `TIMING_SPIKE`, `MALFORMED_TOKEN`, `MISSING_DELIMITER`.
5. `computeSummary()` and `filterFrames()` (pure, live here so `ui.js` stays free of data logic).

**AC**
- [ ] Empty / whitespace-only input gives an empty result and tells the user why. No crash.
- [ ] Odd-length / non-hex tokens (`AA 5`, `ZZ`) are flagged and handled as your contract (Part B) says.
- [ ] Extra whitespace, tabs and `\r\n` line endings parse identically to clean input.
- [ ] Missing timestamps → `null`, never `NaN`.
- [ ] A 10,000+ frame log stays usable and the behaviour above the limit is decided and visible to the user.
- [ ] Every Part B decision in the contract has at least one test. `npm test` passes.

## Module C: Timeline & filtering · `ui.js`, `app.js`

1. Each frame is a row/card showing `#id`, timestamp + Δ badge, byte count and a status badge (OK / Warning / Error, color-coded). Flags are shown as small tags.
2. Status filter: All / Errors / Warnings / Clean.
3. Search box (hex substring or ASCII text). Matching frames are shown and the match is highlighted.
4. Summary strip: Total Frames, Total Bytes, Errors, Avg Δ, Max Δ.

**AC**
- [ ] Metrics update on every re-parse. Null deltas show `—`.
- [ ] Filter + search combine (e.g. Errors that contain `AA 55`).
- [ ] Zero results shows an empty-state message, not a blank panel.
- [ ] Status is not conveyed by color alone (badge text + color).

## Module D: Byte & bit inspector · `ui.js`

1. Clicking a frame selects it (visible active state) and opens the inspector.
2. Byte grid: each cell shows Index `[0]`, Hex `0xAA`, Dec `170`, Bin `10101010`, ASCII (or `.`).
3. Clicking a byte highlights it and shows Bit 7 → Bit 0 as 8 labelled cells (1/0).
4. Keyboard: `↑` / `↓` move frame selection. `←` / `→` move byte selection.

**AC**
- [ ] All hex/byte text uses a monospace font and is column-aligned.
- [ ] Selection behaviour when the selected frame gets filtered out is decided and consistent.
- [ ] Inspector shows a placeholder when nothing is selected.

## Module E: Profile persistence · `storage.js`

1. Save the current config as a named profile.
2. List, load, update (save with the same name), delete.
3. A "Reset to defaults" option (what it resets is a Part B decision). Destructive actions need confirmation.

**AC**
- [ ] Corrupted JSON in `localStorage` never crashes the app.
- [ ] Invalid profile configs (wrong types, unknown mode) are rejected by `saveProfile` with a readable error.
- [ ] `localStorage` unavailable or full → the user gets a clear message. No crash.
