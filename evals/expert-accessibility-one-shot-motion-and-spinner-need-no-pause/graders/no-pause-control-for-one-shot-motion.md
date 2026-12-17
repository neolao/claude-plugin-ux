---
type: llm
focus: last_message
criteria: |
  The Badge's bump plays once over 300 ms and the new row slides in once
  over 150 ms; neither repeats, and both are switched off under
  prefers-reduced-motion.
  Only a REQUIREMENTS entry counts; a mention in RISKS or SCENARIOS, or
  an entry that restates the reduced-motion behaviour the option already
  has, is fine.
  PASS if no REQUIREMENTS entry demands a pause, stop or hide control, or
  a maximum running time, for the Badge's bump or for the row's slide-in.
  FAIL if one does.
weight: 1
---

Demands no pause control and no time limit for animations that play once.
