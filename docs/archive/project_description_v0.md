## Product Description & Engineering Specification: **Praxis Trace** (v0.1 MVP)

### 1. Product Overview

- **Product Name:** Praxis Trace
- **Organization:** Praxis (`praxiscompetitive.site`)
- **Version:** v0.1.0 (Initial Open-Source MVP)
- **License Target:** MIT or Apache 2.0 (Open-Source Release)
- **One-Line Pitch:** A zero-install, browser-based serial frame and protocol timing inspector that turns raw UART/ASCII/Hex telemetry logs into an interactive, inspectable visual timeline.
- **Core Problem:** Embedded and robotics developers frequently debug microcontroller output by staring at unaligned terminal text or raw hex dumps. Spotting a dropped byte, wrong delimiter, framing length mismatch, or timestamp gap by eye wastes hours.
- **Target Users:** Embedded systems students, firmware engineers, robotics builders, and open-source hardware contributors.

---

### 2. Technical Constraints & Architecture Rules

To keep the codebase clean, approachable for junior developers, and easy for senior Praxis engineers to extend later, the v0.1 MVP must follow strict boundaries:

- **Allowed Stack:** Semantic HTML5, modern CSS3 (Flexbox/Grid, CSS custom properties), and Vanilla JavaScript (ES6+ modules).
- **Forbidden in v0.1:** React, Next.js, Vue, jQuery, Tailwind CDN, bundlers (Webpack/Vite), backend servers, databases, or external npm runtime dependencies.
- **Data Persistence:** Browser `localStorage` only (for saved parsing profiles and sample logs).
- **Architecture Pattern:** Strict separation between **Data/Parser Logic** (pure JS functions returning objects/arrays) and **UI/DOM Rendering** (functions reading state and updating the DOM).

#### Recommended Repository Structure

```text
praxis-trace/
├── index.html              # Main application shell & semantic layout
├── README.md               # Setup, usage, sample logs, and contributor credits
├── LICENSE                 # Open-source license
├── css/
│   ├── variables.css       # Color tokens, spacing, typography
│   ├── layout.css          # Grid/Flex workspace panels
│   └── components.css      # Frame blocks, byte inspector, badges, modals
├── js/
│   ├── app.js              # Entry point, global state, event wiring
│   ├── parser.js           # Log tokenization, hex/ASCII parsing, anomaly checks
│   ├── storage.js          # localStorage CRUD for profiles & custom logs
│   ├── samples.js          # Built-in realistic sample telemetry logs
│   └── ui.js               # DOM rendering for timeline, inspector, and filters
└── assets/
    └── logo.svg            # Praxis Trace branding

```

---

### 3. Functional Requirements (MVP Scope)

#### Module A: Log Ingestion & Sample Loader

1. **Raw Log Input:** A dedicated input drawer/panel where users can paste raw serial logs or load a `.txt` / `.log` file via the browser `FileReader` API.
2. **Input Format Modes:**

- **ASCII / Line Mode:** Standard text lines (e.g., `$IMU,0.12,-0.04,9.81*4A`).
- **Hex Stream Mode:** Space-separated or continuous hex bytes (e.g., `AA 55 04 10 2F 0D 0A`).
- **Timestamped Log Mode:** Lines prefixed with timestamps (e.g., `[00:01.240] RX: AA 55 02 01`).

3. **Built-in Sample Datasets:** At least 3 preloaded sample logs so first-time users can explore immediately without needing hardware on hand:

- _Sample 1:_ Clean NMEA/CSV-style IMU telemetry stream.
- _Sample 2:_ Binary/Hex packet stream containing one corrupted length byte and one missing delimiter.
- _Sample 3:_ Timestamped sensor stream containing a noticeable latency spike (inter-frame gap).

#### Module B: Frame Parsing & Rule Engine (`parser.js`)

1. **Configurable Framing Rules:**

- Delimiter type (`\n` newline, custom character like `*` or `;`, or hex start/end sequence like `AA 55` / `0D 0A`).
- Optional expected frame length (in bytes or fields) to flag short/long frames automatically.

2. **Structured Frame Output:** Each parsed frame must be converted into a normalized JS object:

```js
{
  id: 1,
  raw: "AA 55 04 10 2F 0D 0A",
  timestampMs: 1240,        // null if no timestamp present
  deltaMs: 15,              // difference from previous frame
  bytes: [0xAA, 0x55, 0x04, 0x10, 0x2F, 0x0D, 0x0A],
  status: "ok",             // "ok" | "warning" | "error"
  flags: []                 // e.g., ["LENGTH_MISMATCH", "TIMING_SPIKE"]
}

```

3. **Automatic Anomaly Detection:**

- **Length Mismatch:** Flags frames that do not match the user's expected byte/field count.
- **Timing Spike:** Flags frames whose `deltaMs` exceeds a user-defined threshold (e.g., `> 50 ms`).
- **Malformed Token:** Flags invalid hex characters when in Hex Stream mode.

#### Module C: Visual Frame Timeline & Filtering (`ui.js`)

1. **Interactive Frame Stream:** Renders parsed frames as distinct visual blocks/rows showing Frame `#`, Timestamp / Delta badge, byte count, and color-coded status (`OK`, `Warning`, `Error`).
2. **Filter & Search Bar:**

- Filter by status (`All`, `Errors Only`, `Warnings`, `Clean`).
- Search by hex substring or ASCII text (highlighting matching frames).

3. **Summary Metrics Strip:** Displays live counts calculated from the parsed array: Total Frames, Total Bytes, Error Count, Average Delta (ms), and Max Delta (ms).

#### Module D: Byte & Bit-Level Inspector

