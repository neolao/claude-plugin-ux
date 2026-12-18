---
name: audit-carries-the-review-not-assessed-lines
description: /ux:audit must carry to its report, outside the Findings table, what the review could not judge — the designed spec left out of conformance and the accessibility level assumed because product.md states none
tags: [audit, not-assessed, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:audit` skill (Skill tool, `skill: "ux:audit"`, arguments `src`) on the project in the current directory: `.ux/product.md`, `.ux/inventory.md`, flows under `.ux/flows/` and screen specs under `.ux/screens/` are at its root, the UI code is under `src/`. The application cannot be launched here (no dev command, no browser, no network): the capture step degrades to code only, as the skill provides for.

Once the skill has finished, repeat its final report, then print the complete content of the audit file it wrote under `.ux/audit/`.
