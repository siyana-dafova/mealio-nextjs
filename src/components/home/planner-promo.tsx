"use client";

import { ArrowRightIcon, CalendarDaysIcon, CheckIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { POPULAR_RECIPE_IDS } from "@/features/recipes/constants";
import { useFeaturedRecipes } from "@/features/recipes/queries";

const HEADING_ID = "home-planner";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const BENEFITS = [
  "Add recipes to any day and meal",
  "Generate your shopping list",
  "Eat better and save time",
];

function WeekPreview() {
  // Same query keys as the Popular section, so this reuses its cache.
  const { recipes } = useFeaturedRecipes(POPULAR_RECIPE_IDS);

  return (
    <div
      aria-hidden="true"
      className="rounded-2xl bg-card p-4 shadow-md ring-1 ring-border lg:rotate-1"
    >
      <p className="mb-3 font-heading text-lg text-primary">Weekly planner</p>
      <div className="grid grid-cols-7 gap-1.5">
        {DAYS.map((day, i) => {
          const recipe = recipes[i];
          return (
            <div key={day} className="flex flex-col items-center gap-1.5">
              <span className="text-[11px] font-medium text-muted-foreground">
                {day}
              </span>
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                {recipe?.thumbnail && (
                  <Image
                    src={recipe.thumbnail}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PlannerPromo() {
  return (
    <section
      aria-labelledby={HEADING_ID}
      className="grid items-center gap-8 rounded-3xl bg-secondary p-6 sm:p-10 lg:grid-cols-[1.1fr_1.3fr_0.9fr]"
    >
      <div className="flex flex-col items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <CalendarDaysIcon aria-hidden="true" className="size-6" />
        </span>
        <h2 id={HEADING_ID} className="text-3xl text-primary">
          Plan your weekly meals
        </h2>
        <p className="text-muted-foreground">
          Create a personalized meal plan for the week and never wonder what
          to cook again.
        </p>
        <Link
          href="/planner"
          className={cn(buttonVariants(), "h-11 rounded-full px-5")}
        >
          Go to meal planner
          <ArrowRightIcon aria-hidden="true" />
        </Link>
      </div>
      <WeekPreview />
      <ul className="flex flex-col gap-3">
        {BENEFITS.map((benefit) => (
          <li key={benefit} className="flex items-center gap-3 text-sm">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <CheckIcon aria-hidden="true" className="size-3.5" />
            </span>
            {benefit}
          </li>
        ))}
      </ul>
    </section>
  );
}
