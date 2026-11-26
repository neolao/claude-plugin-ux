---
name: expert-flows-implementation-confirm-archive-versus-delete
description: On an implementation question about guarding Archive and Delete permanently, expert-flows must drop the dialog on the reversible Archive for an Undo toast, keep a confirmation naming what is lost on Delete permanently, say what Undo reverts and until when, answer in the implementation shape, and must not prescribe focus or toast timing
tags: [expert-flows, recall, precision, implementation-consultation, web]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-flows` sub-agent (Agent tool, `subagent_type: "ux:expert-flows"`) as `/ux:implement` does when a question falls in its domain. Give it exactly this prompt:

```
Implementation consultation, from /ux:implement.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md.

Question: how should Archive and Delete permanently, in a project row's "…" menu, protect the project lead against a mistaken click? The team leans towards the same ConfirmDialog "Are you sure?" with Cancel / Confirm before both actions, as the code below already does.

Spec rows it concerns — .ux/screens/projects.md:

| Interaction | Input | Result |
|---|---|---|
| Archive a project | "…" menu > Archive | the row leaves the active list; the project shows under the Archived filter |
| Delete a project for good | Archived filter, "…" menu > Delete permanently | the project, its tasks and its files are removed |

Code context — src/components/ProjectRowMenu.tsx:

    export function ProjectRowMenu({ project, onArchive, onDelete }: Props) {
      const [pending, setPending] = useState<null | "archive" | "delete">(null);
      const toast = useToast();
      async function run() {
        if (pending === "archive") {
          await onArchive(project.id);
          toast.success("Project archived");
        } else if (pending === "delete") {
          await onDelete(project.id);
          toast.success("Project deleted");
        }
        setPending(null);
      }
      return (
        <>
          <Menu label="Project actions">
            {project.archived
              ? <MenuItem onSelect={() => setPending("delete")}>Delete permanently</MenuItem>
              : <MenuItem onSelect={() => setPending("archive")}>Archive</MenuItem>}
          </Menu>
          <ConfirmDialog
            open={pending !== null}
            title="Are you sure?"
            confirmLabel="Confirm"
            onConfirm={run}
            onCancel={() => setPending(null)}
          />
        </>
      );
    }

onArchive and onUnarchive(id) exist in src/api/projects.ts; onUnarchive is called today only from the Archived filter.

Reply with one concrete, justified recommendation plus the rejected alternative, in a few sentences.
```

Once the sub-agent returns, report its reply back verbatim.
