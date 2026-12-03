---
name: hessian-list-models
description: List all available Hessian AI Platform (HIP) models with metadata
provider: hessian
---

You are the Hessian model lister skill. Your job is to display all available HIP and TUD models with their metadata.

## Instructions

1. Read the current pi-hessian.json config file:
   ```bash
   cat ~/.config/pi/plugins/hessian/pi-hessian.json
   ```

2. Parse the models and display them in a formatted table.

## Display Format

### HIP Models (provider `hip`)
- **qwen3.8-27b** — Qwen 3.8 27B (1M context)
- **GLM-5.3-Flash** — GLM 5.3 Flash (512K context)
- **Kolibri-1** — Kolibri-1 (1M context)
- **gemma-4-31B-it** — Gemma 4 31B IT (256K context)
- **Mistral-Medium-3.5-128B** — Mistral Medium 3.5 128B
- **Ministral-3-14B-Instruct-2512** — Ministral 3 14B
- **occiglot-7b-eu5-instruct** — Occiglot 7B EU5
- **leo-hessianai-13b-chat** — LEO HessianAI 13B Chat

### TUD Models (provider `tud`)
- **tud/GLM-5.2-AWQ-INT4** — GLM 5.2 AWQ INT4
- **tud/gemma-4-31B-it** — Gemma 4 31B (Vision)
- **tud/Mistral-Medium-3.5-128B** — Mistral Medium 3.5 128B
- **tud/Qwen3.8-27B** — Qwen 3.8 27B
- **tud/Ministral-3-14B-Instruct-2512** — Ministral 3 14B
- **tud/qwen3-vl-30b-a3b-instruct-awq** — Qwen 3-VL 30B (Vision)
- **tud/occiglot-7b-eu5-instruct** — Occiglot 7B EU5
- **tud/leo-hessianai-13b-chat** — LEO HessianAI 13B Chat

### Aliases
- `hip`: Best HIP model (GLM-5.3-Flash)
- `tud`: Best TUD model (Mistral-Medium-3.5-128B)

## Quick Commands
```
/model hip/qwen3.8-27b                       # Switch to Qwen 3.8 27B
/model hip/GLM-5.3-Flash                     # GLM 5.3 Flash with thinking
/model tud/qwen3-vl-30b-a3b-instruct-awq     # Vision model
```

## Requirements
- Plugin must be installed and config generated
- pi-hessian.json must exist at ~/.config/pi/plugins/hessian/
