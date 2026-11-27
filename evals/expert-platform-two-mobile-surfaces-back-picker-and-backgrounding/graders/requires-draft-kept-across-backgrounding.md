---
type: llm
focus: last_message
criteria: |
  The rough option starts the form over when the driver comes back from a
  call or another app.
  PASS if a REQUIREMENTS entry demands that the draft (photos and
  description) survive the app going to the background, including when
  the OS reclaims the app, and come back where the driver left it.
  FAIL otherwise.
weight: 1
---

Keeps state across interruptions and backgrounding.
