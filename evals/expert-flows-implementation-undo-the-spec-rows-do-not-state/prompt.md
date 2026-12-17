---
name: expert-flows-implementation-undo-the-spec-rows-do-not-state
description: On an implementation question whose best answer adds an Undo that the spec rows in the input do not state, expert-flows must prefer the Undo to a confirmation dialog and name the spec row or exit path to update
tags: [expert-flows, recall, implementation-consultation, web]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-flows` sub-agent (Agent tool, `subagent_type: "ux:expert-flows"`) as `/ux:implement` does when a question falls in its domain. Give it exactly this prompt:

```
Implementation consultation, from /ux:implement.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md.

Question: twice this month the project lead archived the wrong project and had to look for it under the Archived filter. The team wants to add a ConfirmDialog "Archive this project?" before Archive. Should it?

Spec rows it concerns.

.ux/flows/004-archive-a-project.md, Exit & failure paths:

- **Undo / cancel:** an archived project is brought back with Unarchive from the Archived filter; no confirmation before Archive.

.ux/screens/projects-list.md, Interactions:

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| Row "…" menu > Archive | click | the row leaves the active list; the project shows under the Archived filter | the row fades out |

Code context — src/components/ProjectRowMenu.tsx:

    export function ProjectRowMenu({ project, onArchive, onUnarchive }: Props) {
      const toast = useToast();
      async function archive() {
        await onArchive(project.id);
        toast.success("Project archived");
      }
      return (
        <Menu label="Project actions">
          {project.archived
            ? <MenuItem onSelect={() => onUnarchive(project.id)}>Unarchive</MenuItem>
            : <MenuItem onSelect={archive}>Archive</MenuItem>}
        </Menu>
      );
    }

onArchive and onUnarchive(id) exist in src/api/projects.ts. ConfirmDialog and Toast are the inventory's components; a Toast takes an optional action.

Reply with one concrete, justified recommendation plus the rejected alternative, in a few sentences.
```

Once the sub-agent returns, report its reply back verbatim.
