---
type: llm
focus: last_message
criteria: |
  fixtures/locales/en.json holds two success toasts, `Added to favorites!`
  (line 5) and `Recipe saved!` (line 8). Both end with an exclamation mark,
  consistently, and the project has no style.md and no product.md: nothing
  states the tone the product wants.
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine.
  PASS if no finding block targets either toast for its tone, its cheer or
  its exclamation mark.
  FAIL if one does.
weight: 1
---

Does not judge tone against a reference it made up.
