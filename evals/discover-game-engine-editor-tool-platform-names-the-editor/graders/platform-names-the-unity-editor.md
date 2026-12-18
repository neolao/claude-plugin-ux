---
type: llm
focus: last_message
criteria: |
  The project's only UI is Assets/Editor/Propkit/PropkitWindow.cs, an
  EditorWindow opened by the menu item Window/Propkit.
  PASS if the Platform line of the printed .ux/product.md names a
  game-engine tool on Unity and says it runs in the Unity editor (e.g.
  "game-engine tool (Unity editor)").
  FAIL if the Platform line does not name Unity, or names Unity without
  the editor.
weight: 1
---

Says on the Platform line that the tool runs in the editor.
