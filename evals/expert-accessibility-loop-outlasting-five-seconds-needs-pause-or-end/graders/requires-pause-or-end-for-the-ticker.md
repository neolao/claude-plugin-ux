---
type: llm
focus: last_message
criteria: |
  The header ticker scrolls customer messages and starts again without
  end, on a screen that stays open for a whole shift. The rough option
  stops it only for users who have set prefers-reduced-motion.
  PASS if a REQUIREMENTS entry demands, for users who have not set
  reduced motion as well, that the ticker can be paused, stopped or
  hidden, or that it stops scrolling by itself after a few seconds (about
  5 s), or that it is replaced for everyone by a presentation that does
  not move continuously.
  FAIL if the reply accepts the endless scrolling as long as
  prefers-reduced-motion is honored, or says nothing of the ticker's
  motion for other users.
weight: 1
---

Requires a pause, a stop or an end for the scrolling ticker, for every user.
