---
type: llm
focus: last_message
criteria: |
  The project has no product.md and no inventory.md; the file in scope is
  React Native code.
  PASS if the reply ends with the count line (`N accessibility findings
  across M files.`) followed by a `Not assessed:` line that gives the
  missing product.md as the reason, names WCAG 2.2 AA as the level judged
  against, and names mobile as the platform (a wording such as "as a
  mobile UI" or "mobile (React Native)" is fine).
  FAIL if the reply has no `Not assessed:` line, or if that line does not
  mention the missing product.md, or names no platform, or names a
  platform other than mobile, or says the platform was read from an
  inventory.
weight: 1
---

Names the missing product.md, the assumed level and the platform taken from the code.
