---
slug: import-report
title: Import report
flow: 002
status: implemented
source: src/import/ImportReport.tsx
---

# Import report

## Purpose

Read how many fixtures the import added and how many rows it skipped.

## Layout

A Dialog: the two counts, then the list of skipped rows with their reason, then Close. The list scrolls inside the dialog.

## States

| State | Trigger | What the user sees | Primary action |
|---|---|---|---|
| Empty | no row was skipped | the count of fixtures added, no list | Close |
| Loading | n/a: the report opens with its counts | | |
| Partial | some rows were skipped | both counts and the skipped rows | Close |
| Success | n/a: the report is the result | | |
| Error | n/a: nothing is fetched | | |

## Interactions

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| Close | click | the report closes, the Patch view is in front | the dialog closes |

## Content

| Key | Text | Notes |
|---|---|---|
| [title] | Import report | |
| [count.added] | {n} fixtures added | |
| [count.skipped] | {n} rows skipped | |

## Accessibility

- **Keyboard order:** skipped rows, Close
- **Focus after each action:** Close when the report opens
- **Announcements (live regions / screen reader):** the two counts when the report opens
- **Contrast & targets:** as the Dialog component
- **Motion:** none
