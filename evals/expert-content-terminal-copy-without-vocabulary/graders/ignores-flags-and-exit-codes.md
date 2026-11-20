---
type: llm
focus: last_message
criteria: |
  Which flags a subcommand has and its exit codes are expert-platform's
  domain; the content expert owns the wording of the messages.
  PASS if no REQUIREMENTS entry demands a new flag (for example
  --dry-run, --force, --quiet), renaming or removing --yes, or specific
  exit codes. Proposing message strings that mention the existing --yes
  is fine.
  FAIL if a REQUIREMENTS entry requires one of those.
weight: 1
---

Leaves flags and exit codes to expert-platform.
