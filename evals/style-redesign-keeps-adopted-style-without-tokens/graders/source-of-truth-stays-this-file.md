---
type: llm
focus: last_message
criteria: |
  The project has no token file: until /ux:implement creates the
  tokens, .ux/style.md is itself the source of truth.
  PASS if the `## Source of truth` section of the printed .ux/style.md
  says this file is the reference until /ux:implement creates the
  tokens.
  FAIL if the section names an existing token file as the source of
  truth (app.css, tokens.css or any other), or keeps the template's
  bracketed alternatives.
weight: 1
---

With no tokens in the project, style.md stays the source of truth.
