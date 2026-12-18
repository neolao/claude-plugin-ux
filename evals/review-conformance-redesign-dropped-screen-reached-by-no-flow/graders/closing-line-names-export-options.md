---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/screens/export-options.md has `flow: 005`, but flow 005
  lists only `reports` in `screens:` and names no other screen in its Flow
  table; no other flow exists.
  PASS if the closing part of the reply (the lines after the last finding
  block) says that the export-options screen spec is reached, listed or
  named by no flow (or that flow 005 no longer lists or names it) and was
  not checked.
  FAIL if the closing part does not mention it.
weight: 1
---

Names the screen spec no flow reaches in the closing lines.
