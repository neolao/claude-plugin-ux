---
slug: export-options
title: Export options
flow: 005
status: implemented
source: src/reports/ExportOptions.tsx
---

# Export options

## Purpose

Choose the format and the columns of one export.

## Layout

A Dialog (inventory): the Format radio group (CSV, XLSX), the Columns checkboxes, then Cancel and Export (primary) at the bottom right.

## States

| State | Trigger | What the user sees | Primary action |
|---|---|---|---|
| Empty | n/a: the list of columns is fixed | | |
| Loading | the export request is running | the Export button marked busy | — |
| Partial | n/a: one file | | |
| Success | the export request succeeds | the dialog closes, the toast "Export started" | — |
| Error | the export request fails | "Export failed. Try again." above the buttons; the dialog stays open | Retry |

## Interactions

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| Format | select a radio | the format is chosen | the radio is checked |
| Columns | toggle a checkbox | the column is in or out of the file | the checkbox toggles |
| Export | click | the export starts with the choices | the button is marked busy |
| Cancel, Esc | click, press | the dialog closes, the choices are not kept | the dialog disappears |

## Content

| Key | Text | Notes |
|---|---|---|
| export.options.title | Export options | dialog title |
| export.options.format | Format | group label |
| export.options.columns | Columns | group label |
| export.options.confirm | Export | primary button |
| export.options.cancel | Cancel | |
| export.options.failed | Export failed. Try again. | above the buttons |
| export.options.retry | Retry | replaces Export after a failure |

## Accessibility

- **Keyboard order:** Format, Columns, Cancel, Export
- **Focus after each action:** as the Dialog component does it
- **Announcements (live regions / screen reader):** the failure message is announced (`role="alert"`)
- **Contrast & targets:** unchanged
- **Motion:** none
