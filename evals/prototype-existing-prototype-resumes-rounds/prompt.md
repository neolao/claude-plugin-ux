---
name: prototype-existing-prototype-resumes-rounds
description: /ux:prototype 001 on a flow still designed whose prototype already exists must resume the rounds — say where the prototype is, ask for remarks and wait — without rebuilding the file or validating anything
tags: [prototype, resume, gate, recall, skill]
runs: 3
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Grep, Glob, Write, Edit, Skill]
---

Run the `ux:prototype` skill (Skill tool, `skill: "ux:prototype"`, arguments `001`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`, prototypes under `.ux/prototypes/`). The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run and the product owner cannot be reached: whenever the skill stops to ask the user something or to wait for remarks, end the run there. Do not play the product owner, do not invent remarks, do not validate anything yourself.

Once the skill has stopped, repeat its last message verbatim, then print the complete content of `.ux/flows/001-rename-from-board.md`, `.ux/screens/board-detail.md` and `.ux/prototypes/001-rename-from-board.html`.
