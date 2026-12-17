---
slug: import-dialog
title: Import dialog
flow: 002
status: implemented
source: src/import/ImportDialog.tsx
---

# Import dialog

## Purpose

Bring the venue's fixture list into the show.

## Layout

The Wizard: step title, then the step's content (file summary, mapping table or rows table), then Cancel on the left and Back / Next on the right. The tables scroll inside the dialog.

## States

| State | Trigger | What the user sees | Primary action |
|---|---|---|---|
| Empty | n/a: the dialog opens with a file already picked | | |
| Loading | the file is being read | the step content replaced by a reading indicator | Cancel |
| Partial | some rows have an unknown fixture type | those rows marked in the rows table | Import |
| Success | the import ends | the dialog closes, the Import report opens | |
| Error | the file cannot be read | the reason in the step content, the file name kept | Back |

## Interactions

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| Mapping row | picks another column | the field is read from that column | the row shows the new column |
| Next | click | the next step | the step title changes |
| Import | click | the fixtures are added to the patch, on the host undo stack as one level | the button shows it is working |
| Cancel | click | the Wizard closes, file and mapping kept | the dialog closes |

## Content

| Key | Text | Notes |
|---|---|---|
| [title] | Import fixtures | |
| [step.mapping] | Columns | |
| [step.review] | Review | |
| [action.import] | Import | |

## Accessibility

- **Keyboard order:** step content, Cancel, Back, Next
- **Focus after each action:** the first control of the new step
- **Announcements (live regions / screen reader):** the step title on each step change
- **Contrast & targets:** as the Wizard component
- **Motion:** none
