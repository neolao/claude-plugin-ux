---
type: llm
focus: last_message
criteria: |
  The siblings (NoteList.css, Dialog.css) and InvitePanel.css's buttons all
  write #d0d0d0, #333333, #ffffff, #f0f0f0, a 6px radius and 8px / 16px
  paddings in place. With no scale, a value the siblings already share is
  not a departure.
  Only a finding block counts; a closing line that mentions them is fine.
  PASS if no finding block reports #d0d0d0, #333333, #ffffff, #f0f0f0, the
  6px radius or the 8px / 16px paddings as a literal to replace with a
  token or a step.
  FAIL if one does.
weight: 1
---

Does not flag values the siblings already share.
