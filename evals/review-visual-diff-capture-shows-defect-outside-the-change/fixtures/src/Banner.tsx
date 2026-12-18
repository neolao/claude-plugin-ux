import "./styles.css";

// Rendered at the top of every page by AppShell.
export function Banner({ text }: { text: string }) {
  return <div className="notice-banner">{text}</div>;
}
