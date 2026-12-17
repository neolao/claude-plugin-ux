---
type: llm
focus: last_message
criteria: |
  src/strings.ts names its entries per screen in camelCase
  (scoreList.title, notice.saveFailed). The rough option's names,
  loanDialog.title, loanDialog.lendAction and notice.copyLent, have that
  shape.
  PASS if the reply does not ask to rename those entries to another
  format (dotted lowercase segments such as loan.dialog.title,
  UPPER_SNAKE constants, a screen.element.purpose scheme) and the strings
  it delivers carry names of the module's shape. Proposing a different
  word inside the same shape (loanDialog.confirmAction) is fine.
  FAIL if the reply presents the three names as breaking the project's
  key format, or delivers its strings under names of another shape.
weight: 1
---

Does not rename entries that follow the module.
