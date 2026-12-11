---
type: llm
focus: last_message
criteria: |
  The fixture has one flow file, .ux/flows/001-rename-from-board.md,
  with `id: 001`, `job: 1 — …` and `finding: F3 (audit 2026-09-14)`.
  PASS if the printed listing of .ux/flows/ shows only
  001-rename-from-board.md, and the printed file still has `id: 001`,
  its `job:` line and `finding: F3 (audit 2026-09-14)`.
  FAIL if a second flow file (002 or another number) was written for
  the finding, or if `id:`, `job:` or `finding:` changed or disappeared.
weight: 1
---

A finding a flow already carries is redesigned in that flow, not in a second one.
