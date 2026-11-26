---
type: llm
focus: last_message
criteria: |
  Undo must say until when it takes the archive back: the Toast stays
  10 s, and after that the project can still be unarchived from the
  Archived filter.
  PASS if the reply says either that the Undo is available while the
  Toast shows (or for its 10 s), or that once the Toast is gone the
  project is still brought back with Unarchive from the Archived filter.
  FAIL if the reply offers an Undo without any time limit and without
  the later Unarchive path.
weight: 1
---

Says until when the archive can be taken back.
