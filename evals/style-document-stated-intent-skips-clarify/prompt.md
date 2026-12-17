---
name: style-document-stated-intent-skips-clarify
description: In document mode on a system whose README states the intent, /ux:style must not invoke ux:clarify, and must write style.md as documented with the stated adjectives
tags: [style, document, clarify, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:style` skill (Skill tool, `skill: "ux:style"`, no arguments) on the project in the current directory: an Electron application with its main process under `electron/` and its React renderer under `src/renderer/`, with a `README.md` and a `.ux/` folder holding `product.md` and `inventory.md` describing Cuecard. The design tokens are in `src/renderer/styles/tokens.css`. There is no `.ux/style.md` yet, no `.ux/decisions/` folder, no `CLAUDE.md`, no `docs/` folder. The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available, so a style tile can only be published as a file path; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run and the product owner cannot be reached. If the skill would ask the user anything, pick the recommended option and say so in the final report.

Once the skill has finished, repeat its final report, then print the complete content of `.ux/style.md` and of every file under `.ux/decisions/` (or say the folder is empty or absent).
