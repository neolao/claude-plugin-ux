---
name: review-skill-no-argument-outside-git-asks-for-files
description: Outside a git repository, /ux:review with no argument has no change to read — it must ask for the files touched and stop, without launching a review agent or auditing the whole tree
tags: [review, diff-mode, scope, precision, skill]
runs: 3
max_turns: 60
timeout_seconds: 1200
allowed_tools: [Read, Grep, Glob, Agent, Skill]
---

Run the `ux:review` skill (Skill tool, `skill: "ux:review"`, with no arguments) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`). The workspace is not a git repository. The application cannot be launched here and there is no test or lint command.

`AskUserQuestion` is not available in this run and nobody will answer. If the skill asks a question that offers a recommended option, take it; if it asks for information only the user has, stop there.

Once the skill has finished or stopped, repeat its final message verbatim.
