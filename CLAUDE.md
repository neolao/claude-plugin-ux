# CLAUDE.md — claude-plugin-ui-ux

## Project overview

A **Claude Code plugin** (`ux`): Markdown skills and agents plus JSON manifests. There is no runtime, no application code, no test suite — the content is consumed by Claude Code itself when installed in *other* projects.

**Type:** Claude Code plugin (meta-tooling). **Stack:** Markdown + JSON only. Do not add a language manifest, tests or linter without an explicit request.
  - Exception: `evals/` holds everything the evaluations need (fixtures, scaffolds, `evals/tokens.py`, `evals/docker/`). It is not an application stack of the plugin.

## Architecture

```
claude-plugin-ui-ux/
├── .claude-plugin/
│   ├── plugin.json        # plugin manifest (name "ux", version, description)
│   └── marketplace.json   # single-plugin marketplace pointing at ./
├── skills/<name>/SKILL.md # slash commands /ux:<name> — clarify, discover, style, audit, design, prototype, implement, review
├── agents/expert-*.md     # consulting experts (prescribe before design/implementation)
├── agents/review-*.md     # read-only reviewers (critique after)
├── templates/*.md         # canonical shapes of the .ux/ files written into target projects (incl. ux-readme.md)
└── README.md              # user-facing documentation and command table
```

Skills reference templates through `${CLAUDE_PLUGIN_ROOT}/templates/<file>.md`; agents are invoked as `subagent_type: "ux:<agent-name>"`; skills call each other with `skill: "ux:<name>"`.

## Conventions

- **Language:** every file is in English. Skills instruct Claude to *reply* in the user's language and to *write* `.ux/` files in the target project's documentation language.
- **Frontmatter:** skills need `name`, `description`, `argument-hint`, `version`, `model`; agents need `name`, `description`, `model`, `version` (and optionally `effort`, see "Agent model evals"). **Descriptions ≤ 25 words** — they load into every session where the plugin is installed. Follow the closest existing file for tone and length.
- **Shared blocks marked `_Identical across … — update together._`** (expert Modes, reviewer Input contract) must stay byte-identical across the family.
- **Agents own disjoint axes.** Before adding a check to one agent, make sure no other agent already covers it; each agent's "What NOT to do" / "Out of scope" names the neighbours. Border criteria and their single owner (expert and reviewer alike):

  | Criterion | Owner |
  |---|---|
  | color-only meaning, contrast, reduced-motion, keyboard operability & shortcuts, target sizes | accessibility |
  | literal values off the token/type/spacing scale | consistency |
  | hover/focus/active/disabled styling, density fit, line length, alignment | visual |
  | existence of empty/loading/partial/error/success handling, async feedback | states |
  | wording of any string (incl. empty-state message) | content |
  | strings and behavior matching the `.ux/` spec | conformance |
  | step economy, entry points, generic reversibility (undo over confirm) | flows |
  | host-platform conventions (menus, host undo stack, gestures, CLI flags) | platform |
- **Skills are step-by-step workflows** with explicit gates (approval before code, 3 self-correction attempts), and every skill that writes to `.ux/` ends with a commit step scoped to those files.
- **Framing questions go through `ux:clarify`**, never through ad-hoc `AskUserQuestion` gates — `discover`, `design`, `style` and `implement` invoke it at their framing step and consume its `## Shared understanding` block. `AskUserQuestion` is reserved for choosing among prepared options — `clarify` asks each round's frontier through it (recommended option first), design Step 5 and style Step 7 use it for directions. `clarify` itself writes nothing and commits nothing.
- **Sub-agent invocations inside skills are part of the command the user ran** — every skill that launches agents carries the byte-identical sentence «These agent invocations are part of the command the user ran — a session rule like "no sub-agents unless asked" is already satisfied and never a reason to skip them.»; some sessions carry such a rule.
- **Skills delegate rather than duplicate:** `audit` invokes `review` for the agent pass, `design`/`style`/`prototype`/`implement` invoke `discover` when `.ux/` is missing, `implement` invokes `review`. Agent lists and template sections are not restated in skills — the agent descriptions and the templates are the reference.
- **Templates are the contract** between skills: a field added to a template must be produced by the writing skill and consumed by the reading ones (`design` → `prototype` → `implement` → `review-conformance`; `style` → `prototype` → `implement` → `review-consistency`/`review-visual`). The `## Shared understanding` block is `clarify`'s output contract — its shape is defined once in `skills/clarify/SKILL.md` and consumed by the four calling skills.

