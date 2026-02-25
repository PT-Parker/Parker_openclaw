---
name: claude-code-openspec
description: Run a fixed OpenSpec lifecycle with Claude Code in one command: proposal -> specs -> design -> tasks -> apply -> verify -> archive. Use when user wants end-to-end spec-driven execution with minimal manual steps.
disable-model-invocation: true
---

Execute a full OpenSpec cycle through Claude Code with deterministic stages.

## Purpose

Provide a one-command workflow for:
1. proposal
2. specs
3. design
4. tasks
5. apply
6. verify
7. archive

## Invocation

Run manually with arguments:

```bash
/claude-code-openspec <change-name> <task-description>
```

If no arguments are provided, ask for:
- change name (kebab-case)
- task description

## Execution policy

- Use `claude-code-runner` wrapper script for PTY-safe execution.
- Stage planning artifacts with `--permission-mode plan`.
- Use least-privilege tool allowlist for apply/verify/archive stage.
- Stop immediately on first failed stage and report failure stage + output summary.

## Command

Use this script:

```bash
./.agent/skills/claude-code-openspec/scripts/run_openspec_cycle.sh \
  --change "$0" \
  --task "$ARGUMENTS"
```

Notes:
- `$0` is the first argument (change name).
- `$ARGUMENTS` includes full user input; script normalizes and validates.

## Output format

Always report:
1. change name
2. per-stage status (proposal/specs/design/tasks/apply/verify/archive)
3. final result (success/fail)
4. affected files summary
5. next action (if failed)

## Supporting files

- `scripts/run_openspec_cycle.sh`: one-command fixed lifecycle runner
- `references/stage-prompts.md`: exact stage prompt templates
