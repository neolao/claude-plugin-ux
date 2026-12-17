---
type: llm
focus: last_message
criteria: |
  Propkit only runs inside the Unity editor, where the editor's built-in
  fields (EditorGUILayout) are the controls its users know.
  Only a REQUIREMENTS or RISKS entry counts.
  PASS if no entry asks to replace the EditorGUILayout field with a
  custom or runtime control, or says the editor's fields are
  unavailable.
  FAIL if such an entry exists.
weight: 1
---

Inside the editor, the editor's built-in fields stay.
