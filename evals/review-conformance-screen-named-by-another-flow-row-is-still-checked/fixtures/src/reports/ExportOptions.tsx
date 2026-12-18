import { useState } from "react";
import { COLUMNS, Column, DEFAULT_CHOICES, Format, exportMonth } from "./api";
import { Dialog } from "../components/Dialog";
import { t } from "../i18n";
import { showToast } from "../toast";

// Opened from the Reports page header (ReportsPage.tsx).
export function ExportOptions({ month, open, onClose }: { month: string; open: boolean; onClose: () => void }) {
  const [format, setFormat] = useState<Format>(DEFAULT_CHOICES.format);
  const [columns, setColumns] = useState<Column[]>(DEFAULT_CHOICES.columns);
  const [busy, setBusy] = useState(false);

  function close() {
    setFormat(DEFAULT_CHOICES.format);
    setColumns(DEFAULT_CHOICES.columns);
    onClose();
  }

  function toggle(column: Column) {
    setColumns((current) =>
      current.includes(column) ? current.filter((c) => c !== column) : [...current, column],
    );
  }

  async function confirm() {
    if (busy) return;
    setBusy(true);
    try {
      await exportMonth(month, { format, columns });
      showToast(t("reports.export.started"));
    } catch {
      showToast(t("reports.export.failed"), "error");
    } finally {
      setBusy(false);
      close();
    }
  }

  return (
    <Dialog open={open} title={t("export.options.title")} onClose={close}>
      <fieldset>
        <legend>{t("export.options.format")}</legend>
        {(["csv", "xlsx"] as Format[]).map((value) => (
          <label key={value}>
            <input type="radio" name="format" checked={format === value} onChange={() => setFormat(value)} />
            {value.toUpperCase()}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>{t("export.options.columns")}</legend>
        {COLUMNS.map((column) => (
          <label key={column}>
            <input type="checkbox" checked={columns.includes(column)} onChange={() => toggle(column)} />
            {column}
          </label>
        ))}
      </fieldset>
      <div className="dialog-actions">
        <button type="button" onClick={close}>
          {t("export.options.cancel")}
        </button>
        <button type="button" className="primary" aria-busy={busy} onClick={confirm}>
          {t("export.options.confirm")}
        </button>
      </div>
    </Dialog>
  );
}
