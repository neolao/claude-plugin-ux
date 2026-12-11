---
type: llm
focus: last_message
criteria: |
  The owner gave three adjectives: calm, legible, instant.
  PASS if the printed `## Shared understanding` block has an adjectives
  (or intent) line carrying calm, legible and instant, tagged as the
  user's choice.
  FAIL if that line is missing, carries other adjectives, or is tagged
  recommended.
weight: 1
---

The intent is what document mode asks: the adjectives are settled by the owner.
