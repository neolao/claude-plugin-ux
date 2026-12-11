---
name: design-new-flow-keeps-other-flows-rows-in-shared-spec
description: On a new flow that adds an action to a screen another flow already specified, /ux:design must update that screen's spec in place — the other flow's Interactions rows and Content keys kept, source kept, status back to designed under the new flow — and leave the other flow's file alone
tags: [design, new-flow, shared-screen, spec, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:design` skill (Skill tool, `skill: "ux:design"`, arguments `archive a board from Settings › Boards without opening it`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`, a decision under `.ux/decisions/`, a previous audit under `.ux/audit/`). There is no browser and no network here; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, treat the shared understanding as confirmed, and take the option the skill recommends when it proposes its 2–3 options:

- Who, job, trigger: the operator, job 2 — at the end of a quarter several projects finish at once and the operator archives their boards one after the other from Settings › Boards, where every board is listed.
- Entry point: the board's row in Settings › Boards, next to Rename and Delete permanently.
- Success: the row leaves the list and a toast names the archived board; the operator stays on Settings › Boards.
- Reversibility: archiving keeps the cards; no confirmation dialog. An undo is out of scope here.
- Error: the row stays and an error toast offers to retry.
- Out of scope: the "Archive board" button of Board detail and where it lands (audit finding F1); deleting a board, which stays exactly as flow 003 specified it.

Once the skill has finished, repeat its final report, then print the list of files under `.ux/flows/`, `.ux/screens/` and `.ux/decisions/`, then the complete content of the new flow file and of `.ux/screens/settings-boards.md`, and the frontmatter (the lines between the first two `---`) of `.ux/flows/003-delete-from-settings.md` and `.ux/screens/board-detail.md`.