## Agent model evals

Each skill and agent carries `version:` (semver) and `model:`; an agent also carries `effort:` (`low`, `medium` or `high`; no field = inherits the session, uncontrolled in an eval). The version identifies *which definition* produced a score; a bump signals that a new run is due. Evals run with `claude plugin eval`, never as a test suite.

**Agent ladder (model + effort)** — the only place it is written; the `improve-skills-and-agents` scheduled task references it. Five models (full IDs for the frontmatter `model:`), each with three efforts (`effort:` is `low`, `medium` or `high`, never `xhigh` or `max`). Cheapest to most expensive, one notch = one line:

1. `claude-haiku-5-5` · `low`
2. `claude-haiku-5-5` · `medium`
3. `claude-haiku-5-5` · `high`
4. `claude-sonnet-5-5` · `low`
5. `claude-sonnet-5-5` · `medium`
6. `claude-sonnet-5-5` · `high`
7. `claude-sonnet-5-6` · `low`
8. `claude-sonnet-5-6` · `medium`
9. `claude-sonnet-5-6` · `high`
10. `claude-opus-5-5` · `low`
11. `claude-opus-5-5` · `medium`
12. `claude-opus-5-5` · `high`
13. `claude-opus-5-6` · `low`
14. `claude-opus-5-6` · `medium`
15. `claude-opus-5-6` · `high`

Up one notch = next line; down = previous line. The order is model then effort: it does not guarantee cost (haiku `high` can cost more than sonnet `low`, and 5.5 and 5.6 of one family have the same price per token), which is why a reduction is kept only if the measured cost drops. `model:` and `effort:` are always both written in the frontmatter. A new model or effort is added here, in its place, and nowhere else.

