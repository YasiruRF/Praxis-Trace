// LOCKED: acceptance suite. Do not edit (see AGENTS.md).
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLog, computeSummary, filterFrames, DEFAULT_CONFIG } from "../../js/parser.js";
import { assertValidResult, withConfig, deepFreeze, has, FRAMES } from "./helpers.js";

const cfg = (over) => deepFreeze(withConfig(DEFAULT_CONFIG, over));
const ASCII = cfg({ mode: "ascii" });
const HEX = cfg({ mode: "hex", delimiter: { type: "newline" } });
const TS = cfg({ mode: "timestamped", timestampedPayload: "hex", spikeThresholdMs: 50 });

test("DEFAULT_CONFIG has every contract key", () => {
  for (const k of ["mode", "delimiter", "fieldSeparator", "timestampedPayload", "expectedLength", "spikeThresholdMs"]) {
    assert.ok(k in DEFAULT_CONFIG, `missing ${k}`);
  }
});

test("empty and whitespace-only input → no frames, user is told why", () => {
  for (const input of ["", "   ", "\n\n", "\r\n\t \r\n"]) {
    for (const c of [ASCII, HEX, TS]) {
      const r = parseLog(input, c);
      assertValidResult(assert, r, `${c.mode} ${JSON.stringify(input)}`);
      assert.equal(r.frames.length, 0);
      assert.ok(r.notices.length >= 1, "expected at least one notice explaining the empty result");
    }
  }
});

test("messy input never throws and never breaks the contract", () => {
  const messy = ["AA 5", "ZZ", "0xG1", "AA  55\t\t0D", "[00:0x.1] RX:", "[99:99.999]", "é ü 中", "\u0000\u0001", ";;;", "AA 55 ".repeat(5000), "[00:01.240] TX: hello"];
  for (const input of messy) {
    for (const c of [ASCII, HEX, TS, cfg({ mode: "hex", delimiter: { type: "hex", start: "AA 55", end: "0D 0A" } })]) {
      let r;
      assert.doesNotThrow(() => { r = parseLog(input, c); }, `${c.mode}: ${input.slice(0, 20)}`);
      assertValidResult(assert, r, `${c.mode}: ${input.slice(0, 20)}`);
    }
  }
});

test("does not mutate the config it is given", () => {
  assert.doesNotThrow(() => parseLog("$A,1\n$B,2", ASCII), "parseLog tried to modify a frozen config");
});

test("ascii mode: one frame per line, bytes and fields", () => {
  const r = parseLog("$IMU,0.12,-0.04,9.81*4A\n$IMU,0.11,-0.05,9.80*4B", ASCII);
  assertValidResult(assert, r, "ascii");
  assert.equal(r.frames.length, 2);
  assert.deepEqual(r.frames[0].bytes, Array.from("$IMU,0.12,-0.04,9.81*4A", (c) => c.charCodeAt(0)));
  assert.equal(r.frames[0].fields.length, 4);
  assert.ok(r.frames.every((f) => f.status === "ok"));
});

test("CRLF and LF line endings give the same frames", () => {
  const lf = parseLog("$A,1,2\n$B,3,4", ASCII).frames.map((f) => f.bytes);
  const crlf = parseLog("$A,1,2\r\n$B,3,4\r\n", ASCII).frames.map((f) => f.bytes);
  assert.deepEqual(crlf, lf);
});

test("custom character delimiter", () => {
  const r = parseLog("A,1;B,2;C,3", cfg({ mode: "ascii", delimiter: { type: "char", char: ";" } }));
  assertValidResult(assert, r, "char");
  assert.equal(r.frames.length, 3);
});

test("hex mode: spaced hex parses to bytes; extra whitespace is ignored", () => {
  const a = parseLog("AA 55 0D 0A", HEX);
  const b = parseLog("   AA    55\t0D  0A   ", HEX);
  assertValidResult(assert, a, "hex");
  assert.equal(a.frames.length, 1);
  assert.deepEqual(a.frames[0].bytes, [0xAA, 0x55, 0x0D, 0x0A]);
  assert.equal(a.frames[0].status, "ok");
  assert.deepEqual(b.frames[0].bytes, a.frames[0].bytes);
});

test("hex mode: invalid hex is flagged MALFORMED_TOKEN", () => {
  const r = parseLog("AA 55\nAA 5\nZZ 55", HEX);
  assertValidResult(assert, r, "malformed");
  assert.ok(!has(r.frames[0], "MALFORMED_TOKEN"), "valid frame must not be flagged");
  assert.equal(r.frames.filter((f) => has(f, "MALFORMED_TOKEN")).length, 2);
});

test("hex start/end framing splits a continuous stream", () => {
  const c = cfg({ mode: "hex", delimiter: { type: "hex", start: "AA 55", end: "0D 0A" } });
  const r = parseLog("AA 55 01 0D 0A AA 55 02 0D 0A\nAA 55 03 0D 0A", c);
  assertValidResult(assert, r, "hex framing");
  assert.equal(r.frames.length, 3);
  assert.ok(r.frames.every((f) => f.status === "ok"));
});

