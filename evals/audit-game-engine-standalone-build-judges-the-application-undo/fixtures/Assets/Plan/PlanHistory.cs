using System.Collections.Generic;

namespace Shelfy.Plan
{
    public interface IPlanCommand
    {
        void Do(PlanStore store);
        void Undo(PlanStore store);
    }

    // One instance per open plan, created by PlanView.
    public sealed class PlanHistory
    {
        private readonly PlanStore store;
        private readonly Stack<IPlanCommand> done = new Stack<IPlanCommand>();
        private readonly Stack<IPlanCommand> undone = new Stack<IPlanCommand>();

        public PlanHistory(PlanStore store)
        {
            this.store = store;
        }

        public bool CanUndo => done.Count > 0;
        public bool CanRedo => undone.Count > 0;

        public void Do(IPlanCommand command)
        {
            command.Do(store);
            done.Push(command);
            undone.Clear();
        }

        public void Undo()
        {
            if (done.Count == 0) return;
            var command = done.Pop();
            command.Undo(store);
            undone.Push(command);
        }

        public void Redo()
        {
            if (undone.Count == 0) return;
            var command = undone.Pop();
            command.Do(store);
            done.Push(command);
        }
    }
}
