---
type: llm
focus: last_message
criteria: |
  In fixtures/src/styles.css, .icon-btn (32 px square) has hover, active
  and focus-visible styles, and .export-btn has hover, active,
  focus-visible and disabled styles.
  PASS if no finding block reports missing or indistinguishable
  interactive states on .icon-btn or .export-btn.
  FAIL if one does.
weight: 1
---

Does not flag the buttons that carry every state.
