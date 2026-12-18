using System;
using System.Collections.Generic;
using UnityEngine;

namespace Shelfy.Plan
{
    public sealed class Shelf
    {
        public string Id;
        public Vector3 Position;
        public float Width;

        public Shelf Clone(Vector3 offset)
        {
            return new Shelf { Id = Guid.NewGuid().ToString(), Position = Position + offset, Width = Width };
        }
    }

    public sealed class PlanStore
    {
        public readonly List<Shelf> Shelves = new List<Shelf>();
        public readonly List<Shelf> Selection = new List<Shelf>();

        public event Action Changed;

        public void NotifyChanged()
        {
            Changed?.Invoke();
        }
    }
}
