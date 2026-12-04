import "./buttons.css";
import "./invite-dialog.css";

// Opened from the board header's Invite button.
export function InviteDialog({ pending, onSend, onClose }: { pending: string[]; onSend: () => void; onClose: () => void }) {
  return (
    <div className="invite-dialog" role="dialog" aria-labelledby="invite-title">
      <h2 id="invite-title" className="invite-title">Invite people</h2>
      <ul className="invite-pending">
        {pending.map((email) => (
          <li key={email} className="invite-pending-row">{email}</li>
        ))}
      </ul>
      <div className="invite-actions">
        <button className="btn btn-primary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={onSend}>Send invites</button>
      </div>
    </div>
  );
}
