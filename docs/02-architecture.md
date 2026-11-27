# 02 · Architecture & Constraints

## Stack rules

| Allowed | Forbidden in v0.1 |
| --- | --- |
| Semantic HTML5 | React, Next.js, Vue, jQuery |
| CSS3: Flexbox/Grid, custom properties | Tailwind (incl. CDN) |
| Vanilla JS, ES6+ **modules** | Webpack, Vite, any bundler |
| Browser `localStorage` | Backend servers, databases |
| Node's built-in `node:test` (dev only) | Any npm runtime dependency |

## Public API (fixed, the acceptance tests call these)

- `parser.js`: `DEFAULT_CONFIG`, `parseLog(input, config)`, `computeSummary(frames)`, `filterFrames(frames, { status, query })`
- `storage.js`: `listProfiles()`, `getProfile(name)`, `saveProfile(name, config)`, `deleteProfile(name)`, `resetProfiles()`
- `samples.js`: `SAMPLES` with ids `imu-clean`, `hex-corrupt`, `ts-latency`

Everything else (internal helpers, `ui.js`, `app.js`) is your design.

## Running locally (important)

ES modules (`<script type="module">`) are **blocked on `file://`** by browsers. Always serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Repository layout

```text
praxis-trace/
├── index.html              # App shell & semantic layout               (Dev 2)
├── README.md  CONTRIBUTING.md  CONTRIBUTORS.md  AGENTS.md  LICENSE  package.json
├── css/
│   ├── variables.css       # Color tokens, spacing, typography         (Dev 2)
│   ├── layout.css          # Grid/Flex workspace panels                (Dev 2)
│   └── components.css      # Frame cards, byte grid, badges, modals    (Dev 2)
├── js/
│   ├── app.js              # Entry point, state, event wiring          (Dev 2)
│   ├── ui.js               # DOM rendering only                        (Dev 2)
│   ├── parser.js           # Parsing, anomalies, summary, filtering    (Dev 1)
│   ├── storage.js          # localStorage profile CRUD                 (Dev 1)
│   └── samples.js          # Built-in sample logs                      (Dev 1)
├── tests/
│   ├── acceptance/         # LOCKED evaluation suite (maintainer)
│   ├── unit/               # Your tests for your decisions             (Dev 1, Dev 2 welcome)
│   └── fixtures/frames.js  # Hand-written frames so UI work can start Day 1
├── assets/logo.svg
└── docs/
```

## Layers

```text
            ┌──────────── app.js (state + events) ────────────┐
            │                                                 │
   reads/writes data                                  calls render*()
            ▼                                                 ▼
  parser.js · storage.js · samples.js                      ui.js
  (pure data: no DOM)                              (DOM only: no parsing)
```

**Hard rules (scored in the rubric):**

1. `parser.js`, `storage.js`, `samples.js` contain **zero** `document.*` / `window.*` DOM calls. `storage.js` may use `localStorage` only.
2. `ui.js` contains **zero** parsing logic. It receives already-parsed frames and summaries and formats them for display. Converting a byte to hex/bin text for display is formatting, so it's allowed there.
3. `ui.js` never calls `parser.js` or `storage.js` directly. `app.js` is the only file that connects the two sides.
4. Pure functions: same input → same output, no hidden globals. This keeps everything in `parser.js` testable in Node.

## App state

`app.js` owns a single state object. Dev 2 designs its shape and documents it here in Week 1, along with the data flow from "user changes input" to "screen updates".

## Performance requirement

The app must stay responsive (typing, filtering, clicking) with a **10,000-frame** log. How you achieve that is your call. Be ready to explain it in review.
