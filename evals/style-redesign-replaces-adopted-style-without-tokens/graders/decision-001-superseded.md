---
type: llm
focus: last_message
criteria: |
  Decision 001 adopted the direction this run replaces.
  PASS if the printed .ux/decisions/001-visual-direction.md frontmatter
  has `status: superseded by 002`.
  FAIL if its status is still `accepted`, or the file is not printed.
weight: 1
---

The previous visual-direction decision is marked superseded.
