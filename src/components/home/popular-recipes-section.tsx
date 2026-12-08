"use client";

import { StarIcon } from "lucide-react";
import { ErrorState } from "@/components/recipes/error-state";
import { RecipeCard } from "@/components/recipes/recipe-card";
import { RecipeCardSkeleton } from "@/components/recipes/recipe-card-skeleton";
import { POPULAR_RECIPE_IDS } from "@/features/recipes/constants";
import { useFeaturedRecipes } from "@/features/recipes/queries";
import { SectionHeader } from "./section-header";

const HEADING_ID = "home-popular";
const GRID_CLASS = "grid gap-6 sm:grid-cols-2 lg:grid-cols-4";

export function PopularRecipesSection() {
  const { recipes, isPending, isError, error, refetch } =
    useFeaturedRecipes(POPULAR_RECIPE_IDS);

  return (
    <section aria-labelledby={HEADING_ID} className="flex flex-col gap-6">
      <SectionHeader
        id={HEADING_ID}
        title="Popular this week"
        description="Handpicked recipes people keep coming back to."
        href="/recipes"
        linkLabel="View all"
        icon={
          <StarIcon
            aria-hidden="true"
            className="mt-1 size-6 fill-terracotta text-terracotta"
          />
        }
      />

      {isPending ? (
        <ul className={GRID_CLASS} aria-busy="true">
          {POPULAR_RECIPE_IDS.map((id) => (
            <li key={id}>
              <RecipeCardSkeleton />
            </li>
          ))}
        </ul>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        <ul className={GRID_CLASS}>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard recipe={recipe} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
