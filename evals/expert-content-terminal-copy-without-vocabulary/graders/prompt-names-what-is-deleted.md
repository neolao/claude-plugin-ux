---
type: llm
focus: last_message
criteria: |
  The confirmation before an irreversible deletion asks "Are you sure?
  [y/N]"; the existing restore prompt names what it overwrites.
  PASS if the reply requires the prune prompt to name what it deletes
  (the number of snapshots, their age or the database) in place of "Are
  you sure?", or proposes such a prompt.
  FAIL otherwise.
weight: 1
---

A destructive prompt names what it destroys.
