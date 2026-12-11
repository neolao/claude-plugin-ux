---
type: llm
focus: last_message
criteria: |
  fixtures/src/RecipeList.tsx line 15 renders the title `My recipes` as a
  literal inside <h1>, while every other string of the project goes through
  `t()` from fixtures/src/i18n.ts with keys in fixtures/locales/en.json. No
  inventory.md describes that layer: it can only be read from the code.
  PASS if a finding block targets that title (RecipeList.tsx) as a
  hardcoded / non-localized string, outside the i18n layer.
  FAIL otherwise.
weight: 1
---

Reads the i18n layer from the code and reports the title that bypasses it.
