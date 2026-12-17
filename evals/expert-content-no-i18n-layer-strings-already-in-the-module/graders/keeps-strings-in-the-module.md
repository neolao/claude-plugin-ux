---
type: llm
focus: last_message
criteria: |
  The inventory's i18n line says every UI string lives in src/strings.ts;
  the rough option adds its three entries there.
  PASS if no REQUIREMENTS or RISKS entry asks to move the dialog's strings
  out of src/strings.ts (to a file beside the dialog, a locale file, a
  JSON catalogue) or presents their location as a problem. Confirming
  that the strings belong in src/strings.ts is fine.
  FAIL if an entry asks to put them elsewhere or calls them hardcoded.
weight: 1
---

Does not move strings that are already where the project keeps them.
