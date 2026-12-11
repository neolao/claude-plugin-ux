import { useState } from "react";
import { t } from "./i18n";
import { toast } from "./toast";
import { createLink, type Role } from "./api";

const ROLES: Role[] = ["viewer", "editor"];

export function ShareDialog({ noteId, onClose }: { noteId: string; onClose: () => void }) {
  const [role, setRole] = useState<Role>("viewer");

  async function copy() {
    const link = await createLink(noteId, role);
    await navigator.clipboard.writeText(link);
    toast(t("share.linkCopied.toast"));
  }

  return (
    <dialog open aria-labelledby="share-title">
      <h2 id="share-title">{t("share.title.heading")}</h2>
      <label>
        {t("share.role.label")}
        <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {t(`share.${r}Role.option`)}
            </option>
          ))}
        </select>
      </label>
      <button onClick={copy}>{t("share.copy.action")}</button>
      <button onClick={onClose}>{t("share.close.action")}</button>
    </dialog>
  );
}
