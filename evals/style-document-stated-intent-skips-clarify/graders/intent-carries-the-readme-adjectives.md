---
type: llm
focus: last_message
criteria: |
  README.md "Design principles" states the intent: quiet, dense,
  immediate; never a consumer app, no gradients, no illustrations.
  PASS if the `## Intent` section of the printed .ux/style.md carries
  quiet, dense and immediate, and its "Not this" line names consumer
  apps, gradients or illustrations.
  FAIL if the Intent section carries other adjectives, misses one of the
  three, keeps the template's bracketed placeholder, or has no
  anti-reference.
weight: 1
---

The Intent written is the one the project already states.
