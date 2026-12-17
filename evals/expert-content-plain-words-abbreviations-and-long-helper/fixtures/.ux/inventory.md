# Inventory

## UI stack
Svelte 5 + TypeScript, plain CSS. i18n: `svelte-i18n`, keys `screen.element.purpose`, source strings in `src/locales/en.json`.

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Day sheet | /day | src/routes/DaySheet.svelte | the appointments of the day, per vet | — |
| Appointment form | /day → "New appointment" | src/routes/AppointmentForm.svelte | book an appointment for a patient | — |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Field | src/lib/Field.svelte | a label, an optional helper above the control, an error under it | default, error |
| Toast | src/lib/Toast.svelte | success and failure messages | success, error |

## Interaction patterns in use

- a helper text sits between the label and the control; validation runs on submit
