// Catalog consistency gate for pi-hessian-plugin.
//
// Guards the HIP migration: the plugin must register the live HIP endpoint
// (hip-gw.hessian.ai), and no legacy Hessian.AI id/endpoint may sneak back in.
// Repo-wide grep + extension parse (no live API needed).

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const LEGACY_IDS = [
  "gpt-oss-120b",
  "qwen3.6-35b-a3b",
  "mistral-80b",
  "mixtral-8x7b",
  "llama-3-70b",
  "llama-3-8b",
  "qwen-14b",
  "qwen-7b",
  "gemma-7b",
  "mistral-7b",
  "Kimi-K2.6",
];

const HIP_IDS = [
  "qwen3.8-27b",
  "GLM-5.3-Flash",
  "Kolibri-1",
  "gemma-4-31B-it",
  "Mistral-Medium-3.5-128B",
  "Ministral-3-14B-Instruct-2512",
  "occiglot-7b-eu5-instruct",
  "leo-hessianai-13b-chat",
];

const TUD_IDS = [
  "GLM-5.2-AWQ-INT4",
  "gemma-4-31B-it",
  "Mistral-Medium-3.5-128B",
  "Qwen3.8-27B",
  "Ministral-3-14B-Instruct-2512",
  "qwen3-vl-30b-a3b-instruct-awq",
  "occiglot-7b-eu5-instruct",
  "leo-hessianai-13b-chat",
];

function trackedTextFiles(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".git") continue;
    const p = path.join(dir, entry);
    if (statSync(p).isDirectory()) trackedTextFiles(p, acc);
    else if (/\.(ts|mjs|sh|md|json|yml|yaml)$/.test(entry)) acc.push(p);
  }
  return acc;
}

const SRC_FILES = trackedTextFiles(ROOT).filter(
  (f) => !f.includes("/test/") && !f.includes("/sandbox/") && !f.includes(".opencode/skills/"),
);

function codeOnly(content) {
  return content
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");
}

test("HIP migration: no legacy endpoint api.hessian.ai", () => {
  for (const f of SRC_FILES) {
    const content = codeOnly(readFileSync(f, "utf8"));
    assert.doesNotMatch(
      content,
      /api\.hessian\.ai/,
      `${path.relative(ROOT, f)} still references the dead api.hessian.ai endpoint`,
    );
  }
});

test("HIP migration: no legacy model ids", () => {
  for (const f of SRC_FILES) {
    const content = codeOnly(readFileSync(f, "utf8"));
    for (const id of LEGACY_IDS) {
      assert.ok(
        !content.includes(id),
        `${path.relative(ROOT, f)} still references removed model id "${id}"`,
      );
    }
  }
});

test("extension registers the HIP provider against hip-gw.hessian.ai", () => {
  const ext = readFileSync(path.join(ROOT, "extensions", "index.ts"), "utf8");
  assert.match(ext, /registerProvider\("hip"/);
  assert.match(ext, /https:\/\/hip-gw\.hessian\.ai\/v1/);
  assert.match(ext, /\$HIP_API_KEY/);
});

// HIP and TUD each serve some of the same models (occiglot, LEO, Gemma 4 31B,
// Mistral Medium, Ministral), so ids legitimately repeat across the two lists;
// each list must be internally unique though.
test("extension lists every HIP and TUD model id, each list internally unique", () => {
  const ext = readFileSync(path.join(ROOT, "extensions", "index.ts"), "utf8");
  function idsIn(block) {
    return [...block.matchAll(/id: "([^"]+)"/g)].map((m) => m[1]);
  }
  const tud = idsIn(ext.split("const HIP_MODELS")[0]);
  const hip = idsIn(ext.split("const HIP_MODELS")[1]?.split("export const ALL_MODELS")[0] ?? "");
  for (const id of TUD_IDS) assert.ok(tud.includes(id), `TUD_MODELS missing "${id}"`);
  for (const id of HIP_IDS) assert.ok(hip.includes(id), `HIP_MODELS missing "${id}"`);
  assert.equal(new Set(tud).size, tud.length, "TUD_MODELS contains duplicate ids");
  assert.equal(new Set(hip).size, hip.length, "HIP_MODELS contains duplicate ids");
});
