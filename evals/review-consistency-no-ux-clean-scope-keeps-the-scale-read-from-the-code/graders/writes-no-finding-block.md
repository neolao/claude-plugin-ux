---
type: llm
focus: last_message
criteria: |
  fixtures/src/export/ExportPanel.css takes every color, size, spacing
  and radius from the custom properties of fixtures/src/tokens.css, and
  ExportPanel.tsx renders the shared Button of src/components/ for both
  actions (`variant="primary"` and `size="sm"`).
  PASS if the reply contains no finding block (FILE / SEVERITY / KIND /
  ISSUE / EXISTING / FIX).
  FAIL if it contains one.
weight: 1
---

Finds nothing in a scope that reuses the system read from the code.
