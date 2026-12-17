# UI inventory — Plotboard

## UI stack

- **Framework / UI layer:** React 18 + TypeScript
- **Component library / design system:** in-house `src/components/`
- **Routing / navigation:** react-router
- **i18n:** none

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Projects list | `/projects` (main nav) | src/pages/Projects.tsx | browse live projects; an "Archived" filter shows archived ones | |
| Project | `/projects/:id` | src/pages/Project.tsx | tasks and files of one project | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| ProjectRow | src/components/ProjectRow.tsx | one project in the list, with its "…" menu | default, archived |
| ConfirmDialog | src/components/ConfirmDialog.tsx | a modal asking the user to confirm an action | default, danger |
| Toast | src/components/Toast.tsx | a short message with an optional action | info, success |

## Interaction patterns in use

- row actions live in the row's "…" menu
- archived projects are listed under the Archived filter of the Projects list, where each one can be unarchived
- a Toast stays 10 s; its action button is optional
