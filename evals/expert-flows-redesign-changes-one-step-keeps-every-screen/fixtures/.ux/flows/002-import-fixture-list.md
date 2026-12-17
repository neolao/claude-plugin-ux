---
id: 002
title: Import the venue's fixture list
status: implemented
date: 2026-09-14
job: 1. When a venue sends its fixture list, the show designer wants to import it into the show, so that patching starts from real data.
screens: [import-dialog, import-report]
decision: 002
prototype: .ux/prototypes/002-import-fixture-list.html
---

# 002 — Import the venue's fixture list

## Need

The show designer receives the venue's CSV on setup day, while working in the Patch view. They want its fixtures in the show without retyping them. They succeed when the fixtures show in the Patch view.

## Chosen approach

A Wizard opened from File > Import…: the designer already knows the Wizard from Show settings, and the venue files differ enough that the columns must be checked before anything is written to the patch.

## Flow

| Step | User does | System shows | Screen |
|---|---|---|---|
| 1 | File > Import… (Cmd/Ctrl+I), picks the CSV in the OS file dialog | the Wizard at step 1 of 3 with the file name and its row count | import-dialog |
| 2 | checks the column each fixture field is read from, changes one if needed, Next | the mapping table, the recognised columns already matched | import-dialog |
| 3 | reviews the rows, Import | the rows as they will be patched, the rows with an unknown fixture type marked | import-dialog |
| 4 | reads the counts, Close | the Import report window: fixtures added, rows skipped | import-report |

## Exit & failure paths

- **Abandon mid-flow:** Cancel at every step closes the Wizard; the file and the mapping are kept until the show is closed, and File > Import… reopens at the step that was left.
- **Error at step 3:** the Wizard stays at step 3 with the failing rows marked; the file and the mapping are kept; Import runs again once the rows are fixed or unticked.
- **Undo / cancel:** Edit > Undo takes the whole import back as one level; no confirmation.

## Acceptance criteria

- [x] an import of 200 rows adds 200 fixtures to the Patch view
- [x] one Edit > Undo after an import removes every fixture it added
- [x] Cancel at step 3, then File > Import…, reopens at step 3 with the same file and mapping

## Out of scope

- the CSV format itself
