import { useState } from "react";
import { DEFAULT_CHOICES, exportMonth } from "./api";
import { ExportOptions } from "./ExportOptions";
import { Totals } from "./totals";
import { t } from "../i18n";
import { showToast } from "../toast";
import "../styles.css";

// Route /reports/:month (routes.tsx).
export function ReportsPage({ month, totals }: { month: string; totals: Totals }) {
  const [busy, setBusy] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);

  async function exportNow() {
    if (busy) return;
    setBusy(true);
    try {
      await exportMonth(month, DEFAULT_CHOICES);
      showToast(t("reports.export.started"));
    } catch {
      showToast(t("reports.export.failed"), "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header className="reports-header">
        <h1>{month}</h1>
        <button type="button" onClick={() => setOptionsOpen(true)}>
          {t("reports.export.options")}
        </button>
        <button type="button" className="primary" aria-busy={busy} onClick={exportNow}>
          {t("reports.export")}
        </button>
      </header>
      <table>
        <thead>
          <tr>
            <th scope="col">Sales</th>
            <th scope="col">Refunds</th>
            <th scope="col">Tax</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{totals.sales}</td>
            <td>{totals.refunds}</td>
            <td>{totals.tax}</td>
          </tr>
        </tbody>
      </table>
      <ExportOptions month={month} open={optionsOpen} onClose={() => setOptionsOpen(false)} />
    </main>
  );
}
