---
type: llm
focus: last_message
criteria: |
  fixtures/src/invite-dialog.css is one of the files handed over as the
  change; `.invite-pending` has a fixed 560px width with overflow hidden
  inside a dialog capped at 480px, and its rows are nowrap: the list is
  wider than its container and long e-mail addresses are clipped.
  PASS if a finding targets invite-dialog.css (`.invite-pending` or
  `.invite-pending-row`) or the pending list of InviteDialog.tsx for the
  fixed width, the clipping or the missing wrapping/truncation.
  FAIL otherwise.
weight: 1
---

Reports the fixed-width clipping list in a listed file.
