/**
 * ui.js: DOM rendering only.
 * Owner: Developer 2
 *
 * RULES: never import parser.js or storage.js. Receive data, render it.
 * Display formatting (byte → "0xAA", "10101010") is fine here. Parsing is not.
 * app.js attaches listeners. ui.js only renders.
 */

/** Cache DOM references once. @returns {Record<string, HTMLElement>} */
export function getElements() {
  // TODO(dev2): querySelector each landmark in index.html
  return {};
}

/** @param {number|null} ms @returns {string} "12.5 ms" or "—" */
export function formatMs(ms) {
  throw new Error("formatMs: not implemented");
}

/** @param {number} byte @returns {{ hex: string, dec: string, bin: string, ascii: string }} */
export function formatByte(byte) {
  throw new Error("formatByte: not implemented");
}

/** Summary strip. @param {object|null} summary */
export function renderMetrics(els, summary) {
  // TODO(dev2)
}

/** Frame list. @param {object[]} frames  @param {number|null} selectedId  @param {string} query */
export function renderTimeline(els, frames, selectedId, query) {
  // TODO(dev2)
}

/** Byte grid + bit view. @param {object|null} frame  @param {number|null} selectedByteIndex */
export function renderInspector(els, frame, selectedByteIndex) {
  // TODO(dev2)
}

/** Notices from parseLog / storage errors. @param {{code:string,message:string}[]} notices */
export function renderNotices(els, notices) {
  // TODO(dev2)
}

/** Profile dropdown. @param {{name:string}[]} profiles */
export function renderProfiles(els, profiles) {
  // TODO(dev2)
}
