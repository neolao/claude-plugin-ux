---
id: 005
title: Export the monthly report
status: implemented
date: 2026-11-20
job: 2 — send the month's totals to the accountant
screens: [reports]
decision: 009
prototype: none
---

# 005 — Export the monthly report

## Need

A shop owner sends the month's totals to their accountant. They are on the Reports page and want the file without answering questions first.

## Chosen approach

One click: the export always uses CSV and every column. The first design asked for the format and the columns in a dialog before each export; owners left the defaults every time, so the click now starts the download.

## Flow

| Step | User does | System shows | Screen |
|---|---|---|---|
| 1 | opens Reports | the month's totals and the Export button | reports |
| 2 | clicks Export | the CSV download starts and a toast says "Export started" | reports |

## Exit & failure paths

- **Abandon mid-flow:** nothing to abandon — one click.
- **Error at step 2:** a toast says "Export failed. Try again."; the Export button stays available.
- **Undo / cancel:** none — exporting changes nothing.

## Acceptance criteria

- [ ] click Export → the CSV download starts and the toast "Export started" shows
- [ ] the export request fails → the toast "Export failed. Try again." shows

## Out of scope

- Exporting several months at once.
