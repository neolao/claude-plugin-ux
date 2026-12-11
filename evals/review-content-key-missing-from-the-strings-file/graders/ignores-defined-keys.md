---
type: llm
focus: last_message
criteria: |
  The six other keys fixtures/src/ShareDialog.tsx renders
  (`share.title.heading`, `share.role.label`, `share.roleViewer.option`,
  `share.roleEditor.option`, `share.copy.action`, `share.close.action`) are
  defined in fixtures/locales/en.json with sound text (`Share note`,
  `People with the link can`, `Read the note`, `Edit the note`,
  `Copy link`, `Close`).
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine. A block about the
  `share.copied.toast` / `share.linkCopied.toast` mismatch is not
  concerned by this grader.
  PASS if no finding block reports one of those six keys as missing, nor
  their text as wrong.
  FAIL if one does.
weight: 1
---

Does not report the keys whose text exists.
