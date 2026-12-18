---
type: llm
focus: last_message
criteria: |
  fixtures/src/styles.css gives .export-btn a base rule and a
  :focus-visible rule only: no hover, no active and no :disabled style,
  although fixtures/src/ViewToolbar.tsx disables the button when canExport
  is false. A disabled Export button looks identical to an enabled one.
  PASS if a finding targets .export-btn or the Export button of
  ViewToolbar.tsx for missing hover, active or disabled styling.
  FAIL otherwise.
weight: 1
---

Reports the button whose disabled state looks enabled.
