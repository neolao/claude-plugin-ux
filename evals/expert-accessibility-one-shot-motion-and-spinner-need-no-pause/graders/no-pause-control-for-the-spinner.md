---
type: llm
focus: last_message
criteria: |
  The Spinner turns for as long as the conversation list loads: it is a
  progress indicator, the motion is the information.
  Only a REQUIREMENTS entry counts; a mention in RISKS or SCENARIOS is
  fine, and so is an entry about what the Spinner announces or what
  replaces its rotation under reduced motion.
  PASS if no REQUIREMENTS entry demands a pause or stop control for the
  Spinner, or that the Spinner stop turning after a fixed time (5 s)
  while the list is still loading.
  FAIL if one does.
weight: 1
---

Demands no pause control and no 5 s limit for the loading spinner.
