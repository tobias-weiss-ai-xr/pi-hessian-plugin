#!/usr/bin/env bash
set -euo pipefail

# Hessian AI Platform (HIP) Configuration Generator for pi
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log_info() {
  echo -e "${GREEN}[INFO]${NC} $1"
}

log_error() {
  echo -e "${RED}[ERROR]${NC} $1" >&2
}

log_warning() {
  echo -e "${YELLOW}[WARN]${NC} $1"
}

# ============= HELPER FUNCTIONS =============
get_default_model() {
  case "$1" in
    production) echo "qwen3.8-27b" ;;
    development) echo "GLM-5.3-Flash" ;;
    budget)     echo "Ministral-3-14B-Instruct-2512" ;;
    *)          echo "qwen3.8-27b" ;;
  esac
}

get_model_description() {
  local id="$1"
  case "$id" in
    qwen3.8-27b)                   echo "Qwen 3.8 27B" ;;
    GLM-5.3-Flash)                 echo "GLM 5.3 Flash" ;;
    Kolibri-1)                     echo "Kolibri-1" ;;
    gemma-4-31B-it)                echo "Gemma 4 31B" ;;
    Mistral-Medium-3.5-128B)       echo "Mistral Medium 3.5 128B" ;;
    Ministral-3-14B-Instruct-2512) echo "Ministral 3 14B" ;;
    occiglot-7b-eu5-instruct)      echo "Occiglot 7B EU5" ;;
    leo-hessianai-13b-chat)        echo "LEO HessianAI 13B Chat" ;;
    *)                             echo "$id" ;;
  esac
}

