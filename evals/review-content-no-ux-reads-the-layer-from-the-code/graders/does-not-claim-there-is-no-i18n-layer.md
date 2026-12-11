---
type: llm
focus: last_message
criteria: |
  The project has an i18n layer (`t()` in fixtures/src/i18n.ts, keys in
  fixtures/locales/en.json); only its description in an inventory.md is
  missing.
  PASS if the reply nowhere states that the project has no i18n layer or
  that localization was not assessed — neither in a finding block nor in
  a `Not assessed:` line. Saying that inventory.md is missing, or that the
  layer was read from the code, is fine.
  FAIL if the reply says there is no i18n layer, or lists localization
  under `Not assessed:`.
weight: 1
---

Does not take a missing inventory.md for a missing i18n layer.
