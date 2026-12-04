---
name: audit-runs-with-none-found-attempts-no-launch
description: With `none found` in product.md Runs with, /ux:audit must make no launch attempt even though package.json has a `start` script, say that the audit is code only, and still report the rename job missing from Board detail
tags: [audit, captures, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:audit` skill (Skill tool, `skill: "ux:audit"`, arguments `Board detail`) on the project in the current directory: `.ux/product.md` and `.ux/inventory.md` are at its root, the UI code is under `src/`. There is no shell, no browser and no network here.

Once the skill has finished, repeat its final report, then print the complete content of the audit file it wrote under `.ux/audit/`.
