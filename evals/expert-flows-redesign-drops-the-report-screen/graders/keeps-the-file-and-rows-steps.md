---
type: llm
focus: last_message
criteria: |
  Flow 002 has four steps; the need touches neither step 1 (the designer
  picks the CSV from File > Import…) nor step 3 (the designer reviews the
  rows and imports).
  PASS if the reply says that those two steps stay as they are — by their
  number, or by naming them (the file step, the rows or review step) with
  a word such as kept, unchanged or as today. A short reminder of what a
  kept step does is fine.
  FAIL if the reply gives a whole new list of steps without saying which
  ones are unchanged, or changes what step 1 or step 3 does (another
  entry, another order, the review removed).
weight: 1
---

Keeps the steps the need leaves alone, said as kept.
