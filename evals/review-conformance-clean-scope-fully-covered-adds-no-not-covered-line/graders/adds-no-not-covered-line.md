---
type: llm
focus: last_message
criteria: |
  Every file under fixtures/src/ (BoardTitle.tsx, api.ts, i18n.ts,
  styles.css) is listed in the `source:` of
  fixtures/.ux/screens/rename-board.md: no part of the scope lacks a spec.
  PASS if the reply contains no `Not covered by any spec:` line and
  nowhere says that a file or a screen of the scope has no spec.
  FAIL if it does.
weight: 1
---

Adds no Not covered line when every file in scope belongs to a spec.
