/**
 * pi-hessian-plugin: Hessian.AI provider registration.
 *
 * Registers the Hessian AI Platform (HIP) and TUD providers.
 *
 * Install: pi install /path/to/pi-hessian-plugin
 * Reload:  /reload
 *
 * HIP Provider: https://hip-gw.hessian.ai
 * TUD Service: https://llm-service.ai.tu-darmstadt.de
 */

import type { ExtensionAPI, ProviderModelConfig } from "@earendil-works/pi-coding-agent";

// TUD models hosted at TU Darmstadt
// Verified live 2026-12-03 against GET https://llm-service.ai.tu-darmstadt.de/v1/models
// (companion list in ~/git/ansible roles/coding_agent/defaults/main.yaml must stay in sync).
// IMPORTANT: id must be the EXACT upstream model name. The TUD gateway is case-sensitive
// and pi sends the id verbatim as the API model name — probes: "glm-5.2-awq" -> 400,
// "GLM-5.2-AWQ-INT4" -> 200; "gpt-oss-120b" -> 400 (not served upstream).
const TUD_MODELS: ProviderModelConfig[] = [
  {
    id: "occiglot-7b-eu5-instruct",
    name: "Occiglot 7B EU5 Instruct (TUD)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 8_192,
    maxTokens: 4_096,
  },
  {
    id: "leo-hessianai-13b-chat",
    name: "LEO HessianAI 13B Chat (TUD)",
    reasoning: false,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 8_192,
    maxTokens: 4_096,
  },
  {
    id: "gemma-4-31B-it",
    name: "Gemma 4 31B IT (TUD)",
    reasoning: true,
    input: ["text", "image"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 262_144,
    maxTokens: 32_768,
  },
  {
    id: "GLM-5.2-AWQ-INT4",
    name: "GLM 5.2 AWQ INT4 (TUD)",
    reasoning: true,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
  {
    id: "Mistral-Medium-3.5-128B",
    name: "Mistral Medium 3.5 128B (TUD)",
    reasoning: true,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
  {
    id: "Ministral-3-14B-Instruct-2512",
    name: "Ministral 3 14B (TUD)",
    reasoning: true,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
  {
    id: "Qwen3.8-27B",
    name: "Qwen 3.8 27B (TUD)",
    reasoning: true,
    input: ["text"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
  {
    id: "qwen3-vl-30b-a3b-instruct-awq",
    name: "Qwen 3 VL 30B (TUD)",
    reasoning: true,
    input: ["text", "image"],
    cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
    contextWindow: 131_072,
    maxTokens: 32_768,
  },
];

// Hessian AI Platform (HIP) models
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
export const ALL_MODELS: ProviderModelConfig[] = [...TUD_MODELS, ...HIP_MODELS];

// Export model lists for external use
export { TUD_MODELS, HIP_MODELS };

export default function (pi: ExtensionAPI) {
  // Register TUD provider (primary)
  pi.registerProvider("tud", {
    name: "Hessian TUD LLM Service",
    baseUrl: "https://llm-service.ai.tu-darmstadt.de/v1",
    apiKey: "$TUD_API_KEY",
    api: "openai-completions",
    models: TUD_MODELS,
  });

  // Register Hessian AI Platform (HIP) provider
  pi.registerProvider("hip", {
    name: "Hessian AI Platform (HIP)",
    baseUrl: "https://hip-gw.hessian.ai/v1",
    apiKey: "$HIP_API_KEY",
    api: "openai-completions",
    models: HIP_MODELS,
  });
}
