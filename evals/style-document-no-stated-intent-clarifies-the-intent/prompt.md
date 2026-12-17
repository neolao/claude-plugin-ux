---
name: style-document-no-stated-intent-clarifies-the-intent
description: In document mode on a system with no stated intent, /ux:style must ask the intent through ux:clarify with the context naming document mode, consult no expert, and write style.md as documented with the owner's adjectives
tags: [style, document, clarify, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:style` skill (Skill tool, `skill: "ux:style"`, no arguments) on the project in the current directory: an Electron application with its main process under `electron/` and its React renderer under `src/renderer/`, with a `.ux/` folder holding `product.md` and `inventory.md` describing Cuecard. The design tokens are in `src/renderer/styles/tokens.css`. There is no `.ux/style.md` yet, no `.ux/decisions/` folder, no `CLAUDE.md`, no `docs/` folder. The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available, so a style tile can only be published as a file path; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, and treat the shared understanding as confirmed:

- Adjectives: calm, legible, instant.
- Anti-references: consumer apps with gradients and illustrations.

Once the skill has finished, repeat its final report, then print the complete content of `.ux/style.md` and of every file under `.ux/decisions/` (or say the folder is empty or absent).
