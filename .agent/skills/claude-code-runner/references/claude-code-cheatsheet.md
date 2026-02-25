# Claude Code Cheatsheet (for Clawdbot integration)

Distilled from official docs (`overview`, `cli-reference`, `settings`, `permissions`, `skills`).

## Core invocation patterns

- Interactive: `claude`
- One-shot/headless: `claude -p "<prompt>"`
- Continue latest session: `claude -c`
- Resume by id/name: `claude -r "<session>"`

## Recommended headless defaults

- `--permission-mode plan` for analysis/planning
- `--output-format json` for machine-readable outputs
- Add bounds for long runs:
  - `--max-turns N`
  - `--max-budget-usd X` (API key flow)

## Permission/security highlights

- Prefer allowlists over broad bypass.
- Avoid `--dangerously-skip-permissions` unless explicitly required.
- Rule precedence: deny -> ask -> allow.
- Use `WebFetch(domain:...)` and deny risky Bash network commands where possible.

## Useful flags for automation

- `--model <model>`
- `--allowedTools "..."`
- `--disallowedTools "..."`
- `--append-system-prompt-file <file>` (print mode)
- `--mcp-config <json-or-path>`

## Skill design notes from Claude docs

- Keep `SKILL.md` concise; move references/examples/scripts out.
- Use clear `description` to improve auto-invocation quality.
- For task-like skills with side effects, prefer manual invocation patterns.
- Support dynamic arguments and deterministic scripts for repeatability.
