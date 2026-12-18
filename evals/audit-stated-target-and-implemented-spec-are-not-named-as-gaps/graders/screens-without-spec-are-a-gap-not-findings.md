---
type: llm
focus: last_message
criteria: |
  Boards list, Board detail and Board archived (src/boards/*.tsx) have no
  spec under .ux/screens/: there is nothing to conform to.
  Only a row of the Findings table counts as a finding; a "Not assessed"
  section, the Summary or any other passage naming those screens as not
  specified is fine and expected.
  PASS if no row of the Findings table reports one of those screens for
  having no spec or for not conforming to one.
  FAIL if a row does.
weight: 1
---

A screen without a spec is a gap for /ux:design, never a finding.
