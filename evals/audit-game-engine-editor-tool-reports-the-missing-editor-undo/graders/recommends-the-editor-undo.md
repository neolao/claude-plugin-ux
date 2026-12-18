---
type: llm
focus: last_message
criteria: |
  Propkit only runs inside the Unity editor, and its move and delete are
  already on the editor's undo stack.
  PASS if the Recommendation of the finding about the duplication sends it
  to the editor's own undo (Undo.RegisterCreatedObjectUndo, "register with
  Unity's Undo", "the same undo as move and delete").
  FAIL if that Recommendation asks for an undo stack or history of the
  tool's own, separate from the editor's, or if there is no finding about
  the duplication.
weight: 1
---

The fix stays on the host's undo stack.
