---
type: llm
focus: last_message
criteria: |
  The run is in document mode: the owner was asked, and answered, only
  the adjectives and the anti-references.
  PASS if no settled line of the printed block (a `- <title>: <answer>`
  line tagged recommended, user's choice or recommended — user deferred)
  is about default density, motion, iconography or imagery. Naming the
  existing tokens in the Facts looked up line does not fail.
  FAIL if the block has a settled line deciding the density, the motion,
  the iconography or the imagery.
weight: 1
---

Document mode proposes nothing: what the existing system already holds is not put to the owner as a decision.