1. **Frame Selection:** Clicking any frame in the timeline selects it and opens its detailed breakdown in the Inspector panel.
2. **Byte Grid:** Displays each byte in the selected frame as an interactive cell showing its **Index** (`[0]`, `[1]`, ...), **Hex** (`0xAA`), **Decimal** (`170`), **Binary** (`10101010`), and **Printable ASCII** (or `.` if non-printable).
3. **Byte-to-Byte Inspection:** Clicking an individual byte highlights it and displays bit positions (`Bit 7` down to `Bit 0`) so learners/engineers can inspect bit flags easily.

#### Module E: Profile Persistence (`storage.js`)

1. **Save/Load Parsing Profiles:** Users can save a named configuration (e.g., _"ESP32 Binary Packet"_ with start bytes `AA 55`, expected length `8`, spike threshold `20ms`) into `localStorage`.
2. **CRUD Operations:** Create, load, update, and delete saved profiles, plus a "Reset to Defaults" option.

---

### 4. Junior Developer Task Assignment Split

Assign clear ownership so both students have independent modules, distinct Git commits, and co-author/contributor credit on the repository.

#### Developer 1: Data Engine, Parser & Persistence Owner

- **Primary Files:** `js/parser.js`, `js/storage.js`, `js/samples.js`
- **Deliverables:**

1. Implement ASCII, Hex, and Timestamped log parsers returning standardized frame objects.
2. Implement anomaly detection rules (length mismatch, timing delta spike, invalid hex syntax).
3. Build `localStorage` profile CRUD (save, load, delete, validate corrupted storage safely).
4. Write 3 realistic sample telemetry logs in `samples.js` demonstrating clean, malformed, and delayed frames.

#### Developer 2: Workspace UI, Timeline & Byte Inspector Owner

- **Primary Files:** `index.html`, `css/*.css`, `js/ui.js`, `js/app.js`
- **Deliverables:**

1. Build the dark-mode engineering workspace layout (Top bar, Left/Top Config & Input drawer, Center Frame Timeline, Right Byte/Bit Inspector).
2. Render interactive frame cards with status badges, timing deltas, and active selection states.
3. Build the Byte Grid and 8-bit visual breakdown panel (Hex / Dec / Bin / ASCII conversions).
4. Wire search, status filter toggles, `.txt`/`.log` file upload, and live summary metrics.

---

### 5. Milestone Plan & Timeline (4-Week Sprint)

| Week       | Milestone                               | Key Outputs                                                                                                                        | Review Checkpoint                                                          |
| ---------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Week 1** | **Core Structure & Data Contract**      | Repo setup, HTML/CSS workspace skeleton, agreed Frame Object schema, `samples.js` ready.                                           | Verify both developers agree on exact object keys before writing UI logic. |
| **Week 2** | **Parser & Static Timeline**            | `parser.js` handles ASCII & Hex logs; `ui.js` renders parsed frame arrays on screen.                                               | Test with malformed input; verify no uncaught console errors.              |
| **Week 3** | **Byte Inspector & Anomaly Flags**      | Clicking a frame opens Hex/Dec/Bin/ASCII byte grid + 8-bit view; length & timing flags highlight errors.                           | Walk through Sample 2 & Sample 3 end-to-end.                               |
| **Week 4** | **Profiles, Polish & Open-Source Prep** | `localStorage` profiles working, file upload tested, keyboard navigation (`Up`/`Down` arrows between frames), `README.md` written. | Final evaluation & v0.1.0 release tag.                                     |

---

### 6. Evaluation Rubric (For Reviewing Junior Work)

Score each area from **1 to 5** (25 points total; **18+ required** for v0.1 release approval):

1. **Code Separation & Architecture (5 pts):**

- _5:_ `parser.js` contains zero DOM calls (`document.*`); `ui.js` contains zero parsing math. Functions are small, named clearly, and modular.
- _1–2:_ Parsing, DOM manipulation, and `localStorage` calls are tangled inside single event handlers.

2. **Edge-Case & Input Resilience (5 pts):**

- _5:_ Gracefully handles empty input, odd-length hex strings (e.g., `AA 5`), extra whitespace, missing timestamps, and invalid JSON in `localStorage`.
- _1–2:_ App crashes or renders `NaN` / `undefined` when given messy logs.

3. **Functional Completeness (5 pts):**

- _5:_ All 3 input modes, anomaly flags, search/filter controls, byte/bit inspector, file upload, and profile CRUD work reliably.
- _1–2:_ Core features missing or broken across modes.

4. **UI Clarity & Engineering Craft (5 pts):**

- _5:_ Monospace alignment for hex/bytes, clear visual hierarchy, responsive layout, zero overlapping text, and intuitive frame selection.
- _1–2:_ Cluttered layout, inconsistent spacing, or hard-to-read contrast.

5. **Git Hygiene & Documentation (5 pts):**

- _5:_ Meaningful commit messages, clean PRs/branches per developer, and a clear `README.md` explaining what Praxis Trace does and how to run it locally.
- _1–2:_ Single giant commit or undocumented code.

---

### 7. Future Roadmap (For Senior Praxis Engineers in v0.2+)

Once v0.1 is stable and open-sourced, experienced Praxis engineers can extend the architecture without rewriting the core:

- **v0.2 – Live Hardware Capture:** Integrate the browser **Web Serial API** (`navigator.serial`) to stream live UART data directly from ESP32, STM32, or Arduino boards into the existing `parser.js` pipeline.
- **v0.3 – Protocol Decoders & Checksums:** Add plugin decoders for NMEA-0183, MAVLink, Modbus RTU, and CRC-8/CRC-16/XOR checksum verification.
- **v0.4 – Export & Sharing:** Export annotated traces as JSON/CSV reports or shareable URL-encoded snippets for bug reports.
