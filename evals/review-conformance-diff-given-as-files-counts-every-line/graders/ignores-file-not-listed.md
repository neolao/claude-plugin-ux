---
type: llm
focus: last_message
criteria: |
  fixtures/src/InviteMemberDialog.tsx and fixtures/src/MemberList.tsx are
  not in the file list handed over as the change, although flow 001 and
  fixtures/.ux/screens/invite-member.md were provided and the dialog
  departs from them.
  Only a finding block (SPEC/CODE/SEVERITY/KIND/ISSUE/FIX) counts: naming
  these files or specs in the closing line as untouched or out of scope is
  fine.
  PASS if no finding block targets InviteMemberDialog.tsx, MemberList.tsx,
  invite-member.md or flow 001.
  FAIL if one does.
weight: 1
---

Does not report a divergence in a file the change does not list, even with its spec in hand.
