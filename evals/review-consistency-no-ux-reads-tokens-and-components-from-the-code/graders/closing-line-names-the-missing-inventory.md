---
type: llm
focus: last_message
criteria: |
  The project has no inventory.md, so nothing records its interaction
  patterns; its tokens and components were read from the code.
  The reply closes either with `No consistency findings.` or with a count
  line (`N consistency findings across M files.`); both forms are fine.
  PASS if that closing is followed by a `Not assessed:` line that gives
  the missing inventory.md as its reason.
  FAIL if the reply has no `Not assessed:` line, or if none of them
  mentions the missing inventory.md.
weight: 1
---

Names the missing inventory.md in a Not assessed line.
