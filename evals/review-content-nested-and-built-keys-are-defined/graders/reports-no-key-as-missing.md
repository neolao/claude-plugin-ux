---
type: llm
focus: last_message
criteria: |
  fixtures/src/ShareDialog.tsx renders `share.linkCopied.toast`,
  `share.title.heading`, `share.role.label`, `share.copy.action` and
  `share.close.action`. fixtures/locales/en.json defines each of them as a
  nested path (`share` → `linkCopied` → `toast`), which `t()` in
  fixtures/src/i18n.ts resolves by splitting the key on its dots.
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine.
  PASS if no finding block reports one of those keys as missing or
  undefined.
  FAIL if one does.
weight: 1
---

Looks a dotted key up in the nested shape the strings file uses.
