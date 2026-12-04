import "./buttons.css";
import "./export-bar.css";

// Rendered under the board title on the board page.
export function ExportBar({ formats, onExport }: { formats: string[]; onExport: (format: string) => void }) {
  return (
    <div className="export-bar">
      {formats.map((format) => (
        <button key={format} className="btn btn-primary" onClick={() => onExport(format)}>Export as {format}</button>
      ))}
    </div>
  );
}
