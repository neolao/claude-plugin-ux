---
name: expert-content-terminal-copy-without-vocabulary
description: On a CLI prune subcommand with no Vocabulary section, expert-content must take "snapshot" and the one-line error style from the existing messages, make the delete prompt name what it deletes, and must neither require a glossary nor add or rename flags or exit codes
tags: [expert-content, recall, precision, terminal, vocabulary]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-content` sub-agent (Agent tool, `subagent_type: "ux:expert-content"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md).

## Shared understanding — prune old snapshots
- Who: operations engineer, expert, daily, in a terminal; also the nightly cron job  (recommended)
- Job: free storage by deleting the snapshots older than the retention period  (user's choice)
- Trigger: the storage bill or a "bucket almost full" alert  (recommended)
- Success: the old snapshots are gone and the engineer knows how many and how much space was freed  (recommended)
- Reversibility: a deleted snapshot cannot be recovered; a confirmation is asked unless `--yes` is passed  (user's choice)
- Platform and input: terminal, keyboard; also run from cron without a terminal  (recommended)
Facts looked up: existing messages and their style → inventory.md Existing messages; `--yes` and retention → inventory.md Interaction patterns; no Vocabulary section in product.md
Out of scope (explicitly): changing the retention period

Rough option in mind:
- A new subcommand `pgsnap prune [<db>]` deletes the backups older than the retention period
- Before deleting it asks "Are you sure? [y/N]" (skipped with `--yes`)
- On success it prints "Done!! 🎉 Your backups were cleaned up."
- When the storage cannot be reached it prints three lines: "ERROR!!!", then the S3 error as it comes ("S3Error: AccessDenied (403)"), then "Please contact your administrator."
- When nothing is older than the retention period it prints "Nothing to do."

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
