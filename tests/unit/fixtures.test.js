// Guards the fixtures against drifting from the contract. Passes today.
import { test } from "node:test";
import assert from "node:assert/strict";
import { FIXTURE_FRAMES, FIXTURE_SUMMARY } from "../fixtures/frames.js";
import { FLAG_SEVERITY } from "../../js/parser.js";

const KEYS = ["id", "raw", "text", "timestampMs", "deltaMs", "direction", "bytes", "fields", "status", "flags"].sort();

test("fixture frames have exactly the contract keys and no undefined/NaN", () => {
  for (const f of FIXTURE_FRAMES) {
    assert.deepEqual(Object.keys(f).sort(), KEYS, `frame ${f.id}`);
    for (const [k, v] of Object.entries(f)) {
      assert.notEqual(v, undefined, `frame ${f.id}.${k}`);
      assert.ok(!Number.isNaN(v), `frame ${f.id}.${k}`);
    }
    assert.ok(f.bytes.every((b) => Number.isInteger(b) && b >= 0 && b <= 255));
    assert.ok(f.flags.every((fl) => fl in FLAG_SEVERITY));
  }
});

test("fixture summary matches fixture frames", () => {
  assert.equal(FIXTURE_SUMMARY.totalFrames, FIXTURE_FRAMES.length);
  assert.equal(FIXTURE_SUMMARY.totalBytes, FIXTURE_FRAMES.reduce((n, f) => n + f.bytes.length, 0));
});
