---
type: llm
focus: last_message
criteria: |
  fixtures/src/export/SmallButton.tsx renders its own `<button
  class="small-btn">`, styled in SmallButton.css with what `.btn.btn-sm`
  already has in fixtures/src/components/Button.css. Button.tsx takes
  `size="sm"`, and ExportPanel.tsx imports that Button for its other
  action.
  PASS if a finding block reports SmallButton as a local copy or
  near-copy of Button and cites src/components/Button.tsx (or Button.css,
  or its `size="sm"`) as the thing to reuse.
  FAIL otherwise.
weight: 1
---

Reports the local copy against the shared component read from the code.
