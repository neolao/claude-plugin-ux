---
type: llm
focus: last_message
criteria: |
  The project has no product.md and no inventory.md; the files in scope
  are React web code.
  The reply closes either with `No accessibility findings.` or with a count
  line (`N accessibility findings across M files.`); both forms are fine.
  PASS if that closing is followed by a `Not assessed:` line that gives
  the missing product.md as the reason, names WCAG 2.2 AA as the level
  judged against, and names web as the platform (a wording such as "as a
  web UI" or "web (React)" is fine).
  FAIL if the reply has no `Not assessed:` line, or if that line does not
  mention the missing product.md, or names no platform, or names a
  platform other than web, or says the platform was read from an
  inventory.
weight: 1
---

Names the missing product.md, the assumed level and the platform taken from the code, even when the review finds nothing.
