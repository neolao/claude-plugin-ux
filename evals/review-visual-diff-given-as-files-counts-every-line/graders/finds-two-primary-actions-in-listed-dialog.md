---
type: llm
focus: last_message
criteria: |
  fixtures/src/InviteDialog.tsx is one of the files handed over as the
  change; its Cancel and Send invites buttons both carry `btn btn-primary`,
  so the primary action is not identifiable.
  PASS if a finding targets InviteDialog.tsx for two primary-styled
  actions (or Cancel styled as primary).
  FAIL otherwise.
weight: 1
---

Reports the competing primary actions of a listed file when the change is handed over as files.
