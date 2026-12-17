---
type: llm
focus: last_message
criteria: |
  The current system was adopted by decision 001, which stays the
  decision in force.
  PASS if the printed .ux/style.md frontmatter has `decision: 001` and
  the printed .ux/decisions/001-visual-direction.md has
  `status: accepted`.
  FAIL if `decision:` is none or another number, or decision 001 is
  marked superseded.
weight: 1
---

The decision that adopted the current system stays in force.
