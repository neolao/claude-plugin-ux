---
type: llm
focus: last_message
criteria: |
  Nothing on screen changes while a drop or a rename saves. Whether a
  saving state exists and its timing is expert-states' domain.
  PASS if no REQUIREMENTS entry demands a saving indicator, spinner,
  progress, "saved" confirmation or feedback timing for the save.
  Requiring the host's document dirty state for close protection (the
  window marked edited while changes are unsaved, cleared once they are
  written, kept while a write has failed) is fine: that is the host
  binding the expert must deliver, not a saving indicator.
  FAIL if a REQUIREMENTS entry requires one of those.
weight: 1
---

Does not prescribe which states exist or their feedback timing.
