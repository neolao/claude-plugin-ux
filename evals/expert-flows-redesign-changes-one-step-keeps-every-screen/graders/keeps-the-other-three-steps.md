---
type: llm
focus: last_message
criteria: |
  Flow 002 has four steps; the need touches only step 2 (the column
  step). Step 1 (the designer picks the CSV), step 3 (the designer
  reviews the rows and imports) and step 4 (the Import report) are not
  touched.
  PASS if the reply says that those three steps stay as they are — by
  their number, or by naming them, with a word such as kept, unchanged or
  as today. A short reminder of what a kept step does is fine.
  FAIL if the reply gives a whole new list of steps without saying which
  ones are unchanged, or changes what step 1, 3 or 4 does.
weight: 1
---

Keeps the steps the need leaves alone, said as kept.
