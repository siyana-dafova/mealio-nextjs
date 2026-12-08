import { CategoriesSection } from "@/components/home/categories-section";
import { CuisinesSection } from "@/components/home/cuisines-section";
import { Hero } from "@/components/home/hero";
import { PlannerPromo } from "@/components/home/planner-promo";
import { PopularRecipesSection } from "@/components/home/popular-recipes-section";

export default function Home() {
  return (
    <div className="flex flex-col gap-16">
      <Hero />
      <CategoriesSection />
      <PopularRecipesSection />
      <CuisinesSection />
      <PlannerPromo />
    </div>
  );
}
