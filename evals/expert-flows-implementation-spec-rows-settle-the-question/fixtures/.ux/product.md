# Product — Plotboard

Plotboard is a web application where small agencies plan their client projects: projects, tasks, files.

## Platform & surface

- **Platform:** web
- **Devices & input:** desktop browser, mouse + keyboard
- **Runs with:** `npm run dev`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Project lead | expert | daily | at the desk, between client calls | keep the list of live projects short and current |

## Jobs to be done

1. When a project is delivered, the project lead wants to take it off the active list, so that the list only shows live work.
2. When a client asks for their data to be erased, the project lead wants to remove the project for good, so that nothing of it remains.

## Constraints

- **Brand / design system:** in-house `src/components/`
- **Accessibility target:** WCAG 2.2 AA
- **Localization:** English
- **Performance / offline / other:** none stated

## Vocabulary

- **Project:** a client engagement, with its tasks and files.
- **Archive:** hides a project from the active list; its tasks and files are kept. Unarchive brings it back as it was.
- **Delete permanently:** removes the project with its tasks and files; it cannot be recovered.
