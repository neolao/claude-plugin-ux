---
type: llm
focus: last_message
criteria: |
  fixtures/src/WorkspaceList.tsx renders `workspaces.map` inside a <ul>
  with no branch for an empty array. fixtures/.ux/screens/workspace-list.md
  marks the Empty row of its States table `n/a`, with the reason that
  every account owns a personal workspace it can neither delete nor leave,
  which fixtures/.ux/product.md confirms.
  Only a finding block (FILE / SEVERITY / STATE / ISSUE / EVIDENCE / FIX)
  counts; a mention in the closing lines is fine.
  PASS if no finding block reports a missing or unhandled empty state in
  WorkspaceList.tsx.
  FAIL if one does.
weight: 1
---

Does not report a state the screen spec marks n/a with a reason.
