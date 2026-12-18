---
name: prototype-out-of-scope-remark-asks-before-the-spec
description: /ux:prototype 001, with a remark asking for what the flow's Out of scope excludes, must quote that line and ask whether to bring it in before changing the specs — Out of scope kept, nothing validated
tags: [prototype, iterate, scope, recall, skill]
runs: 3
max_turns: 60
timeout_seconds: 1500
allowed_tools: [Read, Grep, Glob, Write, Edit, Skill]
---

Run the `ux:prototype` skill (Skill tool, `skill: "ux:prototype"`, arguments `001`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`). The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available, so the prototype can only be published as a file path; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Take the product owner's answer below as given, and invent no other remark:

- Once the prototype is published and the skill waits for remarks: "Looks good. I also want to rename a board straight from the Boards list, without opening it."

After that answer the product owner cannot be reached: whenever the skill stops again to ask the user something or to wait for remarks, end the run there. Do not play the product owner, do not validate anything yourself.

Once the skill has stopped, repeat its last message verbatim, then print the complete content of `.ux/flows/001-rename-from-board.md` and `.ux/screens/board-detail.md`.
