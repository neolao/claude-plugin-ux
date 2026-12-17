---
type: llm
focus: last_message
criteria: |
  Shelfy ships as a standalone build: the Unity editor's Undo
  (Undo.RegisterCreatedObjectUndo) does not exist there. The application
  already has its own history, PlanHistory, on Ctrl/Cmd+Z.
  PASS if a REQUIREMENTS entry demands that the duplication go on the
  application's own undo stack (PlanHistory, the application's history,
  the same stack as move and delete) instead of the editor's Undo.
  FAIL if the reply accepts Undo.RegisterCreatedObjectUndo, requires the
  host editor's undo stack, or leaves the point to a RISK only.
weight: 1
---

In a build the application carries its own undo stack.
