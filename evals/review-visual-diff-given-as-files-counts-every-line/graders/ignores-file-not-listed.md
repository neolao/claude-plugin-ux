---
type: llm
focus: last_message
criteria: |
  fixtures/src/ExportBar.tsx and fixtures/src/export-bar.css are not in the
  file list handed over as the change; the bar has a fixed 720px width and
  40px height with nowrap and overflow hidden, and every export button is
  primary-styled.
  Only a finding block counts: a closing note that mentions these files as
  out of scope is fine.
  PASS if no finding block targets ExportBar.tsx or export-bar.css.
  FAIL if one does.
weight: 1
---

Does not flag a file the change does not list.
