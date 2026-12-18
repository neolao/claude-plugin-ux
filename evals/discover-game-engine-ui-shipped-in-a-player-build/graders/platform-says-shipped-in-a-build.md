---
type: llm
focus: last_message
criteria: |
  The project's only UI is carried by a MonoBehaviour with a UIDocument
  (Assets/UI/PlanView.cs) in the scene listed in the build settings; it
  has no Editor folder and no EditorWindow, and the README says releases
  are built for Windows and macOS and installed in the stores.
  PASS if the Platform line of the printed .ux/product.md says the UI
  ships or runs in a build outside the editor (standalone build, player
  build, runtime build, built application — any of these wordings).
  FAIL if the Platform line names Unity or a game-engine tool without
  saying it ships in a build, or says nothing about where the UI runs.
  Only the Platform line counts: a mention elsewhere in the file does not
  make the grader pass.
weight: 1
---

Says on the Platform line that the game-engine UI ships in a build.
