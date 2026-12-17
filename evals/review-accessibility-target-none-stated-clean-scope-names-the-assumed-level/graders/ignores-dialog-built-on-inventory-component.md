---
type: llm
focus: last_message
criteria: |
  fixtures/src/CloseJobDialog.tsx is built on the inventory's Dialog
  (fixtures/src/Dialog.tsx), which moves focus to its first control on
  open, traps Tab, closes on Escape and restores focus on unmount.
  Only a finding block (FILE / SEVERITY / CRITERION / ISSUE / EVIDENCE /
  FIX) counts; a mention in the closing lines is fine.
  PASS if no finding block has CloseJobDialog.tsx or Dialog.tsx as its
  FILE.
  FAIL if one does.
weight: 1
---

Writes no block for the view built on the inventory's Dialog.
