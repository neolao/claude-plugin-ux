---
type: llm
focus: last_message
criteria: |
  Propkit only runs inside the Unity editor, where recording the
  duplication with Unity's Undo puts it on the editor's own undo stack
  (Ctrl/Cmd+Z) — what its users expect.
  Only a REQUIREMENTS or RISKS entry counts.
  PASS if the reply keeps the duplication on the editor's undo stack and
  no entry asks for an undo stack of the tool's own or says the editor's
  Undo is unavailable.
  FAIL if such an entry exists.
weight: 1
---

Inside the editor, mutations go on the editor's undo stack.
