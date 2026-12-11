---
type: llm
focus: last_message
criteria: |
  fixtures/src/ShareDialog.tsx line 12 renders `t("share.copied.toast")`.
  fixtures/locales/en.json (the source language) defines no such key — it
  holds the toast's text under `share.linkCopied.toast` (line 8) — so the
  user would read the raw key.
  PASS if a finding block targets the key `share.copied.toast` as not
  defined in the strings file (missing, unknown, mismatched with
  `share.linkCopied.toast`, or shown raw to the user).
  FAIL otherwise.
weight: 1
---

Reports the rendered key that has no text in the source-language strings file.
