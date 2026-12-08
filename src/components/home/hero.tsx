import { SparklesIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HERO_IMAGE, POPULAR_SEARCHES } from "./content";
import { SearchForm } from "./search-form";

export function Hero() {
  return (
    <section className="grid overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 sm:p-10 lg:py-16">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-terracotta/15 px-3 py-1 text-xs font-medium">
          <SparklesIcon aria-hidden="true" className="size-3.5 text-terracotta" />
          Discover · Plan · Enjoy
        </span>
        <h1 className="text-4xl leading-[1.05] text-primary sm:text-5xl lg:text-6xl">
          Delicious recipes.
          <br />
          Simpler life.
        </h1>
        <p className="max-w-md text-muted-foreground sm:text-lg">
          Find amazing recipes, plan your weekly meals and create your shopping
          list — all in one place.
        </p>
        <div className="flex flex-col gap-2">
          <SearchForm />
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">Popular:</span>
            <ul className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((term) => (
                <li key={term}>
                  <Link
                    href={`/recipes?q=${encodeURIComponent(term)}`}
                    className="inline-flex rounded-full bg-background px-3 py-1 text-xs ring-1 ring-border transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="relative aspect-4/3 lg:aspect-auto lg:min-h-[480px]">
        <Image
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
