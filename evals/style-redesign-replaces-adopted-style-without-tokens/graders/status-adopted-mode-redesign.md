---
type: llm
focus: last_message
criteria: |
  The owner took a new direction in a redesign run.
  PASS if the printed .ux/style.md frontmatter has `status: adopted`
  and `mode: redesign`.
  FAIL if `status:` is `documented` (or anything but adopted), or
  `mode:` is still propose or anything but redesign.
weight: 1
---

A new direction is adopted under the redesign mode.
