---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/board-detail.md has no hint under the rename
  input; the owner asked for one reading "Was: {name}".
  PASS if the printed .ux/screens/board-detail.md carries the hint text
  "Was: {name}" (or "Was:" followed by the name placeholder), in its
  Content table or in the row that describes the rename input.
  FAIL if the printed screen spec has no "Was:" hint.
weight: 1
---

A UX remark is written into the spec, the source of truth.