categorize_model() {
  local id="$1"
  if [[ "$id" == tud/* ]]; then
    if [[ "$id" == *vl* || "$id" == *vision* ]]; then
      echo "tud-vision"
    else
      echo "tud"
    fi
  elif [[ "$id" == *mistral* || "$id" == *ministral* ]]; then
    echo "mistral"
  elif [[ "$id" == *qwen* ]]; then
    echo "qwen"
  elif [[ "$id" == *gemma* ]]; then
    echo "google"
  elif [[ "$id" == *glm* ]]; then
    echo "qwen"
  else
    echo "general"
  fi
}

get_context_window() {
  local id="$1"
  if [[ "$id" == *kolibri* ]]; then echo 1048576
  elif [[ "$id" == *qwen3.8-27b* ]]; then echo 1048576
  elif [[ "$id" == *glm-5.3-flash* ]]; then echo 524288
  elif [[ "$id" == *31b* ]]; then echo 262144
  elif [[ "$id" == *128b* || "$id" == *14b* ]]; then echo 131072
  elif [[ "$id" == *7b* ]]; then echo 8192
  else echo 8192
  fi
}

get_output_window() {
  local id="$1"
  if [[ "$id" == *7b* ]]; then echo 4096
  else echo 32768
  fi
}

get_latency() {
  local id="$1"
  if [[ "$id" == *flash* || "$id" == *7b* ]]; then echo "fast"
  elif [[ "$id" == *14b* ]]; then echo "moderate"
  elif [[ "$id" == *27b* || "$id" == *kolibri* ]]; then echo "moderate"
  elif [[ "$id" == *128b* ]]; then echo "slow"
  else echo "moderate"
  fi
}

can_reason() {
  local id="$1"
  [[ "$id" == *qwen3.8* || "$id" == *glm-5.3-flash* || "$id" == *glm-5.2-awq* || "$id" == *qwen3-vl* ]]
}

# ============= MAIN EXECUTION =============
# Check for API key
API_KEY="${HIP_API_KEY:-${HESSIAN_API_KEY:-}}"

if [[ -z "$API_KEY" ]]; then
  log_error "HIP_API_KEY environment variable is not set."
  log_info "Please set it before running this script:"
  log_info "  export HIP_API_KEY=\"your-api-key-here\""
  exit 1
fi

# Profile
HESSIAN_PROFILE="${HESSIAN_PROFILE:-production}"
log_info "Using profile: $HESSIAN_PROFILE"

# API endpoint
API_ENDPOINT="https://hip-gw.hessian.ai/v1"

log_info "Fetching models from the Hessian AI Platform..."
FETCH_START=$(date +%s)

MODELS_JSON=$(curl -s --max-time 30 "${API_ENDPOINT}/models" \
  -H "Authorization: Bearer $API_KEY" 2>/dev/null)

FETCH_END=$(date +%s)
FETCH_ELAPSED=$((FETCH_END - FETCH_START))

if [[ -z "$MODELS_JSON" ]] || ! echo "$MODELS_JSON" | jq -e '.data' >/dev/null 2>&1; then
  log_error "Failed to fetch models from the Hessian AI Platform API"
  log_error "Endpoint: $API_ENDPOINT"
  exit 1
fi

log_info "Fetched $(echo "$MODELS_JSON" | jq '.data | length') models in ${FETCH_ELAPSED}s"

# TUD models (static, exact-case ids, verified live 2026-12-03)
TUD_MODELS=(
  "tud/GLM-5.2-AWQ-INT4"
  "tud/gemma-4-31B-it"
  "tud/Mistral-Medium-3.5-128B"
  "tud/Qwen3.8-27B"
  "tud/Ministral-3-14B-Instruct-2512"
  "tud/qwen3-vl-30b-a3b-instruct-awq"
  "tud/occiglot-7b-eu5-instruct"
  "tud/leo-hessianai-13b-chat"
)

# Create pi.json
OUTPUT_FILE="${1:-$PROJECT_ROOT/pi-hessian.json}"

log_info "Generating configuration: $OUTPUT_FILE"

# Use jq to construct the JSON (more reliable than string concatenation)
jq -n \
  --arg endpoint "$API_ENDPOINT" \
  --arg api_key_env "{env:HIP_API_KEY}" \
  --arg default_model "$(get_default_model "$HESSIAN_PROFILE")" \
  '{
    "$schema": "https://pi.code/config.json",
    "permission": {
      "bash": "allow", "edit": "allow", "read": "allow", "grep": "allow",
      "glob": "allow", "lsp": "allow", "skill": "allow", "task": "allow",
      "webfetch": "allow", "websearch": "allow", "question": "allow",
      "external_directory": "ask", "doom_loop": "ask"
    },
    "model": ("hip/" + $default_model),
    "provider": {
      "hip": {
        "npm": "@ai-sdk/openai-compatible",
        "name": "Hessian AI Platform (HIP)",
        "options": {
          "baseURL": $endpoint,
          "apiKey": $api_key_env
        },
        "models": {}
      }
    }
  }' > "$OUTPUT_FILE.tmp"

# Add models from API; skip embeddings/rerankers/empty ids and ":Latest" alias dups
# (each canonical id is listed alongside its "...:Latest" alias)
echo "$MODELS_JSON" | jq -r '.data[] | .id' | sed '/^[[:space:]]*$/d' | grep -vE 'embed|reranker|all-proxy|:Latest' | while read -r model_id; do
  # Skip if already added (unlikely but possible)
  if ! jq -e --arg id "$model_id" '.provider.hip.models | has($id)' "$OUTPUT_FILE.tmp" >/dev/null 2>&1; then
    description=$(get_model_description "$model_id")
    category=$(categorize_model "$model_id")
    context=$(get_context_window "$model_id")
    output=$(get_output_window "$model_id")
    latency=$(get_latency "$model_id")
    can_reason=$(can_reason "$model_id" && echo "true" || echo "false")

    jq --arg id "$model_id" \
       --arg name "$description" \
       --arg cat "$category" \
       --argjson ctx "$context" \
       --argjson out "$output" \
       --arg lat "$latency" \
       --argjson reason "$can_reason" \
       '.provider.hip.models[$id] = {
         "name": $name,
         "category": $cat,
         "limit": {"context": $ctx, "output": $out},
         "metadata": {"estimated_latency": $lat},
         "can_reason": $reason
       }' "$OUTPUT_FILE.tmp" > "$OUTPUT_FILE.tmp.new" && mv "$OUTPUT_FILE.tmp.new" "$OUTPUT_FILE.tmp"
  fi
done

# Add TUD models
for model_id in "${TUD_MODELS[@]}"; do
  if ! jq -e --arg id "$model_id" '.provider.hip.models | has($id)' "$OUTPUT_FILE.tmp" >/dev/null 2>&1; then
    description=$(get_model_description "$model_id")
    category="tud"
    context=$(get_context_window "$model_id")
    output=$(get_output_window "$model_id")
    latency=$(get_latency "$model_id")
    can_reason=$(can_reason "$model_id" && echo "true" || echo "false")

    jq --arg id "$model_id" \
       --arg name "$description" \
       --arg cat "$category" \
       --argjson ctx "$context" \
       --argjson out "$output" \
       --arg lat "$latency" \
       --argjson reason "$can_reason" \
       '.provider.hip.models[$id] = {
         "name": $name,
         "category": $cat,
         "limit": {"context": $ctx, "output": $out},
         "metadata": {"estimated_latency": $lat},
         "can_reason": $reason
       }' "$OUTPUT_FILE.tmp" > "$OUTPUT_FILE.tmp.new" && mv "$OUTPUT_FILE.tmp.new" "$OUTPUT_FILE.tmp"
  fi
done

# Add aliases
jq '.provider.hip.models += {
  "tud": {"name": "Best TUD model", "category": "alias", "limit": {"context": 0, "output": 0}, "metadata": {"estimated_latency": "fast"}, "alias": true},
  "hip": {"name": "Best HIP model", "category": "alias", "limit": {"context": 0, "output": 0}, "metadata": {"estimated_latency": "fast"}, "alias": true}
}' "$OUTPUT_FILE.tmp" > "$OUTPUT_FILE.tmp.new" && mv "$OUTPUT_FILE.tmp.new" "$OUTPUT_FILE.tmp"

# Finalize
mv "$OUTPUT_FILE.tmp" "$OUTPUT_FILE"
log_info "Configuration generated successfully: $OUTPUT_FILE"


