# UI inventory — Billbook

## UI stack

- **Framework / UI layer:** React 18 + TypeScript
- **Component library / design system:** in-house `src/components/`
- **Routing / navigation:** react-router
- **i18n:** none

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Job | `/jobs/:id` | src/pages/Job.tsx | the tasks of one client job, each on a TaskRow | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| TaskRow | src/components/TaskRow.tsx | one task with its checkbox and its row actions | default, done |
| Checkbox | src/components/Checkbox.tsx | a labelled checkbox | default, checked, disabled, invalid (message under the label) |
| Button | src/components/Button.tsx | an action | primary, secondary, busy (spinner inside, keeps its width), disabled |
| Toast | src/components/Toast.tsx | a short message at the bottom of the page | info, success |

## Interaction patterns in use

- an error tied to a control is shown under that control (Checkbox `invalid`)
- a Toast stays 5 s
