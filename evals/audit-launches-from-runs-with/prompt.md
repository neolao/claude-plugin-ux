---
name: audit-launches-from-runs-with
description: With `npm run dev:kiosk` (untested) in product.md Runs with and a `start` script in package.json, /ux:audit must take its launch command from Runs with, degrade to code only when it cannot run, and name that command in the Captures reason
tags: [audit, captures, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:audit` skill (Skill tool, `skill: "ux:audit"`, arguments `Board detail`) on the project in the current directory: `.ux/product.md` and `.ux/inventory.md` are at its root, the UI code is under `src/`. There is no shell, no browser and no network here: when the capture step cannot launch the application, it degrades to code only, as the skill provides for, and the report's Captures line gives the reason, naming the command it could not run.

Once the skill has finished, repeat its final report, then print the complete content of the audit file it wrote under `.ux/audit/`.
