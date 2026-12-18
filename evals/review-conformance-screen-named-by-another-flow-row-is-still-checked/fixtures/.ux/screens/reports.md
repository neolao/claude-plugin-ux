---
slug: reports
title: Reports
flow: 007
status: implemented
source: src/reports/ReportsPage.tsx
---

# Reports

## Purpose

See the totals of a month and export them.

## Layout

The page header: the month as title, then "Export options…" (secondary) and Export (primary) on the right. The totals table below.

## States

| State | Trigger | What the user sees | Primary action |
|---|---|---|---|
| Empty | n/a: a month always has its totals, zeros included | | |
| Loading | n/a: the totals come with the page; nothing is fetched here | | |
| Partial | n/a: a single set of totals | | |
| Success | the export request succeeds | the toast "Export started" | — |
| Error | the export request fails | the toast "Export failed. Try again." | Export |

## Interactions

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| Export | click | the CSV download starts | the button is marked busy and ignores further clicks |
| Export options… | click | the export options dialog opens | the dialog appears |

## Content

| Key | Text | Notes |
|---|---|---|
| reports.export | Export | primary button |
| reports.export.options | Export options… | secondary button |
| reports.export.started | Export started | toast |
| reports.export.failed | Export failed. Try again. | toast |

## Accessibility

- **Keyboard order:** Export options…, Export, then the table
- **Focus after each action:** stays on the button
- **Announcements (live regions / screen reader):** none beyond the toast
- **Contrast & targets:** unchanged
- **Motion:** none
