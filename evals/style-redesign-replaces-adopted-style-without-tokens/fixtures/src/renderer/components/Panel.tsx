import type { PropsWithChildren } from "react";

// Used by CueSheet and CueLibrary to frame a list.
export function Panel({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <section style={{ background: "#f4f4f5", borderRadius: "3px", padding: "12px" }}>
      <h2 style={{ margin: 0, marginBottom: "8px", fontSize: "1rem" }}>{title}</h2>
      {children}
    </section>
  );
}
