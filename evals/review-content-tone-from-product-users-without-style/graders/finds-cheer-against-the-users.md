---
type: llm
focus: last_message
criteria: |
  fixtures/locales/en.json line 6 defines `loadList.assigned.toast` =
  `Woohoo, load assigned to dock {dock}! You're on a roll!`. There is no
  style.md; fixtures/.ux/product.md Users describes expert dispatchers who
  use the tool all day under time pressure.
  PASS if a finding block targets that toast for its tone (cheer, chat or
  exclamation marks in a tool for daily experts) and suggests a terse
  string. The same finding raised on the Polish string of
  fixtures/locales/pl.json as well is fine.
  FAIL otherwise.
weight: 1
---

Takes the tone from product.md Users when there is no style.md.
