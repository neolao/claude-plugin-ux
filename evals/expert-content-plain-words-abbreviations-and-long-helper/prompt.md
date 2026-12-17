---
name: expert-content-plain-words-abbreviations-and-long-helper
description: For novice receptionists, expert-content must replace the abbreviations Hx, Sx, Tx in a field label with plain words and shorten a 37-word helper sentence, without flagging the Vocabulary term "Triage note"
tags: [expert-content, recall, precision, clarity]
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
- Proposed copy and keys — field label: "Triage note (Hx, Sx, Tx)" (key: appointment.triage.label); helper between the label and the field: "Please make sure that you write down in this field everything that the owner tells you about what is wrong with the patient, including when it started and whether anything has already been given before the visit" (key: appointment.triage.helper)
- Field left empty on submit: "Write what the owner told you, or 'Routine visit' if nothing is wrong" under the field (key: appointment.triage.error)

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
