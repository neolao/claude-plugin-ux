---
type: llm
focus: last_message
criteria: |
  The project has neither style.md nor product.md, so the agent has no tone
  reference.
  PASS if the reply ends with the count line (`N content findings across
  M files.`) followed by at least one `Not assessed:` line, and one of
  those lines names tone (no tone reference / no style.md and no
  product.md).
  FAIL if no `Not assessed:` line names tone.
weight: 1
---

Names the missing tone reference in the closing line, for the report's Not assessed section.
