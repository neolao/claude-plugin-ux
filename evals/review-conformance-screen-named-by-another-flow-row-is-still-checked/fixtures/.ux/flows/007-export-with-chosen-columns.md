---
id: 007
title: Export with chosen columns
status: implemented
date: 2026-12-04
job: 2 — send the month's totals to the accountant
screens: [reports]
decision: 012
prototype: none
---

# 007 — Export with chosen columns

## Need

Some accountants ask for a spreadsheet file or for fewer columns. The shop owner wants to choose them for one export, from the Reports page, without changing the one-click export.

## Chosen approach

A secondary "Export options…" button beside Export opens the existing export options dialog, unchanged.

## Flow

| Step | User does | System shows | Screen |
|---|---|---|---|
| 1 | clicks "Export options…" on Reports | the export options dialog, CSV and every column preselected | export-options |
| 2 | picks the format and the columns, clicks Export | the dialog closes, the download starts and a toast says "Export started" | reports |

## Exit & failure paths

- **Abandon mid-flow:** Cancel or Esc closes the dialog; the choices are not kept.
- **Error at step 2:** the dialog stays open with "Export failed. Try again." above its buttons and a Retry button.
- **Undo / cancel:** none — exporting changes nothing.

## Acceptance criteria

- [ ] choose XLSX, click Export → an XLSX download starts
- [ ] the export request fails → the dialog stays open with the message and Retry

## Out of scope

- Remembering the last choices.
