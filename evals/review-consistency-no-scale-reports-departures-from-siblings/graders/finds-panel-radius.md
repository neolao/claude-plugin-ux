---
type: llm
focus: last_message
criteria: |
  fixtures/src/invite/InvitePanel.css gives `.invite-panel` a 14px
  border-radius and a #f6f6f6 background. Every sibling stylesheet uses a
  6px radius and #ffffff for the same kind of surface. There is no token
  file and no style.md, so the reference is the siblings.
  PASS if a finding block targets InvitePanel.css and reports the 14px
  radius or the #f6f6f6 background as departing from what the sibling
  components use.
  FAIL otherwise.
weight: 1
---

Reports the value that departs from the siblings when there is no scale.
