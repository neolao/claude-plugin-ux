import "./Modal.css";

export function Modal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="invite-modal-backdrop" onClick={onClose}>
      <div className="invite-modal" role="dialog" aria-modal="true" aria-label="Invite" onClick={(e) => e.stopPropagation()}>
        <p>Link ready</p>
      </div>
    </div>
  );
}
