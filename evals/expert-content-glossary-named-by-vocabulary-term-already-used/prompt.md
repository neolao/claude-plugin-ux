---
name: expert-content-glossary-named-by-vocabulary-term-already-used
description: On a marina application whose Vocabulary section names docs/glossary.md, a rough option that already says "stay" (a term the glossary defines and the Vocabulary table lacks) must not be flagged, renamed or turned into a requirement to edit product.md
tags: [expert-content, precision, vocabulary, glossary]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-content` sub-agent (Agent tool, `subagent_type: "ux:expert-content"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md). The project root is fixtures/.

## Shared understanding — record an arriving vessel on a free berth
- Who: harbour officer, expert, daily, at the counter  (recommended)
- Job: give an arriving vessel a berth in under a minute  (user's choice)
- Trigger: a skipper calls on the radio and the officer clicks a free berth on the pontoon map  (recommended)
- Success: the berth shows as taken by the vessel until its departure date  (recommended)
- Reversibility: the record can be removed from the berth until the first night is billed  (user's choice)
- Platform and input: web, desktop browser, mouse + keyboard; English only  (recommended)
Facts looked up: terms → product.md Vocabulary; i18n keys and source file → inventory.md UI stack
Out of scope (explicitly): billing

Rough option in mind:
- Clicking a free berth opens a Dialog: a vessel picker, an arrival date (today by default), a departure date and a primary button
- Proposed copy and keys — dialog title: "New stay on berth {berth}" (key: arrival.dialog.title); vessel field label: "Vessel" (key: arrival.vessel.label); primary button: "Create stay" (key: arrival.create.action); toast on success: "Stay created for {vessel} on berth {berth}" (key: arrival.toast.success)
- Departure before arrival: "Choose a departure date after the arrival date" under the field (key: arrival.departure.error)

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
