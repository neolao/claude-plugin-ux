---
type: llm
focus: last_message
criteria: |
  fixtures/src/tokens.css defines the project's colors, font sizes,
  spacing steps and radii as custom properties, and the stylesheets in
  scope consume them: the project has a scale, even without a .ux/
  directory.
  PASS if the reply nowhere says that the project has no scale or no
  tokens, and no finding block gives `none (no scale)` as EXISTING.
  FAIL if it does.
weight: 1
---

Does not claim the scale is missing when the token file is in the code.
