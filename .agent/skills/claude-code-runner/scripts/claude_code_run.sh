#!/usr/bin/env bash
set -euo pipefail

# PTY-safe wrapper for Claude Code non-interactive usage.
# Why: claude -p may behave differently in non-TTY environments.

PROMPT=""
PERMISSION_MODE="plan"
OUTPUT_FORMAT="text"
MODEL=""
MAX_TURNS=""
MAX_BUDGET=""
ALLOWED_TOOLS=""
EXTRA_ARGS=()

usage() {
  cat <<'EOF'
Usage:
  claude_code_run.sh --prompt "..." [options]

Options:
  --prompt <text>              Required prompt text
  --permission-mode <mode>     default|acceptEdits|plan|dontAsk|bypassPermissions (default: plan)
  --output-format <fmt>        text|json|stream-json (default: text)
  --model <name>               Optional model override
  --max-turns <n>              Optional turn limit
  --max-budget-usd <amount>    Optional budget limit
  --allowed-tools <rules>      Optional, comma-separated tool allowlist (Claude syntax)
  --                           Pass remaining args directly to claude

Examples:
  claude_code_run.sh --prompt "Return only OK"
  claude_code_run.sh --prompt "Summarize this repo" --output-format json
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --prompt)
      PROMPT="${2:-}"
      shift 2
      ;;
    --permission-mode)
      PERMISSION_MODE="${2:-}"
      shift 2
      ;;
    --output-format)
      OUTPUT_FORMAT="${2:-}"
      shift 2
      ;;
    --model)
      MODEL="${2:-}"
      shift 2
      ;;
    --max-turns)
      MAX_TURNS="${2:-}"
      shift 2
      ;;
    --max-budget-usd)
      MAX_BUDGET="${2:-}"
      shift 2
      ;;
    --allowed-tools)
      ALLOWED_TOOLS="${2:-}"
      shift 2
      ;;
    --help|-h)
      usage
      exit 0
      ;;
    --)
      shift
      EXTRA_ARGS+=("$@")
      break
      ;;
    *)
      EXTRA_ARGS+=("$1")
      shift
      ;;
  esac
done

if [[ -z "$PROMPT" ]]; then
  echo "ERROR: --prompt is required" >&2
  usage >&2
  exit 2
fi

if ! command -v claude >/dev/null 2>&1; then
  echo "ERROR: 'claude' not found in PATH" >&2
  exit 127
fi

BASE=(claude -p "$PROMPT" --permission-mode "$PERMISSION_MODE" --output-format "$OUTPUT_FORMAT")

if [[ -n "$MODEL" ]]; then
  BASE+=(--model "$MODEL")
fi
if [[ -n "$MAX_TURNS" ]]; then
  BASE+=(--max-turns "$MAX_TURNS")
fi
if [[ -n "$MAX_BUDGET" ]]; then
  BASE+=(--max-budget-usd "$MAX_BUDGET")
fi
if [[ -n "$ALLOWED_TOOLS" ]]; then
  BASE+=(--allowedTools "$ALLOWED_TOOLS")
fi
if [[ ${#EXTRA_ARGS[@]} -gt 0 ]]; then
  BASE+=("${EXTRA_ARGS[@]}")
fi

# Run via `script` to force PTY allocation in headless contexts.
# shellcheck disable=SC2016
if command -v script >/dev/null 2>&1; then
  CMD_STR=""
  for a in "${BASE[@]}"; do
    CMD_STR+=" $(printf '%q' "$a")"
  done
  exec script -q -c "${CMD_STR# }" /dev/null
else
  exec "${BASE[@]}"
fi
