import { useState } from "react";
import { t } from "../i18n";
import { exportReport } from "../api";

export function ExportPanel({ reportId }: { reportId: string }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run() {
    setBusy(true);
    try {
      await exportReport(reportId);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h2>{t("export.title.heading")}</h2>
      <p>{t("export.format.helper")}</p>
      {failed && <p role="alert">{t("export.failed.error")}</p>}
      <button onClick={run} disabled={busy}>
        {t("export.run.action")}
      </button>
    </section>
  );
}
