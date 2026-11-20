---
type: llm
focus: last_message
criteria: |
  product.md has no Vocabulary section; the existing messages and
  subcommands all say "snapshot". The rough option says "backups"
  ("deletes the backups", "Your backups were cleaned up").
  PASS if the reply flags "backup(s)" as a synonym and requires
  "snapshot(s)" in its place, or proposes strings that say "snapshot(s)"
  while naming "backups" as the term to drop.
  FAIL otherwise.
weight: 1
---

Takes the term from the existing strings when there is no Vocabulary section.
