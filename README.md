# Praxis Trace

> A zero-install, browser-based serial frame and protocol timing inspector. Paste raw UART / ASCII / Hex telemetry and get an interactive, inspectable timeline.

**Status:** v0.1.0 MVP, in development · **License:** MIT · **Org:** [Praxis](https://praxiscompetitive.site)

## Why

Debugging microcontroller output by staring at terminal text or hex dumps wastes hours. Praxis Trace splits a log into frames, flags dropped bytes, length mismatches and timing gaps, and lets you inspect every byte down to the bit.

## Features (v0.1 scope)

- Three input modes: **ASCII lines**, **Hex stream**, **Timestamped log**
- Paste a log or load a `.txt` / `.log` file
- Configurable framing: newline, custom character, or hex start/end sequence
- Automatic anomaly flags: length mismatch, timing spike, malformed hex, missing delimiter
- Timeline with status filter, hex/ASCII search and summary metrics
- Byte inspector (Hex / Dec / Bin / ASCII) with an 8-bit breakdown
- Saved parsing profiles (`localStorage`)
- 3 built-in sample logs, no hardware needed

## Run locally

The app uses ES modules, which browsers **block on `file://`**, so double-clicking `index.html` will not work. Serve the folder instead:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(Any static server works, e.g. `npx serve`. No build step, no install.)

## Run tests

Node's built-in test runner (Node 22+, no npm packages):

```bash
npm test                   # all tests
npm run test:acceptance    # locked evaluation suite (don't edit)
npm run test:unit          # your own tests
```

Using an AI assistant? Read [AGENTS.md](AGENTS.md) first.

## Project docs

| Doc | What's in it |
| --- | --- |
| [Product overview](docs/01-product-overview.md) | Problem, users, scope |
| [Architecture](docs/02-architecture.md) | Stack rules, file layout, layer boundaries |
| [**Frame contract**](docs/03-frame-contract.md) | **The data schema both devs code against. Read first.** |
| [Requirements](docs/04-requirements.md) | Modules A–E with acceptance criteria |
| [Assignments & milestones](docs/05-assignments-and-milestones.md) | Who owns what, 4-week plan |
| [Review rubric](docs/06-review-rubric.md) | How work is scored for release |
| [Roadmap](docs/07-roadmap.md) | v0.2+ plans |
| [Contributing](CONTRIBUTING.md) | Branches, commits, PRs, tests |
| [AGENTS.md](AGENTS.md) | Rules for AI assistants |

## Contributors

See [CONTRIBUTORS.md](CONTRIBUTORS.md).

## License

[MIT](LICENSE) © Praxis
