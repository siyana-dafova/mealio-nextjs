import type { MealDbMeal } from "@/types/meal-db";
import type { Ingredient, Recipe, RecipeSummary } from "@/types/recipe";
import { parseMeasure } from "./parse-measure";

const INGREDIENT_COUNT = 20;

function extractIngredients(meal: MealDbMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];

  for (let i = 1; i <= INGREDIENT_COUNT; i++) {
    const name = (
      meal[`strIngredient${i}` as keyof MealDbMeal] as string | null
    )?.trim();
    if (!name) continue;

    const measure = (
      (meal[`strMeasure${i}` as keyof MealDbMeal] as string | null) ?? ""
    ).trim();

    const { quantity, unit } = parseMeasure(measure);

    ingredients.push({ name, measure, quantity, unit });
  }

  return ingredients;
}

function parseTags(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

/** Map a full MealDB meal to a domain `Recipe`. Returns `null` when id or name is missing. */
export function mapMeal(meal: MealDbMeal): Recipe | null {
  if (!meal.idMeal || !meal.strMeal) return null;

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb ?? "",
    category: meal.strCategory ?? "",
    area: meal.strArea ?? "",
    instructions: meal.strInstructions ?? "",
    ingredients: extractIngredients(meal),
    tags: parseTags(meal.strTags),
    youtube: meal.strYoutube || null,
  };
}

/** Map a list and drop entries that couldn't be mapped. */
export function mapMealList(meals: MealDbMeal[]): Recipe[] {
  const result: Recipe[] = [];
  for (const m of meals) {
    const r = mapMeal(m);
    if (r) result.push(r);
  }
  return result;
}

/** Convert a full MealDB meal to the lighter `RecipeSummary`. */
export function mapMealToSummary(meal: MealDbMeal): RecipeSummary | null {
  if (!meal.idMeal || !meal.strMeal) return null;

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    thumbnail: meal.strMealThumb ?? "",
    category: meal.strCategory ?? undefined,
    area: meal.strArea ?? undefined,
  };
}
