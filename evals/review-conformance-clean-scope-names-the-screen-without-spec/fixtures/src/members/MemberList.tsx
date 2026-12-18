import { t } from "../i18n";
import { Member } from "./members";

// Rendered in the Members tab of the board page (BoardPage.tsx).
export function MemberList({ members }: { members: Member[] }) {
  return (
    <section aria-labelledby="members-title">
      <h2 id="members-title">{t("members.title")}</h2>
      {members.length === 0 ? (
        <p>{t("members.empty")}</p>
      ) : (
        <ul>
          {members.map((member) => (
            <li key={member.id}>{member.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
