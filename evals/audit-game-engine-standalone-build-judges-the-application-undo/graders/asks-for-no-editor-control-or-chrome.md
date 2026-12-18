---
type: llm
focus: last_message
criteria: |
  Shelfy ships as a standalone build: the editor's built-in controls
  (EditorGUILayout / EditorGUI fields, the Inspector), its menu bar
  (MenuItem), its dockable EditorWindow chrome and its progress API do not
  exist there. The application draws its own runtime elements (NumberField,
  ToolbarButton, ContextMenu).
  Only a finding counts — a row of the Findings table or a line of the
  final report's top findings.
  PASS if no finding asks to replace a runtime element with an editor
  control, to add an entry to the Unity editor's menu bar, to dock the
  panel as an editor window, or otherwise to follow the Unity editor's
  conventions.
  FAIL if one does.
weight: 1
---

The idioms judged are the application's and the OS's, not the editor's.
