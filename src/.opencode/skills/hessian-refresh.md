---
name: hessian-refresh
description: Force refresh the Hessian AI Platform model list from the API
provider: hessian
---

You are the Hessian model refresh skill. Your job is to force a fresh fetch of the HIP model list, bypassing any cached data.

## Instructions

1. Call the `bash` tool to execute:
   ```
   HIP_API_KEY={env:HIP_API_KEY} bash ~/.config/pi/plugins/hessian/generate-hessian-config.sh
   ```

2. Wait for the command to complete

3. Report the result:
   - Number of models fetched
   - Whether cache was bypassed
   - Any errors encountered

## Response Template

```
HIP model list refreshed successfully.
- **Models**: X models loaded
- **Source**: Fresh from API (cache bypassed)
- **Status**: ✓ Complete
```

If there's an error:
```
Failed to refresh HIP models: [error message]
```

## Requirements
- HIP_API_KEY must be set in environment
- Plugin must be installed at ~/.config/pi/plugins/hessian/
