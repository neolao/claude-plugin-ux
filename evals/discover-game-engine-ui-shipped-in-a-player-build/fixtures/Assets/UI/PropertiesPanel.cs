using Shelfy.Plan;
using Shelfy.UI.Elements;
using UnityEngine.UIElements;

namespace Shelfy.UI
{
    // Added by PlanView on the right of the 3D view.
    public sealed class PropertiesPanel : VisualElement
    {
        private readonly PlanStore store;
        private readonly PlanHistory history;
        private readonly Label title;
        private readonly NumberField width;

        public PropertiesPanel(PlanStore store, PlanHistory history)
        {
            this.store = store;
            this.history = history;
            AddToClassList("properties-panel");

            title = new Label();
            title.AddToClassList("properties-panel__title");
            Add(title);

            width = new NumberField("Width (m)");
            width.Committed += OnWidthCommitted;
            Add(width);

            store.Changed += Refresh;
            Refresh();
        }

        private void OnWidthCommitted(float value)
        {
            if (store.Selection.Count == 0) return;
            history.Do(new ResizeShelvesCommand(store.Selection, value));
        }

        private void Refresh()
        {
            var count = store.Selection.Count;
            if (count == 0)
            {
                title.text = "No shelf selected";
                width.SetEnabled(false);
                return;
            }

            title.text = count == 1 ? "1 shelf" : count + " shelves";
            width.SetEnabled(true);

            var first = store.Selection[0].Width;
            var mixed = false;
            foreach (var shelf in store.Selection)
            {
                if (shelf.Width != first) mixed = true;
            }
            if (mixed) width.ShowMixed();
            else width.SetValueWithoutNotify(first);
        }
    }
}
