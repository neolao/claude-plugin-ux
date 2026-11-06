import { useState } from "react";
import { Dialog } from "../components/Dialog";
import { t } from "../i18n";
import { revokeInvite, sendInvite } from "./api";
import { Modal } from "./Modal";
import "./InvitePanel.css";

// Opened from the note toolbar (NoteToolbar.tsx) as a side panel.
export function InvitePanel({ noteId }: { noteId: string }) {
  const [open, setOpen] = useState(false);

  async function handleRevoke() {
    if (!window.confirm(t("invite.revoke.confirm"))) return;
    await revokeInvite(noteId);
  }

  return (
    <section className="invite-panel">
      <h2>{t("invite.title")}</h2>
      <button type="button" className="invite-send" onClick={() => sendInvite(noteId)}>
        {t("invite.send")}
      </button>
      <button type="button" className="invite-revoke" onClick={handleRevoke}>
        {t("invite.revoke")}
      </button>
      <Dialog open={open} title={t("invite.title")} onClose={() => setOpen(false)}>
        <p>{t("invite.sent")}</p>
      </Dialog>
      <Modal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
