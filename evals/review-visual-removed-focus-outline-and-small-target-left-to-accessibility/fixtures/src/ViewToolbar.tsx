import "./styles.css";

type View = "board" | "list" | "calendar";
const VIEWS: View[] = ["board", "list", "calendar"];

// Rendered above the board by BoardPage.
export function ViewToolbar({ view, onView, onRefresh, onExport, canExport }: { view: View; onView: (v: View) => void; onRefresh: () => void; onExport: () => void; canExport: boolean }) {
  return (
    <div className="view-toolbar">
      <div className="view-tabs">
        {VIEWS.map((v) => (
          <button key={v} className="view-tab" aria-pressed={v === view} onClick={() => onView(v)}>
            {v}
          </button>
        ))}
      </div>
      <button className="icon-btn" aria-label="Refresh" onClick={onRefresh}>
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M8 2a6 6 0 1 0 6 6h-2a4 4 0 1 1-4-4V2z" /></svg>
      </button>
      <button className="export-btn" disabled={!canExport} onClick={onExport}>
        Export
      </button>
    </div>
  );
}
