/**
 * pi-hessian-plugin: HIP (hessian.AI Platform) provider registration.
 *
 * Registers the HIP provider (hessian.ai).
 *
 * Install: pi install /path/to/pi-hessian-plugin
 * Reload:  /reload
 *
 * Provider: https://hip-gw.hessian.ai
 * (The TUD provider was removed — llm-service.ai.tu-darmstadt.de has been
 *  decommissioned upstream since 2026-12-03.)
 */

import type { ExtensionAPI, ProviderModelConfig } from "@earendil-works/pi-coding-agent";

// HIP provider (hessian.ai) models
// Verified live 2026-12-03 against GET https://hip-gw.hessian.ai/v1/models
// (requires Authorization: Bearer $HIP_API_KEY — 401 keyless) plus 1-token
// chat completions per id. The gateway accepts bare ids, namespace-prefixed
// ids (hIP_1.0-Gemma/gemma-4-31B-it) and ":Latest" aliases; bare ids are
// used here to stay consistent with the LiteLLM routing layer.
const HIP_MODELS: ProviderModelConfig[] = [
  {
    id: "qwen3.8-27b",
    name: "Qwen 3.8 27B (HIP)",
    reasoning: true,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 1_048_576,
    maxTokens: 32_768,
  },
  {
    id: "GLM-5.3-Flash",
    name: "GLM 5.3 Flash (HIP)",
    reasoning: true,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 524_288,
    maxTokens: 32_768,
  },
  {
    id: "Kolibri-1",
    name: "Kolibri-1 (HIP)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 1_048_576,
    maxTokens: 32_768,
  },
  {
    id: "gemma-4-31B-it",
    name: "Gemma 4 31B IT (HIP)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 262_144,
    maxTokens: 32_768,
  },
  {
    id: "Mistral-Medium-3.5-128B",
    name: "Mistral Medium 3.5 128B (HIP)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
  {
    id: "Ministral-3-14B-Instruct-2512",
    name: "Ministral 3 14B Instruct (HIP)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
  {
    id: "occiglot-7b-eu5-instruct",
    name: "Occiglot 7B EU5 Instruct (HIP)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 8_192,
    maxTokens: 4_096,
  },
  {
    id: "leo-hessianai-13b-chat",
    name: "LEO HessianAI 13B Chat (HIP)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 8_192,
    maxTokens: 4_096,
  },
];

// Combined all models
export const ALL_MODELS: ProviderModelConfig[] = HIP_MODELS;

// Export model lists for external use
export { HIP_MODELS };

export default function (pi: ExtensionAPI) {
  pi.registerProvider("hip", {
    name: "HIP provider (hessian.ai)",
    baseUrl: "https://hip-gw.hessian.ai/v1",
    apiKey: "$HIP_API_KEY",
    api: "openai-completions",
    models: HIP_MODELS,
  });
}
