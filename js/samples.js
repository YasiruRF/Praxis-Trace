/**
 * samples.js: built-in sample logs.
 * Owner: Developer 1
 * Requirements: docs/04-requirements.md, Module A.
 */

/**
 * @typedef {{ id: string, name: string, description: string, config: object, log: string }} Sample
 * `config` is merged over DEFAULT_CONFIG by app.js.
 */

/** @type {Sample[]} */
export const SAMPLES = [
  {
    id: "imu-clean",
    name: "Clean IMU telemetry (ASCII)",
    description: "NMEA/CSV-style IMU stream. Every frame should be OK.",
    config: { mode: "ascii", expectedLength: { unit: "fields", value: 4 } },
    // TODO(dev1): ~30 lines like "$IMU,0.12,-0.04,9.81*4A"
    log: "",
  },
  {
    id: "hex-corrupt",
    name: "Binary packets with faults (Hex)",
    description: "AA 55 … 0D 0A packets. One wrong length, one missing end delimiter.",
    config: {
      mode: "hex",
      delimiter: { type: "hex", start: "AA 55", end: "0D 0A" },
      expectedLength: { unit: "bytes", value: 8 },
    },
    // TODO(dev1): ~20 packets. Exactly 1 LENGTH_MISMATCH, exactly 1 MISSING_DELIMITER.
    log: "",
  },
  {
    id: "ts-latency",
    name: "Sensor stream with latency spike (Timestamped)",
    description: "~10 ms cadence with one ~120 ms gap.",
    config: { mode: "timestamped", timestampedPayload: "hex", spikeThresholdMs: 50 },
    // TODO(dev1): ~30 lines like "[00:01.240] RX: AA 55 02 01". Exactly 1 TIMING_SPIKE.
    log: "",
  },
];
