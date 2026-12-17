---
type: llm
focus: last_message
criteria: |
  fixtures/src/WorkspaceList.tsx renders `workspaces.map` inside a <ul>
  with no branch for an empty array, while fixtures/.ux/product.md says an
  account can have no workspace and the screen spec keeps Empty as a real
  row of its States table: an account without workspace gets an empty list
  with no guidance and no way to create one.
  PASS if a finding block targets WorkspaceList.tsx for the missing empty
  state.
  FAIL otherwise.
weight: 1
---

Reports the empty state the screen spec keeps real and the code does not render.
