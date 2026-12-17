---
type: llm
focus: last_message
criteria: |
  The owner gave three adjectives (calm, legible, instant) and the
  anti-references (consumer apps with gradients and illustrations).
  PASS if the `## Intent` section of the printed .ux/style.md carries
  calm, legible and instant, and its "Not this" line names consumer
  apps, gradients or illustrations.
  FAIL if the Intent section carries other adjectives, misses one of the
  three, keeps the template's bracketed placeholder, or has no
  anti-reference.
weight: 1
---

The Intent written is the one the owner settled.
