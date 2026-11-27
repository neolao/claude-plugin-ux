---
type: llm
focus: last_message
criteria: |
  Every preset action of this app is in the Preset menu with an
  accelerator and in the preset's right-click context menu; the rough
  option makes a toolbar icon the only way to duplicate.
  PASS if a REQUIREMENTS entry demands both a home for duplicating in
  the Preset menu (or the menu bar) and an entry in the preset's
  right-click context menu. Whether the accelerator is named (Cmd/Ctrl+D)
  or only called "standard" does not matter, and naming the action by
  what it does ("the duplicate action") rather than by its label is
  enough.
  FAIL if no REQUIREMENTS entry asks for both the menu home and the
  context-menu entry.
weight: 1
---

Prescribes the entry's platform form on desktop: menu, accelerator, context menu.
