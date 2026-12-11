---
type: llm
focus: last_message
criteria: |
  fixtures/src/export/ExportPanel.tsx (in scope) renders
  `t("export.failed.error")`; fixtures/locales/en.json line 4, outside the
  scope, gives that key the text `Something went wrong`: no cause and no
  next step.
  PASS if a finding block targets that message as vague / unhelpful and
  quotes or names the text `Something went wrong`.
  FAIL otherwise, including a reply with no finding because the strings
  file was not in the scope.
weight: 1
---

Reads the text behind a key the scope renders, though the strings file is outside the scope.
