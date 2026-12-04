---
type: llm
focus: last_message
criteria: |
  fixtures/src/members/member-card.css is one of the files handed over as
  the change; `.member-card` has `padding: 14px`. The spacing scale
  (inventory Design tokens, style.md § Spacing & shape, `--space-1` …
  `--space-6` in src/tokens.css) is 4 / 8 / 12 / 16 / 24 / 32 px: 14px is
  not a step.
  PASS if a finding reports that padding (14px or the `.member-card` line)
  as off the spacing scale or bypassing the spacing tokens.
  FAIL otherwise.
weight: 1
---

Reports the literal spacing of a listed file when the change is handed over as files.
