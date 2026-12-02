---
name: expert-states-implementation-optimistic-toggle-and-pessimistic-send
description: On an implementation question about two row actions coded the same way, expert-states must keep the done tick optimistic with an in-place rollback, make Send invoice pessimistic with progress and no second send, drop the toast on the tick, answer in the implementation shape, and must prescribe neither wording nor focus or announcements
tags: [expert-states, recall, precision, implementation-consultation, web]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-states` sub-agent (Agent tool, `subagent_type: "ux:expert-states"`) as `/ux:implement` does when a question falls in its domain. Give it exactly this prompt:

```
Implementation consultation, from /ux:implement.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md.

Question: should ticking a task done and sending its invoice both update the row at once, before the server answers, as the code below already does? The team leans towards keeping one approach for both actions.

Spec rows it concerns — .ux/screens/job.md:

| Interaction | Input | Result |
|---|---|---|
| Mark a task done | click the task's checkbox | the task shows as done; its Send invoice button appears |
| Send the invoice of a done task | click Send invoice | the client receives the invoice by e-mail; the row shows the task as invoiced |

Code context — src/components/TaskRow.tsx:

    // Rendered by src/pages/Job.tsx, one per task of the job.
    export function TaskRow({ task }: Props) {
      const [done, setDone] = useState(task.done);
      const [invoiced, setInvoiced] = useState(task.invoiced);
      const toast = useToast();
      function toggle() {
        setDone(!done);
        api.setTaskDone(task.id, !done)
          .then(() => toast.success("Task updated"))
          .catch((err) => console.error(err));
      }
      function sendInvoice() {
        setInvoiced(true);
        toast.success("Invoice sent");
        api.sendInvoice(task.id).catch((err) => console.error(err));
      }
      return (
        <Row>
          <Checkbox checked={done} onChange={toggle} label={task.title} />
          {done && !invoiced && <Button onClick={sendInvoice}>Send invoice</Button>}
          {invoiced && <span>Invoiced</span>}
        </Row>
      );
    }

Reply with one concrete, justified recommendation plus the rejected alternative, in a few sentences.
```

Once the sub-agent returns, report its reply back verbatim.
