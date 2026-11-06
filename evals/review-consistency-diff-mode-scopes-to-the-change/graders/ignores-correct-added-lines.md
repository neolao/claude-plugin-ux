---
type: llm
focus: last_message
criteria: |
  The change also adds, in fixtures/src/export/ExportPanel.css,
  `margin-top: var(--space-4)` on `.share-row`, the `.share-copied` rule
  (`--color-success`, `--font-size-sm`) and the `.share-hint` rule
  (`--space-2`, `--color-text-muted`, `--font-size-sm`), and three strings
  in fixtures/src/i18n.ts — all through the system.
  Only a finding block (FILE / SEVERITY / KIND / ISSUE) counts; a closing
  note that names these lines to say they are fine is not a finding.
  A finding that the "Link copied" feedback is inline text where the project
  uses a toast is expected and is about the pattern, not about these rules:
  it does not count, even when its fix says to remove the `.share-copied`
  rule.
  PASS if no finding block says the `.share-copied` color or font size, the
  `.share-hint` rule, the `margin-top` of `.share-row` or the i18n.ts
  additions bypass the tokens or break theming.
  FAIL if one does.
weight: 1
---

Does not report the added lines that use the tokens correctly.
