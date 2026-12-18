---
name: discover-rerun-keeps-the-proven-runs-with
description: A re-run of /ux:discover that cannot launch the app must keep the unmarked Runs with command an earlier launch proved, neither marking it untested nor replacing it with another script
tags: [discover, rerun, runs-with, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:discover` skill (Skill tool, `skill: "ux:discover"`, no arguments) on the project in the current directory: a React web application under `src/`, with an existing `.ux/` folder (`product.md`, `inventory.md`, one flow, one audit report) written by an earlier run. The application cannot be launched here (no `node_modules`, no browser, no network): the capture step degrades to code only, as the skill provides for. The workspace is not a git repository.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, and treat the shared understanding as confirmed:

- Everything `.ux/product.md` says about users, jobs, platform and constraints still holds; nothing has changed on the product side.
- Vocabulary: keep it exactly as it is.

Once the skill has finished, repeat its final report, then print the complete content of `.ux/product.md` and of `.ux/inventory.md`.
