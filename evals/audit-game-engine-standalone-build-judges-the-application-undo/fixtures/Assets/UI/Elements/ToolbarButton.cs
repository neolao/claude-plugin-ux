using System;
using UnityEngine.UIElements;

namespace Shelfy.UI.Elements
{
    // One action of the toolbar above the 3D view.
    public sealed class ToolbarButton : Button
    {
        public ToolbarButton(string label, string shortcut, Action onClick) : base(onClick)
        {
            text = label;
            tooltip = label + " (" + shortcut + ")";
            AddToClassList("toolbar-button");
        }
    }
}
