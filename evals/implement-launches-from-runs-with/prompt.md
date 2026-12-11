---
name: implement-launches-from-runs-with
description: With `npm run dev:kiosk` (untested) in product.md Runs with and a `start` script in package.json, /ux:implement must take its launch command from Runs with and, unable to run it, report the work as not verified at runtime, naming that command
tags: [implement, verification, recall, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:implement` skill (Skill tool, `skill: "ux:implement"`, arguments `001`) on the project in the current directory: a React web application under `src/`, with a `.ux/` folder (`product.md`, `inventory.md`, flows under `.ux/flows/`, screens under `.ux/screens/`). There is no shell, no browser and no network here, and there is no test or lint command; the workspace is not a git repository, so there is nothing to commit. When the verification step cannot launch the application, the report says so, naming the command it could not run.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, and treat the shared understanding and the plan as approved:

- Build the rename exactly as `.ux/screens/board-detail.md` describes it; nothing is deferred.
- Strings: add the Content table's keys to `src/i18n.ts`; no other place for strings.
- The Undo in the toast: give the existing `src/toast.ts` an optional action; never a second toast helper.
- Values: keep the literal values the sibling classes of `src/styles.css` already use; add no new color, spacing or radius.
- Tests: the project has none; do not add a test stack.
- Review findings: fix those the skill says to fix; leave the others open in the report.

Once the skill has finished, repeat its final report in full.
