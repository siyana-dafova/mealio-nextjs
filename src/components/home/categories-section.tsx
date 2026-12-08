"use client";

import Image from "next/image";
import Link from "next/link";
import { ErrorState } from "@/components/recipes/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategories } from "@/features/recipes/queries";
import { SectionHeader } from "./section-header";

const HEADING_ID = "home-categories";
const SKELETON_COUNT = 14;
const GRID_CLASS =
  "grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-5 lg:grid-cols-7";

export function CategoriesSection() {
  const { data: categories, isPending, isError, error, refetch } =
    useCategories();

  return (
    <section aria-labelledby={HEADING_ID} className="flex flex-col gap-6">
      <SectionHeader
        id={HEADING_ID}
        title="Browse by category"
        href="/recipes"
        linkLabel="View all"
      />

      {isPending ? (
        <ul className={GRID_CLASS} aria-busy="true">
          {Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <li key={i} className="flex flex-col items-center gap-2 p-2">
              <Skeleton className="size-20 rounded-full sm:size-24" />
              <Skeleton className="h-4 w-16" />
            </li>
          ))}
        </ul>
      ) : isError ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        <ul className={GRID_CLASS}>
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/recipes?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col items-center gap-2 rounded-2xl p-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="relative size-20 overflow-hidden rounded-full bg-secondary ring-1 ring-border transition-shadow group-hover:shadow-md group-hover:ring-primary/30 sm:size-24">
                  {category.thumbnail && (
                    <Image
                      src={category.thumbnail}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </span>
                <span className="text-sm font-medium">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
