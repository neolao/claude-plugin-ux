using System.Collections.Generic;
using Shelfy.Plan;
using Shelfy.UI.Elements;
using UnityEngine;
using UnityEngine.UIElements;

namespace Shelfy.UI
{
    // The only screen of the player build: the 3D view, its toolbar and the Properties panel.
    [RequireComponent(typeof(UIDocument))]
    public sealed class PlanView : MonoBehaviour
    {
        private const float AisleStep = 1.2f;
        private const float NudgeStep = 0.1f;

        private PlanStore store;
        private PlanHistory history;
        private ToolbarButton duplicateButton;
        private ToolbarButton deleteButton;
        private ToolbarButton undoButton;
        private ToolbarButton redoButton;

        private void OnEnable()
        {
            store = new PlanStore();
            history = new PlanHistory(store);

            var root = GetComponent<UIDocument>().rootVisualElement;
            var toolbar = root.Q<VisualElement>("toolbar");

            undoButton = new ToolbarButton("Undo", "Ctrl+Z", history.Undo);
            redoButton = new ToolbarButton("Redo", "Ctrl+Shift+Z", history.Redo);
            duplicateButton = new ToolbarButton("Duplicate", "Ctrl+D", DuplicateSelection);
            deleteButton = new ToolbarButton("Delete", "Del", DeleteSelection);
            toolbar.Add(undoButton);
            toolbar.Add(redoButton);
            toolbar.Add(duplicateButton);
            toolbar.Add(deleteButton);

            root.Q<VisualElement>("properties").Add(new PropertiesPanel(store, history));
            root.RegisterCallback<KeyDownEvent>(OnKeyDown, TrickleDown.TrickleDown);
            root.Q<VisualElement>("viewport").RegisterCallback<ContextClickEvent>(OnContextClick);

            store.Changed += Refresh;
            Refresh();
        }

        private void OnDisable()
        {
            store.Changed -= Refresh;
        }

        private void OnKeyDown(KeyDownEvent evt)
        {
            var command = evt.ctrlKey || evt.commandKey;
            if (command && evt.keyCode == KeyCode.Z)
            {
                if (evt.shiftKey) history.Redo();
                else history.Undo();
                evt.StopPropagation();
            }
            else if (command && evt.keyCode == KeyCode.D)
            {
                DuplicateSelection();
                evt.StopPropagation();
            }
            else if (evt.keyCode == KeyCode.Delete || evt.keyCode == KeyCode.Backspace)
            {
                DeleteSelection();
                evt.StopPropagation();
            }
            else if (evt.keyCode == KeyCode.LeftArrow)
            {
                Nudge(Vector3.left * NudgeStep);
                evt.StopPropagation();
            }
            else if (evt.keyCode == KeyCode.RightArrow)
            {
                Nudge(Vector3.right * NudgeStep);
                evt.StopPropagation();
            }
        }

        private void OnContextClick(ContextClickEvent evt)
        {
            if (store.Selection.Count == 0) return;
            var menu = new ContextMenu();
            menu.AddItem("Duplicate", "Ctrl+D", DuplicateSelection);
            menu.AddItem("Delete", "Del", DeleteSelection);
            menu.ShowAt(evt.mousePosition);
        }

        private void Nudge(Vector3 delta)
        {
            if (store.Selection.Count == 0) return;
            history.Do(new MoveShelvesCommand(store.Selection, delta));
        }

        private void DeleteSelection()
        {
            if (store.Selection.Count == 0) return;
            history.Do(new DeleteShelvesCommand(store.Selection));
        }

        private void DuplicateSelection()
        {
            if (store.Selection.Count == 0) return;
            var copies = new List<Shelf>();
            foreach (var shelf in store.Selection)
            {
                copies.Add(shelf.Clone(Vector3.right * AisleStep));
            }
            store.Shelves.AddRange(copies);
            store.Selection.Clear();
            store.Selection.AddRange(copies);
            store.NotifyChanged();
        }

        private void Refresh()
        {
            var hasSelection = store.Selection.Count > 0;
            duplicateButton.SetEnabled(hasSelection);
            deleteButton.SetEnabled(hasSelection);
            undoButton.SetEnabled(history.CanUndo);
            redoButton.SetEnabled(history.CanRedo);
        }
    }
}
