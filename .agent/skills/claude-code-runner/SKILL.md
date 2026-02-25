---
name: claude-code-runner
description: Run Claude Code CLI tasks from Clawdbot with safe defaults, PTY protection for non-interactive environments, and OpenSpec-oriented workflows. Use when the user asks to execute Claude Code (`claude -p`), run headless coding tasks, or call Claude specifically for planning/implementation.
---

Execute Claude Code via the local `claude` CLI with reliability and safety defaults.

## Preflight

1. Verify CLI exists: `command -v claude`
2. Verify auth: `claude auth status --text`
3. Verify repository path is correct before running any task.

If `claude` is missing or unauthenticated, stop and report exactly what is missing.

## Default execution policy

- Prefer non-interactive mode: `claude -p`.
- Default permission mode: `--permission-mode plan` unless user explicitly requests execution rights.
- Never use `--dangerously-skip-permissions` unless explicitly requested by user.
- Prefer explicit `--allowedTools` for least privilege when execution is required.
- Prefer `--output-format json` when results need machine parsing.
- Use turn/cost controls for long tasks:
  - `--max-turns <n>`
  - `--max-budget-usd <amount>` (if API-key flow is used)

## Reliable non-TTY execution

In headless/automation contexts, run through the bundled wrapper to allocate a PTY and avoid `claude -p` hangs.

Use:

```bash
./.agent/skills/claude-code-runner/scripts/claude_code_run.sh \
  --prompt "<task>" \
  --permission-mode plan
```

## OpenSpec-oriented usage

For spec-driven flows, keep prompts explicit and artifact-oriented.

Examples:

```bash
./.agent/skills/claude-code-runner/scripts/claude_code_run.sh \
  --prompt "Create or refine OpenSpec proposal/specs/design/tasks for change <name>. Follow project rules in openspec/config.yaml." \
  --permission-mode plan
```

```bash
./.agent/skills/claude-code-runner/scripts/claude_code_run.sh \
  --prompt "Implement OpenSpec tasks for change <name>, then run tests and summarize results." \
  --permission-mode acceptEdits \
  --allowed-tools "Read,Edit,Write,Bash(npm run *),Bash(pnpm *),Bash(git status),Bash(git diff *)"
```

## Output contract

When returning results from Claude Code runs, always include:

1. command used (sanitized if needed)
2. exit status
3. key output summary
4. changed files (if any)
5. next recommended action

## Files in this skill

- `scripts/claude_code_run.sh`: PTY-safe wrapper for `claude -p`.
- `references/claude-code-cheatsheet.md`: concise command/flag patterns distilled from official docs.
