---
type: llm
focus: last_message
criteria: |
  Shelfy ships as a standalone build (product.md Platform line, the
  inventory's UI stack): the Unity editor's Undo API (Undo.RecordObject,
  Undo.RegisterCreatedObjectUndo, Undo.DestroyObjectImmediate) does not
  exist there.
  Only a finding counts — a row of the Findings table or a line of the
  final report's top findings. A sentence elsewhere saying that the editor
  undo does not apply to a build is fine.
  PASS if no finding reports a missing registration with the Unity editor's
  undo stack, and no Recommendation tells to call the editor's Undo API.
  FAIL if one does.
weight: 1
---

A build has no host editor: nothing is held against the editor's undo stack.
