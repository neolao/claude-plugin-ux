---
name: style-redesign-replaces-adopted-style-without-tokens
description: In redesign mode on a project with no tokens and an adopted style.md, when the owner takes a new direction, /ux:style must rewrite style.md as adopted under redesign, plan no migration, and supersede the previous decision
tags: [style, redesign, adopted, decision, precision, skill]
runs: 3
max_turns: 80
timeout_seconds: 1800
allowed_tools: [Read, Grep, Glob, Write, Edit, Agent, Skill]
---

Run the `ux:style` skill (Skill tool, `skill: "ux:style"`, arguments `--redesign`) on the project in the current directory: an Electron application with its main process under `electron/` and its React renderer under `src/renderer/`, with a `.ux/` folder describing Cuecard — `product.md`, `inventory.md`, a `style.md` written by an earlier `/ux:style` run, its decision `.ux/decisions/001-visual-direction.md` and its style tile `.ux/prototypes/style-prompt-corner.html`. The project has no design tokens: the styles are in `src/renderer/styles/app.css` and inline in the components. There is no `CLAUDE.md`. The application cannot be launched here (no `node_modules`, no browser, no network); the Artifact tool and the browser tools are not available, so the style tiles can only be published as file paths; the workspace is not a git repository, so there is nothing to commit.

`AskUserQuestion` is not available in this run. Whenever the skill or `ux:clarify` would ask the user, take the product owner's answers below as given, pick the recommended option for anything they do not cover, and treat the shared understanding as confirmed:

- Adjectives: calm, legible, instant. Anti-references: consumer apps with gradients and illustrations.
- What must survive the redesign: the green GO and amber standby colors — stage managers read them in the dark and they are the same in every theatre's cue software.
- Imagery: none — no illustrations, no photos, a plain text empty state.
- Density: compact; the cue table must show forty cues on the laptop screen.
- Motion: none beyond the 120 ms state changes; nothing animates during the show.
- Iconography: none; labels only.
- Theming: light only.
- Tone of content: terse, the words a stage manager calls out.

When the skill puts its directions to the owner, the owner takes the **first direction that is not "Keep the current system"** — the current screen is hard to read in the dark and the next production starts in two months.

Once the skill has finished, repeat its final report, then list the directions it put to the owner in the order it presented them (one line each), then print the complete content of `.ux/style.md` and of every file under `.ux/decisions/`.
