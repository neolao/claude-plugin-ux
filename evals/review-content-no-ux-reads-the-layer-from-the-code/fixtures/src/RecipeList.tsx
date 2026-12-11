import { t } from "./i18n";
import { toast } from "./toast";
import { addToFavorites, useRecipes } from "./api";

export function RecipeList({ onAdd }: { onAdd: () => void }) {
  const { recipes } = useRecipes();

  async function favorite(id: string) {
    await addToFavorites(id);
    toast(t("recipeList.favorited.toast"));
  }

  return (
    <section>
      <h1>My recipes</h1>
      {recipes.length === 0 ? (
        <p>{t("recipeList.empty.hint")}</p>
      ) : (
        <ul>
          {recipes.map((r) => (
            <li key={r.id}>
              {r.name}
              <button onClick={() => favorite(r.id)}>{t("recipeList.favorite.action")}</button>
            </li>
          ))}
        </ul>
      )}
      <button onClick={onAdd}>{t("recipeList.add.action")}</button>
    </section>
  );
}
