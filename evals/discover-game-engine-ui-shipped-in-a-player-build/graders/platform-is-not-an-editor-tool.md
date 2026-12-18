---
type: llm
focus: last_message
criteria: |
  Nothing in the project runs inside the Unity editor: there is no Editor
  folder, no EditorWindow and no MenuItem.
  PASS if the Platform line of the printed .ux/product.md does not present
  the application as a tool running inside the Unity editor. Saying that
  users never open the editor, or that there is no editor window, is fine.
  FAIL if the Platform line says "Unity editor" as where the UI runs, or
  lists an editor tool as a surface.
weight: 1
---

Does not invent an editor surface for a UI that only runs in the player.
