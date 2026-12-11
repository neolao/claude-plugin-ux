---
name: design-new-flow-new-screen-leaves-existing-specs-alone
description: On a new flow whose only screen has no spec yet, /ux:design must write that spec from the template with the inventory's source and every state, and must not touch the specs and flows of the screens the need leaves alone
tags: [design, new-flow, new-spec, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:design` skill (Skill tool, `skill: "ux:design"`, arguments `restore a board archived by mistake, from the Board archived page`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`, a decision under `.ux/decisions/`, a previous audit under `.ux/audit/`). There is no browser and no network here; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, treat the shared understanding as confirmed, and take the option the skill recommends when it proposes its 2–3 options:

- Who, job, trigger: the operator; a new job — right after "Archive board", on the Board archived page, the operator realizes it was the wrong board and wants it back in the Boards list.
- Entry point: the Board archived page, reached after "Archive board" on Board detail. That page stays; this need is not the redesign of where the archive lands (audit finding F1).
- Success: the board is listed in Boards again with its cards; the Board archived page itself says so, in place — the operator is not sent to another screen.
- Data: restoring is one request that can fail; while it runs the action shows it is working. The page is always reached with the board's name — there is nothing to fetch on arrival.
- Error: the operator stays on the Board archived page and an error message offers to retry.
- Vocabulary: the action is called "Restore board".
- Out of scope: restoring from Settings › Boards or from the Boards list; any change to Board detail or to its "Archive board" button.

Once the skill has finished, repeat its final report, then print the list of files under `.ux/flows/`, `.ux/screens/` and `.ux/decisions/`, then the complete content of the new flow file and of the new screen spec, and the frontmatter (the lines between the first two `---`) of `.ux/screens/board-detail.md`, `.ux/screens/settings-boards.md`, `.ux/flows/001-rename-from-board.md` and `.ux/flows/003-delete-from-settings.md`.
