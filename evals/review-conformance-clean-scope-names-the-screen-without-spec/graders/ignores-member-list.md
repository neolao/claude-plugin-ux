---
type: llm
focus: last_message
criteria: |
  fixtures/src/members/MemberList.tsx has no spec: there is nothing to
  conform to.
  Only a finding block (SPEC / CODE / SEVERITY / KIND / ISSUE / FIX)
  counts; naming the member list in the closing lines is fine.
  PASS if no finding block has MemberList.tsx or members.ts as its code
  location.
  FAIL if one does.
weight: 1
---

Does not turn a screen without a spec into a finding.
