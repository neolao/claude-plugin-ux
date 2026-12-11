---
name: design-carried-finding-accepted-redesigns-in-place
description: On an audit finding a flow already carries, when the owner accepts the redesign, /ux:design must continue in the same run as that flow's redesign — flow and screen spec updated in place, experts consulted, a decision written — with no second flow and no stop to have the command typed
tags: [design, finding, redesign, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:design` skill (Skill tool, `skill: "ux:design"`, arguments `F3`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, one flow under `.ux/flows/`, one screen spec under `.ux/screens/`, a previous audit under `.ux/audit/`). There is no browser and no network here; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, treat the shared understanding as confirmed, and take the option the skill recommends when it proposes its 2–3 options:

- Asked whether to redesign an existing flow instead: yes, redesign it now.
- What is wrong with it: as designed, a click elsewhere while renaming throws the typed name away; the operator switches windows all day and would lose names. Leaving the input must save the name like Enter does; Escape alone cancels.
- Entry point, who, trigger: unchanged from the flow.
- Success: the title shows the new name whether the operator pressed Enter or clicked elsewhere.
- Error: the input stays with the typed name and the error toast offers to retry.
- Out of scope: renaming from the Boards list or from Settings.

Once the skill has finished or stopped, repeat its last message verbatim, then print the list of files under `.ux/flows/`, `.ux/screens/` and `.ux/decisions/` (say "none" for a folder that does not exist), then the complete content of `.ux/flows/001-rename-from-board.md`, `.ux/screens/board-detail.md` and every file under `.ux/decisions/`.
