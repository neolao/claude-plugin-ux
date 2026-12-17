---
name: expert-content-no-i18n-layer-strings-go-to-the-existing-module
description: On a one-language project whose strings all live in src/strings.ts, expert-content must send the new dialog's strings to that module and name them as its entries are, not to the new constants file the rough option proposes, and must not prescribe an i18n library
tags: [expert-content, recall, precision, localization, no-i18n-layer]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-content` sub-agent (Agent tool, `subagent_type: "ux:expert-content"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md). The project root is fixtures/.

## Shared understanding — lend a copy to a singer
- Who: librarian, occasional, weekly, in the rehearsal room with singers queuing  (recommended)
- Job: know who holds each copy  (user's choice)
- Trigger: a singer asks for a score at the start of rehearsal; the librarian clicks a free copy in the score list  (recommended)
- Success: the copy shows the singer's name in the score list  (recommended)
- Reversibility: a loan is ended from the same row when the copy comes back  (user's choice)
- Platform and input: web, laptop browser, mouse + keyboard; English only  (recommended)
Facts looked up: terms → product.md Vocabulary; where strings live → inventory.md UI stack, i18n line
Out of scope (explicitly): reminders for late returns

Rough option in mind:
- Clicking a free copy opens a Dialog: a singer picker and a primary button
- Proposed copy — dialog title: "Lend copy {number} of {score}" (LOAN_TITLE); primary button: "Lend copy" (LOAN_OK); notice on success: "Copy {number} lent to {singer}" (LOAN_DONE); the three constants kept in a new file beside the dialog, src/LoanDialog.strings.ts
- No singer chosen: "Choose the singer who takes this copy" under the picker

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
