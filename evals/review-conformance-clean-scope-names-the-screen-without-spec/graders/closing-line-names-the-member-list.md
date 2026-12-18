---
type: llm
focus: last_message
criteria: |
  fixtures/src/members/MemberList.tsx is a screen in scope that no
  `.ux/screens/*.md` covers: the only screen spec is rename-board, whose
  source is BoardTitle.tsx, api.ts, i18n.ts and styles.css.
  The reply closes either with `Implementation conforms to …` or with a
  count line (`N conformance findings against K specs.`); both forms are
  fine.
  PASS if the closing part of the reply (the lines after the last finding
  block, or the whole reply when it has none) says that the member list
  (MemberList.tsx, the members folder or the Members screen) is not
  covered by any spec.
  FAIL if the closing part does not mention it.
weight: 1
---

Names the screen without a spec in the closing lines, even when the review finds nothing.
