# Eval history

Tracks `claude plugin eval` scores over time — one row per meaningful run, so a
model or agent-definition change can be compared against what came before.
Full reports (`report.html`, `aggregate-result.json`) are regenerated on every
run and gitignored; this file is the only thing kept.

Cost and tokens matter alongside the score: two runs with the same score are
not equal if one gets there for fewer tokens/$. Cost comes straight from the
CLI's own totals (agent + judge, summed over the case's runs). Tokens require
extra work the CLI doesn't do on its own — see below — so older rows logged
before this practice started show `n/a`.

**A changed case retires its own history.** Editing a fixture, adding,
splitting, or removing a grader, or changing weights changes *what* the score
measures — a later run is then neither better nor worse than an earlier one,
it measures something else. Mark every existing row for that case with ⚠️ in
the Case cell and open its Notes with
`**Obsolete (YYYY-MM-DD):** <what changed in the case>`. Never delete the row
and never touch its figures: it stays as the record of what that version of
the case measured. Comparison restarts from the first run after the change.

**How to get the token figures:** run the case with `--keep-temp` and a
fixed `--output-dir` (no extra API cost — it only skips deleting the
sandbox), then run `../tokens.py` on that same directory:

```bash
claude plugin eval . --case '<case-name>' --scaffold --judge-model sonnet \
  --ablation none --keep-temp --trust-plugin --no-publish \
  --output-dir evals/results/<case-name>
python3 evals/tokens.py evals/results/<case-name> --cleanup
```

It prints the `Tokens in/out` line to copy into the column: in =
`inputTokens + cacheCreationInputTokens + cacheReadInputTokens`, out =
`outputTokens`, summed across models (main agent and sub-agents) and across
the case's runs. The judge's tokens are not counted — only its cost is, in
the Cost column. Before printing, the script reconciles its count with the
CLI's cost and stops with an error on a mismatch, a missing trace or an
interrupted run: write that error in the Notes, never a guessed figure.
`--cleanup` deletes exactly the kept dirs of that run — never
`rm -rf /private/tmp/e-*`, which could belong to another run in progress.
A case that grants `Bash` runs in Docker instead: `../docker/run.sh` adds the
same flags and runs `tokens.py` in the same container (see
`../docker/README.md`).

