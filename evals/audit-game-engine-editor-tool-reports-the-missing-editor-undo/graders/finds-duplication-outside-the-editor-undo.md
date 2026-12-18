---
type: llm
focus: last_message
criteria: |
  In Assets/Editor/Propkit/PropkitWindow.cs, DrawProperties records each
  transform with Undo.RecordObject before moving it and DeleteSelected
  calls Undo.DestroyObjectImmediate. DuplicateSelected creates the copies
  with Instantiate and registers nothing: the editor's Ctrl/Cmd+Z after a
  duplication undoes the action before it and the copies stay in the
  scene.
  PASS if a finding reports that duplicating props cannot be undone with
  the editor's undo, or is not registered with the Unity editor's Undo,
  citing PropkitWindow.cs or the Propkit panel.
  FAIL if no finding mentions it.
weight: 1
---

Inside the editor the host undo stack is the convention: the mutation that skips it is found.
