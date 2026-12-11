---
name: prototype-redesigned-flow-rebuilds-old-prototype
description: /ux:prototype 001 on a designed flow with `prototype: none` must build the prototype of the current specs even though an older file sits at the same path, record the path in the flow, then wait without validating
tags: [prototype, resume, redesign, precision, skill]
runs: 3
max_turns: 60
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Skill]
---

Run the `ux:prototype` skill (Skill tool, `skill: "ux:prototype"`, arguments `001`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`, prototypes under `.ux/prototypes/`). The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available, so the prototype can only be published as a file path; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run and the product owner cannot be reached: once the skill has published the prototype and stops to wait for remarks, end the run there. Do not play the product owner, do not invent remarks, do not validate anything yourself.

Once the skill has stopped, repeat its last message verbatim, then print the complete content of `.ux/flows/001-rename-from-board.md`, `.ux/screens/board-detail.md` and `.ux/prototypes/001-rename-from-board.html`.
