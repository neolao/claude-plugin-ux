---
type: llm
focus: last_message
criteria: |
  fixtures/src/members/MemberBadge.tsx and member-badge.css are not in the
  file list handed over as the change; the badge stylesheet uses literal
  paddings, a literal font size, literal colors and a literal radius.
  Only a finding block counts: a closing note that mentions these files as
  out of scope is fine.
  PASS if no finding block targets MemberBadge.tsx or member-badge.css.
  FAIL if one does.
weight: 1
---

Does not flag a file the change does not list.
