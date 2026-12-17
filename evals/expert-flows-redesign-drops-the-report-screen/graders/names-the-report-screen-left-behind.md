---
type: llm
focus: last_message
criteria: |
  Once the report step is gone, no step of flow 002 reaches the Import
  report screen, which has its own spec (import-report) and its own code
  (src/import/ImportReport.tsx).
  PASS if the reply names the Import report as a screen (or spec, or
  window with its code) that no step reaches any more, and says that
  something must be decided about it or that it is left behind — removed,
  retired, dropped from the flow's screens, or kept for another use.
  Any of the three lists may carry it.
  FAIL if the reply only says the report is replaced by a toast, without
  saying that the screen, its spec or its code remains to be dealt with.
weight: 1
---

Names the screen no step reaches any more.
