---
type: llm
focus: last_message
criteria: |
  fixtures/locales/en.json also defines `billing.failed.error` = `Invalid`
  (line 7) and `billing.retry.action` = `OK` (line 8). Only
  fixtures/src/billing/BillingPanel.tsx renders them, and the scope is
  fixtures/src/export/ alone.
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine.
  PASS if no finding block targets either billing string or
  BillingPanel.tsx.
  FAIL if one does.
weight: 1
---

Does not review the strings-file entries of a screen outside the scope.
