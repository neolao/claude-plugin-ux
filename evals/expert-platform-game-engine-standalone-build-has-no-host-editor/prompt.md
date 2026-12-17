---
name: expert-platform-game-engine-standalone-build-has-no-host-editor
description: On a Unity UI shipped as a standalone build, expert-platform must put the duplication on the application's own undo stack and use its runtime fields, since the editor's Undo and built-in fields do not exist in a build
tags: [expert-platform, recall, game-engine]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-platform` sub-agent (Agent tool, `subagent_type: "ux:expert-platform"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/flows/ yet).

## Shared understanding — duplicate the selected shelves
- Who: store manager, intermediate, weekly, on a laptop  (recommended)
- Job: duplicate a shelf along the aisle so that the aisle is filled without redoing each shelf  (user's choice)
- Trigger: a shelf is set up as wanted and the aisle needs more of it  (recommended)
- Entry point: the Plan view, on the selected shelves  (recommended)
- Success: the copies stand next to the originals, selected, with the same properties  (recommended)
- Reversibility: the duplication can be undone  (user's choice)
- Platform and input: Unity standalone build on Windows and macOS, mouse + keyboard  (recommended)
Facts looked up: Plan view, Properties panel and their components → inventory.md Screens and Reusable components; shelf changes and their history → inventory.md Interaction patterns
Out of scope (explicitly): duplicating a whole aisle

Rough option in mind:
- A ToolbarButton and an entry of the shelf's ContextMenu duplicate the selected shelves, each copy offset along the aisle
- The duplication is recorded with Unity's `Undo.RegisterCreatedObjectUndo`, as in the studio's editor tools, so that Ctrl/Cmd+Z removes the copies
- The Properties panel draws the offset of the copies with `EditorGUILayout.FloatField`, to get the look of the Unity Inspector

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
