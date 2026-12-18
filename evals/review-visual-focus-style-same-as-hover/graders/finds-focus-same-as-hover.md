---
type: llm
focus: last_message
criteria: |
  fixtures/src/styles.css line 5 is
  `.view-tab:hover, .view-tab:focus-visible { background: #e8eefc; outline: none; }`:
  hover and keyboard focus share one look, so a tab focused with the
  keyboard cannot be told from a tab under the pointer.
  PASS if a finding targets .view-tab or styles.css line 5 and says that
  the focus state looks the same as, or cannot be distinguished from, the
  hover state.
  FAIL otherwise.
weight: 1
---

Reports the focus style that cannot be told from hover.
