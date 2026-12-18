using System;
using System.Globalization;
using UnityEngine.UIElements;

namespace Shelfy.UI.Elements
{
    // A numeric property of the Properties panel: typed, committed on Enter or when focus leaves.
    public sealed class NumberField : VisualElement
    {
        private readonly TextField input;

        public event Action<float> Committed;

        public NumberField(string label)
        {
            AddToClassList("number-field");
            input = new TextField(label) { isDelayed = true };
            input.RegisterValueChangedCallback(OnChanged);
            Add(input);
        }

        public void SetValueWithoutNotify(float value)
        {
            input.SetValueWithoutNotify(value.ToString("0.##", CultureInfo.CurrentCulture));
        }

        public void ShowMixed()
        {
            input.SetValueWithoutNotify("—");
        }

        private void OnChanged(ChangeEvent<string> evt)
        {
            if (float.TryParse(evt.newValue, NumberStyles.Float, CultureInfo.CurrentCulture, out var value))
            {
                Committed?.Invoke(value);
            }
            else
            {
                input.SetValueWithoutNotify(evt.previousValue);
            }
        }
    }
}
