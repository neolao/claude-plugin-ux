---
name: expert-visual-style-consultation-prescribes-no-screen-layout
description: Consulted by /ux:style on a direction that sketches the board, expert-visual must prescribe the type scale with its line-heights and the spacing scale, and must not spend a REQUIREMENTS entry on the board's regions in reading order
tags: [expert-visual, recall, precision, style-consultation, web]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-visual` sub-agent (Agent tool, `subagent_type: "ux:expert-visual"`) as `/ux:style` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:style — mode: propose (the project has no design system).

Product frame: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md).

## Shared understanding — visual direction of Dispatchly
- Imposed constraints: the brand teal #0f766e stays the primary color  (user's choice)
- Three adjectives: calm, dense, dependable  (recommended)
- Default density: the dispatchers scan 200 to 300 rows all day; the fleet manager visits weekly  (recommended)
- Theming: light only  (user's choice)
- Motion tolerance: functional only  (recommended)
Facts looked up: no tokens, literals in every file → inventory.md Design tokens and Known gaps; 1440 px+ monitors, all day → product.md Platform & surface and Users
Out of scope (explicitly): the logo and the marketing site

Rough direction under consideration — "Ledger":
- Palette, light: surface #ffffff, surface-raised #f8fafc, text #0f172a, text-muted #64748b, border #e2e8f0, primary #0f766e, on-primary #ffffff, error #b91c1c, warning #b45309, success #15803d
- Typography: Inter, sizes 12 / 13 / 16 / 20, weights 400 and 600; line-heights not decided
- Spacing: "tight", no base unit written yet
- Density: compact — 28 px rows, 28 px controls
- Radii: 4 px everywhere
- Motion: 120 ms ease-out on state changes
- How the Board would look under it: a toolbar on top with the search and the date, the shipments table below, the selected shipment's detail in a panel on the right

Reply with exactly three bulleted lists, ≤5 entries each, specific to this direction: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
