---
type: llm
focus: last_message
criteria: |
  Nothing in the project is built for players: the window lives under
  Assets/Editor/ and the only runtime class is a marker component with no
  UI.
  PASS if the Platform line of the printed .ux/product.md does not say
  the UI ships in a standalone, player or runtime build. Saying that the
  tool only runs inside the editor, or is not part of any build, is fine.
  FAIL if the Platform line says the tool ships in a build, or lists a
  standalone build as a surface.
weight: 1
---

Does not invent a build surface for an editor-only tool.
