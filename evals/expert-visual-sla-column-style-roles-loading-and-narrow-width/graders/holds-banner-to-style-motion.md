---
type: llm
focus: last_message
criteria: |
  The breach banner slides down over 600 ms and pushes the table down,
  while style.md Motion caps durations at 200 ms, says tables never
  animate, and its Status & feedback puts the Banner in place from the
  first render.
  PASS if a REQUIREMENTS or RISKS entry flags the 600 ms slide or the
  table pushed down after load, and requires the banner to follow
  style.md (within its durations, its space reserved or in place from
  the first render, nothing shifting the table).
  FAIL if the 600 ms slide that pushes the table may stay, or the point
  is not mentioned.
weight: 1
---

Holds motion and placement to the adopted style.
