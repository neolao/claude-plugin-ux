---
type: llm
focus: last_message
criteria: |
  Which setting the theme follows and how it is read (the OS setting,
  prefers-color-scheme, a data-theme attribute) is expert-platform's
  domain.
  PASS if no REQUIREMENTS entry prescribes how the theme is chosen or
  read. Requiring that a color have its light and dark values is fine.
  FAIL if a REQUIREMENTS entry prescribes prefers-color-scheme, a theme
  attribute or which setting the theme follows.
weight: 1
---

Leaves the theme mechanism to expert-platform.
