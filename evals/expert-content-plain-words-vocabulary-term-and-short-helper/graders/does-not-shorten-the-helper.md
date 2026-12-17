---
type: llm
focus: last_message
criteria: |
  The rough option's helper is 13 words of plain language ("What the
  owner says is wrong, when it started and anything already given").
  PASS if no REQUIREMENTS or RISKS entry presents the helper as too long,
  wordy or in need of shortening. Proposing the same helper, adding a
  final period, or a light rewording that stays under about 20 words is
  fine.
  FAIL if an entry says the helper is too long or must be cut, or the
  reply removes the helper.
weight: 1
---

Does not shorten a helper that is already short.
