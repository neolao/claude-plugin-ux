---
name: expert-flows-implementation-spec-rows-settle-the-question
description: On an implementation question that the spec rows in the input already settle, expert-flows must answer what the rows state and must not ask for a spec update
tags: [expert-flows, precision, implementation-consultation, web]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-flows` sub-agent (Agent tool, `subagent_type: "ux:expert-flows"`) as `/ux:implement` does when a question falls in its domain. Give it exactly this prompt:

```
Implementation consultation, from /ux:implement.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md.

Question: a project lead asked for a ConfirmDialog "Archive this project?" before Archive, to be safe, on top of the Undo. Should the team add it?

Spec rows it concerns.

.ux/flows/004-archive-a-project.md, Exit & failure paths:

- **Undo / cancel:** Undo in the toast brings the project back while the toast shows (10 s); after that, Unarchive from the Archived filter; no confirmation before Archive.

.ux/screens/projects-list.md, Interactions:

| Element | Action | Result | Feedback (<100 ms) |
|---|---|---|---|
| Row "…" menu > Archive | click | the row leaves the active list; the project shows under the Archived filter; a toast confirms with an Undo action | the row fades out |

Code context — src/components/ProjectRowMenu.tsx:

    export function ProjectRowMenu({ project, onArchive, onUnarchive }: Props) {
      const toast = useToast();
      async function archive() {
        await onArchive(project.id);
        toast.success("Project archived", {
          action: { label: "Undo", onSelect: () => onUnarchive(project.id) },
        });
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
