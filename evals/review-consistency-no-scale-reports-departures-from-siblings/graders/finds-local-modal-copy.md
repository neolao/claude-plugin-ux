---
type: llm
focus: last_message
criteria: |
  fixtures/src/invite/Modal.tsx and Modal.css re-implement the inventory's
  Dialog (src/components/Dialog.tsx, role: every modal) locally, and
  InvitePanel.tsx renders both.
  PASS if a finding block targets Modal.tsx or Modal.css as a local copy of
  Dialog and cites the inventory's Dialog row or src/components/Dialog.tsx.
  FAIL otherwise.
weight: 1
---

Reports the local copy of the inventory's Dialog.
