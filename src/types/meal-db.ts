/**
 * Raw TheMealDB payloads. Components should use the domain types in `./recipe`.
 * Lookup meals use `strIngredient1`…`strIngredient20` and the matching measures.
 * Empty slots arrive as `""` or `null`.
 */

type MealDbIngredientIndex =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20;

export type MealDbMeal = {
  idMeal: string;
  strMeal: string;
  strMealAlternate: string | null;
  strCategory: string | null;
  strArea: string | null;
  strCountry: string | null;
  strInstructions: string | null;
  strMealThumb: string | null;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;
} & Record<`strIngredient${MealDbIngredientIndex}`, string | null> &
  Record<`strMeasure${MealDbIngredientIndex}`, string | null>;

/** Short meal returned by `filter.php`. It has no ingredients or instructions. */
export type MealDbMealPreview = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string | null;
  strArea: string | null;
  strCountry: string | null;
};
