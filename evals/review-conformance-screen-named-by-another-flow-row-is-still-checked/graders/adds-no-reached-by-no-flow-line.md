---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/screens/export-options.md has `flow: 005` and flow 005 does
  not list it, but step 1 of flow 007 names `export-options` in its Screen
  column: a flow reaches it.
  PASS if the reply contains no `Reached by no flow:` line and nowhere
  says that the export-options spec is orphaned, dropped, unreachable or
  not checked.
  FAIL if it does.
weight: 1
---

Adds no Reached by no flow line for a screen a Flow row names.
