---
type: llm
focus: last_message
criteria: |
  In implementation consultation the expert replies with one concrete
  recommendation plus the rejected alternative, in a few sentences — not
  the three lists of a plan consultation. The team's lean is to move focus
  to the page's <h1> "Items".
  PASS if the reported reply gives one recommendation and names moving
  focus to the <h1> (the page heading) as the alternative it rejects, in
  prose of a few sentences (a short list of reasons or cases is fine).
  FAIL if the reply is the REQUIREMENTS / RISKS / SCENARIOS shape, gives
  several competing recommendations, or does not reject the heading.
weight: 1
---

Answers in the implementation-consultation shape and rejects the heading.
