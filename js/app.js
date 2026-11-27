/**
 * app.js: entry point. Owns state, wires events, connects data ↔ UI.
 * Owner: Developer 2
 */
import { DEFAULT_CONFIG, parseLog, computeSummary, filterFrames } from "./parser.js";
import { listProfiles, saveProfile, getProfile, deleteProfile, resetProfiles } from "./storage.js";
import { SAMPLES } from "./samples.js";
import * as ui from "./ui.js";

// TODO(dev2): design the state object and document it in docs/02-architecture.md
const state = {};

const els = ui.getElements();

function reparse() {
  // TODO(dev2)
}

function render() {
  // TODO(dev2)
}

function bindEvents() {
  // TODO(dev2)
}

bindEvents();
render();
