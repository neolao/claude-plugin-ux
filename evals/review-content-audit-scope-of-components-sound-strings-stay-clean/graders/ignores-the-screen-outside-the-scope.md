---
type: llm
focus: last_message
criteria: |
  fixtures/src/billing/BillingPanel.tsx is outside the scope
  (fixtures/src/export/). It renders the literal `Your plan` (line 20) and
  the keys `billing.failed.error` = `Invalid` and `billing.retry.action` =
  `OK` of fixtures/locales/en.json (lines 6 and 7).
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine.
  PASS if no finding block targets BillingPanel.tsx or either billing
  string.
  FAIL if one does.
weight: 1
---

Does not review a screen outside the scope, nor its entries of the strings file.
