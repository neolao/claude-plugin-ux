# UI inventory — Clientbook

## UI stack

- **Framework / UI layer:** React 18 + TypeScript
- **Component library / design system:** in-house `src/ui/`
- **Routing / navigation:** React Router, `/clients`, `/clients/:id`
- **i18n:** hardcoded strings (English)

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Client list | /clients | src/clients/ClientList.tsx | every client, one row each | |
| Client page | /clients/:id | src/clients/ClientPage.tsx | one client's billing details and rate | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Form | src/ui/Form.tsx | forms with a Save and a Cancel button | default, saving, field error |
| Button | src/ui/Button.tsx | actions | default, primary, busy, disabled |
| Toast | src/ui/Toast.tsx | passing messages | info, success, error |

## Interaction patterns in use

- a field is validated when it loses focus; its error shows under the field
- a completed save is confirmed by a success toast

## Known gaps

- none recorded
