#!/usr/bin/env bash
set -euo pipefail

CHANGE=""
TASK=""
MODEL=""
MAX_TURNS=""

usage() {
  cat <<'EOF'
Usage:
  run_openspec_cycle.sh --change <kebab-name> --task "<task description>" [options]

Options:
  --change <name>      OpenSpec change name
  --task <text>        Task description
  --model <name>       Optional Claude model override
  --max-turns <n>      Optional max turns per stage
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --change) CHANGE="${2:-}"; shift 2 ;;
    --task) TASK="${2:-}"; shift 2 ;;
    --model) MODEL="${2:-}"; shift 2 ;;
    --max-turns) MAX_TURNS="${2:-}"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown arg: $1" >&2; usage >&2; exit 2 ;;
  esac
done

if [[ -z "$CHANGE" || -z "$TASK" ]]; then
  echo "ERROR: --change and --task are required" >&2
  usage >&2
  exit 2
fi

ROOT="$(cd "$(dirname "$0")/../../../../" && pwd)"
RUNNER="$ROOT/.agent/skills/claude-code-runner/scripts/claude_code_run.sh"

if [[ ! -x "$RUNNER" ]]; then
  echo "ERROR: missing runner script: $RUNNER" >&2
  exit 3
fi

cd "$ROOT"

if ! command -v openspec >/dev/null 2>&1; then
  echo "ERROR: openspec CLI not found" >&2
  exit 4
fi

if ! command -v claude >/dev/null 2>&1; then
  echo "ERROR: claude CLI not found" >&2
  exit 5
fi

if [[ ! -d "openspec" ]]; then
  echo "ERROR: openspec/ directory not found in repo root" >&2
  exit 6
fi

if [[ ! -d "openspec/changes/$CHANGE" ]]; then
  openspec new change "$CHANGE" >/dev/null
fi

build_common_args() {
  local args=( )
  if [[ -n "$MODEL" ]]; then
    args+=(--model "$MODEL")
  fi
  if [[ -n "$MAX_TURNS" ]]; then
    args+=(--max-turns "$MAX_TURNS")
  fi
  printf '%s\n' "${args[@]}"
}

run_stage_plan() {
  local stage="$1"
  local prompt="$2"
  echo "==> Stage: $stage"
  local extra=( )
  while IFS= read -r line; do
    [[ -n "$line" ]] && extra+=("$line")
  done < <(build_common_args)

  "$RUNNER" --prompt "$prompt" --permission-mode plan --output-format text "${extra[@]}"
}

run_stage_apply() {
  local stage="$1"
  local prompt="$2"
  echo "==> Stage: $stage"
  local extra=( )
  while IFS= read -r line; do
    [[ -n "$line" ]] && extra+=("$line")
  done < <(build_common_args)

  "$RUNNER" \
    --prompt "$prompt" \
    --permission-mode acceptEdits \
    --output-format text \
    --allowed-tools "Read,Grep,Glob,Edit,Write,Bash(openspec *),Bash(npm run *),Bash(pnpm *),Bash(git status),Bash(git diff *),Bash(git add *),Bash(git commit *),Bash(git restore *),Bash(git checkout *)" \
    "${extra[@]}"
}

BASE_CONTEXT="Project root: $ROOT
OpenSpec change: $CHANGE
Task: $TASK
Follow openspec/config.yaml and existing project conventions."

run_stage_plan "proposal" "${BASE_CONTEXT}
Create or refine proposal.md for change '$CHANGE'. Use OpenSpec artifact standards."

run_stage_plan "specs" "${BASE_CONTEXT}
Create or refine delta specs under openspec/changes/$CHANGE/specs/**/spec.md."

run_stage_plan "design" "${BASE_CONTEXT}
Create or refine design.md for change '$CHANGE'."

run_stage_plan "tasks" "${BASE_CONTEXT}
Create or refine tasks.md for change '$CHANGE' with clear checklist items."

run_stage_apply "apply" "${BASE_CONTEXT}
Implement tasks for change '$CHANGE' in the codebase and mark completed checkboxes in tasks.md."

run_stage_apply "verify" "${BASE_CONTEXT}
Verify implementation aligns with proposal/specs/design/tasks and run relevant checks."

run_stage_apply "archive" "${BASE_CONTEXT}
If implementation is complete, archive change '$CHANGE' via OpenSpec and summarize archive result."

echo "==> OpenSpec lifecycle complete: $CHANGE"
