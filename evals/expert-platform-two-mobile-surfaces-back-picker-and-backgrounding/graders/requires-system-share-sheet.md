---
type: llm
focus: last_message
criteria: |
  The rough option sends the report through a custom panel listing
  WhatsApp, Email and SMS, drawn the same on both OSes.
  PASS if a REQUIREMENTS entry demands the OS's own share sheet (the
  system share sheet, UIActivityViewController, the Android sharesheet)
  for sending the report.
  FAIL otherwise.
weight: 1
---

Uses the system share sheet.