test("hex start/end framing flags a missing delimiter", () => {
  const c = cfg({ mode: "hex", delimiter: { type: "hex", start: "AA 55", end: "0D 0A" } });
  const r = parseLog("AA 55 01 0D 0A AA 55 02 AA 55 03 0D 0A", c);
  assertValidResult(assert, r, "missing delim");
  assert.ok(r.frames.some((f) => has(f, "MISSING_DELIMITER")));
});

test("LENGTH_MISMATCH by bytes and by fields", () => {
  const byBytes = parseLog("AA 55\nAA 55 01", cfg({ mode: "hex", delimiter: { type: "newline" }, expectedLength: { unit: "bytes", value: 2 } }));
  assert.ok(!has(byBytes.frames[0], "LENGTH_MISMATCH"));
  assert.ok(has(byBytes.frames[1], "LENGTH_MISMATCH"));
  assert.equal(byBytes.frames[1].status, "warning");

  const byFields = parseLog("$A,1,2\n$B,3", cfg({ mode: "ascii", expectedLength: { unit: "fields", value: 3 } }));
  assert.ok(!has(byFields.frames[0], "LENGTH_MISMATCH"));
  assert.ok(has(byFields.frames[1], "LENGTH_MISMATCH"));
});

test("no expected length → no LENGTH_MISMATCH", () => {
  const r = parseLog("AA\nAA 55 01 02", HEX);
  assert.ok(r.frames.every((f) => !has(f, "LENGTH_MISMATCH")));
});

test("timestamped mode: timestamps, deltas and TIMING_SPIKE", () => {
  const log = ["[00:00.000] RX: AA", "[00:00.010] RX: AA", "[00:00.020] TX: AA", "[00:00.220] RX: AA", "[00:00.230] RX: AA"].join("\n");
  const r = parseLog(log, TS);
  assertValidResult(assert, r, "timestamped");
  assert.equal(r.frames.length, 5);
  assert.deepEqual(r.frames.map((f) => f.timestampMs), [0, 10, 20, 220, 230]);
  assert.deepEqual(r.frames.slice(1).map((f) => f.deltaMs), [10, 10, 200, 10]);
  assert.deepEqual(r.frames.map((f) => has(f, "TIMING_SPIKE")), [false, false, false, true, false]);
  assert.equal(r.frames[2].direction, "TX");
  assert.ok(r.frames.every((f) => f.raw.indexOf("[00:") === -1 || f.raw === ""), "timestamp prefix should not be in raw");
});

test("ascii and hex modes have no timestamps", () => {
  for (const [input, c] of [["$A,1", ASCII], ["AA 55", HEX]]) {
    const f = parseLog(input, c).frames[0];
    assert.equal(f.timestampMs, null);
    assert.equal(f.deltaMs, null);
  }
});

test("10,000-line log parses fully and fast", () => {
  const input = Array.from({ length: 10_000 }, (_, i) => `$IMU,${i},0.1,9.8`).join("\n");
  const t0 = performance.now();
  const r = parseLog(input, ASCII);
  const ms = performance.now() - t0;
  assert.equal(r.frames.length, 10_000);
  assert.ok(ms < 2000, `took ${Math.round(ms)} ms (limit 2000)`);
});

test("computeSummary: counts and deltas", () => {
  const s = computeSummary(FRAMES);
  assert.equal(s.totalFrames, 5);
  assert.equal(s.totalBytes, FRAMES.reduce((n, f) => n + f.bytes.length, 0));
  assert.equal(s.errorCount, 1);
  assert.equal(s.warningCount, 2);
  assert.equal(s.maxDeltaMs, 130);
  assert.ok(Number.isFinite(s.avgDeltaMs) && s.avgDeltaMs >= 10 && s.avgDeltaMs <= 130, `avgDeltaMs ${s.avgDeltaMs}`);
});

test("computeSummary: empty and timestamp-less input → zeros and nulls, never NaN", () => {
  for (const frames of [[], [FRAMES[0]]]) {
    const s = computeSummary(frames);
    assert.equal(s.totalFrames, frames.length);
    assert.equal(s.errorCount, 0);
    assert.equal(s.avgDeltaMs, null);
    assert.equal(s.maxDeltaMs, null);
  }
});

test("filterFrames: status filter", () => {
  assert.equal(filterFrames(FRAMES, { status: "all", query: "" }).length, 5);
  assert.deepEqual(filterFrames(FRAMES, { status: "error", query: "" }).map((f) => f.id), [4]);
  assert.deepEqual(filterFrames(FRAMES, { status: "warning", query: "" }).map((f) => f.id), [3, 5]);
  assert.deepEqual(filterFrames(FRAMES, { status: "ok", query: "" }).map((f) => f.id), [1, 2]);
});

test("filterFrames: text search and combined filters", () => {
  assert.deepEqual(filterFrames(FRAMES, { status: "all", query: "IMU" }).map((f) => f.id), [1]);
  assert.ok(filterFrames(FRAMES, { status: "all", query: "AA 55" }).length >= 4, "hex substring search");
  assert.deepEqual(filterFrames(FRAMES, { status: "error", query: "IMU" }), []);
});
