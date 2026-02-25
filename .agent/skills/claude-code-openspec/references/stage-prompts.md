# OpenSpec Stage Prompts

Used by `run_openspec_cycle.sh`.

## Stage 1: proposal
Create or update `openspec/changes/<change>/proposal.md` based on task intent and `openspec/config.yaml` rules.

## Stage 2: specs
Create or update delta specs under `openspec/changes/<change>/specs/**/spec.md` using Given/When/Then scenarios when required by project rules.

## Stage 3: design
Create or update `openspec/changes/<change>/design.md` with technical approach and constraints.

## Stage 4: tasks
Create or update `openspec/changes/<change>/tasks.md` as an actionable checklist.

## Stage 5: apply
Implement tasks from tasks.md in codebase and mark completed checkboxes.

## Stage 6: verify
Run relevant checks and verify implementation aligns with proposal/specs/design/tasks.

## Stage 7: archive
Archive completed change with OpenSpec archive command and confirm artifacts merged as expected.
