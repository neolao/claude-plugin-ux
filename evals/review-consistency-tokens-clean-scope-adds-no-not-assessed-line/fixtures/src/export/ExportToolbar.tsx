import { Button } from "../components/Button";
import { showToast } from "../toast";
import { t } from "../i18n";
import { exportBoard } from "./api";
import { KeyboardHint } from "./KeyboardHint";
import "./ExportToolbar.css";

// Rendered by BoardPage.tsx above the board.
export function ExportToolbar({ boardId }: { boardId: string }) {
  async function handleExport() {
    await exportBoard(boardId, "csv");
    showToast(t("export.done"));
  }

  return (
    <div className="export-toolbar">
      <h2 className="export-toolbar-title">{t("export.title")}</h2>
      <Button variant="primary" size="sm" onClick={handleExport}>
        {t("export.run")}
      </Button>
      <KeyboardHint keys="Ctrl+E" />
    </div>
  );
}
