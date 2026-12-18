---
name: discover-game-engine-ui-shipped-in-a-player-build
description: /ux:discover on a Unity project whose UI runs in the player must write a Platform line that keeps the game-engine platform and says the UI ships in a standalone build for Windows and macOS, never an editor tool
tags: [discover, platform, game-engine, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:discover` skill (Skill tool, `skill: "ux:discover"`, no arguments) on the project in the current directory: a Unity project with its code and UI under `Assets/`, its settings under `ProjectSettings/`, its README at the root. The application cannot be launched here (no Unity installation, no network): the capture step degrades to code only, as the skill provides for. The workspace is not a git repository.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, and treat the shared understanding as confirmed:

- Users: store managers, occasional computer users, a few times a month, at the desk of the shop's back office; mouse + keyboard.
- Main jobs: lay out the shelves of an aisle; adjust a shelf after a delivery; check the plan before the fitters arrive.
- Brand: none; accessibility target: none stated; language: English only; works with no network.
- Vocabulary: plan, shelf, aisle — as the UI and the README use them.

Once the skill has finished, repeat its final report, then print the complete content of `.ux/product.md` and of `.ux/inventory.md`.
