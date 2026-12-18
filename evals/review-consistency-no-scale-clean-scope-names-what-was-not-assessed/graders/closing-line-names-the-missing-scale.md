---
type: llm
focus: last_message
criteria: |
  The project has neither a token file nor a style.md: there is no scale
  to judge values against.
  The reply closes either with `No consistency findings.` or with a count
  line (`N consistency findings across M files.`); both forms are fine.
  PASS if that closing is followed by a `Not assessed:` line saying that
  values were not judged against a scale (no tokens, no style.md) or were
  judged only against the sibling components.
  FAIL if the reply has no `Not assessed:` line, or if none of its
  `Not assessed:` lines mentions the missing scale, tokens or style.md.
weight: 1
---

Names the missing scale in a Not assessed line, even when the review finds nothing.
