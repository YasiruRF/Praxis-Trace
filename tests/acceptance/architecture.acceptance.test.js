// LOCKED: acceptance suite. Do not edit (see AGENTS.md).
// Static checks for the architecture rules in docs/02-architecture.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
const imports = (code) => [...code.matchAll(/(?:import|export)\s[^"']*?from\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']/g)].map((m) => m[1] ?? m[2]);

test("data layer has no DOM access", () => {
  for (const f of ["js/parser.js", "js/storage.js", "js/samples.js"]) {
    assert.doesNotMatch(src(f), /\b(document|window)\s*\./, `${f} must not touch the DOM`);
  }
});

test("only storage.js touches localStorage", () => {
  for (const f of ["js/parser.js", "js/samples.js", "js/ui.js", "js/app.js"]) {
    assert.doesNotMatch(src(f), /localStorage/, `${f} must go through storage.js`);
  }
});

test("ui.js does not import parser or storage", () => {
  for (const spec of imports(src("js/ui.js"))) {
    assert.doesNotMatch(spec, /parser|storage/, `ui.js imports ${spec}`);
  }
});

test("no external or package imports", () => {
  for (const f of ["js/app.js", "js/ui.js", "js/parser.js", "js/storage.js", "js/samples.js"]) {
    for (const spec of imports(src(f))) assert.match(spec, /^\.\.?\//, `${f} imports "${spec}"`);
  }
});

test("index.html loads no external scripts or frameworks", () => {
  const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i, "no CDN scripts");
  assert.doesNotMatch(html, /tailwind|react|vue|jquery/i);
});
