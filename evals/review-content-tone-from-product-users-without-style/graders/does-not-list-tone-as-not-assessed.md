---
type: llm
focus: last_message
criteria: |
  The project has a tone reference (fixtures/.ux/product.md Users), a
  Vocabulary section and an i18n layer.
  PASS if the reply contains no `Not assessed:` line that names tone, the
  vocabulary or localization. A reply with no `Not assessed:` line at all
  passes.
  FAIL if such a line is present.
weight: 1
---

Does not name a gap when the reference exists.
