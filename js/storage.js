/**
 * storage.js: localStorage CRUD for parsing profiles.
 * Owner: Developer 1
 *
 * RULES: no DOM. Access storage only through getBackend() so tests can mock it.
 * Contract: docs/03-frame-contract.md §8
 */

// TODO(dev1): choose your storage key(s): contract Part B, Q22.

/** @typedef {{ name: string, config: object, updatedAt: number }} Profile */

/** Tests replace globalThis.localStorage with an in-memory mock. */
function getBackend() {
  const backend = globalThis.localStorage;
  if (!backend) throw new Error("localStorage is not available in this browser.");
  return backend;
}

/**
 * Read all profiles. Must survive corrupted storage (see contract Part B).
 * @returns {Profile[]}
 */
export function listProfiles() {
  throw new Error("listProfiles: not implemented");
}

/**
 * @param {string} name
 * @returns {Profile|null}
 */
export function getProfile(name) {
  throw new Error("getProfile: not implemented");
}

/**
 * Create, or update if the name exists. Validates config first.
 * @param {string} name
 * @param {object} config
 * @returns {Profile}
 * @throws {Error} readable message on invalid name/config or storage failure
 */
export function saveProfile(name, config) {
  throw new Error("saveProfile: not implemented");
}

/**
 * @param {string} name
 * @returns {boolean} true if something was deleted
 */
export function deleteProfile(name) {
  throw new Error("deleteProfile: not implemented");
}

/** Behaviour defined by contract Part B, Q26. */
export function resetProfiles() {
  throw new Error("resetProfiles: not implemented");
}

/**
 * @param {unknown} config
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateConfig(config) {
  throw new Error("validateConfig: not implemented");
}
