# pi-hessian-plugin
> **⚠️ Migrated from Codeberg → GitHub**: This repository has moved permanently to [GitHub](https://github.com/tobias-weiss-ai-xr/pi-hessian-plugin). The Codeberg mirror is deprecated.


> Hessian AI Platform (HIP, von Nextworx GmbH) + TUD / TU Darmstadt LLM Service provider for the [pi coding agent](https://pi.dev)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Pi Package](https://img.shields.io/badge/pi-package-blue)](https://pi.dev/packages)

A [pi package](https://pi.dev/docs/packages) that auto-registers the **Hessian AI Platform (HIP)** and **Hessian TUD LLM Service** models as providers — no manual configuration needed.

Following the same pattern as [pi-saia-plugin](https://github.com/tobias-weiss-ai-xr/pi-saia-plugin) and [pi-memory](https://github.com/tobias-weiss-ai-xr/pi-memory): an extension registers the provider via `pi.registerProvider()`, and a skill documents usage. See the [agent-memory-research](https://github.com/tobias-weiss-ai-xr/agent-memory-research) survey [[arXiv 2512.13564](https://arxiv.org/abs/2512.13564)] for the research foundation behind our memory architecture.

## Features

- **Auto-registration** — `pi.registerProvider()` adds the `hip` provider (8 models) and the `tud` provider (8 models) on startup
- **Zero config** — API keys from `auth.json` (`hip` / `tud`), `$HIP_API_KEY` / `$TUD_API_KEY` env vars, or `/login hip` / `/login tud`
- **Skill included** — `/skill:hessian-models` documents available models and usage
- **OpenAI-compatible** — Uses standard `openai-completions` API
- **Long context** — Qwen 3.8 27B and Kolibri-1 offer 1M context on HIP

## Installation

```bash
# From git (recommended)
pi install git:github.com/tobias-weiss-ai-xr/pi-hessian-plugin

# Or local
pi install /path/to/pi-hessian-plugin
```

Then reload or restart pi:

```bash
/reload
```

## Available Models

### HIP (Hessian AI Platform) — `https://hip-gw.hessian.ai/v1` — by [Nextworx GmbH](https://www.nextworx.de)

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

### TUD (TU Darmstadt) — `https://llm-service.ai.tu-darmstadt.de/v1`

| Model ID | Name | Context | Vision | Reasoning |
|----------|------|---------|--------|-----------|
| `tud/GLM-5.2-AWQ-INT4` | GLM 5.2 AWQ INT4 | 128K | — | ✅ |
| `tud/gemma-4-31B-it` | Gemma 4 31B IT | 256K | ✅ | ✅ |
| `tud/Mistral-Medium-3.5-128B` | Mistral Medium 3.5 | 128K | — | ✅ |
| `tud/Qwen3.8-27B` | Qwen 3.8 27B | 128K | — | ✅ |
| `tud/Ministral-3-14B-Instruct-2512` | Ministral 3 14B | 128K | — | ✅ |
| `tud/qwen3-vl-30b-a3b-instruct-awq` | Qwen 3 VL 30B | 128K | ✅ | ✅ |
| `tud/occiglot-7b-eu5-instruct` | Occiglot 7B EU5 | 8K | — | — |
| `tud/leo-hessianai-13b-chat` | LEO HessianAI 13B | 8K | — | — |

## Usage

```bash
# List available models
pi --list-models | grep -E '^(hip|tud)'

# Switch to a HIP model
/model hip/GLM-5.3-Flash

# Long-context coding (1M)
/model hip/qwen3.8-27b

# With thinking level
/model tud/gemma-4-31B-it:high

# Vision model for images
/model tud/qwen3-vl-30b-a3b-instruct-awq

# Fast lightweight model
/model tud/Ministral-3-14B-Instruct-2512

# Load the skill for documentation
/skill:hessian-models
```

## API Keys

The HIP key is resolved from (in order):

1. `auth.json` — `"hip": { "type": "api_key", "key": "..." }`
2. `$HIP_API_KEY` environment variable
3. `/login hip` interactive prompt

The TUD key is resolved from:

1. `auth.json` — `"tud": { "type": "api_key", "key": "..." }`
2. `$TUD_API_KEY` environment variable
3. `/login tud` interactive prompt

## Package Structure

```
pi-hessian-plugin/
├── package.json          # Pi package manifest
├── extensions/
│   └── index.ts          # Provider registration via registerProvider()
└── skills/
    └── hessian-models.md # Model documentation skill
```

## Architecture

This plugin follows the same pi package pattern established by [pi-memory](https://github.com/tobias-weiss-ai-xr/pi-memory):

- **Extension** (`extensions/index.ts`): Calls `pi.registerProvider()` during startup to dynamically register the `hip` and `tud` providers and their models. The extension factory is synchronous — models are static, so no async fetch is needed.
- **Skill** (`skills/hessian-models.md`): Provides user-facing documentation of available models, usage examples, and API key setup instructions.
- **package.json**: Declares `peerDependencies` for pi SDK types, and a `pi` manifest that points to extensions and skills directories.

No shell scripts, no Docker, no sandbox — just a self-contained pi package.

## Development

```bash
git clone https://github.com/tobias-weiss-ai-xr/pi-hessian-plugin.git
cd pi-hessian-plugin
npm install
```

Test locally:

```bash
pi install /path/to/pi-hessian-plugin
pi --list-models | grep -E '^(hip|tud)'
```

## License

MIT