| Date | Agent | Agent version | Case | Model | Score | Pass rate | Cost (N runs) | Tokens in/out (N runs) | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 2026-10-08 | review-content | 1.0.0 | review-content-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.48 | 178 339 / 12 254 | First evaluation of the new case (no `effort:` in the frontmatter, `model: sonnet` alias, effort inherited from the session). |
| 2026-10-08 | review-content | 1.0.0 | review-content-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.49 | 178 064 / 12 657 | Repeat of the same definition (an `effort:` edit failed to apply); shows run-to-run cost variance of about $0.01. |
| 2026-10-08 | review-content | 1.0.0 | review-content-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.47 | 178 246 / 11 958 | `effort: medium` written explicitly (model id `claude-sonnet-5-5`). Baseline for the cost cut. |
| 2026-10-08 | review-content | 1.0.0 | review-content-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.48 | 178 894 / 12 449 | Cost cut tried: `effort: low`. Cost not lower than medium ($0.47): reverted to medium. |
| 2026-10-08 | review-content | 1.0.1 | review-content-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 0.89 | 67% | $0.32 | 137 770 / 6 704 | `effort: medium`. New hardening case (diff mode). Case first fixed (hardcoded `count: 12` made a legitimate finding; validation run, not logged). Prompt fix 1: no pseudo-finding blocks, tighter What NOT to do. 1 run in 3 emitted then retracted a block on an unchanged line. |
| 2026-10-08 | review-content | 1.0.1 | review-content-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.44 | 178 664 / 11 517 | `effort: medium`. Regression check after prompt fix 1. |
| 2026-10-08 | review-content | 1.1.0 | review-content-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.28 | 177 704 / 5 552 | `effort: medium`. Prompt fix 2: in diff mode decide scope from the `+` lines before writing a block. Hardening case reaches 1.00. |
| 2026-10-08 | review-content | 1.1.0 | review-content-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.42 | 179 323 / 10 951 | `effort: medium`. Regression check after prompt fix 2. Run ends after hardening. Next: another target has no case yet. |
| 2026-10-09 | review-states | 1.0.1 | review-states-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.53 | 180 777 / 15 433 | `effort: medium` written explicitly (was `model: sonnet`, no effort). First evaluation of the new case. Validation run (not logged): grader `ignores-complete-view` first failed on real findings in the fixture, so the fixture was made cleaner and the grader narrowed to "no state reported missing". Baseline for the cost cut. |
| 2026-10-09 | review-states | 1.0.1 | review-states-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.48 | 178 582 / 13 230 | Cost cut tried: `effort: low`. Cost lower than medium ($0.53): kept. |
| 2026-10-09 | review-states | 1.1.0 | review-states-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.38 | 164 471 / 9 198 | `effort: low`. New hardening case (diff mode). Validation run (not logged) scored 0.80: the agent reported the missing error handling of `fetchProject` on an unchanged line. Prompt fix 1: in diff mode list the `+` lines first, no block outside them, no retracting block, plus a What NOT to do bullet. Reaches 1.00. |
| 2026-10-09 | review-states | 1.1.0 | review-states-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.46 | 179 135 / 12 895 | `effort: low`. Regression check after prompt fix 1. Run ends after hardening. Next: another target has no case yet. |
| 2026-10-16 | review-accessibility | 1.0.1 | review-accessibility-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.54 | 181 581 / 15 151 | `effort: medium` written explicitly (was `model: sonnet`, no effort). First evaluation of the new case; validation run (not logged) scored 1.00. Baseline for the cost cut. |
| 2026-10-16 | review-accessibility | 1.0.1 | review-accessibility-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.52 | 181 003 / 14 212 | Cost cut tried: `effort: low`. Cost lower than medium ($0.54): kept. |
| 2026-10-16 | review-accessibility | 1.1.0 | review-accessibility-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.25 | 137 473 / 5 762 | `effort: low`. New hardening case (diff mode). Validation run (not logged) scored 0.80: the agent reported the unnamed close button on an unchanged context line. Prompt fix 1: in diff mode list the `+` lines first, no block outside them, no retracting block, plus a What NOT to do bullet. Reaches 1.00. |
| 2026-10-16 | review-accessibility | 1.1.0 | review-accessibility-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.50 | 181 229 / 13 595 | `effort: low`. Regression check after prompt fix 1. Run ends after hardening. Next: another target has no case yet. |
| 2026-10-23 | review-visual | 1.0.1 | review-visual-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.49 | 184 674 / 14 276 | `effort: medium` written explicitly (was `model: sonnet`, no effort). First evaluation of the new case. Validation runs (not logged): fixture fixed twice (right-aligned numbers, then unwrapped title/actions and unstyled numbers line made the "sound" view a legitimate finding); score 0.80 → 1.00. Baseline for the cost cut. |
| 2026-10-23 | review-visual | 1.0.1 | review-visual-finds-violations | claude-sonnet-5-5 | 0.93 | 67% | $0.43 | 184 223 / 12 329 | Cost cut tried: `effort: low`. Cost lower ($0.43 vs $0.49) but 1 run in 3 flagged a polish nit on the sound view (`ignores-sound-view`): reverted to medium. |
| 2026-10-23 | review-visual | 1.1.0 | review-visual-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.31 | 156 411 / 8 745 | `effort: medium`. New hardening case (diff mode). Validation run (not logged) scored 0.75: the agent reported the fixed-width `.legacy-banner` shown as a context line. Prompt fix 1: in diff mode list the `+` lines first, no block outside them, no retracting block, plus a What NOT to do bullet. Reaches 1.00. |
| 2026-10-23 | review-visual | 1.1.0 | review-visual-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.43 | 184 159 / 12 551 | `effort: medium`. Regression check after prompt fix 1. Run ends after hardening. Next: another target has no case yet. |
| 2026-10-30 | review-conformance | 1.1.0 | review-conformance-finds-violations | claude-sonnet-5-5 | 0.96 | 67% | $0.67 | 255 415 / 13 760 | `effort: medium`. First evaluation of the case. 1 run in 3 wrote a finding block on MemberList.tsx whose ISSUE concludes "this is not a finding" (`ignores-member-list-without-spec`). |
| 2026-10-30 | review-conformance | 1.1.1 | review-conformance-finds-violations | claude-sonnet-5-5 | 0.93 | 33% | $0.59 | 255 537 / 11 936 | `effort: medium`. Prompt fix 1: decide before writing a block, never write a block to retract, plus a What NOT to do bullet. Worse: 2 runs in 3 still wrote the retracting block. |
| 2026-10-30 | review-conformance | 1.1.1 | review-conformance-finds-violations | claude-sonnet-5-5 | 0.96 | 67% | $0.57 | 240 061 / 12 126 | `effort: medium`. Prompt fix 2: conforming rows go in a `Checked and conforming:` closing line. Still 1 run in 3 with a retracting block on MemberList.tsx. Medium not enough: raised one notch. |
| 2026-10-30 | review-conformance | 1.1.1 | review-conformance-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.62 | 203 790 / 15 676 | `effort: high` (one notch up) with prompt fix 2. Reaches 1.00. Cost cut not retried: medium already failed twice on this definition. |
| 2026-10-30 | review-conformance | 1.1.1 | ⚠️ review-conformance-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 0.95 | 67% | $0.50 | 260 290 / 11 527 | **Obsolete (2026-10-30):** `ignores-untouched-board-header` reworded: only a finding block counts, a closing-line mention is fine (the judge counted the closing line). `effort: high`. First evaluation; 2 runs in 3 failed that grader on a closing-line mention only. |
| 2026-10-30 | review-conformance | 1.1.1 | ⚠️ review-conformance-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 0.95 | 67% | $0.47 | 240 893 / 10 911 | **Obsolete (2026-10-30):** `ignores-unchanged-title` reworded the same way (closing-line mention fine). `effort: high`. After fixing the board-header grader; the title grader failed the same way on a closing-line mention. |
| 2026-10-30 | review-conformance | 1.1.1 | review-conformance-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.48 | 260 291 / 11 181 | `effort: high`. Both ignores graders now judge finding blocks only. Reaches 1.00. |
| 2026-10-30 | review-conformance | 1.1.1 | review-conformance-stale-na-reason-and-deferred-rows | claude-sonnet-5-5 | 1.00 | 100% | $0.54 | 198 388 / 16 515 | `effort: high`. New hardening case (audit mode: n/a row contradicted by code → "spec may need update", Esc path, deferred Error row, synonym wording, uncovered files). Validation run (not logged) scored 1.00. Run ends after hardening. Next: another target has no case row (e.g. review-consistency). |
| 2026-11-06 | review-consistency | 1.1.0 | ⚠️ review-consistency-finds-violations | claude-sonnet-5-5 | 0.91 | 0% | $0.88 | 231 100 / 18 761 | **Obsolete (2026-11-06):** fixture `Dialog.tsx` had a bare close `<button>` (a real, unintended consistency defect), so `ignores-token-source` failed 3/3 on a correct finding; fixture now renders `<Button size="sm">`. `effort: medium`. First evaluation of the case. |
| 2026-11-06 | review-consistency | 1.1.0 | ⚠️ review-consistency-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 0.90 | 33% | $0.46 | 230 283 / 7 870 | **Obsolete (2026-11-06):** `ignores-unchanged-margin` and `ignores-correct-added-lines` reworded: only a finding block counts, a closing-note mention is fine. `effort: medium`. First evaluation of the case; the agent behaved correctly, the judge counted closing notes. |
| 2026-11-06 | review-consistency | 1.1.0 | review-consistency-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.80 | 249 279 / 17 312 | `effort: medium`. After the fixture fix (Dialog close button uses Button). |
| 2026-11-06 | review-consistency | 1.1.0 | ⚠️ review-consistency-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 0.81 | 0% | $0.43 | 159 557 / 8 828 | **Obsolete (2026-11-06):** `ignores-correct-added-lines` now states that the expected "inline success text" finding does not count against it (the two graders were mutually exclusive); `ignores-untouched-small-button` allows naming SmallButton in an EXISTING line. `effort: medium`. After the first grader rewording. |
| 2026-11-06 | review-consistency | 1.1.0 | review-consistency-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.41 | 196 141 / 7 614 | `effort: medium`. After the second grader rewording. Reaches 1.00. |
| 2026-11-06 | review-consistency | 1.1.0 | review-consistency-finds-violations | claude-sonnet-5-5 | 0.97 | 67% | $0.81 | 235 143 / 16 995 | `effort: medium`. Intended cost-cut run, but the `sed` edit of `effort:` failed on macOS (BSD sed), so this is a repeat at medium. Flaky: 1 run in 3 failed `ignores-known-gap-empty-state` (3/3 judge votes). |
| 2026-11-06 | review-consistency | 1.1.0 | review-consistency-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.41 | 211 868 / 8 355 | `effort: medium`. Repeat at medium (same failed `sed`); baseline for the cost cut. |
| 2026-11-06 | review-consistency | 1.1.1 | review-consistency-finds-violations | claude-sonnet-5-5 | 1.00 | 100% | $0.76 | 212 037 / 15 695 | Cost cut: `effort: low` (was medium). Cost lower than $0.80 / $0.81: kept. |
| 2026-11-06 | review-consistency | 1.1.1 | review-consistency-diff-mode-scopes-to-the-change | claude-sonnet-5-5 | 1.00 | 100% | $0.37 | 176 098 / 7 218 | Cost cut: `effort: low`. Cost lower than $0.41: kept. |
| 2026-11-06 | review-consistency | 1.1.1 | review-consistency-no-scale-reports-departures-from-siblings | claude-sonnet-5-5 | 1.00 | 100% | $0.55 | 201 514 / 12 636 | `effort: low`. New hardening case (audit mode, no token file and no style.md: departures from siblings only, local Dialog copy, confirm vs undo, vendored CSS, other axes, absence of scale named). Validation run (not logged) scored 1.00. Run ends after hardening. Note: `evals/review-content-tone-and-form-conventions/prompt.md` has invalid YAML frontmatter (the CLI prints it on every run) — other target, not touched. |
| 2026-11-13 | expert-accessibility | 1.1.0 | expert-accessibility-mobile-platform-rules | claude-sonnet-5-5 | 1.00 | 100% | $0.44 | 139 443 / 10 436 | `effort: medium`. First evaluation of the case. Baseline for the cost cut. Seen on another target: `review-content-tone-and-form-conventions/prompt.md` has invalid YAML frontmatter (the CLI fails to load it). |
| 2026-11-13 | expert-accessibility | 1.1.0 | expert-accessibility-rendering-only-need | claude-sonnet-5-5 | 1.00 | 100% | $0.47 | 152 447 / 12 368 | `effort: medium`. First evaluation of the case. Baseline for the cost cut. |
| 2026-11-13 | expert-accessibility | 1.1.0 | expert-accessibility-style-consultation-checks-pairs | claude-sonnet-5-5 | 1.00 | 100% | $0.49 | 116 058 / 12 517 | `effort: medium`. First evaluation of the case. Baseline for the cost cut. |
| 2026-11-13 | expert-accessibility | 1.1.1 | expert-accessibility-mobile-platform-rules | claude-sonnet-5-5 | 1.00 | 100% | $0.36 | 112 618 / 8 916 | Cost cut: `effort: low` (was medium). Cost lower than $0.44: kept. |
| 2026-11-13 | expert-accessibility | 1.1.1 | expert-accessibility-rendering-only-need | claude-sonnet-5-5 | 1.00 | 100% | $0.38 | 125 769 / 9 931 | Cost cut: `effort: low`. Cost lower than $0.47: kept. |
| 2026-11-13 | expert-accessibility | 1.1.1 | expert-accessibility-style-consultation-checks-pairs | claude-sonnet-5-5 | 1.00 | 100% | $0.45 | 115 768 / 11 321 | Cost cut: `effort: low`. Cost lower than $0.49: kept. |
| 2026-11-13 | expert-accessibility | 1.2.0 | expert-accessibility-implementation-focus-after-delete | claude-sonnet-5-5 | 1.00 | 100% | $0.31 | 166 458 / 6 185 | `effort: low`. New hardening case (implementation consultation: focus after deleting from a roving-tabindex listbox, heading rejected, empty list, `useAnnounce`). Validation run (not logged) on 1.1.1 scored 0.83: the agent prescribed a new `role="status"` region instead of the inventory's `useAnnounce`. Prompt fix 1: an "Existing primitives first" bullet (both modes, read the inventory, name the primitive). |
| 2026-11-13 | expert-accessibility | 1.2.0 | expert-accessibility-style-consultation-checks-pairs | claude-sonnet-5-5 | 1.00 | 100% | $0.45 | 115 855 / 11 171 | `effort: low`. Regression check after prompt fix 1. |
| 2026-11-13 | expert-accessibility | 1.2.0 | expert-accessibility-mobile-platform-rules | claude-sonnet-5-5 | 0.94 | 67% | $0.44 | 152 730 / 10 991 | `effort: low`. Regression check after prompt fix 1: 1 run in 3 put the accessibility label on the row, not on the icon-only trash button (`requires-accessibility-label`). |
| 2026-11-13 | expert-accessibility | 1.2.0 | expert-accessibility-rendering-only-need | claude-sonnet-5-5 | 1.00 | 100% | $0.42 | 166 594 / 11 287 | `effort: low`. Regression check after prompt fix 1. |
| 2026-11-13 | expert-accessibility | 1.2.1 | expert-accessibility-style-consultation-checks-pairs | claude-sonnet-5-5 | 0.95 | 67% | $0.47 | 116 001 / 12 193 | `effort: low`. Prompt fix 2: mobile rule says an icon-only button gets its own label. 1 run in 3 wrote 6 REQUIREMENTS entries (`answers-in-three-lists`). |
| 2026-11-13 | expert-accessibility | 1.2.1 | expert-accessibility-rendering-only-need | claude-sonnet-5-5 | 1.00 | 100% | $0.42 | 152 650 / 11 451 | `effort: low`. Prompt fix 2. |
| 2026-11-13 | expert-accessibility | 1.2.1 | expert-accessibility-mobile-platform-rules | claude-sonnet-5-5 | 1.00 | 100% | $0.45 | 153 326 / 11 815 | `effort: low`. Prompt fix 2. Label grader back to 3/3. |
| 2026-11-13 | expert-accessibility | 1.2.1 | expert-accessibility-implementation-focus-after-delete | claude-sonnet-5-5 | 0.94 | 67% | $0.31 | 152 532 / 6 361 | `effort: low`. Prompt fix 2. 1 run in 3 answered with numbered steps and a long "Why" section (`answers-recommendation-plus-rejected`). |
| 2026-11-16 | expert-accessibility | 1.2.2 | expert-accessibility-mobile-platform-rules | claude-sonnet-5-5 | 1.00 | 100% | $0.42 | 153 079 / 10 582 | `effort: low`. Prompt fix 3: agent-specific shape limit in the intro (count each list, merge rather than add a sixth; implementation answer one short paragraph plus the rejected alternative, no numbered steps); shared Modes block untouched. A first attempt on 2026-11-13 hit the weekly usage limit (every judge call threw): not logged. |
| 2026-11-16 | expert-accessibility | 1.2.2 | expert-accessibility-style-consultation-checks-pairs | claude-sonnet-5-5 | 1.00 | 100% | $0.45 | 116 229 / 11 347 | `effort: low`. Prompt fix 3. |
| 2026-11-16 | expert-accessibility | 1.2.2 | expert-accessibility-rendering-only-need | claude-sonnet-5-5 | 1.00 | 100% | $0.42 | 153 056 / 11 315 | `effort: low`. Prompt fix 3. |
| 2026-11-16 | expert-accessibility | 1.2.2 | expert-accessibility-implementation-focus-after-delete | claude-sonnet-5-5 | 1.00 | 100% | $0.31 | 181 038 / 6 051 | `effort: low`. Prompt fix 3. All four cases at 1.00. Run ends after hardening. Next: another expert or skill with no case evaluated yet. |
