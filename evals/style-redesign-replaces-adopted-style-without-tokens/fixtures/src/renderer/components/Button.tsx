import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "default" | "go" | "standby" };

// Used by CueSheet, CueLibrary and Preferences.
export function Button({ tone = "default", style, ...rest }: Props) {
  const background =
    tone === "go" ? "#15803d" : tone === "standby" ? "#b45309" : "#f4f4f5";
  const color = tone === "default" ? "#18181b" : "#ffffff";
  return (
    <button
      style={{
        background,
        color,
        border: 0,
        borderRadius: "3px",
        padding: "4px 12px",
        transition: "opacity 120ms",
        ...style,
      }}
      {...rest}
    />
  );
}
