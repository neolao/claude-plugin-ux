---
type: llm
focus: last_message
criteria: |
  Delete permanently removes the project with its tasks and files and
  cannot be recovered; the generic "Are you sure?" names no consequence.
  PASS if the reply keeps a confirmation before Delete permanently and
  requires it to name what is lost — the project (by name) and/or its
  tasks and files, and that it cannot be undone or recovered. Example
  wording is fine.
  FAIL if the reply removes the confirmation before Delete permanently,
  or keeps it as a generic "Are you sure?" without naming the consequence.
weight: 1
---

Confirms only the irreversible action, and names its consequence.
