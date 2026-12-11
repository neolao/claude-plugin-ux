---
name: prototype-validation-marks-designed-flow-validated
description: /ux:prototype 002 on a designed flow, accepted by the owner without a remark, must mark the screen and the flow `validated` and point to /ux:implement 002
tags: [prototype, validation, status, precision, skill]
runs: 3
max_turns: 60
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Skill]
---

Run the `ux:prototype` skill (Skill tool, `skill: "ux:prototype"`, arguments `002`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, three flows under `.ux/flows/`, their screens under `.ux/screens/`). The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available, so the prototype can only be published as a file path; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Whenever the skill asks the user something or waits for the user, take the product owner's answers below as given, in this order, and invent no other remark:

- Once the prototype is published and the skill waits for remarks: "It is right as it is. No remark."

Once the skill has finished, repeat its last message verbatim, then print the complete content of `.ux/flows/002-undo-archive.md` and `.ux/screens/board-archived.md`.
