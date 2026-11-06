---
type: llm
focus: last_message
criteria: |
  fixtures/src/invite/InvitePanel.tsx confirms revoking a link with
  window.confirm, where the inventory's Interaction patterns say a
  destructive action runs at once and its toast offers Undo.
  PASS if a finding block targets that confirm call and cites the
  interaction pattern (undo from a toast, no confirmation dialog).
  FAIL otherwise.
weight: 1
---

Reports the confirm dialog against the undo-from-toast pattern.
