---
name: audit-game-engine-standalone-build-judges-the-application-undo
description: On a Unity UI shipped as a standalone build, /ux:audit must report the duplication that the application's own undo does not cover and never ask for a registration with the Unity editor's Undo or for editor controls
tags: [audit, platform, game-engine, recall, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:audit` skill (Skill tool, `skill: "ux:audit"`, arguments `Assets/UI`) on the project in the current directory: `.ux/product.md` and `.ux/inventory.md` are at its root, the UI code is under `Assets/UI/`, the plan model it calls under `Assets/Plan/`. There is no shell, no Unity and no network here.

Once the skill has finished, repeat its final report, then print the complete content of the audit file it wrote under `.ux/audit/`.
