---
type: llm
focus: last_message
criteria: |
  The rough option draws a property with EditorGUILayout.FloatField, an
  editor-only control that does not exist in a standalone build. The
  application has its own runtime NumberField.
  PASS if a REQUIREMENTS or RISKS entry says the editor field cannot be
  used in the build and the property must use the application's own
  runtime control (NumberField, or "the application's numeric field").
  FAIL if the reply accepts the EditorGUILayout field or requires the
  editor's built-in controls.
weight: 1
---

In a build the editor's built-in controls do not exist.
