---
description: HIP provider (hessian.ai) and TUD (TU Darmstadt) models available via this plugin.
---

# HIP provider (hessian.ai) & TUD LLM Service Models

This plugin registers the `hip` provider (Hessian AI Platform, `https://hip-gw.hessian.ai/v1`)
and the `tud` provider (TU Darmstadt LLM service, `https://llm-service.ai.tu-darmstadt.de/v1`).

## HIP Models (Hessian AI Platform)

| Model ID | Name | Context | Reasoning |
|----------|------|---------|-----------|
| `qwen3.8-27b` | Qwen 3.8 27B | 1M | ✅ |
| `GLM-5.3-Flash` | GLM 5.3 Flash | 512K | ✅ |
| `Kolibri-1` | Kolibri-1 (Aleph Alpha) | 1M | — |
| `gemma-4-31B-it` | Gemma 4 31B IT | 256K | — |
| `Mistral-Medium-3.5-128B` | Mistral Medium 3.5 | 128K | — |
| `Ministral-3-14B-Instruct-2512` | Ministral 3 14B | 128K | — |
| `occiglot-7b-eu5-instruct` | Occiglot 7B EU5 | 8K | — |
| `leo-hessianai-13b-chat` | LEO HessianAI 13B | 8K | — |

## TUD Models (TU Darmstadt)

| Model ID | Name | Context | Vision | Reasoning |
|----------|------|---------|--------|-----------|
| `tud/GLM-5.2-AWQ-INT4` | GLM 5.2 AWQ INT4 | 128K | — | ✅ |
| `tud/gemma-4-31B-it` | Gemma 4 31B IT | 256K | ✅ | ✅ |
| `tud/Mistral-Medium-3.5-128B` | Mistral Medium 3.5 | 128K | — | ✅ |
| `tud/Qwen3.8-27B` | Qwen 3.8 27B | 128K | — | ✅ |
| `tud/Ministral-3-14B-Instruct-2512` | Ministral 3 14B | 128K | — | ✅ |
| `tud/qwen3-vl-30b-a3b-instruct-awq` | Qwen 3 VL 30B | 128K | ✅ | ✅ |
| `tud/occiglot-7b-eu5-instruct` | Occiglot 7B EU5 | — | — | — |
| `tud/leo-hessianai-13b-chat` | LEO HessianAI 13B | — | — | — |

## Usage

```bash
# Switch to a HIP model
/model hip/GLM-5.3-Flash

# Long-context coding
/model hip/qwen3.8-27b

# Vision model (TUD)
/model tud/qwen3-vl-30b-a3b-instruct-awq

# Fast lightweight model
/model tud/Ministral-3-14B-Instruct-2512
```

## API Keys

HIP key is resolved from `auth.json` (`hip` key), `models.json`, or `$HIP_API_KEY`.

TUD key is resolved from `auth.json` (`tud` key), `models.json`, or `$TUD_API_KEY`.

```bash
/login hip
/login tud
```
