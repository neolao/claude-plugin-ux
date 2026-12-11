import { useState } from "react";
import { t } from "./i18n";
import { toast } from "./toast";
import { saveRecipe, type Recipe } from "./api";

export function RecipeForm({ recipe }: { recipe: Recipe }) {
  const [name, setName] = useState(recipe.name);
  const [failed, setFailed] = useState(false);

  async function save() {
    try {
      await saveRecipe({ ...recipe, name });
      setFailed(false);
      toast(t("recipeForm.saved.toast"));
    } catch {
      setFailed(true);
    }
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(); }}>
      <label>
        {t("recipeForm.name.label")}
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      {failed && <p role="alert">{t("recipeForm.saveFailed.error")}</p>}
      <button type="submit">{t("recipeForm.save.action")}</button>
    </form>
  );
}
