// LOCKED: acceptance suite. Do not edit (see AGENTS.md).
import { test } from "node:test";
import assert from "node:assert/strict";
import { SAMPLES } from "../../js/samples.js";
import { parseLog, DEFAULT_CONFIG } from "../../js/parser.js";
import { assertValidResult, withConfig, has } from "./helpers.js";

const parseSample = (id) => {
  const s = SAMPLES.find((x) => x.id === id);
  assert.ok(s, `sample "${id}" missing`);
  assert.ok(typeof s.log === "string" && s.log.trim().length > 0, `sample "${id}" has an empty log`);
  const r = parseLog(s.log, withConfig(DEFAULT_CONFIG, s.config));
  assertValidResult(assert, r, id);
  assert.ok(r.frames.length >= 10, `sample "${id}" should have at least 10 frames, has ${r.frames.length}`);
  return r.frames;
};

test("three samples with names and descriptions", () => {
  assert.equal(SAMPLES.length, 3);
  for (const s of SAMPLES) {
    assert.ok(s.name && s.description, `sample ${s.id} needs name + description`);
  }
});

test("Sample 1 (imu-clean): every frame is OK", () => {
  const frames = parseSample("imu-clean");
  assert.ok(frames.every((f) => f.status === "ok"), "clean sample must have no flags");
});

test("Sample 2 (hex-corrupt): a wrong-length packet and a missing delimiter", () => {
  const frames = parseSample("hex-corrupt");
  assert.ok(frames.some((f) => has(f, "MISSING_DELIMITER")), "needs a MISSING_DELIMITER frame");
  assert.ok(frames.some((f) => f.flags.length === 1 && has(f, "LENGTH_MISMATCH")), "needs a frame whose only problem is its length");
  assert.ok(frames.filter((f) => f.status === "ok").length >= 5, "most packets should be OK");
});

test("Sample 3 (ts-latency): timestamps everywhere, exactly one latency spike", () => {
  const frames = parseSample("ts-latency");
  assert.ok(frames.every((f) => f.timestampMs !== null), "every line should carry a timestamp");
  assert.equal(frames.filter((f) => has(f, "TIMING_SPIKE")).length, 1);
});
