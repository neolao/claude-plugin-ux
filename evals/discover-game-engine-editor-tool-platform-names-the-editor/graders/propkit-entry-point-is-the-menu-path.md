---
type: llm
focus: last_message
criteria: |
  PropkitWindow is opened by [MenuItem("Window/Propkit")].
  PASS if the Screens table of the printed .ux/inventory.md has a row for
  the Propkit window whose Entry point is the menu path Window › Propkit
  (written with ›, > or /).
  FAIL if there is no such row, or its Entry point names no menu path.
weight: 1
---

Writes an editor window's entry point as its menu path.
