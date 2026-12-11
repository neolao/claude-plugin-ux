import { useState } from "react";
import { t } from "../i18n";
import { retryPayment } from "../api";

export function BillingPanel() {
  const [failed, setFailed] = useState(false);

  async function retry() {
    try {
      await retryPayment();
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <section>
      <h2>{t("billing.title.heading")}</h2>
      {failed && <p role="alert">{t("billing.failed.error")}</p>}
      <button onClick={retry}>{t("billing.retry.action")}</button>
    </section>
  );
}
