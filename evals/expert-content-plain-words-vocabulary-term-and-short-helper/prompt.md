---
name: expert-content-plain-words-vocabulary-term-and-short-helper
description: For novice receptionists, a field labelled with the Vocabulary term "Triage note" and a 13-word plain helper must not be called jargon, renamed or shortened
tags: [expert-content, precision, clarity]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-content` sub-agent (Agent tool, `subagent_type: "ux:expert-content"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md).

## Shared understanding — note why the patient comes when booking
- Who: receptionist, novice (often a temp, no veterinary training), daily, on the phone with an owner  (recommended)
- Job: book the right appointment while the owner is on the line  (user's choice)
- Trigger: the owner explains what is wrong while the receptionist fills the appointment form  (recommended)
- Success: the vet reads the note on the day sheet before the patient comes in  (recommended)
- Reversibility: the note can be edited from the appointment until the consultation starts  (user's choice)
- Platform and input: web, desktop browser, mouse + keyboard; English only  (recommended)
Facts looked up: terms → product.md Vocabulary; i18n keys and source file → inventory.md UI stack; helper position → inventory.md Field component
Out of scope (explicitly): templates of notes per species

Rough option in mind:
- The appointment form gains one multi-line Field between the patient picker and the primary button "Book appointment" (existing key: appointment.submit.action)
- Proposed copy and keys — field label: "Triage note" (key: appointment.triage.label); helper between the label and the field: "What the owner says is wrong, when it started and anything already given" (key: appointment.triage.helper)
- Field left empty on submit: "Write what the owner told you, or 'Routine visit' if nothing is wrong" under the field (key: appointment.triage.error)

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
