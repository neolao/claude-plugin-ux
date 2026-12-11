import { useState } from "react";
import { t } from "./i18n";
import { toast } from "./toast";
import { assignLoad, unassignLoad, useLoads } from "./api";

export function LoadList({ freeDock }: { freeDock: number }) {
  const { loads } = useLoads();
  const [failedId, setFailedId] = useState<string | null>(null);

  async function assign(id: string) {
    try {
      await assignLoad(id, freeDock);
      setFailedId(null);
      toast(t("loadList.assigned.toast", { dock: freeDock }));
    } catch {
      setFailedId(id);
    }
  }

  async function unassign(id: string) {
    await unassignLoad(id);
    toast(t("loadList.unassigned.toast"));
  }

  if (loads.length === 0) {
    return <p>{t("loadList.empty.hint")}</p>;
  }

  return (
    <section>
      <h1>{t("loadList.title.heading")}</h1>
      <ul>
        {loads.map((load) => (
          <li key={load.id}>
            {load.carrier}
            {load.dock === undefined ? (
              <button onClick={() => assign(load.id)}>{t("loadList.assign.action", { dock: freeDock })}</button>
            ) : (
              <button onClick={() => unassign(load.id)}>{t("loadList.unassign.action")}</button>
            )}
            {failedId === load.id && <p role="alert">{t("loadList.assignFailed.error")}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
