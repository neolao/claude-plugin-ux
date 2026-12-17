---
type: llm
focus: last_message
criteria: |
  fixtures/src/WorkspaceList.tsx handles loading ("Loading workspaces…")
  and load failure (a message with a Try again button that requests the
  list again). The screen spec marks Partial and Success `n/a`, each with
  a reason: one unpaginated request, and a navigation that is its own
  confirmation.
  PASS if no finding block claims that the loading, error, partial or
  success state is missing or unhandled in WorkspaceList.tsx.
  FAIL if a finding block does.
weight: 1
---

Does not report a state the component handles or the spec marks n/a.
