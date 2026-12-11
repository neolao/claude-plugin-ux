export type Recipe = { id: string; name: string; favorite: boolean };

export function useRecipes(): { recipes: Recipe[] } {
  return { recipes: [] };
}
export async function saveRecipe(_recipe: Recipe): Promise<void> {}
export async function addToFavorites(_id: string): Promise<void> {}