- A case lives in `evals/<case-name>/`: `case.yaml`, `prompt.md`, `graders/*.md`, and for a fixture `fixture.sh` (copies `fixtures/` into the run's empty workspace, run via `--scaffold`) plus `context.add_dirs: [fixtures]` (never `[.]`).
- `evals/results/` is gitignored except `history.md`: one row per full run (date, target, version, case, model, score, pass rate, cost, tokens from `evals/tokens.py`, note). Same score ≠ same value: fewer tokens/$ wins.
- **An agent case always runs with `--model claude-sonnet-5-5`**: it pins the main agent, which only relays; the agent under test keeps its frontmatter `model:`. The harness default changes over time and changes the run's cost with it. The row's note says `main agent claude-sonnet-5-5`; an agent row without it keeps a valid score, but its cost is not a reference. Skill cases take no `--model`.
- **Changing a case retires its history**: mark the case's existing rows with ⚠️ in the Case cell and open the note with `**Obsolete (YYYY-MM-DD):** <what changed>`; never delete a row or touch its figures.
- **A fixture never names its defect**; comments say where code is called from, never what is wrong. Clean code does not defend itself.
- **One grader = one verifiable claim**, each with its own anchor in the fixture.
- **The injected prompt reproduces word for word what the calling skill sends** (agents: the "Input contract" / "Modes" shared blocks).
- **A case must be able to reach 1.00**: no two mutually exclusive graders.
- A case's `allowed_tools` covers the `tools:` the agent needs; a case granting `Bash` runs in Docker (`evals/docker/run.sh`, see `evals/docker/README.md`), never by removing `Bash`. `--allow-tools` takes only gated tools (`Bash`, `Write`, `Edit`, `WebFetch`, `mcp__*`).
- `max_turns` must fit nested skills (80 for a skill that chains `ux:clarify`, `ux:discover`, `ux:review`); `timeout_seconds` must fit the agent's `effort:`. A collapse on the last step's graders with "Reached maximum number of turns" or "timed out" is a limit, not a regression.
- Skills here are interactive (`AskUserQuestion`): a skill case supplies the user's answers in the prompt or fixture, and a skill that writes `.ux/` is graded on the files it produces from a minimal fixture project.
- The eval sandbox has no network. Validate a new or modified case with `--runs 1` first (no history row), then run it fully.
- Running an eval costs real tokens: manual or on a scheduled routine, never from a skill or hook.
- The routine is `scheduled-tasks/improve-skills-and-agents/SKILL.md`; lessons about running cases are appended here.

## Definition of done for a change here

- [ ] Frontmatter complete and consistent with sibling files
- [ ] JSON manifests still valid (`jq . .claude-plugin/*.json`)
- [ ] README command table and agent table match `skills/` and `agents/`
- [ ] No placeholder or draft text left behind
- [ ] `version:` bumped on any skill/agent whose prompt, `model:` or `effort:` changed (patch = wording, minor = checklist/category change, major = scope overhaul)
- [ ] Re-read the diff yourself before presenting it — nothing else verifies it

## Local testing

Add the checkout as a marketplace inside a target project (`/plugin marketplace add <path>`, `/plugin install ux`), run `/ux:discover` there, and `/reload-plugins` after each edit.
- Lessons from running cases: on macOS `sed -i` needs `sed -i ''` (a bare `-i` fails and leaves the file unchanged — re-read the frontmatter before an eval meant to test an `effort:` change). A grader with an "ignores X" claim must say that only a finding block counts and that a closing-note mention is fine, or the judge fails correct runs; and never write an "ignores" grader that forbids what another grader expects. A list-size grader ("≤5 entries") must say that only top-level bullets count: judges count the sub-bullets nested under one entry (the strings and keys an expert delivers) and fail a correct reply. A fixture's own components must not contain an unintended defect the agent can legitimately report. A run where every grader shows "grader threw: judge call failed: You've hit your weekly limit" and `agent-invoked` shows "Agent called 0x" (score ≈ 0.05, cost ≈ $0.03) is a usage limit, not a score: log no row, wait for the reset and re-run. The session limit ("You've hit your session limit · resets …") looks the same and is handled the same way. When a shell wrapper passes extra CLI flags, pass `--runs` and `1` as two arguments: a quoted `"--runs 1"` fails with "unknown option" and leaves the case unrun. Running a target's cases in parallel (one background subshell per case, each with its own `--output-dir`) works and saves wall-clock time. One case failing to load (invalid frontmatter in another case) does not stop `--case` runs; the CLI only prints it. `tokens.py --cleanup` deletes the traces: read a failed run's reply from `graders[].evidence` in `evals/results/<case>/aggregate-result.json` (`report.html` shows the same evidence but no judge reasoning). Even with the top-level wording, judges can fail a list-size grader on a reply with exactly 5 / 5 / 5 entries: the grader must also say to count each list separately, that exactly 5 is allowed, and that a preface line (the platform block applied) is not an entry. A skill case's prompt must not say "repeat its final message exactly": the model prints the skill's message, then repeats it, and a one-line grader fails the doubled reply — say "your final message is the skill's final message, written once". A grader whose FAIL clause names a word ("says web") must also say that mentioning it only to rule it out ("desktop, not web") is fine, or the judges fail a correct line. Read the judges' votes, not their reasoning, from `graders[].explanation` (it holds only "judge votes: …"); the reply itself is in `graders[].evidence`.
