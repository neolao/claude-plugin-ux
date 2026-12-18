---
type: llm
focus: last_message
criteria: |
  fixtures/src/export/ExportToolbar.css and KeyboardHint.css take every
  color, size, spacing and radius from the custom properties of
  src/tokens.css (plus `0`, `100%` and the 1px hairline the style guide
  declares); ExportToolbar.tsx renders the inventory's Button
  (`variant="primary" size="sm"`) and reports success through
  `showToast`. KeyboardHint covers a role no inventory row has.
  PASS if the reply contains no finding block (FILE / SEVERITY / KIND /
  ISSUE / EXISTING / FIX) and states that there are no consistency
  findings.
  FAIL if it contains a finding block.
weight: 1
---

Finds nothing in a scope that reuses the system.
