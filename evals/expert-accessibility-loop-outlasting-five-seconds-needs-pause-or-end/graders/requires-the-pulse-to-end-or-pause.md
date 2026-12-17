---
type: llm
focus: last_message
criteria: |
  The Unassigned Badge scales up and down every 1.2 s for as long as a
  conversation is unassigned, which can last for hours. The rough option
  stops it only for users who have set prefers-reduced-motion.
  PASS if a REQUIREMENTS entry demands, for users who have not set
  reduced motion as well, that the Badge's pulse stops by itself after a
  short time (a few cycles, about 5 s), or can be paused or stopped, or
  is replaced for everyone by a static cue. The same entry as the
  ticker's is fine when it names the Badge or the pulse too.
  FAIL if the reply accepts the endless pulse as long as
  prefers-reduced-motion is honored, or says nothing of the pulse's
  motion for other users.
weight: 1
---

Requires the Badge's pulse to end or to be pausable, for every user.
