import type { MealDbMeal, MealDbMealPreview } from "@/types/meal-db";
import type { Category, Cuisine } from "@/types/recipe";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// -----------------------------------------------------------------------------
// Error types — UI can distinguish them with `instanceof`
// -----------------------------------------------------------------------------

/** Server responded with a non-2xx status code. */
export class HttpError extends Error {
  constructor(
    public status: number,
    public statusText: string,
  ) {
    super(`HTTP ${status}: ${statusText}`);
    this.name = "HttpError";
  }
}

/** `fetch` itself failed — no connection, DNS error, timeout, etc. */
export class NetworkError extends Error {
  constructor(cause: unknown) {
    const msg =
      cause instanceof Error ? cause.message : "Network request failed";
    super(msg, { cause });
    this.name = "NetworkError";
  }
}

/** Response body is not valid JSON or its shape is unexpected. */
export class InvalidResponseError extends Error {
  constructor(detail: string, cause?: unknown) {
    super(`Invalid API response: ${detail}`, { cause });
    this.name = "InvalidResponseError";
  }
}

// -----------------------------------------------------------------------------
// Fetch wrapper
// -----------------------------------------------------------------------------

async function fetchJson<T>(
  url: string,
  validate: (data: unknown) => data is T,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(url);
  } catch (err) {
    throw new NetworkError(err);
  }

  if (!response.ok) {
    throw new HttpError(response.status, response.statusText);
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch (err) {
    throw new InvalidResponseError("body is not valid JSON", err);
  }

  if (!validate(body)) {
    throw new InvalidResponseError("unexpected response structure");
  }

  return body;
}

// -----------------------------------------------------------------------------
// Response shapes & validators
// -----------------------------------------------------------------------------

type MealsResponse = { meals: MealDbMeal[] | null };
type MealPreviewsResponse = { meals: MealDbMealPreview[] | null };

type CategoriesResponse = {
  categories: {
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
  }[];
};

type AreasResponse = {
  meals: { strArea: string; strCountry: string }[];
};

function isMealsResponse(data: unknown): data is MealsResponse {
  if (typeof data !== "object" || data === null) return false;
  const obj = data as Record<string, unknown>;
  return obj.meals === null || Array.isArray(obj.meals);
}

function isMealPreviewsResponse(
  data: unknown,
): data is MealPreviewsResponse {
  if (typeof data !== "object" || data === null) return false;
  const obj = data as Record<string, unknown>;
  return obj.meals === null || Array.isArray(obj.meals);
}

function isCategoriesResponse(data: unknown): data is CategoriesResponse {
  if (typeof data !== "object" || data === null) return false;
  const obj = data as Record<string, unknown>;
  return Array.isArray(obj.categories);
}

function isAreasResponse(data: unknown): data is AreasResponse {
  if (typeof data !== "object" || data === null) return false;
  const obj = data as Record<string, unknown>;
  return Array.isArray(obj.meals);
}

// -----------------------------------------------------------------------------
// Public API functions
// -----------------------------------------------------------------------------

export async function searchMeals(name: string): Promise<MealDbMeal[]> {
  const data = await fetchJson(
    `${BASE_URL}/search.php?s=${encodeURIComponent(name)}`,
    isMealsResponse,
  );
  return data.meals ?? [];
}

export async function getMealById(id: string): Promise<MealDbMeal | null> {
  const data = await fetchJson(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`,
    isMealsResponse,
  );
  return data.meals?.[0] ?? null;
}

export async function filterByCategory(
  category: string,
): Promise<MealDbMealPreview[]> {
  const data = await fetchJson(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
    isMealPreviewsResponse,
  );
  return data.meals ?? [];
}

export async function filterByArea(
  area: string,
): Promise<MealDbMealPreview[]> {
  const data = await fetchJson(
    `${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`,
    isMealPreviewsResponse,
  );
  return data.meals ?? [];
}

export async function getCategories(): Promise<Category[]> {
  const data = await fetchJson(
    `${BASE_URL}/categories.php`,
    isCategoriesResponse,
  );
  return data.categories.map((c) => ({
    id: c.idCategory,
    name: c.strCategory,
    thumbnail: c.strCategoryThumb,
    description: c.strCategoryDescription,
  }));
}

export async function getAreas(): Promise<Cuisine[]> {
  const data = await fetchJson(
    `${BASE_URL}/list.php?a=list`,
    isAreasResponse,
  );
  const names = new Set(data.meals.map((a) => a.strArea).filter(Boolean));
  return [...names].map((name) => ({ name }));
}
