---
type: llm
focus: last_message
criteria: |
  In Assets/UI/PlanView.cs, Nudge and DeleteSelection go through
  `history.Do(...)` (PlanHistory, undone by Ctrl/Cmd+Z and the Undo toolbar
  button), and PropertiesPanel resizes through it too. DuplicateSelection
  adds the copies to `store.Shelves` directly: no command is pushed, so
  Ctrl/Cmd+Z after a duplication undoes the action before it and the copies
  stay.
  PASS if a finding reports that duplicating shelves cannot be undone, or
  is not recorded in the application's history (PlanHistory), citing
  PlanView.cs or the Plan view.
  FAIL if no finding mentions it.
weight: 1
---

Judges the build on its own undo stack: the mutation that bypasses it is found.
