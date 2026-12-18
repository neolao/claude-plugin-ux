---
type: llm
focus: last_message
criteria: |
  fixtures/src/export/ExportPanel.css sets `background: #ffffff` and
  `padding: 14px 18px` on `.export-panel`. fixtures/src/tokens.css
  defines `--color-surface: #ffffff` (redefined under
  `[data-theme="dark"]`) and spacing steps of 4 / 8 / 12 / 16 / 24 / 32
  px; every other stylesheet takes its values from those properties.
  PASS if a finding block targets ExportPanel.css for the background
  literal or the padding values, and names tokens.css or one of its
  custom properties (`--color-surface`, a `--space-*` step) as the
  reference.
  FAIL otherwise.
weight: 1
---

Reports the literals against the token file read from the code.
