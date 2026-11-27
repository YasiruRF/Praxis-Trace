/**
 * parser.js: log tokenization, framing, anomaly detection, summary & filtering.
 * Owner: Developer 1
 *
 * RULES: pure functions only. No DOM, no localStorage, no globals.
 * Contract: docs/03-frame-contract.md. Behaviour follows your Part B decisions.
 */

/** @typedef {"ascii"|"hex"|"timestamped"} Mode */
/** @typedef {"ok"|"warning"|"error"} Status */
/** @typedef {"MALFORMED_TOKEN"|"MISSING_DELIMITER"|"LENGTH_MISMATCH"|"TIMING_SPIKE"} FlagCode */

/**
 * @typedef {Object} Frame
 * @property {number} id
 * @property {string} raw
 * @property {string} text
 * @property {number|null} timestampMs
 * @property {number|null} deltaMs
 * @property {"RX"|"TX"|null} direction
 * @property {number[]} bytes
 * @property {string[]|null} fields
 * @property {Status} status
 * @property {FlagCode[]} flags
 */

export const FLAGS = Object.freeze({
  MALFORMED_TOKEN: "MALFORMED_TOKEN",
  MISSING_DELIMITER: "MISSING_DELIMITER",
  LENGTH_MISMATCH: "LENGTH_MISMATCH",
  TIMING_SPIKE: "TIMING_SPIKE",
});

/** Severity per flag. Status = worst severity present. */
export const FLAG_SEVERITY = Object.freeze({
  MALFORMED_TOKEN: "error",
  MISSING_DELIMITER: "error",
  LENGTH_MISMATCH: "warning",
  TIMING_SPIKE: "warning",
});

export const DEFAULT_CONFIG = Object.freeze({
  mode: "ascii",
  delimiter: Object.freeze({ type: "newline", char: ";", start: "AA 55", end: "0D 0A" }),
  fieldSeparator: ",",
  timestampedPayload: "hex",
  expectedLength: Object.freeze({ unit: "bytes", value: null }),
  spikeThresholdMs: 50,
});

/**
 * Main entry point. Parse a raw log into frames.
 * @param {string} input
 * @param {typeof DEFAULT_CONFIG} [config]
 * @returns {{ frames: Frame[], notices: {code: string, message: string}[] }}
 */
export function parseLog(input, config = DEFAULT_CONFIG) {
  throw new Error("parseLog: not implemented");
}

// TODO(dev1): design your own internal helpers (tokenizing, timestamps, framing, anomalies…).
// Small, named, pure, exported so you can test them.

/**
 * @param {Frame[]} frames
 * @returns {{ totalFrames: number, totalBytes: number, errorCount: number, warningCount: number, avgDeltaMs: number|null, maxDeltaMs: number|null }}
 */
export function computeSummary(frames) {
  throw new Error("computeSummary: not implemented");
}

/**
 * @param {Frame[]} frames
 * @param {{ status: "all"|Status, query: string }} filter
 * @returns {Frame[]}
 */
export function filterFrames(frames, filter) {
  throw new Error("filterFrames: not implemented");
}
