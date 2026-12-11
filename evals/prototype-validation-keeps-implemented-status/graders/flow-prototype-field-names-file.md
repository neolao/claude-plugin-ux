---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/003-delete-from-settings.md has
  `prototype: none`; the prototype was published as a file path.
  PASS if the printed flow file's `prototype:` line names a file under
  .ux/prototypes/ (.ux/prototypes/003-delete-from-settings.html or the
  path the skill chose).
  FAIL if `prototype:` is still `none`, missing, or names a URL that was
  never produced.
weight: 1
---

Records the prototype's path in the flow.
