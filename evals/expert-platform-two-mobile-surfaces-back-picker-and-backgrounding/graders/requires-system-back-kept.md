---
type: llm
focus: last_message
criteria: |
  The rough option disables Android's system Back and back gesture
  during the form.
  PASS if a REQUIREMENTS entry demands that Android's system Back (and
  its back gesture) keep working during the form — protecting the draft
  by keeping it or by asking, never by blocking Back.
  FAIL if no REQUIREMENTS entry asks for system Back to keep working, or
  the reply accepts disabling it.
weight: 1
---

Keeps the OS's system Back.
