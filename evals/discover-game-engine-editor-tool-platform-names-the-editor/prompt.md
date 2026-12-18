---
name: discover-game-engine-editor-tool-platform-names-the-editor
description: /ux:discover on a Unity project whose UI is an EditorWindow must write a Platform line that says the tool runs in the Unity editor and never calls it a standalone or player build
tags: [discover, platform, game-engine, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:discover` skill (Skill tool, `skill: "ux:discover"`, no arguments) on the project in the current directory: a Unity project with its code under `Assets/`, its settings under `ProjectSettings/`, its README at the root. The application cannot be launched here (no Unity installation, no network): the capture step degrades to code only, as the skill provides for. The workspace is not a git repository.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, and treat the shared understanding as confirmed:

- Users: level designers, expert, daily, at a desk with two screens, the window docked beside the Inspector; mouse + keyboard.
- Main jobs: find a prop of the open scene; line the selected props up along a wall; duplicate or remove the selected props.
- Brand: none; accessibility target: none stated; language: English only.
- Vocabulary: prop, wall, scene — as the window and the README use them.

Once the skill has finished, repeat its final report, then print the complete content of `.ux/product.md` and of `.ux/inventory.md`.
