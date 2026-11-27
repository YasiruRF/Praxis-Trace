/**
 * Hand-written, contract-valid frames (docs/03-frame-contract.md).
 * Dev 2 builds the UI against these before parser.js works.
 * SHAPE ONLY: the values are illustrative and do NOT define parsing behaviour.
 * Update them to match your Part B decisions. tests/fixtures.test.js checks the shape.
 */
export const FIXTURE_FRAMES = [
  { id: 1, raw: "$IMU,0.12,-0.04,9.81*4A", text: "$IMU,0.12,-0.04,9.81*4A", timestampMs: null, deltaMs: null, direction: null,
    bytes: Array.from("$IMU,0.12,-0.04,9.81*4A", (c) => c.charCodeAt(0)), fields: ["$IMU", "0.12", "-0.04", "9.81*4A"], status: "ok", flags: [] },
  { id: 2, raw: "AA 55 04 10 2F 0D 0A", text: ".U../..", timestampMs: 1240, deltaMs: null, direction: "RX",
    bytes: [0xAA, 0x55, 0x04, 0x10, 0x2F, 0x0D, 0x0A], fields: null, status: "ok", flags: [] },
  { id: 3, raw: "AA 55 04 10 0D 0A", text: ".U....", timestampMs: 1250, deltaMs: 10, direction: "RX",
    bytes: [0xAA, 0x55, 0x04, 0x10, 0x0D, 0x0A], fields: null, status: "warning", flags: ["LENGTH_MISMATCH"] },
  { id: 4, raw: "AA 55 04 1G 2F 0D 0A", text: ".U./..", timestampMs: 1260, deltaMs: 10, direction: "RX",
    bytes: [0xAA, 0x55, 0x04, 0x2F, 0x0D, 0x0A], fields: null, status: "error", flags: ["MALFORMED_TOKEN", "LENGTH_MISMATCH"] },
  { id: 5, raw: "AA 55 04 10 2F 0D 0A", text: ".U../..", timestampMs: 1380, deltaMs: 120, direction: "TX",
    bytes: [0xAA, 0x55, 0x04, 0x10, 0x2F, 0x0D, 0x0A], fields: null, status: "warning", flags: ["TIMING_SPIKE"] },
  { id: 6, raw: "AA 55 04 10 2F", text: ".U../", timestampMs: null, deltaMs: null, direction: null,
    bytes: [0xAA, 0x55, 0x04, 0x10, 0x2F], fields: null, status: "error", flags: ["MISSING_DELIMITER", "LENGTH_MISMATCH"] },
];

export const FIXTURE_SUMMARY = {
  totalFrames: 6, totalBytes: 54, errorCount: 2, warningCount: 2, avgDeltaMs: 46.666666666666664, maxDeltaMs: 120,
};
