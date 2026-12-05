# pi-hessian-plugin
> **⚠️ Migrated from Codeberg → GitHub**: This repository has moved permanently to [GitHub](https://github.com/tobias-weiss-ai-xr/pi-hessian-plugin). The Codeberg mirror is deprecated.


> HIP provider (hessian.ai, Nextworx GmbH) for the [pi coding agent](https://pi.dev)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Pi Package](https://img.shields.io/badge/pi-package-blue)](https://pi.dev/packages)

A [pi package](https://pi.dev/docs/packages) that auto-registers the **HIP provider (hessian.ai)** models — no manual configuration needed.

Following the same pattern as [pi-saia-plugin](https://github.com/tobias-weiss-ai-xr/pi-saia-plugin) and [pi-memory](https://github.com/tobias-weiss-ai-xr/pi-memory): an extension registers the provider via `pi.registerProvider()`, and a skill documents usage. See the [agent-memory-research](https://github.com/tobias-weiss-ai-xr/agent-memory-research) survey [[arXiv 2512.13564](https://arxiv.org/abs/2512.13564)] for the research foundation behind our memory architecture.

## Features

- **Auto-registration** — `pi.registerProvider()` adds the `hip` provider (8 models) on startup
- **Zero config** — API key from `auth.json` (`hip`), `$HIP_API_KEY` env var, or `/login hip`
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

### HIP provider (hessian.ai) — `https://hip-gw.hessian.ai/v1` — by [Nextworx GmbH](https://www.nextworx.de)

| Model ID | Name | Context | Reasoning |
|----------|------|---------|-----------|
| `qwen3.8-27b` | Qwen 3.8 27B | 1M | ✅ |
| `GLM-5.3-Flash` | GLM 5.3 Flash | 512K | ✅ |
| `Kolibri-1` | Kolibri-1 (Aleph Alpha) | 1M | — |
| `gemma-4-31B-it` | Gemma 4 31B IT | 256K | — |
| `Mistral-Medium-3.5-128B` | Mistral Medium 3.5 | 128K | — |
| `Ministral-3-14B-Instruct-2512` | Ministral 3 14B | 128K | — |
## Usage

```bash
# List available models
pi --list-models | grep ^hip

# Switch to a HIP model
/model hip/GLM-5.3-Flash

# Long-context coding (1M)
/model hip/qwen3.8-27b

# Vision model for images
/model hip/gemma-4-31B-it

# Fast lightweight model
/model hip/Ministral-3-14B-Instruct-2512

# Load the skill for documentation
/skill:hessian-models
```

## API Key

The HIP key is resolved from (in order):

1. `auth.json` — `"hip": { "type": "api_key", "key": "..." }`
2. `$HIP_API_KEY` environment variable
3. `/login hip` interactive prompt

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

- **Extension** (`extensions/index.ts`): Calls `pi.registerProvider()` during startup to dynamically register the `hip` provider and its models. The extension factory is synchronous — models are static, so no async fetch is needed.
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
pi --list-models | grep ^hip
```

## License

MIT
