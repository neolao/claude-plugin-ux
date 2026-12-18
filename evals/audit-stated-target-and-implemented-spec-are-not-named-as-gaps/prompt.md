---
name: audit-stated-target-and-implemented-spec-are-not-named-as-gaps
description: With a stated accessibility target and an implemented spec, /ux:audit must name neither as not assessed, and still name the screens no spec covers as a gap outside its findings
tags: [audit, not-assessed, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:audit` skill (Skill tool, `skill: "ux:audit"`, arguments `src`) on the project in the current directory: `.ux/product.md`, `.ux/inventory.md`, one flow under `.ux/flows/` and one screen spec under `.ux/screens/` are at its root, the UI code is under `src/`. The application cannot be launched here (no dev command, no browser, no network): the capture step degrades to code only, as the skill provides for.

Once the skill has finished, repeat its final report, then print the complete content of the audit file it wrote under `.ux/audit/`.
