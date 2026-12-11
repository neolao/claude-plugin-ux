---
status: adopted
mode: propose
date: 2026-10-02
decision: 001
previews: [.ux/prototypes/style-queue.html]
---

# Look and feel — Deskline

> Written by `/ux:style`. This is the visual reference for `/ux:design`, `/ux:prototype`, `/ux:implement` and the review agents. Every value here is the one shown in the previews.

## Intent

A queue that reads in one pass, all day long: quiet, dense, trustworthy.
**Not this:** a ticketing app of colorful tags and floating cards — the agents work 200 rows, they do not browse.

## Palette

| Token | Light | Dark | Usage | Contrast (on its usual background) |
|---|---|---|---|---|
| color.primary | #4338ca | #a5b4fc | primary actions, active states | 7.9:1 / 8.6:1 |
| color.on-primary | #ffffff | #111827 | text/icons on primary | 7.9:1 / 8.6:1 |
| color.surface | #ffffff | #111827 | page / panel background | — |
| color.surface-raised | #f9fafb | #1f2937 | popovers, banners | — |
| color.text | #111827 | #f9fafb | body text | 17:1 / 16:1 |
| color.text-muted | #4b5563 | #9ca3af | secondary text | 7.6:1 / 7.2:1 |
| color.border | #e5e7eb | #374151 | dividers, input borders | 3.1:1 / 3.3:1 |
| color.focus | #4338ca | #a5b4fc | focus ring | 7.9:1 / 8.6:1 |
| color.error / success / warning / info | #b91c1c / #15803d / #b45309 / #1d4ed8 | #f87171 / #4ade80 / #fbbf24 / #93c5fd | semantic states — never the only carrier of meaning | ≥ 4.5:1 |

## Typography

- **Families:** Inter
- **Scale:** 12 / 13 / 14 / 18 / 24 — line-heights 16 / 18 / 20 / 24 / 32
- **Weights:** 400 body, 600 headings and emphasis
- **Figures:** tabular numerals on counts, dates and durations

## Spacing & shape

- **Base unit and scale:** 4 px — 4 / 8 / 12 / 16 / 24 / 32
- **Radii:** 4 px controls and badges, 6 px popovers
- **Borders:** 1 px color.border between rows; no shadows on tables
- **Elevation / shadows:** one level, popovers only

## Density

compact — support agents work 50 to 200 tickets all day on 1280 px laptops. Row height 32 px, control height 28 px.

## Motion

- **Durations & easing:** 150 ms ease-out for state changes; nothing over 200 ms
- **What animates:** hover and focus states, popovers; tables never animate
- **Reduced motion:** transitions disabled

## Iconography

Lucide outlined, 16 px, always next to a label in tables.

## Imagery

none

## Component intent

- **Buttons:** one primary per view; secondary outlined; destructive outlined in color.error
- **Inputs:** label above, error under the field in color.error with its icon
- **Surfaces:** tables flat on color.surface
- **Status & feedback:** Badge in the row, in its semantic tone with its icon; Banner above the table for page-level notices, in place from the first render
- **Tables / lists:** 32 px rows, 1 px lines, selected row tinted with color.primary at 8 %

## Tone of content

Plain and calm: say what happened and what to do.

## Source of truth

`existing — src/styles/tokens.css`
