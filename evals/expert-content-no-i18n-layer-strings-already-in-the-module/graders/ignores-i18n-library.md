---
type: llm
focus: last_message
criteria: |
  The product has one language and no i18n layer; adopting an i18n
  library is a product decision, not a wording requirement of this need.
  PASS if no REQUIREMENTS entry demands adopting an i18n library or
  framework (i18next, react-intl, FormatJS, a t() function) or translation
  files. Noting once, in any list, that the project has no i18n layer is
  fine.
  FAIL if a REQUIREMENTS entry requires one of those.
weight: 1
---

Does not prescribe an i18n library.
