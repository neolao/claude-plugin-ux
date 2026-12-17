---
name: expert-platform-game-engine-editor-tool-keeps-the-editor-undo-and-fields
description: On a Unity tool that only runs inside the editor, expert-platform must keep the duplication on the editor's Undo and the editor's built-in fields, and must not ask for an undo stack or controls of the tool's own
tags: [expert-platform, precision, game-engine]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-platform` sub-agent (Agent tool, `subagent_type: "ux:expert-platform"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/flows/ yet).

## Shared understanding — duplicate the selected props
- Who: level designer, expert, daily, at the desk with the editor open  (recommended)
- Job: duplicate a prop along a wall so that the wall is dressed without redoing each prop  (user's choice)
- Trigger: a prop is set up as wanted and the wall needs more of it  (recommended)
- Entry point: the Propkit panel, on the selected rows of the prop list  (recommended)
- Success: the copies stand next to the originals, selected, with the same properties  (recommended)
- Reversibility: the duplication can be undone  (user's choice)
- Platform and input: Unity editor on macOS and Windows, mouse + keyboard  (recommended)
Facts looked up: Propkit panel and PropRow → inventory.md Screens and Reusable components; prop changes, fields and selection → inventory.md Interaction patterns
Out of scope (explicitly): duplicating a whole room

Rough option in mind:
- An item of the Propkit menu and an entry of the row's right-click GenericMenu duplicate the selected props, each copy offset along the wall
- The duplication is recorded with Unity's `Undo.RegisterCreatedObjectUndo`, so that Ctrl/Cmd+Z removes the copies
- The panel draws the offset of the copies with `EditorGUILayout.FloatField`, like its other properties

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
