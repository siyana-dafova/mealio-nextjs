export type Ingredient = {
  name: string;
  /** Original measure text from the API, for example "3/4 cup". */
  measure: string;
  quantity: number | null;
  unit: string | null;
};

export type Recipe = {
  id: string;
  name: string;
  thumbnail: string;
  category: string;
  area: string;
  instructions: string;
  ingredients: Ingredient[];
  tags: string[];
  youtube: string | null;
};

export type RecipeSummary = {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
  area?: string;
};

export type Category = {
  id: string;
  name: string;
  thumbnail: string;
  description: string;
};

export type Cuisine = {
  name: string;
};

export type MealSlot = "breakfast" | "lunch" | "dinner";

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

/** One week, Monday through Sunday. An empty slot is `null`. */
export type MealPlan = Record<Weekday, Record<MealSlot, Recipe | null>>;
