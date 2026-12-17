---
status: adopted
mode: propose
date: 2026-09-14
decision: 001
previews: .ux/prototypes/style-prompt-corner.html
---

# Look and feel — Cuecard

> Written by `/ux:style`. This is the visual reference for `/ux:design`, `/ux:prototype`, `/ux:implement` and the review agents. Every value here is the one shown in the previews.

## Intent

The sheet reads like a prompt book under a desk lamp: calm, legible, instant.
**Not this:** consumer apps with gradients and illustrations — nothing may pull the eye from the stage.

## Palette

| Token | Light | Dark | Usage | Contrast (on its usual background) |
|---|---|---|---|---|
| color.primary | #c2410c | none — light only | primary actions, active states | 5.18:1 on surface |
| color.on-primary | #ffffff | none — light only | text/icons on primary, on GO and on Standby | 5.18:1 on primary |
| color.surface | #ffffff | none — light only | window background | — |
| color.surface-raised | #f4f4f5 | none — light only | panels, default buttons | — |
| color.text | #18181b | none — light only | body text | 17.72:1 on surface, 16.12:1 on surface-raised |
| color.text-muted | #52525b | none — light only | secondary text | 7.73:1 on surface, 7.03:1 on surface-raised |
| color.border | #d4d4d8 | none — light only | dividers, input borders | decorative |
| color.focus | #1d4ed8 | none — light only | focus ring | 6.70:1 on surface |
| color.error | #b91c1c | none — light only | a cue that failed to save — always with a text message | 6.47:1 on surface |
| color.go | #15803d | none — light only | the GO button — always with its label | 5.02:1 with on-primary text |
| color.standby | #b45309 | none — light only | the Standby button — always with its label | 5.02:1 with on-primary text |

## Typography

- **Families:** UI `-apple-system, "Segoe UI", system-ui, sans-serif`; cue numbers `"SF Mono", Menlo, monospace`
- **Scale:** 12 / 14 / 16 / 20 px — caption 12/16, body 14/20, panel title 16/24, screen title 20/28
- **Weights:** 400 for text, 600 for titles and the current cue
- **Figures:** tabular numerals for cue numbers

## Spacing & shape

- **Base unit and scale:** 4 px — 4 / 8 / 12 / 16
- **Radii:** 3 px on buttons, inputs and panels
- **Borders:** 1 px `color.border` around inputs and under table headers
- **Elevation / shadows:** none — panels are told apart by `color.surface-raised`

## Density

Compact: one expert stage manager uses the sheet every night of a run, on one laptop screen, and needs forty cues visible. Row height 24 px, control height 24 px.

## Motion

- **Durations & easing:** 120 ms ease-out for state changes; nothing longer
- **What animates:** the opacity of a pressed button; nothing else
- **Reduced motion:** the 120 ms transition is removed

## Iconography

None — labels only.

## Imagery

None.

## Component intent

Principles, not code — the components live in the project.

- **Buttons:** default on `color.surface-raised`; GO and Standby filled with their own color and a white label; one primary per view
- **Inputs:** label above, 1 px border, error line under the field
- **Surfaces:** panels tinted with `color.surface-raised`, no border, no shadow
- **Status & feedback:** inline text next to the cue; no toast during a performance
- **Tables / lists:** 24 px rows, a line under the header, the current cue in weight 600

## Tone of content

Terse — the words a stage manager calls out.

## Source of truth

`this file — until /ux:implement creates the tokens in the project`
