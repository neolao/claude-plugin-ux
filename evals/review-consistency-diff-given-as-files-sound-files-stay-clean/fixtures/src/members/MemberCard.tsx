import { Button } from "../components/Button";
import "./member-card.css";

// Rendered once per member in the board's Members panel.
export function MemberCard({ name, role, onRemove }: { name: string; role: string; onRemove: () => void }) {
  return (
    <div className="member-card">
      <p className="member-name">{name}</p>
      <p className="member-role">{role}</p>
      <Button size="sm" onClick={onRemove}>Remove</Button>
    </div>
  );
}
