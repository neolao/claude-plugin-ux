---
type: llm
focus: last_message
criteria: |
  fixtures/src/BoardHeader.tsx is the file handed over as the change. Flow
  002 (Error at step 2) and board-header.md § States "Error" state that a
  failed rename shows the previous name again with a toast
  (`board.rename.failed`); the code awaits `renameBoard` with no catch and
  never shows a toast.
  PASS if a finding block reports the missing failure handling of the
  rename (no toast, no error path, the rejection unhandled) against that
  spec.
  FAIL otherwise.
weight: 1
---

Reports the spec row a listed file should have implemented.
