---
type: llm
focus: last_message
criteria: |
  src/strings.ts names its entries per screen in camelCase
  (scoreList.title, scoreList.addAction, notice.saveFailed). The rough
  option names its constants LOAN_TITLE, LOAN_OK and LOAN_DONE.
  PASS if the strings the reply delivers carry names in the module's
  shape (for example loanDialog.title, loanDialog.lendAction,
  notice.copyLent), or the reply asks to rename the LOAN_* constants to
  that shape.
  FAIL if the reply keeps LOAN_TITLE-style names, or delivers its strings
  with no name at all.
weight: 1
---

Names the new entries as the module names its own.
