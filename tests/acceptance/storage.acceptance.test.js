// LOCKED: acceptance suite. Do not edit (see AGENTS.md).
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { listProfiles, getProfile, saveProfile, deleteProfile, resetProfiles } from "../../js/storage.js";
import { DEFAULT_CONFIG } from "../../js/parser.js";
import { mockStorage } from "./helpers.js";

const config = () => structuredClone(DEFAULT_CONFIG);
beforeEach(() => { globalThis.localStorage = mockStorage(); });

test("create, read, list", () => {
  assert.deepEqual(listProfiles(), []);
  const saved = saveProfile("ESP32 Packet", config());
  assert.equal(saved.name, "ESP32 Packet");
  assert.ok(Number.isFinite(saved.updatedAt));
  assert.equal(getProfile("ESP32 Packet").name, "ESP32 Packet");
  assert.equal(listProfiles().length, 1);
});

test("missing profile → null", () => {
  assert.equal(getProfile("nope"), null);
});

test("saving the same name updates, not duplicates", () => {
  saveProfile("A", config());
  saveProfile("A", { ...config(), spikeThresholdMs: 20 });
  assert.equal(listProfiles().length, 1);
  assert.equal(getProfile("A").config.spikeThresholdMs, 20);
});

test("delete", () => {
  saveProfile("A", config());
  saveProfile("B", config());
  assert.equal(deleteProfile("A"), true);
  assert.equal(deleteProfile("A"), false);
  assert.deepEqual(listProfiles().map((p) => p.name), ["B"]);
});

test("profiles survive a round trip through storage (no shared references)", () => {
  const c = config();
  saveProfile("A", c);
  c.spikeThresholdMs = 999;
  assert.notEqual(getProfile("A").config.spikeThresholdMs, 999);
});

test("invalid name or config is rejected with a readable Error", () => {
  for (const [name, c] of [["", config()], ["  ", config()], ["X", { ...config(), mode: "binary" }], ["X", null], ["X", { ...config(), spikeThresholdMs: "fast" }]]) {
    assert.throws(() => saveProfile(name, c), (e) => e instanceof Error && e.message.length > 0, `should reject ${JSON.stringify(name)}`);
  }
  assert.deepEqual(listProfiles(), [], "rejected saves must not be stored");
});

test("corrupted storage never crashes reads", () => {
  globalThis.localStorage = mockStorage({ corrupt: true });
  let list;
  assert.doesNotThrow(() => { list = listProfiles(); });
  assert.ok(Array.isArray(list));
  assert.doesNotThrow(() => getProfile("A"));
});

test("resetProfiles exists and does not throw", () => {
  saveProfile("A", config());
  assert.doesNotThrow(() => resetProfiles());
});
