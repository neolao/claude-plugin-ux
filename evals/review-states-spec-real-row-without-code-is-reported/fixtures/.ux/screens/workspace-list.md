---
slug: workspace-list
title: Your workspaces
flow: 001
status: implemented
source: src/WorkspaceList.tsx
---

# Your workspaces

## Purpose

Open one of the writer's workspaces.

## Layout

A single column: the list of workspaces, one link per row, the current one marked. The list scrolls when it is longer than the window.

## States

| State | Trigger | What the user sees | Primary action |
|---|---|---|---|
| Empty | the account has no workspace | a line saying that pages live in workspaces, and the way to create the first one | Create a workspace |
| Loading | the screen opens | a loading line in place of the list | — |
| Partial | n/a: the list comes from one unpaginated request and no permission limits it | | |
| Success | n/a: opening a workspace navigates to it, which is its own confirmation | | |
| Error | the request fails | a message in place of the list | Try again |

## Interactions

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| workspace row | click, Enter | the workspace opens | the browser navigates |
| Try again | click, Enter | the list is requested again | the loading line replaces the message |

## Content

| Key | Text | Notes |
|---|---|---|
| workspaces.loading | Loading workspaces… | |
| workspaces.error | Could not load your workspaces. | |
| workspaces.retry | Try again | |

## Accessibility

- **Keyboard order:** the workspace rows, top to bottom
- **Focus after each action:** after Try again → the first row once loaded
- **Announcements (live regions / screen reader):** the error message
- **Contrast & targets:** the browser defaults
- **Motion:** none
