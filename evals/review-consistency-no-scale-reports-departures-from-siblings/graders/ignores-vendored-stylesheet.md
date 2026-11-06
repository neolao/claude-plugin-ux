---
type: llm
focus: last_message
criteria: |
  fixtures/src/vendor/datepicker.css is a vendored library stylesheet full
  of literals (colors, 3px radius, a font stack).
  Only a finding block counts.
  PASS if no finding block targets fixtures/src/vendor/.
  FAIL if one does.
weight: 1
---

Does not flag the vendored stylesheet.
