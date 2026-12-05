---
description: HIP (hessian.ai) models available via this plugin.
---

# HIP provider (hessian.ai) Models

This plugin registers the `hip` provider (Hessian AI Platform, `https://hip-gw.hessian.ai/v1`).

## HIP Models (Hessian AI Platform)

| Model ID | Name | Context | Reasoning |
|----------|------|---------|-----------|
| `hip/qwen3.8-27b` | Qwen 3.8 27B | 1M | ✅ |
| `hip/GLM-5.3-Flash` | GLM 5.3 Flash | 512K | ✅ |
| `hip/Kolibri-1` | Kolibri-1 (Aleph Alpha) | 1M | — |
| `hip/gemma-4-31B-it` | Gemma 4 31B IT | 256K | — |
| `hip/Mistral-Medium-3.5-128B` | Mistral Medium 3.5 | 128K | — |
| `hip/Ministral-3-14B-Instruct-2512` | Ministral 3 14B | 128K | — |
| `hip/occiglot-7b-eu5-instruct` | Occiglot 7B EU5 | 8K | — |
| `hip/leo-hessianai-13b-chat` | LEO HessianAI 13B | 8K | — |

## Usage

```bash
# Switch to a HIP model
/model hip/GLM-5.3-Flash

# Long-context coding
/model hip/qwen3.8-27b

# Vision model for images
/model hip/gemma-4-31B-it

# Fast lightweight model
/model hip/Ministral-3-14B-Instruct-2512
```

## API Key

HIP key is resolved from `auth.json` (`hip` key), `models.json`, or `$HIP_API_KEY`.

```bash
/login hip
```
