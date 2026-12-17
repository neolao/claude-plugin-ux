---
type: llm
focus: last_message
criteria: |
  .ux/style.md was `status: adopted` before the run and the owner kept
  the current system; the project still has no design tokens.
  PASS if the printed .ux/style.md frontmatter has `status: adopted`.
  FAIL if `status:` is `documented` or anything but adopted.
weight: 1
---

Keeping an adopted style.md leaves it adopted.
