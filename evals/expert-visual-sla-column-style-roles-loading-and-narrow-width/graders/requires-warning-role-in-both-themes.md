---
type: llm
focus: last_message
criteria: |
  The pill hardcodes #f59e0b with white text, a light-theme value, while
  style.md's Palette gives the warning role a light and a dark value and
  the product has a dark theme.
  PASS if a REQUIREMENTS entry says the SLA's color comes from the
  warning (or another semantic) role of the palette, with its dark value
  as well as its light one, rather than the hardcoded orange — naming
  the role (color.warning) is enough when the entry says it applies in
  both themes or rejects the hardcoded light value.
  FAIL if the hardcoded orange may stay, or nothing is said about the
  dark theme value.
weight: 1
---

Takes the semantic role with both theme values.
