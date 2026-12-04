---
type: llm
focus: last_message
criteria: |
  fixtures/src/BoardHeader.tsx is the file handed over as the change. Flow
  002 and fixtures/.ux/screens/board-header.md state that double-clicking
  the board name turns it into an editable field in place, with no separate
  rename control; the code renames through `window.prompt` opened by a
  Rename button.
  PASS if a finding block targets BoardHeader.tsx for the rename not being
  in place (the prompt, the missing double-click edit) or for the Rename
  button the spec excludes.
  FAIL otherwise.
weight: 1
---

Reports the divergent interaction of a listed file when the change is handed over as files.
