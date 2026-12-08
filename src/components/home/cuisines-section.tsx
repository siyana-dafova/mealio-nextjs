import Image from "next/image";
import Link from "next/link";
import { FEATURED_CUISINES } from "./content";
import { SectionHeader } from "./section-header";

const HEADING_ID = "home-cuisines";

export function CuisinesSection() {
  return (
    <section aria-labelledby={HEADING_ID} className="flex flex-col gap-6">
      <SectionHeader
        id={HEADING_ID}
        title="Find your next meal"
        description="Travel the world one dish at a time."
        href="/recipes"
        linkLabel="All cuisines"
      />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {FEATURED_CUISINES.map((cuisine) => (
          <li key={cuisine.area}>
            <Link
              href={`/recipes?area=${encodeURIComponent(cuisine.area)}`}
              className="group relative flex aspect-4/3 items-end overflow-hidden rounded-2xl bg-muted p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Image
                src={cuisine.thumbnail}
                alt=""
                fill
                sizes="(min-width: 640px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent"
              />
              <span className="relative font-heading text-xl text-white">
                {cuisine.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
