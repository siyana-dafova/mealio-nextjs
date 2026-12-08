import {
  keepPreviousData,
  queryOptions,
  useQueries,
  useQuery,
  type UseQueryResult,
} from "@tanstack/react-query";
import type { Recipe } from "@/types/recipe";
import {
  getAreas,
  getCategories,
  getMealById,
  searchMeals,
} from "./api";
import { MIN_SEARCH_LENGTH } from "./constants";
import { mapMeal, mapMealList } from "./map-meal";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

const LIST_STALE_TIME = 24 * HOUR;
const RECIPE_STALE_TIME = 5 * MINUTE;

export const recipeKeys = {
  all: ["recipes"] as const,
  search: (name: string) => [...recipeKeys.all, "search", name] as const,
  detail: (id: string) => [...recipeKeys.all, "detail", id] as const,
  category: (name: string) => [...recipeKeys.all, "category", name] as const,
  area: (name: string) => [...recipeKeys.all, "area", name] as const,
  categories: () => [...recipeKeys.all, "categories"] as const,
  areas: () => [...recipeKeys.all, "areas"] as const,
  featured: (ids: readonly string[]) =>
    [...recipeKeys.all, "featured", ids] as const,
};

export function normalizeSearchTerm(name: string): string {
  return name.trim().toLowerCase();
}

export const recipeQueries = {
  search: (name: string) =>
    queryOptions({
      queryKey: recipeKeys.search(name),
      queryFn: async () => mapMealList(await searchMeals(name)),
      staleTime: RECIPE_STALE_TIME,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: recipeKeys.detail(id),
      queryFn: async () => {
        const meal = await getMealById(id);
        return meal ? mapMeal(meal) : null;
      },
      staleTime: RECIPE_STALE_TIME,
    }),
  categories: () =>
    queryOptions({
      queryKey: recipeKeys.categories(),
      queryFn: getCategories,
      staleTime: LIST_STALE_TIME,
    }),
  areas: () =>
    queryOptions({
      queryKey: recipeKeys.areas(),
      queryFn: getAreas,
      staleTime: LIST_STALE_TIME,
    }),
};

export function useRecipeSearch(name: string) {
  const term = normalizeSearchTerm(name);
  const enabled = term.length >= MIN_SEARCH_LENGTH;

  return useQuery({
    ...recipeQueries.search(term),
    enabled,
    // Without the guard, a too-short term would keep showing the last results.
    placeholderData: enabled ? keepPreviousData : undefined,
  });
}

/** `data` is `null` when TheMealDB has no recipe with this id. */
export function useRecipe(id: string) {
  return useQuery({
    ...recipeQueries.detail(id),
    enabled: id.length > 0,
  });
}

export function useCategories() {
  return useQuery(recipeQueries.categories());
}

export function useAreas() {
  return useQuery(recipeQueries.areas());
}

function combineFeatured(results: UseQueryResult<Recipe | null>[]) {
  return {
    recipes: results
      .map((r) => r.data)
      .filter((r): r is Recipe => r != null),
    isPending: results.some((r) => r.isPending),
    isError: results.some((r) => r.isError),
    error: results.find((r) => r.error)?.error ?? null,
    refetch: () => Promise.all(results.map((r) => r.refetch())),
  };
}

/** Each id is cached under its detail key, so opening the recipe later is a cache hit. */
export function useFeaturedRecipes(ids: readonly string[]) {
  return useQueries({
    queries: ids.map((id) => recipeQueries.detail(id)),
    combine: combineFeatured,
  });
}
