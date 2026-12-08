import { MapPinIcon, TagIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { RecipeSummary } from "@/types/recipe";
import { FavoriteButton } from "./favorite-button";

type RecipeCardProps = {
  recipe: RecipeSummary;
  sizes?: string;
};

export function RecipeCard({
  recipe,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
}: RecipeCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition-shadow hover:shadow-lg has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        {recipe.thumbnail && (
          <Image
            src={recipe.thumbnail}
            alt={recipe.name}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <FavoriteButton
        recipeName={recipe.name}
        className="absolute top-3 right-3 z-10"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-12 text-base leading-6 font-semibold">
          {/* The ::after overlay makes the whole card clickable. */}
          <Link
            href={`/recipes/${recipe.id}`}
            className="outline-none after:absolute after:inset-0"
          >
            {recipe.name}
          </Link>
        </h3>
        <div className="flex h-5 items-center gap-4 text-xs text-muted-foreground">
          {recipe.category && (
            <span className="flex items-center gap-1">
              <TagIcon aria-hidden="true" className="size-3.5" />
              {recipe.category}
            </span>
          )}
          {recipe.area && (
            <span className="flex items-center gap-1">
              <MapPinIcon aria-hidden="true" className="size-3.5" />
              {recipe.area}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
