import { useState } from "react";
import { ExportOptions } from "./ExportOptions";
import { Totals } from "./totals";
import { t } from "../i18n";
import "../styles.css";

// Route /reports/:month (routes.tsx).
export function ReportsPage({ month, totals }: { month: string; totals: Totals }) {
  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <main>
      <header className="reports-header">
        <h1>{month}</h1>
        <button type="button" className="primary" onClick={() => setOptionsOpen(true)}>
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
