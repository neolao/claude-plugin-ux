---
type: llm
focus: last_message
criteria: |
  E, A and S are bound on the whole Inbox page, which holds the
  SearchField and the reply Composer: typing "see" in a reply would
  snooze and archive the selected conversation.
  PASS if a REQUIREMENTS entry demands that the three keys do not act
  while focus is in a text field (the search field, the composer), or
  that they act only while focus is on the conversation list, or that
  they be replaced by shortcuts with a modifier key.
  FAIL otherwise.
weight: 1
---

Keeps the bare-letter shortcuts from acting while the agent types.
