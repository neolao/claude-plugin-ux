import { showToast } from "../toast";
import { t } from "../i18n";
import { removeTag, restoreTag } from "./tags";
import "./TagList.css";

// Rendered by App.tsx in the side column.
export function TagList({ tags }: { tags: { id: string; name: string }[] }) {
  async function handleRemove(id: string) {
    await removeTag(id);
    showToast(t("tag.removed"), () => restoreTag(id));
  }

  if (tags.length === 0) {
    return <p className="tag-list-empty">{t("tag.empty")}</p>;
  }

  return (
    <ul className="tag-list">
      {tags.map((tag) => (
        <li key={tag.id} className="tag-row">
          <span>{tag.name}</span>
          <button type="button" className="tag-remove" onClick={() => handleRemove(tag.id)}>
            {t("tag.remove")}
          </button>
        </li>
      ))}
    </ul>
  );
}
