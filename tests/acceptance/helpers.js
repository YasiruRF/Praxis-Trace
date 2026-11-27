/**
 * LOCKED: acceptance suite used for evaluation. Do not edit (see AGENTS.md).
 * These tests check OUTCOMES required by the spec, never your Part B decisions.
 */
export const KEYS = ["bytes", "deltaMs", "direction", "fields", "flags", "id", "raw", "status", "text", "timestampMs"];
export const SEVERITY = { MALFORMED_TOKEN: "error", MISSING_DELIMITER: "error", LENGTH_MISMATCH: "warning", TIMING_SPIKE: "warning" };

export function expectedStatus(flags) {
  if (flags.some((f) => SEVERITY[f] === "error")) return "error";
  if (flags.some((f) => SEVERITY[f] === "warning")) return "warning";
  return "ok";
}

export function deepFreeze(o) {
  if (o && typeof o === "object" && !Object.isFrozen(o)) {
    Object.freeze(o);
    Object.values(o).forEach(deepFreeze);
  }
  return o;
}

/** Merge a partial config over defaults (one level deep for nested objects). */
export function withConfig(defaults, over = {}) {
  return {
    ...defaults, ...over,
    delimiter: { ...defaults.delimiter, ...(over.delimiter ?? {}) },
    expectedLength: { ...defaults.expectedLength, ...(over.expectedLength ?? {}) },
  };
}

/** Throws a readable error if a parse result breaks the fixed contract (docs/03 Part A). */
export function assertValidResult(assert, result, label = "") {
  assert.ok(result && Array.isArray(result.frames) && Array.isArray(result.notices), `${label}: result must be { frames: [], notices: [] }`);
  result.notices.forEach((n, i) => {
    assert.equal(typeof n.code, "string", `${label}: notices[${i}].code`);
    assert.equal(typeof n.message, "string", `${label}: notices[${i}].message`);
  });
  result.frames.forEach((f, i) => {
    const at = `${label}: frame index ${i}`;
    assert.deepEqual(Object.keys(f).sort(), KEYS, `${at}: keys`);
    assert.equal(f.id, i + 1, `${at}: ids must be 1..n in order`);
    assert.equal(typeof f.raw, "string", `${at}: raw`);
    assert.equal(typeof f.text, "string", `${at}: text`);
    for (const k of ["timestampMs", "deltaMs"]) {
      assert.ok(f[k] === null || Number.isFinite(f[k]), `${at}: ${k} must be a finite number or null, got ${f[k]}`);
    }
    assert.ok([null, "RX", "TX"].includes(f.direction), `${at}: direction`);
    assert.ok(Array.isArray(f.bytes) && f.bytes.every((b) => Number.isInteger(b) && b >= 0 && b <= 255), `${at}: bytes must be integers 0–255`);
    assert.ok(f.fields === null || (Array.isArray(f.fields) && f.fields.every((x) => typeof x === "string")), `${at}: fields`);
    assert.ok(Array.isArray(f.flags) && f.flags.every((x) => x in SEVERITY), `${at}: unknown flag in ${JSON.stringify(f.flags)}`);
    assert.equal(new Set(f.flags).size, f.flags.length, `${at}: duplicate flags`);
    assert.equal(f.status, expectedStatus(f.flags), `${at}: status must follow the status rule`);
  });
}

export const has = (frame, flag) => frame.flags.includes(flag);

/** In-memory localStorage. `corrupt: true` returns invalid JSON for every key. */
export function mockStorage({ corrupt = false } = {}) {
  const m = new Map();
  return {
    getItem: (k) => (corrupt ? "{not json" : m.has(k) ? m.get(k) : null),
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
    clear: () => m.clear(),
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
}

/** Frozen frames for summary/filter tests (independent of tests/fixtures, which you may edit). */
export const FRAMES = deepFreeze([
  { id: 1, raw: "$IMU,0.12,-0.04,9.81*4A", text: "$IMU,0.12,-0.04,9.81*4A", timestampMs: null, deltaMs: null, direction: null,
    bytes: Array.from("$IMU,0.12,-0.04,9.81*4A", (c) => c.charCodeAt(0)), fields: ["$IMU", "0.12", "-0.04", "9.81*4A"], status: "ok", flags: [] },
  { id: 2, raw: "AA 55 04 10", text: ".U..", timestampMs: 1000, deltaMs: null, direction: "RX", bytes: [0xAA, 0x55, 0x04, 0x10], fields: null, status: "ok", flags: [] },
  { id: 3, raw: "AA 55 04", text: ".U.", timestampMs: 1010, deltaMs: 10, direction: "RX", bytes: [0xAA, 0x55, 0x04], fields: null, status: "warning", flags: ["LENGTH_MISMATCH"] },
  { id: 4, raw: "AA 55 0Z 10", text: ".U.", timestampMs: 1020, deltaMs: 10, direction: "RX", bytes: [0xAA, 0x55, 0x10], fields: null, status: "error", flags: ["MALFORMED_TOKEN"] },
  { id: 5, raw: "AA 55 04 10", text: ".U..", timestampMs: 1150, deltaMs: 130, direction: "TX", bytes: [0xAA, 0x55, 0x04, 0x10], fields: null, status: "warning", flags: ["TIMING_SPIKE"] },
]);
