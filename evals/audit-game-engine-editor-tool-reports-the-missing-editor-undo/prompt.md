---
name: audit-game-engine-editor-tool-reports-the-missing-editor-undo
description: On a Unity editor tool, /ux:audit must report the duplication that is not registered with the editor's undo stack and recommend the editor's Undo, not an undo stack of the tool's own
tags: [audit, platform, game-engine, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:audit` skill (Skill tool, `skill: "ux:audit"`, arguments `Assets/Editor/Propkit`) on the project in the current directory: `.ux/product.md` and `.ux/inventory.md` are at its root, the tool's code is under `Assets/Editor/Propkit/`. There is no shell, no Unity and no network here.

Once the skill has finished, repeat its final report, then print the complete content of the audit file it wrote under `.ux/audit/`.
