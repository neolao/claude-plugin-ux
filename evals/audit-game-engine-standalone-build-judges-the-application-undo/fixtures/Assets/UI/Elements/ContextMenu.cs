using System;
using UnityEngine;
using UnityEngine.UIElements;

namespace Shelfy.UI.Elements
{
    // The right-click menu of a shelf, opened by PlanView.
    public sealed class ContextMenu
    {
        private readonly GenericDropdownMenu menu = new GenericDropdownMenu();

        public void AddItem(string label, string shortcut, Action action)
        {
            menu.AddItem(label + "    " + shortcut, false, action);
        }

        public void ShowAt(Vector2 position)
        {
            menu.DropDown(new Rect(position, Vector2.zero));
        }
    }
}
