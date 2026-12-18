using System.Collections.Generic;
using UnityEngine;

namespace Shelfy.Plan
{
    public sealed class MoveShelvesCommand : IPlanCommand
    {
        private readonly List<Shelf> shelves;
        private readonly Vector3 delta;

        public MoveShelvesCommand(IEnumerable<Shelf> shelves, Vector3 delta)
        {
            this.shelves = new List<Shelf>(shelves);
            this.delta = delta;
        }

        public void Do(PlanStore store)
        {
            foreach (var shelf in shelves) shelf.Position += delta;
            store.NotifyChanged();
        }

        public void Undo(PlanStore store)
        {
            foreach (var shelf in shelves) shelf.Position -= delta;
            store.NotifyChanged();
        }
    }

    public sealed class ResizeShelvesCommand : IPlanCommand
    {
        private readonly List<Shelf> shelves;
        private readonly List<float> before = new List<float>();
        private readonly float width;

        public ResizeShelvesCommand(IEnumerable<Shelf> shelves, float width)
        {
            this.shelves = new List<Shelf>(shelves);
            this.width = width;
        }

        public void Do(PlanStore store)
        {
            before.Clear();
            foreach (var shelf in shelves)
            {
                before.Add(shelf.Width);
                shelf.Width = width;
            }
            store.NotifyChanged();
        }

        public void Undo(PlanStore store)
        {
            for (var i = 0; i < shelves.Count; i++) shelves[i].Width = before[i];
            store.NotifyChanged();
        }
    }

    public sealed class DeleteShelvesCommand : IPlanCommand
    {
        private readonly List<Shelf> shelves;

        public DeleteShelvesCommand(IEnumerable<Shelf> shelves)
        {
            this.shelves = new List<Shelf>(shelves);
        }

        public void Do(PlanStore store)
        {
            foreach (var shelf in shelves) store.Shelves.Remove(shelf);
            store.Selection.Clear();
            store.NotifyChanged();
        }

        public void Undo(PlanStore store)
        {
            store.Shelves.AddRange(shelves);
            store.Selection.AddRange(shelves);
            store.NotifyChanged();
        }
    }
}
