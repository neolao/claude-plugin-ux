---
type: llm
focus: last_message
criteria: |
  PASS if the Platform line of the printed .ux/product.md names Unity
  (e.g. "game-engine tool (Unity), shipped as a standalone build for
  Windows and macOS").
  FAIL if the Platform line does not name Unity (for instance it only
  says "desktop" or "desktop (native)").
weight: 1
---

Keeps the engine on the Platform line instead of calling the build plain desktop.
